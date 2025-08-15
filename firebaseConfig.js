// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBuHP_txnRywzBpgzujQX1RztDrrESzmMI",
  authDomain: "ods-patient-flow-tracker.firebaseapp.com",
  projectId: "ods-patient-flow-tracker",
  storageBucket: "ods-patient-flow-tracker.firebasestorage.app",
  messagingSenderId: "279942714311",
  appId: "1:279942714311:web:b1932595f983e3a9ba7fe2",
  measurementId: "G-PC0NZDE8RJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db, analytics };