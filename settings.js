import { db } from "./firebase.js";

import {
    doc,
    getDoc,
    setDoc
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const settingsRef = doc(db,"settings","app");

// ===============================
// Load Settings
// ===============================

async function loadSettings(){

    try{

        const snap = await getDoc(settingsRef);

        if(!snap.exists()){

            await setDoc(settingsRef,{

                appName:"VideoCircle",

                maintenance:false,

                registration:true,

                upload:true,

                likes:true,

                comments:true,

                reports:true,

                announcement:true

            });

            return loadSettings();

        }

        const data = snap.data();

        document.getElementById("appName").value =
        data.appName || "";

        document.getElementById("maintenance").checked =
        data.maintenance;

        document.getElementById("registration").checked =
        data.registration;

        document.getElementById("upload").checked =
        data.upload;

        document.getElementById("likes").checked =
        data.likes;

        document.getElementById("comments").checked =
        data.comments;

        document.getElementById("reports").checked =
        data.reports;

        document.getElementById("announcement").checked =
        data.announcement;

    }

    catch(error){

        console.error(error);

        alert("Failed to load settings");

    }

}

// ===============================
// Save Settings
// ===============================

window.saveSettings = async function(){

    try{

        await setDoc(settingsRef,{

            appName:
            document.getElementById("appName").value.trim(),

            maintenance:
            document.getElementById("maintenance").checked,

            registration:
            document.getElementById("registration").checked,

            upload:
            document.getElementById("upload").checked,

            likes:
            document.getElementById("likes").checked,

            comments:
            document.getElementById("comments").checked,

            reports:
            document.getElementById("reports").checked,

            announcement:
            document.getElementById("announcement").checked

        });

        alert("✅ Settings Saved");

    }

    catch(error){

        console.error(error);

        alert("Failed to save settings");

    }

}

loadSettings();