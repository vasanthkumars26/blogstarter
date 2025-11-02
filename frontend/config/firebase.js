import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyAs7sKNG_SFAyvIVbOXt0JqfDf_kYPYwRk",
  authDomain: "blogapp-ece8a.firebaseapp.com",
  projectId: "blogapp-ece8a",
  storageBucket: "blogapp-ece8a.firebasestorage.app",
  messagingSenderId: "979029046243",
  appId: "1:979029046243:web:c84b3ca40edfde006266d6",
  measurementId: "G-FR4B8DP3WM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export default auth