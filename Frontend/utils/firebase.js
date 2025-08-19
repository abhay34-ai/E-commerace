import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "login-67b1a.firebaseapp.com",
  projectId: "login-67b1a",
  storageBucket: "login-67b1a.appspot.com",
  messagingSenderId: "312082064863",
  appId: "1:312082064863:web:f4f0780ccbbd1c5954906a"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Google provider
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
