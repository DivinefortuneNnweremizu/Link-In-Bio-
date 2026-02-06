document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const creatorName = document.getElementById('creatorName');
    const creatorBio = document.getElementById('creatorBio');
    const linksList = document.getElementById('linksList');
    const productsList = document.getElementById('productsList');
    const featuredSection = document.getElementById('featuredSection');
    const featuredLink = document.getElementById('featuredLink');
    const featuredImg = document.getElementById('featuredImg');
    const featuredName = document.getElementById('featuredName');
    const featuredPrice = document.getElementById('featuredPrice');
    const followerCount = document.getElementById('followerCount');

    // Platforms Data Mapping (Icons)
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

    // Load Data
    const displayName = localStorage.getItem('displayName') || 'Creator Name';
    const email = localStorage.getItem('email') || 'creator@example.com';
    const bio = localStorage.getItem('bio') || 'Welcome to my shop! Check out my links and products below.';
    const username = localStorage.getItem('username') || 'creator';
    const links = JSON.parse(localStorage.getItem('linksData') || '[]');
    const products = JSON.parse(localStorage.getItem('productsData') || '[]');

    // Render Profile
    creatorName.innerHTML = `${displayName} <span class="material-symbols-outlined verification-badge">verified</span>`;
    creatorBio.textContent = bio;
    
    // Render Email
    const creatorEmail = document.getElementById('creatorEmail');
    if (creatorEmail) {
        creatorEmail.innerHTML = `<span class="material-symbols-outlined" style="font-size: 14px;">mail</span> ${email}`;
        creatorEmail.href = `mailto:${email}`;
    }
    
    // Random Social Proof (if not stored)
    const randomFollowers = (Math.random() * (50 - 5) + 5).toFixed(1) + 'k';
    followerCount.innerHTML = `${randomFollowers} <span>followers</span>`;

    // Render Links
    const activeLinks = links.filter(l => l.active);
    if (activeLinks.length > 0) {
        linksList.innerHTML = activeLinks.map(link => `
            <a href="${link.url}" target="_blank" class="link-button">
                ${platformIcons[link.platform] ? `<img src="${platformIcons[link.platform]}" alt="${link.platform}">` : ''}
                ${link.title}
            </a>
        `).join('');
    } else {
        document.getElementById('linksSection').style.display = 'none';
    }

    // Render Products
    const publishedProducts = products.filter(p => p.status === 'published');
    if (publishedProducts.length > 0) {
        productsList.innerHTML = publishedProducts.map(product => `
            <div class="product-card">
                <div class="product-card-img-container">
                    <img src="${product.thumbnail || 'https://via.placeholder.com/300'}" alt="${product.name}" class="product-card-img">
                </div>
                <div class="product-card-content">
                    <div class="product-card-name">${product.name}</div>
                    <div class="product-card-desc">${product.description || 'No description available.'}</div>
                    <div class="product-card-footer">
                        <div class="product-card-price">&#8358;${parseFloat(product.price).toLocaleString()}</div>
                        <button class="btn-add-to-cart">Add to cart</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Handle Featured Section (Show first published product as featured)
        const featured = publishedProducts[0];
        featuredSection.style.display = 'block';
        featuredName.textContent = featured.name;
        document.getElementById('featuredDesc').textContent = featured.description || 'No description available.';
        featuredPrice.innerHTML = `&#8358;${parseFloat(featured.price).toLocaleString()}`;
        featuredImg.src = featured.thumbnail || 'https://via.placeholder.com/300';

        // Quantity Selector Logic
        const quantityValue = featuredSection.querySelector('.quantity-value');
        const minusBtn = featuredSection.querySelector('.minus');
        const plusBtn = featuredSection.querySelector('.plus');

        if (quantityValue && minusBtn && plusBtn) {
            let qty = 1;
            minusBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (qty > 1) {
                    qty--;
                    quantityValue.textContent = qty;
                }
            });
            plusBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                qty++;
                quantityValue.textContent = qty;
            });
        }
    } else {
        document.getElementById('productsSection').style.display = 'none';
        featuredSection.style.display = 'none';
    }
});
