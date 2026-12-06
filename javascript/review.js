//Review Registration Form

//Get the Form
const form = document.getElementById("review-form");

let submittedOnce = false;

//Get confirmation dialog and buttons
const confirmBox = document.getElementById("confirmBox");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

//Display saved personal information
document.getElementById("firstName").value = sessionStorage.getItem("firstName");
document.getElementById("surname").value = sessionStorage.getItem("surname");
document.getElementById("email").value = sessionStorage.getItem("email");
document.getElementById("telephone").value = sessionStorage.getItem("telephone");
document.getElementById("dateOfBirth").value = sessionStorage.getItem("dateOfBirth");
document.getElementById("website").value = sessionStorage.getItem("website");
document.getElementById("nationality").value = sessionStorage.getItem("nationality");

//Display saved attendance information
document.getElementById("attendance").value = sessionStorage.getItem("attendance");
document.getElementById("arrivalDate").value = sessionStorage.getItem("arrivalDate");
document.getElementById("arrivalTime").value = sessionStorage.getItem("arrivalTime");
document.getElementById("talks").value = sessionStorage.getItem("talks");
document.getElementById("experience").value = sessionStorage.getItem("experience");

//Display saved additional requirements
document.getElementById("passportNumber").value = sessionStorage.getItem("passportNumber");
document.getElementById("dietaryRequirements").value = sessionStorage.getItem("dietaryRequirements");
document.getElementById("otherDietary").value = sessionStorage.getItem("otherDietary");
document.getElementById("accessibility").value = sessionStorage.getItem("accessibility");
document.getElementById("comments").value = sessionStorage.getItem("comments");
document.getElementById("badgeColour").value = sessionStorage.getItem("badgeColour");

//Display saved attendance badge photo
const savedPhoto = sessionStorage.getItem("photo");

if (savedPhoto) {
    document.getElementById("photo").src = savedPhoto;
    document.getElementById("photo").hidden = false;
    document.getElementById("photoText").hidden = true;
}

//Display Not Selected for empty optional fields
if (document.getElementById("website").value === "") {
    document.getElementById("website").value = "Not Selected";
}

if (document.getElementById("otherDietary").value === "") {
    document.getElementById("otherDietary").value = "Not Selected";
}

if (document.getElementById("accessibility").value === "") {
    document.getElementById("accessibility").value = "Not Selected";
}

if (document.getElementById("comments").value === "") {
    document.getElementById("comments").value = "Not Selected";
}

//Hide physical attendee requirements for virtual attendees
if (sessionStorage.getItem("attendance") === "Virtual") {
    document.getElementById("additionalDetails").hidden = true;
    document.getElementById("additionalDetails").disabled = true;
    document.getElementById("backButton").href = "attendancereg.html";
}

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
    event.preventDefault();
    submittedOnce = true;

    if (validateForm()) {
        confirmBox.showModal();
    }
});

function closeConfirm() {
    confirmBox.close();
}

function sendRegistration() {
    form.submit();
}

yesButton.addEventListener("click", sendRegistration);
noButton.addEventListener("click", closeConfirm);

//Revalidate when the user changes a selection
form.addEventListener("change", function () {
    if (submittedOnce) {
        validateForm();
    }
});