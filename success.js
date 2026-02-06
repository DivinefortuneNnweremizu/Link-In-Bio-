document.addEventListener('DOMContentLoaded', () => {
    const previewName = document.getElementById('preview-name');
    const previewBio = document.getElementById('preview-bio');
    const previewIcons = document.getElementById('preview-icons');
    const joinName = document.getElementById('join-name');
    const finalContinue = document.getElementById('final-continue');

    // 1. Retrieve data
    const displayName = localStorage.getItem('displayName') || 'Your Name';
    const bio = localStorage.getItem('bio') || 'This is where your bio goes.';
    const selectedPlatforms = JSON.parse(localStorage.getItem('selectedPlatforms') || '[]');
    const username = localStorage.getItem('username') || 'user';

    // 2. Render data
    previewName.textContent = displayName;
    previewBio.textContent = bio;
    joinName.textContent = username;

    const platformIcons = {
        'instagram': 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg',
        'whatsapp': 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg',
        'tiktok': 'https://www.svgrepo.com/show/303440/tiktok-logo-logo.svg',
        'youtube': 'https://upload.wikimedia.org/wikipedia/commons/4/42/YouTube_icon_%282013-2017%29.png',
        'website': 'https://www.svgrepo.com/show/447547/world-web.svg',
        'spotify': 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg',
        'threads': 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Threads_%28app%29_logo.svg',
        'facebook': 'https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg',
        'x': 'https://upload.wikimedia.org/wikipedia/commons/5/53/X_logo_2023_original.svg',
        'soundcloud': 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Antu_soundcloud.svg',
        'snapchat': 'https://upload.wikimedia.org/wikipedia/en/a/ad/Snapchat_logo_variant.svg',
        'pinterest': 'https://upload.wikimedia.org/wikipedia/commons/0/08/Pinterest-logo.png',
        'patreon': 'https://upload.wikimedia.org/wikipedia/commons/9/94/Patreon_logo.svg',
        'twitch': 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Twitch_Glitch_Logo_Purple.svg',
        'applemusic': 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
    };

    selectedPlatforms.forEach(p => {
        if (platformIcons[p]) {
            const img = document.createElement('img');
            img.src = platformIcons[p];
            img.className = 'platform-icon';
            previewIcons.appendChild(img);
        }
    });

    // 3. Confetti Celebration
    const end = Date.now() + 3000;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#004999', '#FDBD00', '#d81b60']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#004999', '#FDBD00', '#d81b60']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    finalContinue.addEventListener('click', () => {
        window.location.href = 'dashboard.html';
    });
});
