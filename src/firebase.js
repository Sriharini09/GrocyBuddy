
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDaqfzikhlqRS-uY4tXjyAsYfKWeDeB2ek",
  authDomain: "grocybuddy-c91c9.firebaseapp.com",
  projectId: "grocybuddy-c91c9",
  storageBucket: "grocybuddy-c91c9.firebasestorage.app",
  messagingSenderId: "1080061557631",
  appId: "1:1080061557631:web:b9a9f2f0b94ad520d9384a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
