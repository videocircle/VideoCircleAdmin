import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    query,
    orderBy
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const logsList = document.getElementById("logsList");

const searchLog = document.getElementById("searchLog");

let allLogs = [];

async function loadLogs(){

    logsList.innerHTML =
    '<div class="loading">Loading...</div>';

    try{

        const q = query(
            collection(db,"activityLogs"),
            orderBy("createdAt","desc")
        );

        const snapshot = await getDocs(q);

        allLogs = [];

        snapshot.forEach(doc=>{

            allLogs.push({
                id:doc.id,
                ...doc.data()
            });

        });

        renderLogs(allLogs);

    }

    catch(error){

        console.error(error);

        logsList.innerHTML =
        "<h3>Failed to load logs.</h3>";

    }

}

function renderLogs(list){

    if(list.length===0){

        logsList.innerHTML =
        "<h3>No Activity Found</h3>";

        return;

    }

    logsList.innerHTML="";

    list.forEach(log=>{

        const time =
        log.createdAt?.toDate
        ? log.createdAt.toDate().toLocaleString()
        : "No Time";

        logsList.innerHTML += `

        <div class="card">

            <h3>⚡ ${log.action}</h3>

            <p><b>Target:</b> ${log.target}</p>

            <p><b>Admin:</b> ${log.adminId}</p>

            <p><b>Time:</b> ${time}</p>

        </div>

        `;

    });

}

searchLog.addEventListener("input",()=>{

    const text =
    searchLog.value.toLowerCase();

    const filtered =
    allLogs.filter(log=>

        (log.action||"")
        .toLowerCase()
        .includes(text)

        ||

        (log.target||"")
        .toLowerCase()
        .includes(text)

    );

    renderLogs(filtered);

});

loadLogs();