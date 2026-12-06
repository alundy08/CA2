// My first JavaScript
console.log ("personal.js is connected!");

const form = document.getElementById("personal-form");

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorText = document.getElementById(fieldId + "Error");
    errorText.textContent = message;
    field.classList.add("invalid");
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorText = document.getElementById(fieldId + "Error");
    errorText.textContent = "";
    field.classList.remove("invalid");
}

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