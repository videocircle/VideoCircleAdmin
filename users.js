import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    doc,
    updateDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// ==============================
// Global Variables
// ==============================

let allUsers = [];
let selectedUser = null;
let selectedUserId = "";

// ==============================
// Load Users
// ==============================

async function loadUsers() {

    const usersSnap = await getDocs(
        collection(db, "users")
    );

    allUsers = [];

    usersSnap.forEach((d) => {

        allUsers.push({
            id: d.id,
            ...d.data()
        });

    });

    renderUsers(allUsers);

}

// ==============================
// Render Users
// ==============================

function renderUsers(users){

    const usersList =
    document.getElementById("usersList");

    usersList.innerHTML = "";

    users.forEach((user)=>{

        usersList.innerHTML += `

<div class="card user-card">

<img
src="${user.profilePic || 'https://via.placeholder.com/60'}"
class="user-photo">

<div class="user-info">

<h3>${user.channelName || "No Name"}</h3>

<p>${user.email || ""}</p>

<p style="color:${user.isBanned ? "red":"green"}">

${user.isBanned ? "🔴 Banned":"🟢 Active"}

</p>

</div>

<button
class="view-btn"
onclick='openUserModal(${JSON.stringify(user)})'>

View

</button>

</div>

`;

    });

}

// ==============================
// Search Users
// ==============================

window.searchUsers = function(){

    const keyword =
    document
    .getElementById("searchUser")
    .value
    .toLowerCase();

    const filtered =
    allUsers.filter(user=>{

        return (

(user.channelName || "")
.toLowerCase()
.includes(keyword)

||

(user.email || "")
.toLowerCase()
.includes(keyword)

        );

    });

    renderUsers(filtered);

}
// ==============================
// User Modal
// ==============================

window.openUserModal = function(user){

    selectedUser = user;
    selectedUserId = user.id;

    document.getElementById("modalPhoto").src =
    user.profilePic || "https://via.placeholder.com/100";

    document.getElementById("modalName").innerText =
    user.channelName || "No Name";

    document.getElementById("modalEmail").innerText =
    "📧 " + (user.email || "Not Available");

    document.getElementById("modalPhone").innerText =
    "📱 " + (
        user.mobile ||
        user.phone ||
        user.phoneNumber ||
        "Not Available"
    );

    document.getElementById("modalStatus").innerHTML =
    user.isBanned
    ? "🔴 Status : Banned"
    : "🟢 Status : Active";

    document.getElementById("modalJoinDate").innerHTML =
    "📅 Joined : " + (user.createdAt || "-");

    const banBtn =
    document.getElementById("banUserBtn");

    if(user.isBanned){

        banBtn.innerText = "🟢 Unban User";

    }else{

        banBtn.innerText = "🚫 Ban User";

    }

    document
    .getElementById("userModal")
    .classList.add("show");

}

// ==============================
// Close User Modal
// ==============================

window.closeUserModal = function(){

    document
    .getElementById("userModal")
    .classList.remove("show");

}

// ==============================
// Ban Dialog
// ==============================

window.openBanDialog = function(){

    const title =
    document.getElementById("banTitle");

    const msg =
    document.getElementById("banMessage");

    const btn =
    document.getElementById("confirmBanBtn");

    if(selectedUser.isBanned){

        title.innerText = "🟢 Unban User";

        msg.innerText =
        "Allow this user to use the app again?";

        btn.innerText = "Unban User";

    }else{

        title.innerText = "🚫 Ban User";

        msg.innerText =
        "This user will not be able to login or upload videos.";

        btn.innerText = "Ban User";

    }

    document
    .getElementById("banDialog")
    .classList.add("show");

}

window.closeBanDialog = function(){

    document
    .getElementById("banDialog")
    .classList.remove("show");

}

// ==============================
// Delete Dialog
// ==============================

window.openDeleteDialog = function(){

    document
    .getElementById("deleteDialog")
    .classList.add("show");

}

window.closeDeleteDialog = function(){

    document
    .getElementById("deleteDialog")
    .classList.remove("show");

}
// ==============================
// Ban / Unban User
// ==============================

window.confirmBanUser = async function () {

    if (!selectedUserId) return;

    const btn = document.getElementById("confirmBanBtn");

    btn.disabled = true;
    btn.innerText = "Please wait...";

    try {

        await updateDoc(
            doc(db, "users", selectedUserId),
            {
                isBanned: !selectedUser.isBanned
            }
        );

        closeBanDialog();
        closeUserModal();

        loadUsers();

    } catch (e) {

        console.log(e);
        alert("Operation Failed");

    }

    btn.disabled = false;

    btn.innerText =
        selectedUser.isBanned
        ? "Unban User"
        : "Ban User";

}

// ==============================
// Delete User
// ==============================

window.confirmDeleteUser = async function(){

    if(!selectedUserId) return;

    const btn =
    document.getElementById("confirmDeleteBtn");

    btn.disabled = true;

    btn.innerText = "Deleting...";

    try{

        await deleteDoc(
            doc(db,"users",selectedUserId)
        );

        closeDeleteDialog();

        closeUserModal();

        loadUsers();

    }

    catch(e){

        console.log(e);

        alert("Delete Failed");

    }

    btn.disabled = false;

    btn.innerText = "Delete";

}

// ==============================
// Start
// ==============================

loadUsers();