// firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDw_hvmnvVLr84hqO3XyP8bTzrHsazD1Ho",
  authDomain: "fir-5ca6b.firebaseapp.com",
  projectId: "fir-5ca6b",
  storageBucket: "fir-5ca6b.firebasestorage.app",
  messagingSenderId: "867748504355",
  appId: "1:867748504355:web:9f8467f36f163bce1aa296",
  measurementId: "G-5PM0GW5JNP",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
