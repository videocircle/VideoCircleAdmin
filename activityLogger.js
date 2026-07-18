import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

export async function logActivity(action, target){

    try{

        await addDoc(
            collection(db,"activityLogs"),
            {
                action,
                target,
                adminId: localStorage.getItem("uid") || "Unknown",
                createdAt: serverTimestamp()
            }
        );

    }catch(error){

        console.error("Activity Log Error:", error);

    }

}