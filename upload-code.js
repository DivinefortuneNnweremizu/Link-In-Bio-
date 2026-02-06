// Image Upload Handling
const thumbnailInput = document.getElementById('thumbnailInput');
const thumbnailUpload = document.getElementById('thumbnailUpload');
const thumbnailPreview = document.getElementById('thumbnailPreview');
const productImagesInput = document.getElementById('productImagesInput');
const productImagesUpload = document.getElementById('productImagesUpload');
const productImagesPreview = document.getElementById('productImagesPreview');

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
            <button class="image-preview-remove" onclick="removeThumbnail()">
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
    });
}

function displayProductImagesPreview() {
    if (productImagesFiles.length === 0) {
        productImagesPreview.style.display = 'none';
        return;
    }
    
    productImagesPreview.style.display = 'grid';
    productImagesPreview.innerHTML = productImagesFiles.map((file, index) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const item = document.querySelector(`[data-image-index="${index}"]`);
            if (item) item.querySelector('img').src = e.target.result;
        };
        reader.readAsDataURL(file);
        
        return `
            <div class="image-grid-item" data-image-index="${index}">
                <img src="" alt="Product ${index + 1}">
                <button class="image-grid-remove" onclick="removeProductImage(${index})">
                    <i class="material-symbols-outlined">close</i>
                </button>
            </div>
        `;
    }).join('');
}

window.removeProductImage = (index) => {
    productImagesFiles.splice(index, 1);
    displayProductImagesPreview();
};
