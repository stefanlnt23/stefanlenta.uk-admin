import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBUGL_eUVgbIx3Sm25vDIcuKRsHBrZNdQ8",
  authDomain: "myblog-24569.firebaseapp.com",
  projectId: "myblog-24569",
  storageBucket: "myblog-24569.firebasestorage.app",
  messagingSenderId: "413208869253",
  appId: "1:413208869253:web:611937b9b53c6ea5bd6cec",
  measurementId: "G-2X6M0Z6NRT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
