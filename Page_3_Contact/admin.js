import { auth, db } from "./firebase-config.js";
import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
import {
    collection,
    getDocs,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");
const loginButton = document.getElementById("loginButton");
const logoutButton = document.getElementById("logoutButton");
const loginError = document.getElementById("loginError");
const tableBody = document.getElementById("tableBody");
const aptable = document.getElementById("aptable");
const loadingText = document.getElementById("loadingText");
const emptyText = document.getElementById("emptyText");

loginButton.addEventListener("click", loginAdmin);
logoutButton.addEventListener("click", logoutAdmin);

async function loginAdmin() {
    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value.trim();

    loginError.textContent = "";

    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        loginError.textContent = "Invalid email or password";
    }
}

async function logoutAdmin() {
    await signOut(auth);
}

onAuthStateChanged(auth, function (user) {
    if (user) {
        loginSection.style.display = "none";
        dashboardSection.style.display = "block";
        loadApplications();
    } else {
        loginSection.style.display = "block";
        dashboardSection.style.display = "none";
    }
});

async function loadApplications() {
    tableBody.innerHTML = "";
    loadingText.style.display = "block";
    aptable.style.display = "none";
    emptyText.style.display = "none";

    try {
        const q = query(
            collection(db, "applications"),
            orderBy("submittedAt", "desc")
        );

        const snapshot = await getDocs(q);

        loadingText.style.display = "none";

        if (snapshot.empty) {
            emptyText.style.display = "block";
            return;
        }

        let count = 1;

        snapshot.forEach(function (doc) {
            const data = doc.data();

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${count}</td>
                <td>${data.name || ""}</td>
                <td>${data.email || ""}</td>
                <td>${data.phonenumber || ""}</td>
                <td>${data.position || ""}</td>
                <td>${data.experience || 0}</td>
                <td>${data.whyshould || ""}</td>
                <td>${
                    data.submittedAt && data.submittedAt.toDate
                        ? data.submittedAt.toDate().toLocaleString()
                        : ""
                }</td>
            `;

            tableBody.appendChild(row);
            count++;
        });

        aptable.style.display = "table";
    } catch (error) {
        loadingText.textContent = "Failed to load applications.";
    }
}