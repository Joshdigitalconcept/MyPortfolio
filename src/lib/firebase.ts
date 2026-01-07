// To use Firebase services, you'll need to set up a project in the Firebase console.
// 1. Create a Firebase project at https://console.firebase.google.com/
// 2. In your project, go to Project settings > General, and register a new web app.
// 3. Copy the firebaseConfig object provided.
// 4. Create a .env.local file in the root of your project.
// 5. Add your Firebase config values to .env.local, prefixed with NEXT_PUBLIC_.
//    For example:
//    NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
//    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-auth-domain"
//    ...and so on for all keys.

import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
let db;

// This check prevents Firebase from initializing on the server-side
// if the config is not provided, avoiding build errors.
if (firebaseConfig.apiKey) {
  db = getFirestore(app);
}

export { db };
