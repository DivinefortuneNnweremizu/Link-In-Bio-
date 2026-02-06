document.addEventListener("DOMContentLoaded", () => {
  const emailInput = document.getElementById("email");
  const continueBtn = document.getElementById("continue-btn");

  // Function to check input state
  function checkInput() {
    if (emailInput.value.trim().length > 0) {
      continueBtn.disabled = false;
    } else {
      continueBtn.disabled = true;
    }
  }

    // Handle "Continue" click - simulate navigation
    continueBtn.addEventListener('click', () => {
        if (!continueBtn.disabled) {
            localStorage.setItem('email', emailInput.value.trim());
            window.location.href = 'username.html';
        }
    });

    // Listen for input events
  emailInput.addEventListener("input", checkInput);

  // Initial check (in case of browser autocomplete filling it on load)
  checkInput();
});
