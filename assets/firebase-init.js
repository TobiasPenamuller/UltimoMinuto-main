// ==========================================
// FIREBASE - ÚLTIMO MINUTO
// ==========================================

const firebaseConfig = {
    apiKey: "AIzaSyA5Ar9WbT9AtKf9Qf3blF17Pp7o4HhWkIM",
    authDomain: "ultimo-minuto-2a75e.firebaseapp.com",
    projectId: "ultimo-minuto-2a75e",
    storageBucket: "ultimo-minuto-2a75e.firebasestorage.app",
    messagingSenderId: "442558931549",
    appId: "1:442558931549:web:9a94a2426b1634a80f63b4"
};

// Inicializar Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Servicios
window.auth = firebase.auth();
window.db = firebase.firestore();

console.log("Firebase conectado correctamente");