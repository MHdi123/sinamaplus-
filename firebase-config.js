// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";

// جایگزین کنید با تنظیمات Firebase پروژه خودتان
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7fQb4fqXKxp0qfhmojvB4Wnp1Naj2O0g",
  authDomain: "cinemaplus-76bbd.firebaseapp.com",
  projectId: "cinemaplus-76bbd",
  storageBucket: "cinemaplus-76bbd.firebasestorage.app",
  messagingSenderId: "478320818005",
  appId: "1:478320818005:web:76b0e1e283aae461e061dc",
  measurementId: "G-NXZKYBY8SX"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);