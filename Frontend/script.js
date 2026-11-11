

// GET ALL STUDENTS

async function getStudents() {
    try {
        const response = await fetch("/getStudents");

        const data = await response.json();

        displayStudents(data.students);

    } catch (error) {
        console.log(error);
        alert("Unable to connect server");
    }
}


// DISPLAY STUDENTS

function displayStudents(students) {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </td>
        `;

        // EDIT BUTTON

        row.querySelector(".edit-btn").addEventListener("click", () => {
            editStudent(
                student.id,
                student.name,
                student.age,
                student.course
            );
        });

        // DELETE BUTTON

        row.querySelector(".delete-btn").addEventListener("click", () => {
            deleteStudent(student.id);
        });

        table.appendChild(row);

    });
}


// ADD OR UPDATE STUDENTS

async function saveStudent() {

    const id = document.getElementById("studentId").value;

    const name = document.getElementById("name").value;

    const age = document.getElementById("age").value;

    const course = document.getElementById("course").value;


    // VALIDATION

    if (name === "" || age === "" || course === "") {

        alert("Please fill all fields");

        return;
    }


    const studentData = {
        name: name,
        age: Number(age),
        course: course
    };


    try {

        let response;

        // UPDATE STUDENT

        if (id !== "") {

            response = await fetch(`/updateStudent/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(studentData)

            });

        }

        // ADD STUDENT

        else {

            response = await fetch("/addStudent", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(studentData)

            });

        }


        const data = await response.json();

        alert(data.message);

        clearForm();

        getStudents();

    }

    catch (error) {

        console.log(error);

        alert("Something went wrong");

    }

}


// CLEAR FORM

function clearForm() {

    document.getElementById("studentId").value = "";

    document.getElementById("name").value = "";

    document.getElementById("age").value = "";

    document.getElementById("course").value = "";

    document.getElementById("saveBtn").innerHTML = "Add Student";

}


// EDIT STUDENT

function editStudent(id, name, age, course) {

    document.getElementById("studentId").value = id;

    document.getElementById("name").value = name;

    document.getElementById("age").value = age;

    document.getElementById("course").value = course;

    document.getElementById("saveBtn").innerHTML = "Update Student";

}


// DELETE STUDENT

async function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`/deleteStudent/${id}`, {

            method: "DELETE"

        });

        const data = await response.json();

        alert(data.message);

        getStudents();

    }

    catch (error) {

        console.log(error);

        alert("Unable to delete student");

    }

}


// BUTTON EVENTS

document.getElementById("saveBtn")
    .addEventListener("click", saveStudent);

document.getElementById("clearBtn")
    .addEventListener("click", clearForm);

document.getElementById("refreshBtn")
    .addEventListener("click", getStudents);


// LOAD STUDENTS WHEN PAGE OPENS

getStudents();