document.addEventListener('DOMContentLoaded', () => {
    // Button listeners
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const planName = e.target.closest('.plan-card')?.querySelector('h2')?.innerText || 
                             e.target.closest('.free-plan-row')?.querySelector('h2')?.innerText ||
                             'Enterprise';
            
            alert(`Selected plan: ${planName}. Redirecting to setup...`);
            // Here you would redirect or open modal
        });
    });
});
