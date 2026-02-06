document.addEventListener('DOMContentLoaded', () => {
    const loadingText = document.getElementById('loading-text');
    const continueBtn = document.getElementById('loading-continue');
    const spinner = document.querySelector('.spinner');
    
    const steps = [
        { text: "Finding your content...", delay: 1500 },
        { text: "Optimizing themes...", delay: 1500 },
        { text: "Syncing your platforms...", delay: 1000 },
        { text: "Everything's ready!", delay: 0 }
    ];

    let currentStep = 0;

    function runSequence() {
        if (currentStep < steps.length) {
            loadingText.textContent = steps[currentStep].text;
            
            if (currentStep === steps.length - 1) {
                // Final step
                spinner.style.display = 'none';
                continueBtn.classList.add('active');
                continueBtn.disabled = false;
            } else {
                setTimeout(() => {
                    currentStep++;
                    runSequence();
                }, steps[currentStep].delay);
            }
        }
    }

    runSequence();

    continueBtn.addEventListener('click', () => {
        window.location.href = 'profile.html'; 
    });
});
