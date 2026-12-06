//Shared validation functions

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