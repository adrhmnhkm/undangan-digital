// src/lib/firebase.js

import { initializeApp, getApps } from "firebase/app"; // <-- Tambahkan 'getApps' di sini
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { browser } from '$app/environment';
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCxStr9oxeN0i_K1ilB_Xz91uQ-t6hrv6k",
  authDomain: "undangan-digital-2547d.firebaseapp.com",
  projectId: "undangan-digital-2547d",
  storageBucket: "undangan-digital-2547d.firebasestorage.app",
  messagingSenderId: "384775427183",
  appId: "1:384775427183:web:8b206f67cce461c3bae99a",
  measurementId: "G-RZSM9B3C4H"
};

// Cek apakah aplikasi sudah diinisialisasi
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
}

// Inisialisasi layanan yang kita butuhkan
export const db = getFirestore(app);
export const auth = getAuth(app); 

// Inisialisasi Analytics HANYA di sisi klien
export let analytics;
if (browser) {
  analytics = getAnalytics(app);
}