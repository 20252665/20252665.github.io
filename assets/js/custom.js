// Lab 11 - Contact Form

const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");
const fields = form.querySelectorAll("input");

function validateForm() {
    let valid = true;

    fields.forEach(function (field) {
        let value = field.value.trim();
        let correct = value !== "";

        if (field.id === "firstName" || field.id === "lastName") {
            correct = /^[\p{L}]+$/u.test(value);
        }

        if (field.id === "email") {
            correct = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        }

        if (field.id === "phone") {
            correct = /^\+370 6\d{2} \d{5}$/.test(value);
        }

        if (field.type === "number") {
            correct = value !== "" &&
                Number.isInteger(Number(value)) &&
                Number(value) >= 1 && Number(value) <= 10;
        }

        field.style.borderColor = value === "" ? "" :
            correct ? "green" : "red";

        if (!correct) {
            valid = false;
        }
    });

    submitBtn.disabled = !valid;
}

// Automatic phone number formatting

document.getElementById("phone").addEventListener("input", function () {
    let digits = this.value.replace(/\D/g, "");

    if (digits.startsWith("370")) {
        digits = digits.slice(3);
    }

    digits = digits.slice(0, 8);

    if (digits.length === 0) {
        this.value = "";
    } else {
        this.value = "+370 " + digits.slice(0, 3);

        if (digits.length > 3) {
            this.value += " " + digits.slice(3);
        }
    }
});

form.addEventListener("input", validateForm);

// Submit form

form.addEventListener("submit", function (event) {
    event.preventDefault();

    validateForm();

    if (submitBtn.disabled) {
        return;
    }

    const data = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        rating1: Number(document.getElementById("rating1").value),
        rating2: Number(document.getElementById("rating2").value),
        rating3: Number(document.getElementById("rating3").value)
    };

    console.log(data);

    const result = document.getElementById("formResult");

    result.textContent =
        "First name: " + data.firstName + "\n" +
        "Last name: " + data.lastName + "\n" +
        "Email: " + data.email + "\n" +
        "Phone number: " + data.phone + "\n" +
        "Address: " + data.address + "\n" +
        "Website design: " + data.rating1 + "\n" +
        "Website usability: " + data.rating2 + "\n" +
        "Overall experience: " + data.rating3;

    result.style.whiteSpace = "pre-line";

    const average = (data.rating1 + data.rating2 + data.rating3) / 3;

    document.getElementById("averageResult").textContent =
        data.firstName + " " + data.lastName + ": " +
        average.toFixed(2);
});

// Clear form

clearBtn.addEventListener("click", function () {
    form.reset();

    document.getElementById("formResult").textContent = "";
    document.getElementById("averageResult").textContent = "";

    fields.forEach(function (field) {
        field.style.borderColor = "";
    });

    submitBtn.disabled = true;
});

validateForm();

// Lab 12 - Skill Progress Module

const skills = [
    { name: "Machine Learning", status: "Planned", xp: 80 },
    { name: "Deep Learning", status: "Planned", xp: 70 },
    { name: "Python", status: "In Progress", xp: 60 },
    { name: "MATLAB", status: "In Progress", xp: 50 },
    { name: "HTML", status: "Completed", xp: 50 },
    { name: "CSS", status: "Completed", xp: 50 }
];

// Load saved skill statuses

function loadSkills() {
    const saved = localStorage.getItem("skillStatuses");

    if (saved) {
        const statuses = JSON.parse(saved);

        skills.forEach(function (skill, index) {
            skill.status = statuses[index] || skill.status;
        });
    }
}

// Save skill statuses

function saveSkills() {
    localStorage.setItem("skillStatuses",
        JSON.stringify(skills.map(skill => skill.status)));
}

// Generate skill cards

function renderSkills() {
    document.getElementById("plannedSkills").innerHTML = "";
    document.getElementById("progressSkills").innerHTML = "";
    document.getElementById("finishedSkills").innerHTML = "";

    skills.forEach(function (skill, index) {
        const card = document.createElement("div");
        card.className = "skill-card";

        card.innerHTML = `
            <h5>${skill.name}</h5>
            <p>${skill.xp} XP</p>
            <select class="form-select mt-2"
                onchange="changeStatus(${index}, this.value)">
                <option value="Planned">Planned</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
            </select>
        `;

        card.querySelector("select").value = skill.status;

        if (skill.status === "Planned") {
            document.getElementById("plannedSkills").appendChild(card);
        } else if (skill.status === "In Progress") {
            document.getElementById("progressSkills").appendChild(card);
        } else {
            document.getElementById("finishedSkills").appendChild(card);
        }
    });
}

// Change skill status

function changeStatus(index, status) {
    skills[index].status = status;
    saveSkills();
    renderSkills();
    updateProgress();
}

// Calculate XP, level, rank and statistics

function updateProgress() {
    let xp = 0;
    let completed = 0;

    skills.forEach(function (skill) {
        if (skill.status === "Completed") {
            xp += skill.xp;
            completed++;
        }
    });

    let level;
    let rank;
    let progress;

    if (xp >= 300) {
        level = 4;
        rank = "Professional";
        progress = 100;
    } else if (xp >= 150) {
        level = 3;
        rank = "Specialist";
        progress = (xp - 150) / 150 * 100;
    } else if (xp >= 50) {
        level = 2;
        rank = "Trainee";
        progress = (xp - 50) / 100 * 100;
    } else {
        level = 1;
        rank = "Beginner";
        progress = xp / 50 * 100;
    }

    document.getElementById("totalXP").textContent =
        "Total XP: " + xp + " XP";

    document.getElementById("currentLevel").textContent =
        "Level: " + level;

    document.getElementById("currentRank").textContent =
        "Rank: " + rank;

    document.getElementById("xpFill").style.width =
        progress + "%";

    document.getElementById("xpFill").textContent =
        Math.round(progress) + "%";

    document.getElementById("totalSkills").textContent =
        "Total Skills: " + skills.length;

    document.getElementById("completedSkills").textContent =
        "Completed Skills: " + completed;

    document.getElementById("completionRate").textContent =
        "Completion Rate: " +
        Math.round(completed / skills.length * 100) + "%";
}

loadSkills();
renderSkills();
updateProgress();