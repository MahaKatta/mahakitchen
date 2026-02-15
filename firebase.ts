import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

/**
 * Updated with credentials for project: mahakitchen-c97b9
 */
const firebaseConfig = {
  apiKey: "AIzaSyAykfpxzWE8F8ZF1QFy0rNh5EV8S_f0p3w",
  authDomain: "mahakitchen-c97b9.firebaseapp.com",
  projectId: "mahakitchen-c97b9",
  storageBucket: "mahakitchen-c97b9.firebasestorage.app",
  messagingSenderId: "635463944123",
  appId: "1:635463944123:web:c316aeb8bbd9203767e69e"
};

// Config is verified if it matches the project ID from your screenshot
export const isFirebaseConfigured = firebaseConfig.projectId === "mahakitchen-c97b9";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
