
const { setGlobalOptions } = require("firebase-functions");
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

initializeApp();

const auth = getAuth();
const db = getFirestore();

setGlobalOptions({ maxInstances: 5 });

// REGISTRO SEGURO DE ALUMNOS Y PROFESORES
exports.registerUser = onCall(async (request) => {
    const data = request.data || {};

    const fullName = String(data.fullName || "").trim();
    const username = String(data.username || "").trim();
    const usernameLower = username.toLowerCase();
    const email = String(data.email || "").trim().toLowerCase();
    const password = String(data.password || "");
    const role = String(data.role || "").trim().toLowerCase();
    const teacherCode = String(data.teacherCode || "").trim();

    // Validar datos básicos
    if (!fullName || fullName.length < 3 || fullName.length > 80) {
        throw new HttpsError("invalid-argument", "Ingresá un nombre válido.");
    }

    if (!/^[a-zA-Z0-9._]{3,20}$/.test(username)) {
        throw new HttpsError("invalid-argument", "El nombre de usuario debe tener entre 3 y 20 caracteres y solo puede contener letras, números, puntos y guiones bajos.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new HttpsError("invalid-argument", "El correo electrónico no es válido.");
    }

    if (password.length < 6 || password.length > 128) {
        throw new HttpsError("invalid-argument", "La contraseña debe tener al menos 6 caracteres.");
    }

    if (!["alumno", "profesor"].includes(role)) {
        throw new HttpsError("invalid-argument", "El rol seleccionado no es válido.");
    }

    // Validar código de profesor exclusivamente en el servidor
    if (role === "profesor") {
        if (!teacherCode) {
            throw new HttpsError("permission-denied", "Debés ingresar el código de profesor.");
        }

        const codeSnapshot = await db
            .collection("teacher_codes")
            .where("code", "==", teacherCode)
            .limit(5)
            .get();

        const validCode = codeSnapshot.docs.some(
            (doc) => doc.data().active === true
        );

        if (!validCode) {
            throw new HttpsError("permission-denied", "El código de profesor es incorrecto o está desactivado.");
        }
    }

    let createdUser = null;

    try {
        // Crear cuenta en Firebase Authentication
        createdUser = await auth.createUser({
            email,
            password,
            displayName: fullName
        });

        // Reservar nombre de usuario y crear perfil en Firestore
        const usernameRef = db.collection("usernames").doc(usernameLower);
        const userRef = db.collection("users").doc(createdUser.uid);

        await db.runTransaction(async (transaction) => {
            const usernameDoc = await transaction.get(usernameRef);

            if (usernameDoc.exists) {
                throw new HttpsError(
                    "already-exists",
                    "Ese nombre de usuario ya está ocupado."
                );
            }

            transaction.create(usernameRef, {
                uid: createdUser.uid,
                username,
                createdAt: FieldValue.serverTimestamp()
            });

            transaction.create(userRef, {
                uid: createdUser.uid,
                fullName,
                username,
                usernameLower,
                email,
                role,
                photoURL: null,
                xp: 0,
                level: 1,
                createdAt: FieldValue.serverTimestamp()
            });
        });

        logger.info("Usuario registrado correctamente", {
            uid: createdUser.uid,
            role
        });

        return {
            success: true,
            uid: createdUser.uid,
            role
        };

    } catch (error) {
        // Si falla Firestore, eliminar la cuenta recién creada
        if (createdUser) {
            try {
                await auth.deleteUser(createdUser.uid);
            } catch (rollbackError) {
                logger.error("No se pudo revertir la cuenta creada", rollbackError);
            }
        }

        if (error instanceof HttpsError) {
            throw error;
        }

        if (error.code === "auth/email-already-exists") {
            throw new HttpsError("already-exists", "Ese correo ya está registrado.");
        }

        logger.error("Error durante el registro", error);

        throw new HttpsError(
            "internal",
            "No se pudo completar el registro. Intentá nuevamente."
        );
    }
});
