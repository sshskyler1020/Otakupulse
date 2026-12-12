import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAB6GLU8P5ADemncP1pUtNMc_dlJlNX1ts",
  authDomain: "glassy-nectar-481520-g1.firebaseapp.com",
  projectId: "glassy-nectar-481520-g1",
  storageBucket: "glassy-nectar-481520-g1.firebasestorage.app",
  messagingSenderId: "86675797670",
  appId: "1:86675797670:web:64fc50b6a4e2846701e667",
  measurementId: "G-5E1724RTTM",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
