import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber, initializeRecaptchaConfig } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAM2sYJ-56coD8gBlLlTMU9kmogcCXJ0ME",
  authDomain: "hindwell-elevators.firebaseapp.com",
  projectId: "hindwell-elevators",
  storageBucket: "hindwell-elevators.firebasestorage.app",
  messagingSenderId: "1057139044279",
  appId: "1:1057139044279:web:ea7a6b97481f6918c14232",
  measurementId: "G-JRYPHVR7K1",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Initialize reCAPTCHA Enterprise config for Phone Auth
initializeRecaptchaConfig(auth)
  .then(() => console.log("reCAPTCHA Enterprise config loaded"))
  .catch((err) => console.warn("reCAPTCHA config init warning:", err));

export { auth, RecaptchaVerifier, signInWithPhoneNumber };
