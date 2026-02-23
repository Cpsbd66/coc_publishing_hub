import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDbLrLx__RUOxRP3v_GilZW9vft5ZQSDlU",
  authDomain: "coc-magazine.firebaseapp.com",
  projectId: "coc-magazine",
  storageBucket: "coc-magazine.firebasestorage.app",
  messagingSenderId: "926716635956",
  appId: "1:926716635956:web:dffa58ca28328d9f235361",
  measurementId: "G-KC2KX2WRXC"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);