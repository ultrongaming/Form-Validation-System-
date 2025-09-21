const form = document.getElementById('myForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');

// Error fields
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmError');
const passwordStrength = document.getElementById('passwordStrength');

// Event listeners
form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log("Form submitted... running validation");
  validateForm();
});

fullName.addEventListener('change', validateName);
email.addEventListener('change', validateEmail);
phone.addEventListener('change', validatePhone);
password.addEventListener('change', validatePassword);
confirmPassword.addEventListener('change', validateConfirm);

// Toggle show/hide password
document.querySelectorAll(".toggle-password").forEach(icon => {
  icon.addEventListener("click", () => {
    const targetId = icon.getAttribute("data-target");
    const input = document.getElementById(targetId);
    if (input.type === "password") {
      input.type = "text";
      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash"); // show slash when visible
    } else {
      input.type = "password";
      icon.classList.remove("fa-eye-slash");
      icon.classList.add("fa-eye"); // back to normal eye
    }
  });
});



// Validation functions
function validateName() {
  if (fullName.value.trim().length < 5) {
    nameError.textContent = "Name must be at least 5 characters.";
    console.log("Invalid Name:", fullName.value);
    return false;
  } else {
    nameError.textContent = "";
    console.log("Valid Name:", fullName.value);
    return true;
  }
}

function validateEmail() {
  if (!email.value.includes('@') || email.value.startsWith('@') || email.value.endsWith('@')) {
    emailError.textContent = "Enter a valid email address.";
    console.log("Invalid Email:", email.value);
    return false;
  } else {
    emailError.textContent = "";
    console.log("Valid Email:", email.value);
    return true;
  }
}

function validatePhone() {
  if (phone.value === "1234567890" || phone.value.length !== 10 || isNaN(phone.value)) {
    phoneError.textContent = "Enter a valid 10-digit phone number.";
    console.log("Invalid Phone:", phone.value);
    return false;
  } else {
    phoneError.textContent = "";
    console.log("Valid Phone:", phone.value);
    return true;
  }
}

function validatePassword() {
  const userName = fullName.value.trim().toLowerCase();
  const pass = password.value.trim();

  if (pass.length < 8) {
    passwordError.textContent = "Password must be at least 8 characters.";
    passwordStrength.textContent = "";
    console.log("Weak Password: too short");
    return false;
  } else if (pass.toLowerCase() === "password" || pass.toLowerCase() === userName) {
    passwordError.textContent = "Password cannot be 'password' or your name.";
    passwordStrength.textContent = "";
    console.log("Weak Password: restricted word");
    return false;
  } else {
    passwordError.textContent = "";
    const strengthMsg = checkPasswordStrength(pass);
    passwordStrength.textContent = strengthMsg;
    console.log("Valid Password:", strengthMsg);
    return true;
  }
}

function checkPasswordStrength(pass) {
  let strength = 0;
  if (/[a-z]/.test(pass)) strength++;
  if (/[A-Z]/.test(pass)) strength++;
  if (/[0-9]/.test(pass)) strength++;
  if (/[@$!%*?&#]/.test(pass)) strength++;

  if (strength <= 1) return "Weak Password";
  else if (strength === 2) return "Medium Strength Password";
  else return "Strong Password";
}

function validateConfirm() {
  if (confirmPassword.value !== password.value) {
    confirmError.textContent = "Passwords do not match.";
    console.log("Password mismatch");
    return false;
  } else {
    confirmError.textContent = "";
    console.log("Password confirmed");
    return true;
  }
}

function validateForm() {
  const validName = validateName();
  const validEmail = validateEmail();
  const validPhone = validatePhone();
  const validPassword = validatePassword();
  const validConfirm = validateConfirm();

  if (validName && validEmail && validPhone && validPassword && validConfirm) {
    alert("Form submitted successfully!");
    console.log("Form submission SUCCESS");
    form.reset();
    passwordStrength.textContent = "";
  } else {
    console.log("Form submission FAILED - Fix errors");
  }
}
