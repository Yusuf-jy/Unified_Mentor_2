// Firebase Configuration
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

// Firebase configuration - Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCoPWyrVqRdvpKewiMh0IxDOPU6IrpuxPI",
  authDomain: "royal-catering-2cdd7.firebaseapp.com",
  projectId: "royal-catering-2cdd7",
  storageBucket: "royal-catering-2cdd7.firebasestorage.app",
  messagingSenderId: "973414264339",
  appId: "1:973414264339:web:6be2bc91c707886d14d9e6",
  measurementId: "G-3PYS443KTZ"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };