// My first JavaScript
console.log ("personal.js is connected!");

const form = document.getElementById("personal-form");
let submittedOnce = false;

//Validate first name
function validateFirstName() {
    const value = document.getElementById("firstName").value.trim();

    if (value === "") {
        showError("firstName", "Enter your first name.");
        return false;
    }

    clearError("firstName");
    return true;
}  

//Validate last name
function validateSurname() {
    const value = document.getElementById("surname").value.trim();

    if (value === "") {
        showError("surname", "Enter your surname.");
        return false;
    }

    clearError("surname");
    return true;
}  

//Validate email
function validateEmail() {
    const value = document.getElementById("email").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        showError("email", "Enter your email address.");
        return false;
    }

    if (!emailPattern.test(value)) {
        showError("email", "Enter a valid email like name@example.com.");
        return false;
    }

    clearError("email");
    return true;
}  

//Validate phone number
function validatePhoneNumber() {
    const phone = document.getElementById("phone").value.replace(/[\s-]/g, ""); // Remove spaces and dashes

    if (phone === "") {
        showError("phone", "Enter your phone number.");
        return false;
    }

    if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
        showError("phone", "Enter a valid phone number starting with + and your country code.");
        return false;
    }

    clearError("phone");
    return true;
}  

//Calculate the attendee's age
function calculateAge(dateText) {
    const parts = dateText.split("-");
    const today = new Date();
    let age = today.getFullYear() - parts[0];
    const birthday = new Date(today.getFullYear(), parts[1] - 1, parts[2]);

    if (today < birthday) {
        age = age - 1;
    }

    return age;
}

//Validate date of birth
function validateDateOfBirth() {
    const value = document.getElementById("dob").value;

    if (value === "") {
        showError("dob", "Enter your date of birth.");
        return false;
    }

    if (calculateAge(value) < 18) {
        showError("dob", "You must be at least 18 years old to register.");
        return false;
    }

    clearError("dob");
    return true;
}

//Validate personal website
function validateWebsite() {
    const value = document.getElementById("website").value.trim();
    const urlPattern = /^https?:\/\/[^\s.]+\.[^\s]{2,}$/;

    if (value === "") {
        clearError("website");
        return true;
    }

    if (!urlPattern.test(value)) {
        showError("website", "Start the address with https://");
        return false;
    }

    clearError("website");
    return true;
}

//Validate nationality
function validateNationality() {
    const value = document.getElementById("nationality").value;

    if (value === "") {
        showError("nationality", "Select your nationality.");
        return false;
    }

    clearError("nationality");
    return true;
}

//Validate the entire form
function validateForm() {
    let isValid = true;

    if (!validateFirstName()) isValid = false;
    if (!validateSurname()) isValid = false;
    if (!validateEmail()) isValid = false;
    if (!validatePhoneNumber()) isValid = false;
    if (!validateDateOfBirth()) isValid = false;
    if (!validateWebsite()) isValid = false;
    if (!validateNationality()) isValid = false;

    return isValid;
}

//Validate when Continue button is pressed
form.addEventListener("submit", function(event) {
    submittedOnce = true;

    if (!validateForm()) {
        event.preventDefault();
    } else {
        sessionStorage.setItem("firstName", document.getElementById("firstName").value);
        sessionStorage.setItem("surname", document.getElementById("surname").value);
        sessionStorage.setItem("email", document.getElementById("email").value);
        sessionStorage.setItem("telephone", document.getElementById("phone").value);
        sessionStorage.setItem("dateOfBirth", document.getElementById("dob").value);
        sessionStorage.setItem("website", document.getElementById("website").value);
        sessionStorage.setItem("nationality", document.getElementById("nationality").value);
    }
});

//Revalidate after the first submission
function revalidate() {
    if (submittedOnce) {
        validateForm();
    }
}


form.addEventListener("input", revalidate);
form.addEventListener("change", revalidate);