// ==========================================
// INICIO DE SESIÓN / REGISTRO CON GOOGLE - ÚLTIMO MINUTO
// Usa Firebase Authentication. Si la persona entra por primera
// vez, se crea su perfil en Firestore con rol "alumno", cumpliendo
// las mismas reglas de seguridad que el registro con correo.
// ==========================================

(function () {
    'use strict';

    function limpiarUsername(base) {
        var u = (base || '').toLowerCase().replace(/[^a-z0-9._-]/g, '');
        if (u.length < 3) u = (u + 'usuario').slice(0, 20);
        return u.slice(0, 20);
    }

    async function crearPerfil(user) {
        var db = window.db;
        var base = limpiarUsername((user.email || '').split('@')[0]);
        var fullname = (user.displayName || '').trim() || base;
        var userRef = db.collection('users').doc(user.uid);

        for (var intento = 0; intento < 6; intento++) {
            var candidato = base;

            if (intento > 0) {
                var sufijo = String(Math.floor(Math.random() * 9000) + 1000);
                candidato = base.slice(0, 20 - sufijo.length) + sufijo;
            }

            var usernameRef = db.collection('usernames').doc(candidato);

            try {
                await db.runTransaction(async function (transaction) {
                    var existente = await transaction.get(usernameRef);

                    if (existente.exists) {
                        throw new Error('username-already-in-use');
                    }

                    transaction.set(usernameRef, { uid: user.uid });

                    transaction.set(userRef, {
                        uid: user.uid,
                        fullname: fullname,
                        username: candidato,
                        usernameLower: candidato,
                        email: user.email,
                        role: 'alumno',
                        createdAt: firebase.firestore.FieldValue.serverTimestamp()
                    });
                });

                return;
            } catch (error) {
                if (error.message !== 'username-already-in-use') {
                    throw error;
                }
            }
        }

        throw new Error('username-already-in-use');
    }

    window.handleGoogleSignIn = async function (btn) {
        if (!window.auth || !window.db) {
            alert('No se pudo conectar con Firebase. Recargá la página.');
            return;
        }

        var textoOriginal = btn ? btn.innerHTML : '';

        if (btn) {
            btn.disabled = true;
            btn.textContent = 'Conectando con Google...';
        }

        var user = null;
        var nuevoUsuario = false;
        var perfilOk = false;

        try {
            // En el login se respeta "Recordarme"; en el registro no existe
            // esa casilla, así que la sesión se mantiene.
            var remember = document.getElementById('remember');
            var recordar = !remember || remember.checked;

            await window.auth.setPersistence(
                recordar
                    ? firebase.auth.Auth.Persistence.LOCAL
                    : firebase.auth.Auth.Persistence.SESSION
            );

            var provider = new firebase.auth.GoogleAuthProvider();
            provider.setCustomParameters({ prompt: 'select_account' });

            var result = await window.auth.signInWithPopup(provider);

            user = result.user;
            nuevoUsuario = !!(result.additionalUserInfo && result.additionalUserInfo.isNewUser);

            var perfil = await window.db.collection('users').doc(user.uid).get();

            if (!perfil.exists) {
                await crearPerfil(user);
            }

            perfilOk = true;
            window.location.href = 'dashboard.html';

        } catch (error) {
            console.error('Error con Google:', error);

            // Si la cuenta quedó sin perfil, se limpia para poder reintentar.
            if (user && !perfilOk) {
                try {
                    if (nuevoUsuario) await user.delete();
                } catch (e) {
                    console.error('No se pudo borrar la cuenta incompleta:', e);
                }

                try {
                    await window.auth.signOut();
                } catch (e) {
                    console.error('No se pudo cerrar la sesión:', e);
                }
            }

            var code = error && error.code;

            if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
                return;
            }

            var mensaje = 'No se pudo continuar con Google. Intentá nuevamente.';

            if (code === 'auth/popup-blocked') {
                mensaje = 'Tu navegador bloqueó la ventana de Google. Permití las ventanas emergentes para este sitio e intentá de nuevo.';
            } else if (code === 'auth/operation-not-allowed') {
                mensaje = 'El inicio de sesión con Google todavía no está habilitado en Firebase.';
            } else if (code === 'auth/unauthorized-domain') {
                mensaje = 'Este sitio no está autorizado en Firebase para usar Google.';
            } else if (code === 'auth/account-exists-with-different-credential') {
                mensaje = 'Ya existe una cuenta con ese correo. Iniciá sesión con tu correo y contraseña.';
            } else if (code === 'auth/network-request-failed') {
                mensaje = 'Error de conexión. Revisá tu internet.';
            } else if (code === 'permission-denied') {
                mensaje = 'Firebase rechazó crear tu perfil por sus reglas de seguridad.';
            } else if (error && error.message === 'username-already-in-use') {
                mensaje = 'No se pudo generar tu nombre de usuario. Probá registrarte con tu correo.';
            }

            alert(mensaje);

        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = textoOriginal;
            }
        }
    };
})();
