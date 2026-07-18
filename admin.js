import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
window.adminLogin = async function(){

    const email =
    document.getElementById("email").value.trim();

    const password =
    document.getElementById("password").value;

    try{

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );
const ADMIN_EMAIL = "test1@gmail.com";

if(auth.currentUser.email !== ADMIN_EMAIL){

    alert("Access Denied");

    await auth.signOut();

    return;

}
        location.href = "dashboard.html";

    }catch(error){

        alert(error.message);

    }

}