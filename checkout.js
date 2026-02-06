document.addEventListener('DOMContentLoaded', () => {
    const radioLabels = document.querySelectorAll('.radio-option');
    const futurePriceText = document.getElementById('future-price');
    const startTrialBtn = document.getElementById('start-trial-btn');
    const cardInput = document.querySelector('input[placeholder="1234 1234 1234 1234"]');

    // Radio Toggle Logic
    radioLabels.forEach(label => {
        label.addEventListener('click', () => {
            // Remove selected from all
            radioLabels.forEach(l => l.classList.remove('selected'));
            radioLabels.forEach(l => {
                const dot = l.querySelector('.custom-radio');
                if(dot) dot.classList.remove('checked');
            });

            // Add to clicked
            label.classList.add('selected');
            const radio = label.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true;
                if (radio.value === 'annual') {
                    futurePriceText.textContent = '$144/year';
                } else {
                    futurePriceText.textContent = '$15/month';
                }
            }
        });
    });

    // Simple validation enabling logic
    cardInput.addEventListener('input', () => {
        if (cardInput.value.length >= 4) { // lowered threshold for demo
             startTrialBtn.classList.add('active');
             startTrialBtn.classList.remove('disabled');
             startTrialBtn.disabled = false;
        } else {
             startTrialBtn.classList.remove('active');
             startTrialBtn.classList.add('disabled');
             startTrialBtn.disabled = true;
        }
    });

    startTrialBtn.addEventListener('click', () => {
        if (!startTrialBtn.disabled) {
            alert('Trial started! Welcome to LinkFlow Pro.');
        }
    });
});
