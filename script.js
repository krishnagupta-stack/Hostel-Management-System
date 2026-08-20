let students = JSON.parse(localStorage.getItem("students")) || [];


// ================= REGISTER =================

function register() {

    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    if (!name || !email || !password) {
        document.getElementById("registerMessage").innerText =
            "Please fill all fields";
        return;
    }

    const user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    document.getElementById("registerMessage").innerText =
        "Registration successful!";

    setTimeout(() => {
        showLogin();
    }, 1000);
}


// ================= LOGIN =================

function login() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        document.getElementById("loginMessage").innerText =
            "Please register first";
        return;
    }

    if (email === user.email && password === user.password) {

        document.getElementById("loginPage")
            .classList.add("hidden");

        document.getElementById("dashboard")
            .classList.remove("hidden");

        displayStudents();

    } else {

        document.getElementById("loginMessage").innerText =
            "Invalid email or password";
    }
}


// ================= LOGOUT =================

function logout() {

    document.getElementById("dashboard")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.remove("hidden");
}


// ================= PAGE SWITCH =================

function showRegister() {

    document.getElementById("loginPage")
        .classList.add("hidden");

    document.getElementById("registerPage")
        .classList.remove("hidden");
}


function showLogin() {

    document.getElementById("registerPage")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.remove("hidden");
}


// ================= ADD STUDENT =================

function addStudent() {

    const name = document.getElementById("studentName").value;
    const roll = document.getElementById("studentRoll").value;
    const course = document.getElementById("studentCourse").value;
    const room = document.getElementById("studentRoom").value;
    const fee = Number(document.getElementById("studentFee").value);

    if (!name || !roll || !course || !room || !fee) {
        alert("Please fill all fields");
        return;
    }

    const student = {
        id: Date.now(),
        name: name,
        roll: roll,
        course: course,
        room: room,
        fee: fee
    };

    students.push(student);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    clearForm();
    displayStudents();
}


// ================= DISPLAY STUDENTS =================

function displayStudents() {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    let totalFee = 0;

    students.forEach(student => {

        totalFee += student.fee;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.course}</td>
            <td>${student.room}</td>
            <td>₹${student.fee}</td>
            <td>
                <button 
                    class="delete-btn"
                    onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);
    });

    document.getElementById("totalStudents").innerText =
        students.length;

    document.getElementById("allocatedRooms").innerText =
        students.length;

    document.getElementById("totalFees").innerText =
        "₹" + totalFee;

    document.getElementById("availableRooms").innerText =
        20 - students.length;
}


// ================= DELETE =================

function deleteStudent(id) {

    students = students.filter(student => student.id !== id);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();
}


// ================= CLEAR FORM =================

function clearForm() {

    document.getElementById("studentName").value = "";
    document.getElementById("studentRoll").value = "";
    document.getElementById("studentCourse").value = "";
    document.getElementById("studentRoom").value = "";
    document.getElementById("studentFee").value = "";
}