// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAyNuATnua2ucc5l3tyI81-VnTXGcMPz8E",
  authDomain: "netflix-gpts.firebaseapp.com",
  projectId: "netflix-gpts",
  storageBucket: "netflix-gpts.firebasestorage.app",
  messagingSenderId: "760667919486",
  appId: "1:760667919486:web:54c83b6093398cdc3f742f",
  measurementId: "G-TD9SXG5ZVM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// instaed of using this again and gain we are puuting the get auth in a central place and exporting it so that we can use it in other components without having to initialize it again and again. This is a common practice to avoid code duplication and to keep the code organized.
export const auth = getAuth(app);
