import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyC-stenp0G-kpsbSTBSWH3FXnIQjL86Jo",
  authDomain: "bloodfriendly-6d7b4.firebaseapp.com",
  databaseURL: "https://bloodfriendly-6d7b4-default-rtdb.firebaseio.com",
  projectId: "bloodfriendly-6d7b4",
  storageBucket: "bloodfriendly-6d7b4.firebasestorage.app",
  messagingSenderId: "116258317291",
  appId: "1:116258317291:web:639584a85b9af1527c6fae"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
