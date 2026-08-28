let editingId = null;

async function loadRecords() {
    const response = await fetch("http://localhost:5000/records");
    const data = await response.json();

    const table = document.getElementById("records-body");
    table.innerHTML = "";

   data.forEach((record, index) => {
    const row = table.insertRow();

    row.insertCell(0).innerHTML = index + 1;
    row.insertCell(1).innerHTML = record.name;
    row.insertCell(2).innerHTML = record.age;
    row.insertCell(3).innerHTML = record.vaccine;
    row.insertCell(4).innerHTML = record.status;

const actionCell = row.insertCell(5);

const editButton = document.createElement("button");
editButton.innerText = "Edit";

editButton.onclick = () => editRecord(record);

actionCell.appendChild(editButton);

const deleteButton = document.createElement("button");
deleteButton.innerText = "Delete";

deleteButton.onclick = () => deleteRecord(record._id);
actionCell.appendChild(deleteButton);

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
        response = await fetch(`http://localhost:5000/records/${editingId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                age,
                vaccine,
                status
            })
        });
    } else {
        response = await fetch("http://localhost:5000/records", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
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

    alert(result.message);

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("vaccine").selectedIndex = 0;
    document.getElementById("status").selectedIndex = 0;

    editingId = null;

    loadRecords();
}

async function deleteRecord(id) {
    const response = await fetch(`http://localhost:5000/records/${id}`, {
        method: "DELETE"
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


window.onload = loadRecords;