document.addEventListener('DOMContentLoaded', () => {
    // Elements - Central Area
    const dbDisplayName = document.getElementById('db-display-name');
    const dbBio = document.getElementById('db-bio');
    const dbLinksList = document.getElementById('db-links-list');
    const dbProfileIconsList = document.getElementById('db-profile-icons-list');

    // Elements - Preview area
    const previewFullUrl = document.getElementById('preview-full-url');
    const mockupName = document.getElementById('mockup-name');
    const mockupBio = document.getElementById('mockup-bio');
    const mockupIcons = document.getElementById('mockup-icons');
    const mockupLinksContainer = document.getElementById('mockup-links');
    const joinNameMockup = document.getElementById('join-name-mockup');

    // Platforms Data Mapping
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

    const platformNames = {
        'instagram': 'Instagram',
        'whatsapp': 'WhatsApp',
        'tiktok': 'TikTok',
        'youtube': 'YouTube',
        'website': 'Website',
        'spotify': 'Spotify',
        'threads': 'Threads',
        'facebook': 'Facebook',
        'x': 'X (Twitter)',
        'soundcloud': 'SoundCloud',
        'snapchat': 'Snapchat',
        'pinterest': 'Pinterest',
        'patreon': 'Patreon',
        'twitch': 'Twitch',
        'applemusic': 'Apple Music'
    };

    // 1. Retrieve data
    const displayName = localStorage.getItem('displayName') || 'Your Name';
    const bio = localStorage.getItem('bio') || 'Enter your bio to see it here.';
    const username = localStorage.getItem('username') || 'user';

    // 2. Render Static Parts
    dbDisplayName.textContent = displayName;
    dbBio.textContent = bio;
    previewFullUrl.textContent = `linkflow.com/${username}`;
    mockupName.textContent = displayName;
    mockupBio.textContent = bio;
    joinNameMockup.textContent = username;

    // 3. State Management
    let links = [];

    function initData() {
        const storedLinks = JSON.parse(localStorage.getItem('linksData'));
        if (storedLinks && storedLinks.length > 0) {
            links = storedLinks;
        } else {
            const selectedPlatforms = JSON.parse(localStorage.getItem('selectedPlatforms') || '[]');
            links = selectedPlatforms.map((p, index) => ({
                id: Date.now() + index,
                platform: p,
                title: platformNames[p] || p.charAt(0).toUpperCase() + p.slice(1),
                url: `https://${p}.com/${username}`,
                active: true
            }));
            saveData();
        }
    }

    function saveData() {
        localStorage.setItem('linksData', JSON.stringify(links));
        render();
    }

    // 4. Rendering Logic
    function render() {
        dbLinksList.innerHTML = '';
        mockupIcons.innerHTML = '';
        mockupLinksContainer.innerHTML = '';
        dbProfileIconsList.innerHTML = '';

        links.forEach(link => {
            // Dashboard Card
            const card = document.createElement('div');
            card.className = `db-link-card ${link.active ? '' : 'inactive'}`;
            card.innerHTML = `
                <div class="db-link-content">
                    <div class="drag-handle"><i class="material-symbols-outlined">drag_indicator</i></div>
                    <div class="link-main-info">
                        <div class="link-title-row">
                            <input type="text" class="edit-input title-input" value="${link.title}" data-id="${link.id}">
                            <i class="material-symbols-outlined icon-edit-small">edit</i>
                        </div>
                        <div class="link-url-row">
                            <input type="text" class="edit-input url-input" value="${link.url}" data-id="${link.id}">
                            <i class="material-symbols-outlined icon-edit-small">edit</i>
                        </div>
                    </div>
                    <div class="link-right-actions">
                        <i class="material-symbols-outlined icon-share-card">ios_share</i>
                        <label class="toggle-switch">
                            <input type="checkbox" ${link.active ? 'checked' : ''} data-id="${link.id}" class="active-toggle">
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                </div>
                <div class="card-toolbar">
                    <div class="toolbar-icons">
                        <i class="material-symbols-outlined" style="color: #9c27b0;">image</i>
                        <i class="material-symbols-outlined">keyboard_tab</i>
                        <i class="material-symbols-outlined">star</i>
                        <i class="material-symbols-outlined">schedule</i>
                        <i class="material-symbols-outlined">lock</i>
                        <div class="analytics-text"><i class="material-symbols-outlined">equalizer</i> 0 clicks</div>
                    </div>
                    <i class="material-symbols-outlined delete-btn" style="color: #888; cursor: pointer;" data-id="${link.id}">delete</i>
                </div>
            `;
            dbLinksList.appendChild(card);

            // Profile Social Icons
            if (link.active && platformIcons[link.platform]) {
                const iconImg = document.createElement('img');
                iconImg.src = platformIcons[link.platform];
                iconImg.className = 'db-social-icon';
                dbProfileIconsList.appendChild(iconImg);

                // Mockup Icons
                const mockupIcon = document.createElement('img');
                mockupIcon.src = platformIcons[link.platform];
                mockupIcon.className = 'platform-icon';
                mockupIcons.appendChild(mockupIcon);
            }

            // Mockup Links Buttons
            if (link.active) {
                const linkBtn = document.createElement('div');
                linkBtn.style.cssText = "background: #222; padding: 14px; border-radius: 12px; text-align: center; font-size: 13px; font-weight: 700; color: #fff; margin-bottom: 12px;";
                linkBtn.textContent = link.title;
                mockupLinksContainer.appendChild(linkBtn);
            }
        });

        attachListeners();
    }

    function attachListeners() {
        // Toggle Active
        document.querySelectorAll('.active-toggle').forEach(el => {
            el.addEventListener('change', (e) => {
                const id = parseInt(e.target.dataset.id);
                const link = links.find(l => l.id === id);
                if (link) {
                    link.active = e.target.checked;
                    saveData();
                }
            });
        });

        // Delete Link
        document.querySelectorAll('.delete-btn').forEach(el => {
            el.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                links = links.filter(l => l.id !== id);
                saveData();
            });
        });

        // Edit Inputs
        document.querySelectorAll('.edit-input').forEach(el => {
            el.addEventListener('blur', (e) => {
                const id = parseInt(e.target.dataset.id);
                const link = links.find(l => l.id === id);
                if (link) {
                    if (e.target.classList.contains('title-input')) {
                        link.title = e.target.value;
                    } else {
                        link.url = e.target.value;
                    }
                    saveData();
                }
            });
            el.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') e.target.blur();
            });
        });
    }

    // Add Link Functionality
    const addLinkBtn = document.querySelector('.btn-add-link');
    addLinkBtn.addEventListener('click', () => {
        const newLink = {
            id: Date.now(),
            platform: 'website',
            title: 'New Link',
            url: 'https://',
            active: true
        };
        links.unshift(newLink);
        saveData();
    });

    initData();
    render();
});
