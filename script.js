let courses = [];

document.getElementById("addBtn").addEventListener("click", addCourse);
document.getElementById("clearAllBtn").addEventListener("click", clearAll);

function getGPA(points) {
    if (points >= 95) return 4.0;
    if (points >= 90) return 3.67;
    if (points >= 85) return 3.33;
    if (points >= 80) return 3.0;
    if (points >= 75) return 2.67;
    if (points >= 70) return 2.33;
    if (points >= 65) return 2.0;
    if (points >= 60) return 1.67;
    if (points >= 55) return 1.33;
    if (points >= 50) return 1.0;
    return 0;
}

function addCourse() {
    let name = document.getElementById("courseName").value.trim();
    let pointsInput = document.getElementById("coursePoints").value;
    let creditsInput = document.getElementById("courseCredits").value;

    let points = Number(pointsInput);
    let credits = Number(creditsInput);

    if (!name || pointsInput === "" || isNaN(points) || creditsInput === "" || isNaN(credits)) {
        alert("Заполните все поля!");
        return;
    }

    if (points > 100) {
        alert("Максимальный балл — 100!");
        return;
    }

    let course = { 
        name, 
        points, 
        credits, 
        gpa: getGPA(points) 
    };

    courses.push(course);

    renderTable();
    updateStats();
}

function deleteCourse(index) {
    courses.splice(index, 1);
    renderTable();
    updateStats();
}

function clearAll() {
    courses = [];
    renderTable();
    updateStats();
}

function renderTable() {
    let body = document.getElementById("coursesBody");
    body.innerHTML = "";

    courses.forEach((c, i) => {
        body.innerHTML += `
            <tr>
                <td>${c.name}</td>
                <td>${c.points}</td>
                <td>${c.credits}</td>
                <td>${c.gpa.toFixed(2)}</td>
                <td><button class="delete-btn" onclick="deleteCourse(${i})">🗑</button></td>
            </tr>
        `;
    });
}

function updateStats() {
    let totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
    let totalWeighted = courses.reduce((sum, c) => sum + c.credits * c.gpa, 0);

    let gpa = totalCredits ? (totalWeighted / totalCredits).toFixed(2) : "0.00";

    document.getElementById("gpaValue").innerText = gpa;
    document.getElementById("totalCredits").innerText = totalCredits;
    document.getElementById("totalCourses").innerText = courses.length;
}
