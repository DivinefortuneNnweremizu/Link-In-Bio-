document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.goal-card');
    const continueBtn = document.getElementById('continue-btn');
    let selectedValue = null;

    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selected class from all
            cards.forEach(c => c.classList.remove('selected'));
            
            // Add selected class to clicked
            card.classList.add('selected');
            selectedValue = card.getAttribute('data-value');
            
            // Enable button
            continueBtn.disabled = false;
        });
    });

    continueBtn.addEventListener('click', () => {
        if (selectedValue) {
            window.location.href = 'trial.html';
        }
    });
});
