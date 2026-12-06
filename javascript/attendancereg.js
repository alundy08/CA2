//Attendance Registration Form

//Get the Form
const form = document.getElementById("attendance-form");

let submittedOnce = false;

//Validate attendance type
function validateAttendance() {
    const physical = document.getElementById("physical");
    const virtual = document.getElementById("virtual");
    const errorText = document.getElementById("attendanceError");

    if (!physical.checked && !virtual.checked) {
        errorText.textContent = "Please select your attendance type.";
        return false;
    }
    errorText.textContent = "";
    return true;
}

//Validate all form fields
function validateForm() {
    let isValid = true;

    if (!validateAttendance()) {
        isValid = false;
    }

    return isValid;

}

//Validate when Continue is pressed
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