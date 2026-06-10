// src/lib/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAb9L-GJt8N52RfjPlk1V6bqGVDYjDMZQg",
  authDomain: "sales-dashboard-c4edf.firebaseapp.com",
  projectId: "sales-dashboard-c4edf",
  storageBucket: "sales-dashboard-c4edf.firebasestorage.app",
  messagingSenderId: "384722503954",
  appId: "1:384722503954:web:90be60643bbcda58398bcb",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
