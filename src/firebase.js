// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDsj9XHcvB8QeUX5VktHjr_czMb-EXZ_dA",
  authDomain: "cinelens-e5963.firebaseapp.com",
  projectId: "cinelens-e5963",
  storageBucket: "cinelens-e5963.firebasestorage.app",
  messagingSenderId: "766076751362",
  appId: "1:766076751362:web:eceade8929c94bd346a11b",
  measurementId: "G-W1DNEYDH91"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
const analytics = getAnalytics(app);