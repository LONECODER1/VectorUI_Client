
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "veronicaui.firebaseapp.com",
  projectId: "veronicaui",
  storageBucket: "veronicaui.firebasestorage.app",
  messagingSenderId: "709696754409",
  appId: "1:709696754409:web:31d5e0a91fc1f90aba5678"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export {auth , provider}