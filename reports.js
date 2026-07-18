let currentReport = null;
let currentReportId = null;
import { db } from "./firebase.js";

import {
collection,
doc,
getDoc,
getDocs,
updateDoc,
deleteDoc,
orderBy,
query
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
const reportsList =
document.getElementById("reportsList");
async function loadReports(){

reportsList.innerHTML="Loading...";
const q = query(
    collection(db, "reports"),
    orderBy("createdAt", "desc")
);

const snapshot = await getDocs(q);
if(snapshot.empty){

reportsList.innerHTML = `
<h2 style="text-align:center">
No Reports Found
</h2>
`;

return;

}
reportsList.innerHTML = "";

for (const reportDoc of snapshot.docs) {

    const report = reportDoc.data();

    const ownerSnap = await getDoc(
        doc(db, "users", report.ownerId)
    );

    const videoSnap = await getDoc(
        doc(db, "videos", report.videoId)
    );

    let ownerName = "Unknown";

    if (ownerSnap.exists()) {
        ownerName =
            ownerSnap.data().channelName;
    }

    let videoTitle = "Unknown";

    if (videoSnap.exists()) {
        videoTitle =
            videoSnap.data().title;
    }

    reportsList.innerHTML += `

    <div class="report-card">

        <h3>
            🚩 ${report.reason}
        </h3>

        <p><b>Video:</b> ${videoTitle}</p>

        <p><b>Owner:</b> ${ownerName}</p>

        <p><b>Status:</b> ${report.status}</p>

        <button
class="view-btn"
onclick="openReport('${reportDoc.id}')">

View

</button>

    </div>

    `;

}

}
window.closeReportModal = function(){

document
.getElementById("reportModal")
.classList.remove("show");

}
window.openReportModal = function(){

document
.getElementById("reportModal")
.classList.add("show");

}
window.openReport = async function(reportId){

const reportSnap = await getDoc(
doc(db,"reports",reportId)
);

if(!reportSnap.exists()) return;
currentReportId = reportId;
currentReport = reportSnap.data();

const videoSnap = await getDoc(
    doc(db,"videos",currentReport.videoId)
);
const hideBtn = document.getElementById("hideVideoBtn");

if(videoSnap.exists()){

    const videoData = videoSnap.data();

    if(videoData.isHidden){

        hideBtn.innerText = "👁 Unhide Video";

    }else{

        hideBtn.innerText = "👁 Hide Video";

    }

}
let videoTitle = "Unknown";

if(videoSnap.exists()){
    videoTitle = videoSnap.data().title;
}
const ownerSnap = await getDoc(
    doc(db,"users",currentReport.ownerId)
);

let ownerName = "Unknown";

if(ownerSnap.exists()){
    ownerName = ownerSnap.data().channelName;
}
const reporterSnap = await getDoc(
    doc(db,"users",currentReport.reporterId)
);

let reporterName = "Unknown";

if(reporterSnap.exists()){
    reporterName =
        reporterSnap.data().channelName;
}
document.getElementById("modalVideo").innerText =
videoTitle;

document.getElementById("modalOwner").innerText =
ownerName;

document.getElementById("modalReporter").innerText =
reporterName;

document.getElementById("modalReason").innerText =
currentReport.reason;

document.getElementById("modalStatus").innerText =
currentReport.status;

document
.getElementById("reportModal")
.classList.add("show");

}
window.toggleHideVideo = async function(){

    const videoRef = doc(
        db,
        "videos",
        currentReport.videoId
    );

    const videoSnap = await getDoc(videoRef);

    if(!videoSnap.exists()) return;

    const hidden = videoSnap.data().isHidden || false;

    await updateDoc(videoRef,{
        isHidden: !hidden
    });

    const hideBtn =
        document.getElementById("hideVideoBtn");

    if(hidden){

        hideBtn.innerText = "👁 Hide Video";

        alert("✅ Video Unhidden");

    }else{

        hideBtn.innerText = "👁 Unhide Video";

        alert("✅ Video Hidden");

    }

}
window.resolveReport = async function(){

    if(!currentReportId) return;

    await updateDoc(
        doc(db,"reports",currentReportId),
        {
            status:"Resolved"
        }
    );

    currentReport.status = "Resolved";

    document.getElementById("modalStatus").innerText =
        "Resolved";

    alert("✅ Report Resolved");

    loadReports();

}
window.deleteReport = async function(){

    if(!currentReportId) return;

    const ok = confirm(
        "Delete this report?"
    );

    if(!ok) return;

    await deleteDoc(
        doc(db,"reports",currentReportId)
    );

    closeReportModal();

    loadReports();

    alert("🗑 Report Deleted");

}
loadReports();