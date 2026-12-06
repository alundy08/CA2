// Additional Requirements Form

//Get the form
const form = document.getElementById("additional-form");

let submittedOnce = false;

//Photo validation (Ref: Week 12, slides 6-8)
const photoInput = document.getElementById("photo");
const imageType = /^image\//;
const maxBytes = 5 * 1024 * 1024; // 5 MB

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

//Validate attendance badge photo
function validatePhoto() {
    if (photoInput.files.length === 0) {
        clearError("photo");
        return true; // Photo is optional
    }

    const file = photoInput.files[0];

    if (!imageType.test(file.type)) {
        showError("photo", "Please choose an image file.");
        return false;
    }

    if (file.size > maxBytes) {
        showError("photo", "Photo must be no larger than 5 MB.");
        return false;
    }

    clearError("photo");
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

    if (!validatePhoto()) {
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
    } else {
        sessionStorage.setItem("passportNumber", document.getElementById("passport").value);
        sessionStorage.setItem("dietaryRequirements", document.getElementById("dietary").value);
        sessionStorage.setItem("otherDietary", document.getElementById("otherDietary").value);
        sessionStorage.setItem("accessibility", document.getElementById("accessibility").value);
        sessionStorage.setItem("comments", document.getElementById("comments").value);
        sessionStorage.setItem("badgeColour", document.getElementById("badgeColour").value);
    }
});

//Revalidate when the user types
form.addEventListener("input", function () {
    if (submittedOnce) {
        validateForm();
    }
});

//Revalidate when the user changes a selection
form.addEventListener("change", function () {
    if (submittedOnce) {
        validateForm();
    }
});

//Store attendance badge photo
//Ref: Week 12, slide 10
function storePhoto() {
    sessionStorage.removeItem("photo");

    if (photoInput.files.length > 0 && validatePhoto()) {
        const reader = new FileReader();

        reader.addEventListener("load", function () {
            sessionStorage.setItem("photo", reader.result);
        });

        reader.readAsDataURL(photoInput.files[0]);
    }
}

photoInput.addEventListener("change", storePhoto);