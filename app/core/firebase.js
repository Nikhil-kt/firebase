// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyD9xusc-ZPglkmcOQnGy2bOiDwm9tC2SSQ",
    authDomain: "assignment-7fdee.firebaseapp.com",
    projectId: "assignment-7fdee",
    storageBucket: "assignment-7fdee.firebasestorage.app",
    messagingSenderId: "799993725224",
    appId: "1:799993725224:web:48ff47f5ab6ad5347f101d",
    measurementId: "G-J2HCYX1F18"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Only initialize analytics on client side
if (typeof window !== 'undefined') {
    const analytics = getAnalytics(app);
}

export const auth = getAuth(app);
export const database = getFirestore(app);