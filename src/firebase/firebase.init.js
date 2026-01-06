// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA1fDC0z02JvWbSKAyUy0pyN52rPj0o8Hk",
  authDomain: "coffee-shop-user-701de.firebaseapp.com",
  projectId: "coffee-shop-user-701de",
  storageBucket: "coffee-shop-user-701de.firebasestorage.app",
  messagingSenderId: "763121509308",
  appId: "1:763121509308:web:e5b7992ce7b5bed5d8c1b9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);