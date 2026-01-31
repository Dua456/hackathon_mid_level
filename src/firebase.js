import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBtB_Dxa8TlNoRMFAmXZnTxwPtveF0hqa4",
  authDomain: "hackathon-mid-8ff05.firebaseapp.com",
  projectId: "hackathon-mid-8ff05",
  storageBucket: "hackathon-mid-8ff05.firebasestorage.app",
  messagingSenderId: "964549793701",
  appId: "1:964549793701:web:587965a292aee46899ba4c",
  measurementId: "G-B3TDRSQWZR"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

export default app;