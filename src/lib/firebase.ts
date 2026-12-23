import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "consummate-silicon-bnm9t",
  appId: "1:161753896501:web:fa4e8bc27ca51f4d53c37c",
  apiKey: "AIzaSyAQJ_L0wOO9DNzZBDGlMmekuJ0izw0AodI",
  authDomain: "consummate-silicon-bnm9t.firebaseapp.com",
  storageBucket: "consummate-silicon-bnm9t.firebasestorage.app",
  messagingSenderId: "161753896501"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, "ai-studio-3e0fb9bb-815b-4877-a709-7251208bc689");

export { app, auth, db };
