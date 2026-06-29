
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { getFirebaseConfig } from './config';

export function initializeFirebase(): { 
  firebaseApp: FirebaseApp | null; 
  firestore: Firestore | null; 
  auth: Auth | null 
} {
  const config = getFirebaseConfig();
  
  if (!config) {
    return { firebaseApp: null, firestore: null, auth: null };
  }

  try {
    const firebaseApp = getApps().length > 0 ? getApp() : initializeApp(config);
    
    let firestore: Firestore | null = null;
    try {
      firestore = getFirestore(firebaseApp);
    } catch (e) {
      console.warn('Firestore initialization skipped:', e);
    }

    let auth: Auth | null = null;
    try {
      auth = getAuth(firebaseApp);
    } catch (e) {
      console.warn('Auth initialization skipped:', e);
    }

    return { firebaseApp, firestore, auth };
  } catch (error) {
    // We catch the error but don't re-throw it to prevent crashing the whole app
    // if configuration is present but invalid (e.g. during dev/build).
    console.warn('Firebase initialization error caught:', error);
    return { firebaseApp: null, firestore: null, auth: null };
  }
}

export * from './provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './auth/use-user';
