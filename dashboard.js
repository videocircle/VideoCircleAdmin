import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    query,
    where
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

window.logoutAdmin = function(){

    location.href = "admin-login.html";

};

// =============================
// Dashboard Data
// =============================

async function loadDashboard(){

    // Total Users
    const usersSnap = await getDocs(
        collection(db,"users")
    );

    document.getElementById("totalUsers").innerText =
    usersSnap.size;

    // Total Videos
    const videosSnap = await getDocs(
        collection(db,"videos")
    );

    document.getElementById("totalVideos").innerText =
    videosSnap.size;

    // Total Views
    let totalViews = 0;

    // Total Likes
    let totalLikes = 0;

    // Total Comments
    let totalComments = 0;

    videosSnap.forEach(doc=>{

        const video = doc.data();

        totalViews += Number(video.views || 0);

        totalLikes += Number(video.likes || 0);

    });

    document.getElementById("totalViews").innerText =
totalViews;

document.getElementById("totalLikes").innerText =
totalLikes;

// Total Comments
const commentsSnap = await getDocs(
    collection(db, "comments")
);

document.getElementById("totalComments").innerText =
commentsSnap.size;

    // Pending Reports

    const reportsQuery = query(
        collection(db,"reports"),
        where("status","==","Pending")
    );

    const reportsSnap =
    await getDocs(reportsQuery);

    document.getElementById("pendingReports").innerText =
    reportsSnap.size;

}

// =============================
// Navigation
// =============================

window.openUsersPage = function(){

    location.href="users.html";

}

window.openVideosPage = function(){

    location.href="videos.html";

}

window.openreportsPage = function(){

    location.href="reports.html";

}

window.openannouncementPage = function(){

    location.href="announcement.html";

}

window.openactivityLogsPage = function(){

    location.href="activityLogs.html";

}

// =============================
// Coming Soon Pages
// =============================

window.opensettingsPage = function(){

    alert("⚙️ Settings Page Coming Soon");

}

window.openAnalyticsPage = function(){

    alert("📈 Analytics Coming Soon");

}

window.openNotificationsPage = function(){

    alert("🔔 Notifications Coming Soon");

}

window.openHiddenVideosPage = function(){

    alert("🚫 Hidden Videos Coming Soon");

}

// =============================
window.opensettingsPage = function(){

    location.href = "settings.html";

}
loadDashboard();