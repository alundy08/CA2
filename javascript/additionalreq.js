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

    clearError("passport");
    return true;
}

