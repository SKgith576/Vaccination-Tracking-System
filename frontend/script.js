const API_URL = "https://vaccination-backend-ccqg.onrender.com";
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));

if (!token || !user) {
    window.location.href = "login.html";
}
let editingId = null;
let allRecords = [];

async function loadRecords() {
    const response = await fetch(`${API_URL}/records`, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        alert("Your session has expired. Please login again.");

        window.location.href = "login.html";
        return;
    }

    if (!response.ok) {
        alert("Unable to load records.");
        return;
    }

    const data = await response.json();

    allRecords = data;
    updateDashboard();
    displayRecords(allRecords);
}


function displayRecords(records) {
    const table = document.getElementById("records-body");
    table.innerHTML = "";

    records.forEach((record, index) => {
        const row = table.insertRow();

        row.insertCell(0).innerHTML = index + 1;
        row.insertCell(1).innerHTML = record.name;
        row.insertCell(2).innerHTML = record.age;
        row.insertCell(3).innerHTML = record.vaccine;
        row.insertCell(4).innerHTML = record.status;

       if (user.role === "admin") {
    const actionCell = row.insertCell(5);

    const editButton = document.createElement("button");
    editButton.innerText = "Edit";

    editButton.onclick = () => editRecord(record);

    actionCell.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";

    deleteButton.onclick = () => deleteRecord(record._id);

    actionCell.appendChild(deleteButton);
}
    });
}


async function addRecord() {
    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const vaccine = document.getElementById("vaccine").value;
    const status = document.getElementById("status").value;

    if (!name || !age || !vaccine) {
        alert("Please fill all fields");
        return;
    }

    let response;

    if (editingId) {
        response = await fetch(`${API_URL}/records/${editingId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                name,
                age,
                vaccine,
                status
            })
        });
    } else {
        response = await fetch(`${API_URL}/records`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                name,
                age,
                vaccine,
                status
            })
        });
    }

    const result = await response.json();

    if (!response.ok) {
        alert("Error: " + result.message);
        return;
    }

    alert(result.message);

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("vaccine").selectedIndex = 0;
    document.getElementById("status").selectedIndex = 0;

    editingId = null;

    loadRecords();
}


async function deleteRecord(id) {
    const response = await fetch(`${API_URL}/records/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    const result = await response.json();

    alert(result.message);

    loadRecords();
}


function editRecord(record) {
    editingId = record._id;

    document.getElementById("name").value = record.name;
    document.getElementById("age").value = record.age;
    document.getElementById("vaccine").value = record.vaccine;
    document.getElementById("status").value = record.status;

    document.getElementById("register").scrollIntoView({
        behavior: "smooth"
    });
}


function filterRecords() {
    const search = document.getElementById("search").value.toLowerCase();
    const vaccine = document.getElementById("vaccineFilter").value;
    const status = document.getElementById("statusFilter").value;

    const filteredRecords = allRecords.filter(record => {

        const matchesName =
            record.name.toLowerCase().includes(search);

        const matchesVaccine =
            vaccine === "" || record.vaccine === vaccine;

        const matchesStatus =
            status === "" || record.status === status;

        return matchesName && matchesVaccine && matchesStatus;
    });

    displayRecords(filteredRecords);
}
function updateDashboard() {
    const total = allRecords.length;

    const completed = allRecords.filter(
        record => record.status === "Completed"
    ).length;

    const pending = allRecords.filter(
        record => record.status === "Pending"
    ).length;

    document.getElementById("totalRecords").innerText = total;
    document.getElementById("completedRecords").innerText = completed;
    document.getElementById("pendingRecords").innerText = pending;
}

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "login.html";
    });
}

window.onload = function () {

    if (user.role !== "admin") {
        document.getElementById("register").style.display = "none";
        document.getElementById("action-header").style.display = "none";
    }

    document.getElementById("profileName").innerText = user.name;
    document.getElementById("profileEmail").innerText = user.email;

    document.getElementById("profileRole").innerText =
        user.role === "admin" ? "Administrator" : "User";

    loadRecords();
};