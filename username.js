document.addEventListener('DOMContentLoaded', () => {
    const usernameInput = document.getElementById('username');
    const continueBtn = document.getElementById('continue-btn');

    // Function to check input state
    function checkInput() {
        if (usernameInput.value.trim().length > 0) {
            continueBtn.disabled = false;
        } else {
            continueBtn.disabled = true;
        }
    }

    // Listen for input events
    usernameInput.addEventListener('input', checkInput);
    
    // Initial check (in case of browser autocomplete filling it on load)
    checkInput();

    // Handle form submission (demo purpose)
    document.getElementById('username-form').addEventListener('submit', (e) => {
        e.preventDefault();
        window.location.href = 'goals.html';
    });

    // Also handle button click if not "submit" type or just to be safe
    continueBtn.addEventListener('click', () => {
        if (!continueBtn.disabled) {
            window.location.href = 'goals.html';
        }
    });
});
