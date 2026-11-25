// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD5c64sA5MsSXTQpmSl3TiS2TE7SQ6yHNg",
  authDomain: "spotify-clone-12519.firebaseapp.com",
  projectId: "spotify-clone-12519",
  storageBucket: "spotify-clone-12519.firebasestorage.app",
  messagingSenderId: "215772054926",
  appId: "1:215772054926:web:48cfc0f7633a3dd87e50df"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth =getAuth(app);
export const db =getFirestore(app);