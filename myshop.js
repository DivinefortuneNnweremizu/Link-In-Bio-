document.addEventListener('DOMContentLoaded', () => {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const previewContainer = document.getElementById('previewContainer');
    const copyBtn = document.getElementById('copyShopLink');
    const shopUrlText = document.querySelector('.myshop-url-bar span');

    // Load user data
    const username = localStorage.getItem('username') || 'creator';
    const shopUrl = `${window.location.origin}/shop.html?u=${username}`;
    shopUrlText.textContent = `linkflow.com/${username}`;

    // Toggle logic
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update buttons
            toggleButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update container
            const view = btn.dataset.view;
            previewContainer.className = `preview-container ${view}`;
        });
    });

    // Copy Link logic
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(shopUrl).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Copied!';
            copyBtn.style.background = '#28a745';
            copyBtn.style.color = '#fff';
            copyBtn.style.borderColor = '#28a745';

            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.background = '';
                copyBtn.style.color = '';
                copyBtn.style.borderColor = '';
            }, 2000);
        });
    });
});
