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
