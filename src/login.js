import { auth, db } from "./firebase.js";
<<<<<<< HEAD
import { signInWithEmailAndPassword } from "firebase/auth";
=======
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
>>>>>>> fc8e93bb372fd11343efc3c19ed7cfcf2a857695
import { setDoc, doc } from "firebase/firestore";

const form = document.getElementById("login-form");
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
<<<<<<< HEAD

=======
    const auth = getAuth();
>>>>>>> fc8e93bb372fd11343efc3c19ed7cfcf2a857695

    signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        window.location.href = "homepage.html";
        // ...
    })
    .catch((error) => {
        alert(error.message);
    });
});

