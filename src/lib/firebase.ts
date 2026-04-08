import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// This will be populated after the user accepts the terms and we call setup_firebase again
let firebaseConfig = {};

try {
  // @ts-ignore
  import config from "./firebase-applet-config.json";
  firebaseConfig = config;
} catch (e) {
  console.warn("Firebase config not found yet. Please complete setup.");
}

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
