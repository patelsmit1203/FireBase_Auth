import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDIMwHuu5Z6Nf0Gc0X1ujh2zsW-67qYu3g",
  authDomain: "fir-auth-22381.firebaseapp.com",
  projectId: "fir-auth-22381",
  storageBucket: "fir-auth-22381.firebasestorage.app",
  messagingSenderId: "301200408312",
  appId: "1:301200408312:web:cdf5ac48bfdee8428f850d",
  measurementId: "G-TH9JMYX9KL"
};

const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider, analytics };