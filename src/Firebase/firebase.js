// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//     apiKey: "AIzaSyDM8OiQOPARLWY6e0sFBlXVJ4qZCRFnYIA",
//     authDomain: "ai-chat-d2fe6.firebaseapp.com",
//     projectId: "ai-chat-d2fe6",
//     storageBucket: "ai-chat-d2fe6.firebasestorage.app",
//     messagingSenderId: "110495394946",
//     appId: "1:110495394946:web:51e1cd5936df5805b0189b",
//     measurementId: "G-DL0YG79BL8"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);




import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, addDoc, collection } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyDM8OiQOPARLWY6e0sFBlXVJ4qZCRFnYIA",
    authDomain: "ai-chat-d2fe6.firebaseapp.com",
    projectId: "ai-chat-d2fe6",
    storageBucket: "ai-chat-d2fe6.firebasestorage.app",
    messagingSenderId: "110495394946",
    appId: "1:110495394946:web:51e1cd5936df5805b0189b",
    measurementId: "G-DL0YG79BL8"
};

const app = initializeApp(firebaseConfig);

let analytics = null;
try {
    analytics = getAnalytics(app);
} catch (e) {
    console.warn("Firebase analytics not initialized:", e.message);
}

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);
const storage = getStorage(app);

export {
    app,
    analytics,
    auth,
    provider,
    db,
    storage,
    addDoc,
    collection,
    ref,
    uploadBytes,
    getDownloadURL
};