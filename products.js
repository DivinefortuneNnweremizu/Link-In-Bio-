document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const productsGrid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptyState');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const addProductBtns = document.querySelectorAll('.btn-add-product');
    const addLargeBtn = document.getElementById('addLargeBtn');
    const modal = document.getElementById('addProductModal');
    const closeModalBtn = document.getElementById('closeProductModal');
    const cancelBtn = document.getElementById('cancelProductBtn');
    const submitBtn = document.getElementById('submitProductBtn');
    
    // Form elements
    const productTypeOptions = document.querySelectorAll('.product-type-option');
    const digitalFields = document.getElementById('digitalFields');
    const physicalFields = document.getElementById('physicalFields');
    const productNameInput = document.getElementById('productName');
    const productDescInput = document.getElementById('productDescription');
    const productPriceInput = document.getElementById('productPrice');
    const productStatusSelect = document.getElementById('productStatus');
    const deliveryMethodSelect = document.getElementById('deliveryMethod');
    const fileLinkInput = document.getElementById('fileLink');
    const inventoryInput = document.getElementById('inventory');
    const shippingPriceInput = document.getElementById('shippingPrice');

    // Preview elements
    const previewFullUrl = document.getElementById('preview-full-url');
    const mockupName = document.getElementById('mockup-name');
    const mockupProducts = document.getElementById('mockup-products');
    const joinNameMockup = document.getElementById('join-name-mockup');

    // State
    let selectedProductType = null;
    let currentFilter = 'all';
    let products = [];

    // Load user data
    const displayName = localStorage.getItem('displayName') || 'Your Name';
    const username = localStorage.getItem('username') || 'user';
    previewFullUrl.textContent = `linkflow.com/${username}`;
    mockupName.textContent = displayName;
    joinNameMockup.textContent = username;

    // Initialize products from localStorage
    function initProducts() {
        const storedProducts = JSON.parse(localStorage.getItem('productsData') || '[]');
        products = storedProducts;
        renderProducts();
        renderPreview();
    }

    // Render products grid
    function renderProducts() {
        const filteredProducts = currentFilter === 'all' 
            ? products 
            : products.filter(p => p.status === currentFilter);

        if (filteredProducts.length === 0) {
            productsGrid.style.display = 'none';
            emptyState.style.display = 'flex';
        } else {
            productsGrid.style.display = 'grid';
            emptyState.style.display = 'none';
            
            productsGrid.innerHTML = filteredProducts.map(product => `
                <div class="product-card" data-id="${product.id}">
                    <div class="product-card-img-container">
                        ${product.thumbnail ? `<img src="${product.thumbnail}" alt="${product.name}" class="product-card-img">` : `
                            <div class="product-card-img" style="display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #fff;">
                                <i class="material-symbols-outlined" style="font-size: 48px;">${product.type === 'digital' ? 'download' : 'inventory_2'}</i>
                            </div>
                        `}
                    </div>
                    <div class="product-card-content">
                        <h3 class="product-card-name">${product.name}</h3>
                        <p class="product-card-desc">${product.description || 'No description available.'}</p>
                        <div class="product-card-footer">
                            <div class="product-card-price">&#8358;${parseFloat(product.price).toLocaleString()}</div>
                            <button class="btn-add-to-cart">Manage</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    // Render preview
    function renderPreview() {
        const publishedProducts = products.filter(p => p.status === 'published');
        mockupProducts.innerHTML = publishedProducts.slice(0, 3).map(product => `
            <div style="background: #fff; border: 1px solid #eee; border-radius: 16px; padding: 12px; display: flex; gap: 12px; align-items: center; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                <div style="width: 60px; height: 60px; ${product.thumbnail ? `background-image: url('${product.thumbnail}'); background-size: cover; background-position: center;` : 'background: #f1f1f1;'} border-radius: 8px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: #5046FA; overflow: hidden;">
                    ${!product.thumbnail ? `<i class="material-symbols-outlined" style="font-size: 24px;">${product.type === 'digital' ? 'download' : 'inventory_2'}</i>` : ''}
                </div>
                <div style="flex: 1; min-width: 0;">
                    <div style="font-size: 13px; font-weight: 700; color: #000; margin-bottom: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${product.name}</div>
                    <div style="font-size: 14px; font-weight: 800; color: #5046FA;">&#8358;${parseFloat(product.price).toLocaleString()}</div>
                </div>
                <i class="material-symbols-outlined" style="font-size: 18px; color: #ccc;">chevron_right</i>
            </div>
        `).join('');
    }

    // Filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            renderProducts();
        });
    });

    // Product type selection
    productTypeOptions.forEach(option => {
        option.addEventListener('click', () => {
            productTypeOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            selectedProductType = option.dataset.type;
            
            if (selectedProductType === 'digital') {
                digitalFields.style.display = 'block';
                physicalFields.style.display = 'none';
            } else {
                digitalFields.style.display = 'none';
                physicalFields.style.display = 'block';
            }
        });
    });

    // Image Upload Handling
    const thumbnailInput = document.getElementById('thumbnailInput');
    const thumbnailUpload = document.getElementById('thumbnailUpload');
    const thumbnailPreview = document.getElementById('thumbnailPreview');
    const productImagesInput = document.getElementById('productImagesInput');
    const productImagesUpload = document.getElementById('productImagesUpload');
    const productImagesPreview = document.getElementById('productImagesPreview');
    const uploadedCount = document.getElementById('uploadedCount');
    
    let thumbnailFile = null;
    let productImagesFiles = [];

    // Thumbnail upload
    if (thumbnailUpload) {
        thumbnailUpload.querySelector('.upload-btn').addEventListener('click', () => thumbnailInput.click());
        thumbnailUpload.addEventListener('click', (e) => {
            if (e.target.classList.contains('upload-btn')) return;
            thumbnailInput.click();
        });
        
        thumbnailInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file && file.size <= 5 * 1024 * 1024) {
                thumbnailFile = file;
                displayThumbnailPreview(file);
            } else if (file) {
                alert('Thumbnail must be under 5MB');
            }
        });
    }

    function displayThumbnailPreview(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            thumbnailPreview.style.display = 'flex';
            thumbnailPreview.innerHTML = `
                <img src="${e.target.result}" alt="Thumbnail">
                <div class="image-preview-info">
                    <div class="image-preview-name">${file.name}</div>
                    <div class="image-preview-size">${(file.size / 1024).toFixed(1)} KB</div>
                </div>
                <button class="image-preview-remove" type="button" onclick="removeThumbnail()">
                    <i class="material-symbols-outlined" style="font-size: 18px;">close</i>
                </button>
            `;
        };
        reader.readAsDataURL(file);
    }

    window.removeThumbnail = () => {
        thumbnailFile = null;
        thumbnailInput.value = '';
        thumbnailPreview.style.display = 'none';
    };

    // Product images upload (multiple)
    if (productImagesUpload) {
        productImagesUpload.querySelector('.upload-btn').addEventListener('click', () => productImagesInput.click());
        productImagesUpload.addEventListener('click', (e) => {
            if (e.target.classList.contains('upload-btn')) return;
            productImagesInput.click();
        });
        
        productImagesInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            const validFiles = files.filter(f => f.size <= 5 * 1024 * 1024);
            
            if (validFiles.length + productImagesFiles.length > 10) {
                alert('Maximum 10 product images allowed');
                return;
            }
            
            productImagesFiles = [...productImagesFiles, ...validFiles];
            displayProductImagesPreview();
            updateUploadCounter();
        });
    }

    function displayProductImagesPreview() {
        if (productImagesFiles.length === 0) {
            productImagesPreview.style.display = 'none';
            return;
        }
        
        productImagesPreview.style.display = 'grid';
        productImagesPreview.innerHTML = '';
        
        productImagesFiles.forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'image-grid-item';
                itemDiv.setAttribute('data-image-index', index);
                itemDiv.innerHTML = `
                    <img src="${e.target.result}" alt="Product ${index + 1}">
                    <button class="image-grid-remove" type="button" onclick="removeProductImage(${index})">
                        <i class="material-symbols-outlined">close</i>
                    </button>
                `;
                productImagesPreview.appendChild(itemDiv);
            };
            reader.readAsDataURL(file);
        });
    }

    function updateUploadCounter() {
        if (uploadedCount) {
            uploadedCount.textContent = productImagesFiles.length;
            const remaining = 10 - productImagesFiles.length;
            uploadedCount.parentElement.innerHTML = `
                <span id="uploadedCount">${productImagesFiles.length}</span>/10 images uploaded
                <span style="color: var(--primary-color); margin-left: 8px;">(${remaining} remaining)</span>
            `;
        }
    }

    window.removeProductImage = (index) => {
        productImagesFiles.splice(index, 1);
        displayProductImagesPreview();
        updateUploadCounter();
    };

    // Open modal
    const openModal = () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    // Attach to header button
    addProductBtns.forEach(btn => {
        btn.addEventListener('click', openModal);
    });

    // Attach to large empty state button
    if (addLargeBtn) {
        addLargeBtn.addEventListener('click', openModal);
    }

    // Close modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        // Reset form
        productNameInput.value = '';
        productDescInput.value = '';
        productPriceInput.value = '';
        productStatusSelect.value = 'draft';
        fileLinkInput.value = '';
        inventoryInput.value = '';
        shippingPriceInput.value = '';
        selectedProductType = null;
        productTypeOptions.forEach(opt => opt.classList.remove('selected'));
        digitalFields.style.display = 'none';
        physicalFields.style.display = 'none';
        // Reset image uploads
        if (thumbnailFile) window.removeThumbnail();
        productImagesFiles = [];
        if (productImagesPreview) productImagesPreview.style.display = 'none';
        if (productImagesInput) productImagesInput.value = '';
        updateUploadCounter();
    };

    closeModalBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Submit product
    submitBtn.addEventListener('click', async () => {
        if (!selectedProductType) {
            alert('Please select a product type');
            return;
        }
        if (!productNameInput.value || !productPriceInput.value) {
            alert('Please fill in product name and price');
            return;
        }

        const newProduct = {
            id: Date.now(),
            type: selectedProductType,
            name: productNameInput.value,
            description: productDescInput.value,
            price: productPriceInput.value,
            status: productStatusSelect.value,
            createdAt: new Date().toISOString()
        };

        // Store thumbnail image
        if (thumbnailFile) {
            const reader = new FileReader();
            reader.onload = (e) => {
                newProduct.thumbnail = e.target.result;
                saveProduct(newProduct);
            };
            reader.readAsDataURL(thumbnailFile);
        } else {
            saveProduct(newProduct);
        }
    });

    function saveProduct(newProduct) {
        if (selectedProductType === 'digital') {
            newProduct.deliveryMethod = deliveryMethodSelect.value;
            newProduct.fileLink = fileLinkInput.value;
        } else {
            newProduct.inventory = inventoryInput.value || null;
            newProduct.shippingPrice = shippingPriceInput.value || 0;
        }

        products.unshift(newProduct);
        localStorage.setItem('productsData', JSON.stringify(products));
        
        closeModal();
        renderProducts();
        renderPreview();
    }

    initProducts();
});
