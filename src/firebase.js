import { initializeApp } from "firebase/app";
import { getAuth} from "firebase/auth";
import { getDatabase } from "firebase/database";


const firebaseConfig = {
  apiKey: "AIzaSyCD7ZZjhp9hdPnVQC1OrDj95c0YQaz6vIk",
  authDomain: "react-app-ff46c.firebaseapp.com",
  databaseURL: "https://react-app-ff46c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "react-app-ff46c",
  storageBucket: "react-app-ff46c.firebasestorage.app",
  messagingSenderId: "275814052925",
  appId: "1:275814052925:web:74a2b0d8825760a7736654"
};

const app= initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);