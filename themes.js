document.addEventListener('DOMContentLoaded', () => {
    const themeCards = document.querySelectorAll('.theme-card');
    
    themeCards.forEach(card => {
        card.addEventListener('click', () => {
            const templateName = card.querySelector('.theme-name').textContent;
            console.log(`Template selected: ${templateName}`);
            // In a real app, this would route to the editor with the selected template
            alert(`You selected the ${templateName} template! Redirecting to platform selection...`);
            window.location.href = 'platforms.html';
        });
    });

    const skipBtn = document.querySelector('.skip-btn');
    skipBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'index.html';
    });
});
