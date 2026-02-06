document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const homeUsername = document.getElementById('home-username');
    const metricSales = document.getElementById('metric-sales');
    const metricRevenue = document.getElementById('metric-revenue');
    const metricPayouts = document.getElementById('metric-payouts');
    const activityFeed = document.getElementById('activity-feed');

    // Preview elements
    const previewFullUrl = document.getElementById('preview-full-url');
    const mockupName = document.getElementById('mockup-name');
    const mockupBio = document.getElementById('mockup-bio');
    const mockupIcons = document.getElementById('mockup-icons');
    const mockupLinksContainer = document.getElementById('mockup-links');
    const joinNameMockup = document.getElementById('join-name-mockup');

    // Platform icons mapping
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

    // Retrieve user data
    const displayName = localStorage.getItem('displayName') || 'Your Name';
    const bio = localStorage.getItem('bio') || 'Enter your bio to see it here.';
    const username = localStorage.getItem('username') || 'user';

    // Display username
    homeUsername.textContent = displayName;

    // Render preview
    previewFullUrl.textContent = `linkflow.com/${username}`;
    mockupName.textContent = displayName;
    mockupBio.textContent = bio;
    joinNameMockup.textContent = username;

    // Load links for preview
    const links = JSON.parse(localStorage.getItem('linksData') || '[]');
    links.forEach(link => {
        if (link.active && platformIcons[link.platform]) {
            const img = document.createElement('img');
            img.src = platformIcons[link.platform];
            img.className = 'platform-icon';
            mockupIcons.appendChild(img);

            const linkBtn = document.createElement('div');
            linkBtn.style.cssText = "background: #222; padding: 14px; border-radius: 12px; text-align: center; font-size: 13px; font-weight: 700; color: #fff; margin-bottom: 12px;";
            linkBtn.textContent = link.title;
            mockupLinksContainer.appendChild(linkBtn);
        }
    });

    // Recent Activity (sample data)
    const activities = [
        {
            icon: 'shopping_bag',
            iconBg: '#e3f2fd',
            iconColor: '#1976d2',
            title: 'New order received',
            desc: 'John purchased "Premium Product" for $49.99',
            time: '2 hours ago'
        },
        {
            icon: 'payments',
            iconBg: '#e8f5e9',
            iconColor: '#388e3c',
            title: 'Payout processed',
            desc: 'Successfully transferred $234.50 to your account',
            time: '5 hours ago'
        },
        {
            icon: 'link',
            iconBg: '#f3e5f5',
            iconColor: '#7b1fa2',
            title: 'Link clicked',
            desc: 'Your Instagram link received 15 new clicks',
            time: '1 day ago'
        },
        {
            icon: 'local_shipping',
            iconBg: '#fff3e0',
            iconColor: '#f57c00',
            title: 'Order shipped',
            desc: 'Order #1234 has been shipped to customer',
            time: '2 days ago'
        }
    ];

    // Metrics (simulated data)
    const metrics = {
        sales: Math.floor(Math.random() * 50) + 10,
        revenue: (Math.random() * 2000 + 500).toFixed(2),
        payouts: (Math.random() * 500 + 100).toFixed(2)
    };

    metricSales.textContent = metrics.sales;
    metricRevenue.textContent = `$${parseFloat(metrics.revenue).toLocaleString()}`;
    metricPayouts.textContent = `$${parseFloat(metrics.payouts).toLocaleString()}`;

    if (activities.length === 0) {
        activityFeed.innerHTML = `
            <div class="empty-state">
                <i class="material-symbols-outlined">inbox</i>
                <p>No recent activity</p>
            </div>
        `;
    } else {
        activities.forEach(activity => {
            const item = document.createElement('div');
            item.className = 'activity-item';
            item.innerHTML = `
                <div class="activity-icon" style="background: ${activity.iconBg}; color: ${activity.iconColor};">
                    <i class="material-symbols-outlined">${activity.icon}</i>
                </div>
                <div class="activity-content">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-desc">${activity.desc}</div>
                </div>
                <div class="activity-time">${activity.time}</div>
            `;
            activityFeed.appendChild(item);
        });
    }

    // MODAL FUNCTIONALITY
    const modal = document.getElementById('addLinkModal');
    const closeModalBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const submitBtn = document.getElementById('submitBtn');
    const addLinkBtns = document.querySelectorAll('.quick-action-btn');
    const platformGrid = document.getElementById('platformGrid');
    const linkTitleInput = document.getElementById('linkTitle');
    const linkUrlInput = document.getElementById('linkUrl');

    const platforms = [
        { id: 'instagram', name: 'Instagram', icon: platformIcons.instagram },
        { id: 'youtube', name: 'YouTube', icon: platformIcons.youtube },
        { id: 'tiktok', name: 'TikTok', icon: platformIcons.tiktok },
        { id: 'facebook', name: 'Facebook', icon: platformIcons.facebook },
        { id: 'x', name: 'X', icon: platformIcons.x },
        { id: 'threads', name: 'Threads', icon: platformIcons.threads },
        { id: 'spotify', name: 'Spotify', icon: platformIcons.spotify },
        { id: 'whatsapp', name: 'WhatsApp', icon: platformIcons.whatsapp },
        { id: 'website', name: 'Website', icon: platformIcons.website },
        { id: 'soundcloud', name: 'SoundCloud', icon: platformIcons.soundcloud },
        { id: 'snapchat', name: 'Snapchat', icon: platformIcons.snapchat },
        { id: 'pinterest', name: 'Pinterest', icon: platformIcons.pinterest }
    ];

    let selectedPlatform = null;

    // Render platform options
    platforms.forEach(platform => {
        const option = document.createElement('div');
        option.className = 'platform-option';
        option.dataset.platform = platform.id;
        option.innerHTML = `
            <img src="${platform.icon}" alt="${platform.name}">
            <span>${platform.name}</span>
        `;
        option.addEventListener('click', () => {
            document.querySelectorAll('.platform-option').forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            selectedPlatform = platform.id;
        });
        platformGrid.appendChild(option);
    });

    // Open modal for "Add Link" button (2nd quick action)
    addLinkBtns[1].addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close modal functions
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        // Reset form
        linkTitleInput.value = '';
        linkUrlInput.value = '';
        selectedPlatform = null;
        document.querySelectorAll('.platform-option').forEach(opt => opt.classList.remove('selected'));
    };

    closeModalBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Submit new link
    submitBtn.addEventListener('click', () => {
        if (!selectedPlatform) {
            alert('Please select a platform');
            return;
        }
        if (!linkTitleInput.value || !linkUrlInput.value) {
            alert('Please fill in all fields');
            return;
        }

        // Get existing links
        const existingLinks = JSON.parse(localStorage.getItem('linksData') || '[]');
        
        // Create new link
        const newLink = {
            id: Date.now(),
            platform: selectedPlatform,
            title: linkTitleInput.value,
            url: linkUrlInput.value,
            active: true
        };

        // Add to beginning of array
        existingLinks.unshift(newLink);
        localStorage.setItem('linksData', JSON.stringify(existingLinks));

        // Close modal and redirect to My Links page
        closeModal();
        window.location.href = 'dashboard.html';
    });
});
