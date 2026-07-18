import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    getDoc,
    deleteDoc,
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// ===============================
// Global Variables
// ===============================

let allVideos = [];
let selectedVideoId = "";
let selectedVideo = null;
// ===============================
// Load Videos
// ===============================

async function loadVideos() {

    const snap = await getDocs(
        collection(db, "videos")
    );

    allVideos = [];

    snap.forEach((d) => {

        allVideos.push({
            id: d.id,
            ...d.data()
        });

    });

    renderVideoList(allVideos);

}
// ===============================
// Render Video Cards
// ===============================

function renderVideoList(videos) {

    const list =
        document.getElementById("videosList");

    list.innerHTML = "";

    videos.forEach((video) => {

        list.innerHTML += `

<div class="card video-card">

    <video
        class="video-thumb"
        src="${video.videoUrl || ""}"
        muted>
    </video>

    <div class="video-info">

        <h3>${video.title || "No Title"}</h3>

        <p>❤️ ${video.likes || 0}</p>

        <p>👁 ${video.views || 0}</p>

    </div>

    <button
        class="view-btn"
        onclick='openVideoModal(${JSON.stringify(video)})'>

        View

    </button>

</div>

`;

    });

}
// ===============================
// Search Videos
// ===============================

window.searchVideos = function () {

    const keyword = document
        .getElementById("searchVideo")
        .value
        .toLowerCase();

    const filtered = allVideos.filter(video => {

        const title =
            (video.title || "").toLowerCase();

        return title.includes(keyword);

    });

    renderVideoList(filtered);

};

// ===============================
// Close Video Modal
// ===============================

window.closeVideoModal = function () {

    document
        .getElementById("videoModal")
        .classList.remove("show");

};

// ===============================
// Open Delete Dialog
// ===============================

window.openDeleteDialog = function () {

    document
        .getElementById("deleteVideoDialog")
        .classList.add("show");

};

// ===============================
// Close Delete Dialog
// ===============================

window.closeDeleteDialog = function () {

    document
        .getElementById("deleteVideoDialog")
        .classList.remove("show");

};

// ===============================
// Delete Video
// ===============================

window.confirmDeleteVideo = async function () {

    try {

        await deleteDoc(
            doc(db, "videos", selectedVideoId)
        );

        closeDeleteDialog();

        closeVideoModal();

        loadVideos();

    }

    catch (e) {

        console.log(e);

        alert("Delete Failed");

    }

};

// ===============================
// Start App
// ===============================
// ===============================
// Open Video Modal
// ===============================

window.openVideoModal = async function (video) {
selectedVideo = video;
  const hideBtn =
document.getElementById("hideVideoBtn");

if(video.isHidden){

    hideBtn.innerHTML = "🙈 Unhide Video";

}else{

    hideBtn.innerHTML = "👁 Hide Video";

}
    selectedVideoId = video.id;

    document.getElementById("modalVideo").src =
        video.videoUrl || "";

    document.getElementById("modalTitle").innerText =
        video.title || "No Title";

    document.getElementById("modalDescription").innerText =
        video.description || "No Description";

    document.getElementById("modalLikes").innerText =
        "❤️ Likes : " + (video.likes || 0);

    document.getElementById("modalViews").innerText =
        "👁 Views : " + (video.views || 0);

    document.getElementById("creatorPic").src = "";
    document.getElementById("creatorChannel").innerText = "Loading...";
    document.getElementById("creatorEmail").innerText = "";
    document.getElementById("creatorMobile").innerText = "";
    document.getElementById("creatorId").innerText = "";

    try {

        if (video.userId) {

            const userSnap = await getDoc(
                doc(db, "users", video.userId)
            );

            if (userSnap.exists()) {

                const user = userSnap.data();

                document.getElementById("creatorPic").src =
                    user.profilePic || "";

                document.getElementById("creatorChannel").innerText =
                    user.channelName || "-";

                document.getElementById("creatorEmail").innerText =
                    user.email || "-";

                document.getElementById("creatorMobile").innerText =
                    user.mobile || "-";

                document.getElementById("creatorId").innerText =
                    video.userId;

            }

        }

    } catch (e) {

        console.log(e);

    }

    document
        .getElementById("videoModal")
        .classList.add("show");

};
// ===============================
// Hide Dialog
// ===============================

window.openHideDialog = function(){

    const title =
    document.getElementById("hideTitle");

    const msg =
    document.getElementById("hideMessage");

    const btn =
    document.getElementById("confirmHideBtn");

    if(selectedVideo.isHidden){

        title.innerHTML = "🙈 Unhide Video";

        msg.innerHTML =
        "Show this video again?";

        btn.innerHTML =
        "Unhide Video";

    }else{

        title.innerHTML =
        "👁 Hide Video";

        msg.innerHTML =
        "Hide this video from users?";

        btn.innerHTML =
        "Hide Video";

    }

    document
    .getElementById("hideDialog")
    .classList.add("show");

}

window.closeHideDialog = function(){

    document
    .getElementById("hideDialog")
    .classList.remove("show");

}

// ===============================
// Hide / Unhide
// ===============================

window.confirmHideVideo = async function(){

    try{

        await updateDoc(

            doc(db,"videos",selectedVideoId),

            {

                isHidden:
                !selectedVideo.isHidden

            }

        );

        closeHideDialog();

        closeVideoModal();

        loadVideos();

    }

    catch(e){

        console.log(e);

        alert("Operation Failed");

    }

}
loadVideos();