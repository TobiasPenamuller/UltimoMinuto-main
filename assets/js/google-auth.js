/* =========================================================
   ÚLTIMO MINUTO - Autenticación con Google y Firebase
   Requiere: firebase-app-compat.js, firebase-auth-compat.js,
   firebase-firestore-compat.js y assets/firebase-init.js
   ========================================================= */

(function () {
    'use strict';

    function normalizarUsername(valor) {
        return String(valor || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9._-]/g, '')
            .replace(/^[._-]+|[._-]+$/g, '')
            .slice(0, 16);
    }

    function crearCandidatoUsername(usuario, intento) {
        const emailBase = usuario.email ? usuario.email.split('@')[0] : '';
        const nombreBase = usuario.displayName || emailBase || 'alumno';
        let base = normalizarUsername(nombreBase);

        if (base.length < 3) base = 'alumno';
        if (intento === 0) return base.slice(0, 20);

        const sufijo = Math.random().toString(36).slice(2, 6);
        return (base.slice(0, 15) + sufijo).slice(0, 20);
    }

    async function crearPerfilGoogleSiNoExiste(usuario) {
        if (!window.db || !window.firebase) {
            throw new Error('Firebase Firestore no está disponible.');
        }

        const userRef = window.db.collection('users').doc(usuario.uid);

        // No reemplazamos perfiles ya existentes ni modificamos sus roles.
        const perfilExistente = await userRef.get();
        if (perfilExistente.exists) return;

        for (let intento = 0; intento < 10; intento++) {
            const username = crearCandidatoUsername(usuario, intento);
            const usernameRef = window.db.collection('usernames').doc(username);

            try {
                await window.db.runTransaction(async function (transaction) {
                    const perfilSnapshot = await transaction.get(userRef);
                    if (perfilSnapshot.exists) return;

                    const usernameSnapshot = await transaction.get(usernameRef);
                    if (usernameSnapshot.exists) {
                        const conflicto = new Error('username-already-in-use');
                        conflicto.code = 'username-already-in-use';
                        throw conflicto;
                    }

                    transaction.set(usernameRef, {
                        uid: usuario.uid
                    });

                    transaction.set(userRef, {
                        uid: usuario.uid,
                        fullname: usuario.displayName || 'Usuario de Google',
                        username: username,
                        usernameLower: username,
                        email: usuario.email || '',
                        role: 'alumno',
                        photoURL: usuario.photoURL || null,
                        provider: 'google.com',
                        createdAt: firebase.firestore.FieldValue.serverTimestamp()
                    });
                });

                return;
            } catch (error) {
                if (error.code === 'username-already-in-use') continue;
                throw error;
            }
        }

        throw new Error('No se pudo generar un nombre de usuario disponible.');
    }

    function obtenerMensajeGoogle(error) {
        const mensajes = {
            'auth/popup-closed-by-user': 'Cerraste la ventana de Google antes de terminar.',
            'auth/cancelled-popup-request': 'Ya hay una ventana de acceso abierta. Terminá ese intento primero.',
            'auth/popup-blocked': 'El navegador bloqueó la ventana emergente. Permití las ventanas emergentes y volvé a intentarlo.',
            'auth/unauthorized-domain': 'Este dominio no está autorizado en Firebase Authentication. Agregá tobiaspenamuller.github.io en Dominios autorizados.',
            'auth/account-exists-with-different-credential': 'Ya existe una cuenta con ese correo usando otro método de acceso. Iniciá sesión con ese método.',
            'auth/network-request-failed': 'No se pudo conectar. Revisá tu conexión a internet.',
            'permission-denied': 'Firebase no permitió guardar el perfil. Revisá las reglas de Firestore.'
        };

        return mensajes[error.code] || 'No se pudo continuar con Google. Revisá la consola para ver el error.';
    }

    window.handleGoogleAuth = async function (modo, boton) {
        if (!window.auth || !window.db || !window.firebase) {
            alert('Firebase todavía no está listo. Recargá la página e intentá nuevamente.');
            return;
        }

        const button = boton || document.querySelector('.btn-google');
        const textoOriginal = button ? button.textContent.trim() : '';

        if (button) {
            button.disabled = true;
            button.textContent = 'Conectando con Google...';
        }

        try {
            const proveedor = new firebase.auth.GoogleAuthProvider();
            proveedor.setCustomParameters({ prompt: 'select_account' });

            const resultado = await window.auth.signInWithPopup(proveedor);
            const usuario = resultado.user;

            if (!usuario) {
                throw new Error('Google no devolvió los datos del usuario.');
            }

            await crearPerfilGoogleSiNoExiste(usuario);

            // El usuario queda autenticado y puede entrar directamente al panel.
            window.location.href = 'dashboard.html';
        } catch (error) {
            console.error('Error en autenticación con Google:', error);
            alert(obtenerMensajeGoogle(error));

            if (button) {
                button.disabled = false;
                button.textContent = textoOriginal || (modo === 'register'
                    ? 'Registrarme con Google'
                    : 'Continuar con Google');
            }
        }
    };
})();