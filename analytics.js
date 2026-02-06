document.addEventListener('DOMContentLoaded', () => {
    const analyticsContent = document.getElementById('analyticsContent');
    const sampleDataView = document.getElementById('sampleDataView');
    const showSampleBtn = document.getElementById('showSampleBtn');
    const exportBtn = document.getElementById('exportBtn');
    const filterChips = document.querySelectorAll('.filter-chip');

    // UI Elements for lifetime totals
    const elViews = document.getElementById('lifetimeViews');
    const elClicks = document.getElementById('lifetimeClicks');
    const elCTR = document.getElementById('lifetimeCTR');
    const elSubs = document.getElementById('lifetimeSubs');
    const elEarnings = document.getElementById('lifetimeEarnings');

    const lifetimeData = {
        views: '1.66k',
        clicks: '712',
        ctr: '4.8%',
        subs: '890',
        earnings: '$495.00'
    };

    function showSample() {
        if (analyticsContent) analyticsContent.style.display = 'none';
        if (sampleDataView) sampleDataView.style.display = 'block';
        
        // Update lifetime totals to match sample data
        if (elViews) elViews.textContent = lifetimeData.views;
        if (elClicks) elClicks.textContent = lifetimeData.clicks;
        if (elCTR) elCTR.textContent = lifetimeData.ctr;
        if (elSubs) elSubs.textContent = lifetimeData.subs;
        if (elEarnings) elEarnings.textContent = lifetimeData.earnings;
    }

    if (showSampleBtn) {
        showSampleBtn.addEventListener('click', showSample);
    }

    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            alert('Exporting your analytics report as CSV...');
        });
    }

    // Filter Chips Logic
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            
            // If data is showing, we can mock a "refresh" effect
            if (sampleDataView && sampleDataView.style.display === 'block') {
                sampleDataView.style.opacity = '0.5';
                setTimeout(() => {
                    sampleDataView.style.opacity = '1';
                }, 300);
            }
        });
    });
});
