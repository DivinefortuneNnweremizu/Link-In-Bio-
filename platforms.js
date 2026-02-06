document.addEventListener('DOMContentLoaded', () => {
    const platformCards = document.querySelectorAll('.platform-card');
    const continueBtn = document.getElementById('platforms-continue');
    let selectedPlatforms = new Set();

    platformCards.forEach(card => {
        card.addEventListener('click', () => {
            const platform = card.dataset.platform;

            if (selectedPlatforms.has(platform)) {
                selectedPlatforms.delete(platform);
                card.classList.remove('selected');
            } else {
                selectedPlatforms.add(platform);
                card.classList.add('selected');
            }

            // Toggle Continue Button
            if (selectedPlatforms.size > 0) {
                continueBtn.classList.add('active');
                continueBtn.disabled = false;
            } else {
                continueBtn.classList.remove('active');
                continueBtn.disabled = true;
            }
        });
    });

    continueBtn.addEventListener('click', () => {
        console.log('Platforms selected:', Array.from(selectedPlatforms));
        // Save to localStorage for the next page to use
        localStorage.setItem('selectedPlatforms', JSON.stringify(Array.from(selectedPlatforms)));
        window.location.href = 'links.html'; 
    });
});
