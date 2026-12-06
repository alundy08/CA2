// Additional Requirements Form

//Get the form
const form = document.getElementById("additional-form");

let submittedOnce = false;

//Validate passport number
function validatePassport() {
    const value = document.getElementById("passport").value.trim();

    if (value === "") {
        showError("passport", "Enter your passport number.");
        return false;
    } 

    if (!/^[A-Za-z0-9]{6,20}$/.test(value)) {
        showError("passport", "Enter a passport number containing 6 to 20 letters or numbers.");
        return false;
    }

    clearError("passport");
    return true;
}

//Validate dietary requirements
function validateDietary() {
    const value = document.getElementById("dietary").value;

    if (value === "") {
        showError("dietary", "Select your dietary requirements.");
        return false;
    }

    clearError("dietary");
    return true;
}

//Validate other dietary requirements
function validateOtherDietary() {
    const dietaryValue = document.getElementById("dietary").value;
    const other = document.getElementById("otherDietary").value.trim();

    if (dietaryValue === "other" && other === "") {
        showError("otherDietary", "Please specify your dietary requirements.");
        return false;
    }
    clearError("otherDietary");
    return true;
}

//Validate all form fields
function validateForm() {
    let isValid = true;

    if (!validatePassport()) {
        isValid = false;
    }

    if (!validateDietary()) {
        isValid = false;
    }

    if (!validateOtherDietary()) {
        isValid = false;
    }

    return isValid;
}

//Validate the form when Continue is pressed
form.addEventListener("submit", function (event) {
    submittedOnce = true;

    if (!validateForm()) {
        event.preventDefault();
    }
});

//Revalidate when the user types
form.addEventListener("change", function () {
    if (submittedOnce) {
        validateForm();
    }
});

