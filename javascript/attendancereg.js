//Attendance Registration Form

//Get the Form
const form = document.getElementById("attendance-form");

let submittedOnce = false;

//Display arrival details if physical attendees
function updateArrivalDetails() {
    const physical = document.getElementById("physical");
    const arrivalDetails = document.getElementById("arrivalDetails");

    arrivalDetails.hidden = !physical.checked;
    arrivalDetails.disabled = !physical.checked;
}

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

//Validate arrival date
function validateArrivalDate() {
    const physical = document.getElementById("physical");
    const date = document.getElementById("arrivalDate").value;

    if (!physical.checked) {
        clearError("arrivalDate");
        return true;
    }

    if (date === "") {
        showError("arrivalDate", "Please select your arrival date.");
        return false;
    }

    if (date < "2027-01-04" || date > "2027-01-08") {
        showError("arrivalDate", "Arrival date must be between 4th and 8th January 2027.");
        return false;
    }

    clearError("arrivalDate");
    return true;
}

//Validate arrival time
function validateArrivalTime() {
    const physical = document.getElementById("physical");
    const time = document.getElementById("arrivalTime").value;

    if (!physical.checked) {
        clearError("arrivalTime");
        return true;
    }

    if (time === "") {
        showError("arrivalTime", "Please select your arrival time.");
        return false;
    }

    clearError("arrivalTime");
    return true;
}

//Validate selected talks
function validateTalks() {
    const ticked = document.querySelectorAll('input[name="talks"]:checked');
    const errorText = document.getElementById("talksError");

    if (ticked.length === 0) {
        errorText.textContent = "Please select at least one talk.";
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

    if (!validateArrivalDate()) {
        isValid = false;
    }

    if (!validateArrivalTime()) {
        isValid = false;
    }

    if (!validateTalks()) {
        isValid = false;
    }

    return isValid;
}

//Store selected talks
function storeTalks() {
    const ticked = document.querySelectorAll('input[name="talks"]:checked');
    let selectedTalks = "";

    for (const box of ticked) {
        selectedTalks = selectedTalks + box.value + "\n";
    }

    if (ticked.length === 0) {
        selectedTalks = "Not Selected";
    }

    sessionStorage.setItem("talks", selectedTalks);
}

//Store previous experience
function storeExperience() {
    let experience = "";

    experience = experience + "Web Development: " + document.getElementById("webExperience").value + "/10\n";
    experience = experience + "Mobile Application Development: " + document.getElementById("mobileExperience").value + "/10\n";
    experience = experience + "Artificial Intelligence: " + document.getElementById("aiExperience").value + "/10\n";
    experience = experience + "Cybersecurity: " + document.getElementById("cyberExperience").value + "/10\n";
    experience = experience + "Computer Games Development: " + document.getElementById("gamesExperience").value + "/10\n";
    experience = experience + "Data Science: " + document.getElementById("dataExperience").value + "/10\n";
    experience = experience + "Cloud Computing: " + document.getElementById("cloudExperience").value + "/10\n";
    experience = experience + "Internet of Things: " + document.getElementById("iotExperience").value + "/10";

    sessionStorage.setItem("experience", experience);
}

//Validate when Continue is pressed
form.addEventListener("submit", function(event) {
    submittedOnce = true;

    if (!validateForm()) {
        event.preventDefault();
    } else {
        storeTalks();
        storeExperience();

        const physical = document.getElementById("physical");

        if (physical.checked) {
            form.action = "additionalreq.html";
            sessionStorage.setItem("attendance", "Physical");
            sessionStorage.setItem("arrivalDate", document.getElementById("arrivalDate").value);
            sessionStorage.setItem("arrivalTime", document.getElementById("arrivalTime").value);
        } else {
            form.action = "review.html";
            sessionStorage.setItem("attendance", "Virtual");
            sessionStorage.setItem("arrivalDate", "Not Selected");
            sessionStorage.setItem("arrivalTime", "Not Selected");
        }
    }
});

//Revalidate when the user changes a selection
form.addEventListener("change", function () {
    if (submittedOnce) {
        validateForm();
    }
});

//Update arrival details when attendance type changes
form.addEventListener("change", updateArrivalDetails);

//Set intial visibility
updateArrivalDetails();

//Update previous experience descriptions
function updateLevel(sliderId, labelId) {
    const value = Number(document.getElementById(sliderId).value);
    const label = document.getElementById(labelId);

    if (value <= 2) {
        label.textContent = "Complete beginner";
    } else if (value <= 5) {
        label.textContent = "Some experience";
    } else if (value <= 8) {
        label.textContent = "Experienced";
    } else {
        label.textContent = "Very experienced";
    }
}

//Update descriptions when sliders move
form.addEventListener("input", function () {
    updateLevel("webExperience", "webLevel");
    updateLevel("mobileExperience", "mobileLevel");
    updateLevel("aiExperience", "aiLevel");
    updateLevel("cyberExperience", "cyberLevel");
    updateLevel("gamesExperience", "gamesLevel");
    updateLevel("dataExperience", "dataLevel");
    updateLevel("cloudExperience", "cloudLevel");
    updateLevel("iotExperience", "iotLevel");
});