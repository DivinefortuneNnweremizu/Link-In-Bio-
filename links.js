document.addEventListener('DOMContentLoaded', () => {
    const dynamicList = document.getElementById('dynamic-links-list');
    const continueBtn = document.getElementById('links-continue');
    
    // Retrieve selected platforms from localStorage
    const selectedPlatforms = JSON.parse(localStorage.getItem('selectedPlatforms') || '[]');
    
    const platformData = {
        'instagram': { name: 'Instagram', placeholder: '@username', icon: 'p-instagram' },
        'whatsapp': { name: 'WhatsApp', placeholder: 'WhatsApp phone number', icon: 'p-whatsapp' },
        'tiktok': { name: 'TikTok', placeholder: '@username', icon: 'p-tiktok' },
        'youtube': { name: 'YouTube', placeholder: 'youtube.com/@username', icon: 'p-youtube' },
        'website': { name: 'Personal Website', placeholder: 'Personal Website', icon: 'p-website' },
        'spotify': { name: 'Spotify', placeholder: 'Spotify', icon: 'p-spotify' },
        'threads': { name: 'Threads', placeholder: '@username', icon: 'p-threads' },
        'facebook': { name: 'Facebook', placeholder: 'Facebook.com/username', icon: 'p-facebook' },
        'x': { name: 'X', placeholder: '@username', icon: 'p-x' },
        'soundcloud': { name: 'SoundCloud', placeholder: 'soundcloud.com/username', icon: 'p-soundcloud' },
        'snapchat': { name: 'Snapchat', placeholder: '@username', icon: 'p-snapchat' },
        'pinterest': { name: 'Pinterest', placeholder: 'pinterest.com/username', icon: 'p-pinterest' },
        'patreon': { name: 'Patreon', placeholder: 'patreon.com/username', icon: 'p-patreon' },
        'twitch': { name: 'Twitch', placeholder: 'twitch.tv/username', icon: 'p-twitch' },
        'applemusic': { name: 'Apple Music', placeholder: 'Apple Music url', icon: 'p-applemusic' }
    };

    if (selectedPlatforms.length === 0) {
        dynamicList.innerHTML = '<p style="text-align:center; color:#888;">No platforms selected. Go back to choose some!</p>';
    } else {
        selectedPlatforms.forEach(platformKey => {
            const data = platformData[platformKey];
            if (data) {
                const item = document.createElement('div');
                item.className = 'link-input-item';
                item.innerHTML = `
                    <div class="platform-icon ${data.icon}"></div>
                    <input type="text" placeholder="${data.placeholder}">
                `;
                dynamicList.appendChild(item);
            }
        });
    }

    continueBtn.addEventListener('click', () => {
        // Collect all links (optional for this prototype)
        const inputs = dynamicList.querySelectorAll('input');
        const links = Array.from(inputs).map(input => input.value);
        console.log('Links collected:', links);
        
        alert('All links saved! Redirecting to setup...');
        window.location.href = 'loading.html';
    });
});
