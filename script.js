// Toggle password visibility
function togglePassword(id) {
  const input = document.getElementById(id);
  const icon = input.nextElementSibling.querySelector('i');

  if (input.type === "password") {
    input.type = "text";
    icon.classList.remove('fa-eye');
    icon.classList.add('fa-eye-slash');
  } else {
    input.type = "password";
    icon.classList.remove('fa-eye-slash');
    icon.classList.add('fa-eye');
  }
}


// Check password strength
function checkPasswordStrength() {
  const password = document.getElementById('regPassword').value;
  const strengthText = document.getElementById('password-strength');
  const strengthBar = document.getElementById('password-strength-bar');

  if (password.length === 0) {
    strengthText.classList.remove('show', 'weak', 'moderate', 'strong');
    strengthBar.style.width = '0';
    return;
  } else {
    strengthText.classList.add('show');
  }

  let strength = 'Weak Password ❌';
  strengthText.classList.remove('weak', 'moderate', 'strong');
  strengthText.classList.add('weak');
  strengthBar.style.width = '33%';
  strengthBar.style.backgroundColor = 'red';

  if (password.length >= 6 && password.match(/(?=.*[0-9])(?=.*[a-zA-Z])/)) {
    strength = 'Moderate Password ⚠️';
    strengthText.classList.remove('weak', 'moderate', 'strong');
    strengthText.classList.add('moderate');
    strengthBar.style.width = '66%';
    strengthBar.style.backgroundColor = 'orange';
  }

  if (password.length >= 8 && password.match(/(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[!@#$%^&*])/)) {
    strength = 'Strong Password ✅';
    strengthText.classList.remove('weak', 'moderate', 'strong');
    strengthText.classList.add('strong');
    strengthBar.style.width = '100%';
    strengthBar.style.backgroundColor = 'green';
  }

  strengthText.textContent = strength;
}

// Show a specific form (login/register)
function showForm(formId) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const forgotForm = document.getElementById('forgotForm');

  // Hide all forms first
  loginForm.classList.remove('active');
  registerForm.classList.remove('active');
  forgotForm.classList.remove('active');

  // Show the requested form
  const formToShow = document.getElementById(formId);
  if (formToShow) {
    formToShow.classList.add('active');
  }
}


// Simulate sending password reset link
function sendResetLink() {
  const emailInput = document.getElementById('forgotEmail');

  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }

  alert(`Password reset link has been sent to ${emailInput.value}`);
  emailInput.value = ""; 
  showForm('loginForm'); 
}

// Step 1 → Step 2 transition
function nextStep() {
  const step1Form = document.getElementById('step1');
  const step2Form = document.getElementById('step2');

  if (step1Form.checkValidity()) {
    step1Form.style.display = 'none';
    step2Form.classList.add('active');
  } else {
    step1Form.reportValidity();
  }
}

// Show/hide Year Level based on Account Type
const accountType = document.getElementById('accountType');
const yearLevelBox = document.getElementById('yearLevelBox');

if (accountType) {
  accountType.addEventListener('change', () => {
    if (accountType.value === 'student') {
      yearLevelBox.style.display = 'block';
    } else {
      yearLevelBox.style.display = 'none';
    }
  });
}
