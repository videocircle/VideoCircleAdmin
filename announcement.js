import { db } from "./firebase.js";
import { logActivity } from "./activityLogger.js";
import {
collection,
doc,
addDoc,
deleteDoc,
getDocs,
query,
orderBy,
serverTimestamp
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
window.sendAnnouncement = async function(){

    const title =
    document.getElementById("title").value.trim();

    const message =
    document.getElementById("message").value.trim();

    if(title === "" || message === ""){

        alert("Please fill all fields");

        return;

    }

    try{

        await addDoc(
            collection(db,"announcements"),
            {

                title:title,

                message:message,

                createdAt:serverTimestamp(),

                createdBy:
                localStorage.getItem("uid") || "Admin"

            }
        );
await logActivity(
    "Announcement Sent",
    title
);
        alert("✅ Announcement Sent");

        document.getElementById("title").value="";

        document.getElementById("message").value="";

    }

    catch(error){

        console.error(error);

        alert("Failed to send announcement");

    }

}
const announcementList =
document.getElementById("announcementList");
async function loadAnnouncements(){

    announcementList.innerHTML = "Loading...";

    const q = query(
        collection(db,"announcements"),
        orderBy("createdAt","desc")
    );

    const snapshot = await getDocs(q);

    if(snapshot.empty){

        announcementList.innerHTML =
        "<h3>No Announcements</h3>";

        return;

    }

    announcementList.innerHTML = "";

    snapshot.forEach(doc=>{

        const data = doc.data();

        announcementList.innerHTML += `

        <div class="card">

<h3>
📢 ${data.title}
</h3>

<p>
${data.message}
</p>

<button
class="deleteBtn"
onclick="deleteAnnouncement('${doc.id}')">

🗑 Delete

</button>

</div>

        `;

    });

}
window.deleteAnnouncement = async function(id){

    const ok = confirm(
        "Delete this announcement?"
    );

    if(!ok) return;

    await deleteDoc(
        doc(db,"announcements",id)
    );

    alert("🗑 Announcement Deleted");

    loadAnnouncements();

}
loadAnnouncements();