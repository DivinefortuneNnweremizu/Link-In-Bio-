document.addEventListener("DOMContentLoaded", () => {
  const usernameInput = document.getElementById("username");
  const emailInput = document.getElementById("email");
  const continueBtn = document.getElementById("continue-btn");

  // Function to check input state
  function checkInput() {
    const usernameValid = usernameInput.value.trim().length > 0;
    const emailValid = emailInput.value.trim().length > 0;
    
    if (usernameValid && emailValid) {
      continueBtn.disabled = false;
    } else {
      continueBtn.disabled = true;
    }
  }

    // Handle "Continue" click - simulate navigation
    continueBtn.addEventListener('click', () => {
        if (!continueBtn.disabled) {
            localStorage.setItem('username', usernameInput.value.trim());
            localStorage.setItem('email', emailInput.value.trim());
            window.location.href = 'username.html';
        }
    });

    // Listen for input events
  usernameInput.addEventListener("input", checkInput);
  emailInput.addEventListener("input", checkInput);

  // Initial check (in case of browser autocomplete filling it on load)
  checkInput();
});

