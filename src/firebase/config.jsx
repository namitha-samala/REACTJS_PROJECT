import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// const firebaseConfig = {
//   apiKey: "AIzaSyAwBn3J9GqsOWPA6QpyDaOLriV1IPsGfFo",
//   authDomain: "foodiehub-c28f7.firebaseapp.com",
//   projectId: "foodiehub-c28f7",
//   storageBucket: "foodiehub-c28f7.firebasestorage.app",
//   messagingSenderId: "1043524890647",
//   appId: "1:1043524890647:web:79c1303328652f43e56c52",
//   measurementId: "G-R0YEJ34LR1"
// };



const firebaseConfig = {
  apiKey: "AIzaSyD46rANA_UK3A9ZE6N-x088DNEzBADXjDw",
  authDomain: "reactjs-project-a8db1.firebaseapp.com",
  projectId: "reactjs-project-a8db1",
  storageBucket: "reactjs-project-a8db1.firebasestorage.app",
  messagingSenderId: "256714468822",
  appId: "1:256714468822:web:c6869c3ba3ae08f8d00877",
  measurementId: "G-5KNZS0S0PM"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);