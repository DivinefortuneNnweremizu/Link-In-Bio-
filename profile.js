document.addEventListener('DOMContentLoaded', () => {
    const displayNameInput = document.getElementById('display-name');
    const bioTextarea = document.getElementById('bio-textarea');
    const charCountDisplay = document.getElementById('current-char-count');
    const continueBtn = document.getElementById('profile-continue');

    // Pre-fill display name from localStorage (from the first signup step if available)
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
        displayNameInput.value = storedUsername;
    }

    // Bio character counter
    bioTextarea.addEventListener('input', () => {
        const count = bioTextarea.value.length;
        charCountDisplay.textContent = count;
    });

    continueBtn.addEventListener('click', () => {
        console.log('Profile details submitted:', {
            name: displayNameInput.value,
            bio: bioTextarea.value
        });
        
        // Save to localStorage
        localStorage.setItem('displayName', displayNameInput.value);
        localStorage.setItem('bio', bioTextarea.value);
        
        window.location.href = 'success.html';
    });
});
