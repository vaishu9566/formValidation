document.getElementById("registrationForm").addEventListener("submit", function(event) {
  event.preventDefault(); // prevent form from submitting until validation passes

  let isValid = true;

  // Input values
  let name = document.getElementById("fullName").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;

  // Error fields
  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let phoneError = document.getElementById("phoneError");
  let passwordError = document.getElementById("passwordError");
  let confirmError = document.getElementById("confirmError");

  // Reset errors
  nameError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";
  passwordError.textContent = "";
  confirmError.textContent = "";

  // Validation rules
  if (name.length < 5) {
    nameError.textContent = "Name must be at least 5 characters.";
    isValid = false;
  }

  if (!email.includes("@")) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }

  if (phone.length !== 10 || phone === "1234567890" || isNaN(phone)) {
    phoneError.textContent = "Enter a valid 10-digit phone number.";
    isValid = false;
  }

  if (password.length < 8 || password.toLowerCase() === "password" || password.toLowerCase() === name.toLowerCase()) {
    passwordError.textContent = "Password is too weak.";
    isValid = false;
  }

  if (password !== confirmPassword) {
    confirmError.textContent = "Passwords do not match.";
    isValid = false;
  }

  // Final check
  if (isValid) {
    alert("Form submitted successfully ✅");
    document.getElementById("registrationForm").reset();
  }
});
