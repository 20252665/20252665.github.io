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