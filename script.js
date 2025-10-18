// create user class
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
}

// create Users store - Array
const Users = [
    new User("User_One", "userone@email.com"),
    new User("User_Two", "usertwo@email.com"),
    new User("User_Three", "userthree@email.com"),
];

// get reference to table body
const userTableBody = document.getElementById("userTableBody");

// function to render users in table (Arrow function)
const renderUsers = () => {
    userTableBody.innerHTML = ""; // clear existing rows
    Users.forEach((user, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><button class="deleteBtn" data-index="${index}">Delete</button></td>
        `;
    userTableBody.appendChild(row);
    });
}

// function to add user
const addUser = () => {
    // get user details
    const name = prompt("Enter user name:");
    const email = prompt("Enter user email:");

    // validate input - check if name and email are not empty
    if (!name || !email) {
        alert("Please provide user details.");
        return; 
    }

    // else create new user (constructor) and add to Users array
    Users.push(new User(name, email));
    console.log(`User "${name}" added successfully.`);
    renderUsers(); // re-render table
    alert(`User "${name}" added successfully.`);
}

// function to delete user
function deleteUser(index) {
    const user = Users[index];
    if (!user) return;

    // confirm deletion
    const confirmDelete = confirm(`Are you sure you want to delete user "${user.name}"?`);
    if (confirmDelete) {
        Users.splice(index, 1); // remove user from array
        renderUsers(); // re-render table
        alert(`User "${user.name}" deleted successfully.`);
    }
}

// add event listener to the addUserBtn
document.getElementById("addUserBtn").addEventListener("click", addUser);

// add event listener for delete buttons - inside table
userTableBody.addEventListener("click", (event) => {

    //support clicks on the button or its inner text
    const target = event.target.closest && event.target.closest(".deleteBtn")? 
    event.target.closest(".deleteBtn") : event.target; // ternery operator
    if (!target) return;

    if (target.classList && target.classList.contains("deleteBtn")) {
        const index = Number(target.getAttribute("data-index"));
        if (!Number.isNaN(index)) deleteUser(index);
    }

});

// initial page render
renderUsers();




