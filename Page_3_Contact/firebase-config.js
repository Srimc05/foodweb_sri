import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCTcJaI6F8WDSQ6YYvD7l5jpNL7P4LlHfA",
    authDomain: "hackathonfood.firebaseapp.com",
    projectId: "hackathonfood",
    storageBucket: "hackathonfood.firebasestorage.app",
    messagingSenderId: "29393787295",
    appId: "1:29393787295:web:8a203ff36c1340272945aa",
    measurementId: "G-EEGMT44SJ6"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };