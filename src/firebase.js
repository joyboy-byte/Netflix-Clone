
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
    createUserWithEmailAndPassword,
    getAuth,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";

import {
    addDoc,
    collection,
    getFirestore
} from "firebase/firestore";
import { toast } from "react-toastify";


const firebaseConfig = {
    apiKey: "AIzaSyBk0-ODInoaxwWWDSSEdCmHBc4M67QqRHY",
    authDomain: "netflix-clone-d574b.firebaseapp.com",
    projectId: "netflix-clone-d574b",
    storageBucket: "netflix-clone-d574b.firebasestorage.app",
    messagingSenderId: "973759066631",
    appId: "1:973759066631:web:2d410ed80d84cecb7f30a2",
    measurementId: "G-G20J1VJQLV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app)
const db = getFirestore(app)


// This function is used for the user signup function
const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: 'local',
            email,
        })
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))

    }
}

// This function is used for the user signin Function

const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))
    }
}


// This function is used to log out from the account

const logout = () => {
    signOut(auth)
}

export {auth, db, login, signup, logout};

