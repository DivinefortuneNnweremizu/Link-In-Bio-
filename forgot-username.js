// Forgot Username Form Validation and Handling
const forgotForm = document.getElementById('forgot-username-form');
const emailInput = document.getElementById('forgot-email');
const sendEmailBtn = document.getElementById('send-email-btn');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Function to check if form is valid
function checkFormValidity() {
  const isEmailValid = emailRegex.test(emailInput.value.trim());
  
  if (isEmailValid) {
    sendEmailBtn.disabled = false;
  } else {
    sendEmailBtn.disabled = true;
  }
}

// Add input event listener
emailInput.addEventListener('input', checkFormValidity);

// Handle form submission
forgotForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const email = emailInput.value.trim();
  
  // Basic validation
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address');
    return;
  }
  
  // Simulate sending email (replace with actual logic)
  console.log('Forgot username request for:', email);
  
  // Show success message
  alert('If an account exists with this email, you will receive an email with your username(s).');
  
  // Optionally redirect back to login
  setTimeout(() => {
    window.location.href = 'login.html';
  }, 2000);
});
