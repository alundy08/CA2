//Review Registration Form

//Get the Form
const form = document.getElementById("review-form");

let submittedOnce = false;

//Validate confirmation of information
function validateConfirmInformation() {
    const confirm = document.getElementById("confirmInformation");

    if (!confirm.checked) {
        showError("confirmInformation", "Please confirm that the information provided is accurate.");
        return false;
    }

    clearError("confirmInformation");
    return true;
}

//Validate acceptance of terms
function validateTerms() {
    const terms = document.getElementById("acceptTerms");

    if (!terms.checked) {
        showError("acceptTerms", "Please accept the terms and conditions.");
        return false;
    }

    clearError("acceptTerms");
    return true;
}

//Validate all form fields
function validateForm() {
    let isValid = true;

    if (!validateConfirmInformation()) {
        isValid = false;
    }

    if (!validateTerms()) {
        isValid = false;
    }

    return isValid;
}

//Validate when Submit Registration is pressed
form.addEventListener("submit", function (event) {
    submittedOnce = true;

    if (!validateForm()) {
        event.preventDefault();
    }
});

//Revalidate when the user changes a selection
form.addEventListener("change", function () {
    if (submittedOnce) {
        validateForm();
    }
});