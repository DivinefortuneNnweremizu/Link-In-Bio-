document.addEventListener('DOMContentLoaded', () => {
    const helpSearch = document.getElementById('helpSearch');
    const helpCards = document.querySelectorAll('.help-card');

    if (helpSearch) {
        helpSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            
            helpCards.forEach(card => {
                const title = card.getAttribute('data-title').toLowerCase();
                const text = card.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(query) || text.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Handle support and report clicks
    document.querySelectorAll('.support-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            alert(`Opening ${item.textContent.trim()} wizard...`);
        });
    });
});
