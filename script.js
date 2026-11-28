const email = document.getElementById("email");
const password = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMessage = document.getElementById("successMessage");
const signupForm = document.getElementById("signupForm");

function isEmailValid() {
    return email.value.length > 3 && email.value.includes("@") && email.value.includes(".");
}
function isPasswordValid() {
    return password.value.length > 8;
}
function checkEmail() {
    emailError.textContent = isEmailValid() ? "" : "Make sure email is more than 3 characters and has @ and a .";
    checkSuccess();
}
function checkPassword() {
    passwordError.textContent = isPasswordValid() ? "" : "Make sure password is more than 8 characters.";
    checkSuccess();
}
function checkSuccess() {
    successMessage.textContent = isEmailValid() && isPasswordValid() ? "All good to go!" : "";
}
function handleSubmit(event) {
    event.preventDefault();
    checkEmail();
    checkPassword();
    if (isEmailValid() && isPasswordValid()) {
        if (confirm("Are you sure you want to sign up?")) {
            alert("Successful signup!");
        } else {
            signupForm.reset();
            emailError.textContent = "";
            passwordError.textContent = "";
            successMessage.textContent = "";
            window.location.reload();
        }
    }
}
