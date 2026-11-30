// Initialises and connects the application to Firebase and the Firestore database.
// A file specifically for Firebase was made to keep the game logic seperate to the database connection. 
// The database connection can be imported by other files when they need to save or retrieve,  
// results. This is to reduce repetition and make the code easier to maintain

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyDzu6rvfY1zjjbWQh3ZFn-lTjMWFZ69Gsc",
    authDomain: "richwebapplicationca.firebaseapp.com",
    projectId: "richwebapplicationca",
    storageBucket: "richwebapplicationca.firebasestorage.app",
    messagingSenderId: "501449248642",
    appId: "1:501449248642:web:f4bf136191c5a672bd899b"
};

// Connect to Firebase
const app = initializeApp(firebaseConfig);

// Connect to Firestore database
const db = getFirestore(app);

export { db };
