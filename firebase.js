// firebase.js (ES module)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
  getFirestore, collection, addDoc, query, orderBy, onSnapshot, doc,
  updateDoc, serverTimestamp, getDocs, where
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBjuGKcrK1FnlWbiRVuqvhYjEv_7F2uc6g",
  authDomain: "disaster-supply.firebaseapp.com",
  projectId: "disaster-supply",
  storageBucket: "disaster-supply.firebasestorage.app",
  messagingSenderId: "171854407030",
  appId: "1:171854407030:web:00177ef0f1969bc7254657"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const FS = {
  collection, addDoc, query, orderBy, onSnapshot, doc,
  updateDoc, serverTimestamp, getDocs, where
};