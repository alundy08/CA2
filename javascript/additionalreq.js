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