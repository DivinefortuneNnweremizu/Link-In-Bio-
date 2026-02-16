// Login Form Validation and Handling
const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('login-email');
const loginBtn = document.getElementById('login-btn');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Function to check if form is valid
function checkFormValidity() {
  const isEmailValid = emailRegex.test(emailInput.value.trim());
  
  if (isEmailValid) {
    loginBtn.disabled = false;
  } else {
    loginBtn.disabled = true;
  }
}

// Add input event listeners
emailInput.addEventListener('input', checkFormValidity);

// Handle form submission
loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const email = emailInput.value.trim();
  
  // Basic validation
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address');
    return;
  }
  
  // Simulate login (replace with actual authentication logic)
  console.log('Login attempt:', { email });
  
  // Redirect to dashboard or home page
  // For now, just show a success message
  alert('Login successful! Redirecting to dashboard...');
  
  // Uncomment to redirect to dashboard
  // window.location.href = 'dashboard.html';
});

// Social login buttons
const googleBtn = document.querySelector('.social-btn.google');
const appleBtn = document.querySelector('.social-btn.apple');

googleBtn.addEventListener('click', function() {
  console.log('Google login clicked');
  alert('Google login - Integration pending');
});

appleBtn.addEventListener('click', function() {
  console.log('Apple login clicked');
  alert('Apple login - Integration pending');
});
