document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const creatorTitle = document.getElementById('creatorTitle');
    const fontPickerTrigger = document.getElementById('fontPickerTrigger');
    const selectedFontName = document.getElementById('selectedFontName');
    const fontModalOverlay = document.getElementById('fontModalOverlay');
    const closeFontModal = document.getElementById('closeFontModal');
    const colorPickerTrigger = document.getElementById('colorPickerTrigger');
    const colorPickerPopup = document.getElementById('colorPickerPopup');
    const fontColorPreview = document.getElementById('fontColorPreview');
    const fontColorText = document.getElementById('fontColorText');
    const previewUrlText = document.getElementById('preview-url-text');
    
    // Mockup Elements
    const mockupTitle = document.getElementById('mockupTitle');
    const mockupProfile = document.getElementById('mockupProfile');
    const mockupBio = document.getElementById('mockupBio');
    const profilePreview = document.getElementById('profilePreview');
    const profileInput = document.getElementById('profileInput');
    const editImgBtn = document.getElementById('editImgBtn');

    // Wallpaper/Background Elements
    const bgColorPickerTrigger = document.getElementById('bgColorPickerTrigger');
    const bgColorPreview = document.getElementById('bgColorPreview');
    const bgColorText = document.getElementById('bgColorText');

    // Color Picker Elements
    const cpSaturation = document.getElementById('cpSaturation');
    const cpCursor = document.getElementById('cpCursor');
    const cpHueSlider = document.getElementById('cpHueSlider');
    const cpHueCursor = document.getElementById('cpHueCursor');
    const cpHexInput = document.getElementById('cpHexInput');
    
    // Text Section Elements
    const pageFontPickerTrigger = document.getElementById('pageFontPickerTrigger');
    const selectedPageFontName = document.getElementById('selectedPageFontName');
    const pageTextColorPickerTrigger = document.getElementById('pageTextColorPickerTrigger');
    const pageTextColorPreview = document.getElementById('pageTextColorPreview');
    const pageTextColorText = document.getElementById('pageTextColorText');
    
    const titleFontPickerTrigger = document.getElementById('titleFontPickerTrigger');
    const selectedTitleFontName = document.getElementById('selectedTitleFontName');
    const titleTextColorPickerTrigger = document.getElementById('titleTextColorPickerTrigger');
    const titleTextColorPreview = document.getElementById('titleTextColorPreview');
    const titleTextColorText = document.getElementById('titleTextColorText');

    const btnColorPickerTrigger = document.getElementById('btnColorPickerTrigger');
    const btnColorPreview = document.getElementById('btnColorPreview');
    const btnColorText = document.getElementById('btnColorText');

    const btnTextColorPickerTrigger = document.getElementById('btnTextColorPickerTrigger');
    const btnTextColorPreview = document.getElementById('btnTextColorPreview');
    const btnTextColorText = document.getElementById('btnTextColorText');

    // Centralized Colors Selections
    const centralBgPickerTrigger = document.getElementById('centralBgPickerTrigger');
    const centralBgColorPreview = document.getElementById('centralBgColorPreview');
    const centralBgColorText = document.getElementById('centralBgColorText');

    const centralBtnPickerTrigger = document.getElementById('centralBtnPickerTrigger');
    const centralBtnColorPreview = document.getElementById('centralBtnColorPreview');
    const centralBtnColorText = document.getElementById('centralBtnColorText');

    const centralBtnTextPickerTrigger = document.getElementById('centralBtnTextPickerTrigger');
    const centralBtnTextColorPreview = document.getElementById('centralBtnTextColorPreview');
    const centralBtnTextColorText = document.getElementById('centralBtnTextColorText');

    const centralPageTextPickerTrigger = document.getElementById('centralPageTextPickerTrigger');
    const centralPageTextColorPreview = document.getElementById('centralPageTextColorPreview');
    const centralPageTextColorText = document.getElementById('centralPageTextColorText');

    const centralTitleTextPickerTrigger = document.getElementById('centralTitleTextPickerTrigger');
    const centralTitleTextColorPreview = document.getElementById('centralTitleTextColorPreview');
    const centralTitleTextColorText = document.getElementById('centralTitleTextColorText');


    // State
    const username = localStorage.getItem('username') || 'user';
    let currentHue = 0;
    let currentSat = 0;
    let currentVal = 100;
    let activePicker = 'font'; // 'font' (header), 'bg', 'pageText', 'titleText', 'btn', 'btnText'
    let currentFontTarget = 'headerTitle'; // 'headerTitle', 'pageText', 'titleText'

    previewUrlText.textContent = `linkflow.com/${username}`;
    const displayName = localStorage.getItem('displayName') || 'Username';
    const profilePic = localStorage.getItem('profilePic');
    creatorTitle.value = displayName;
    mockupTitle.textContent = displayName;

    if (profilePic) {
        mockupProfile.src = profilePic;
        profilePreview.src = profilePic;
    }

    // Font Modal Logic
    function setupFontPicker(trigger, target) {
        trigger.addEventListener('click', () => {
            currentFontTarget = target;
            fontModalOverlay.style.display = 'flex';
        });
    }

    setupFontPicker(fontPickerTrigger, 'headerTitle');
    setupFontPicker(pageFontPickerTrigger, 'pageText');
    setupFontPicker(titleFontPickerTrigger, 'titleText');

    closeFontModal.addEventListener('click', () => {
        fontModalOverlay.style.display = 'none';
    });

    document.querySelectorAll('.font-option').forEach(option => {
        option.addEventListener('click', () => {
            const font = option.dataset.font;
            
            if (currentFontTarget === 'headerTitle') {
                mockupTitle.style.fontFamily = font;
                selectedFontName.textContent = font;
            } else if (currentFontTarget === 'pageText') {
                mockupBio.style.fontFamily = font;
                selectedPageFontName.textContent = font;
            } else if (currentFontTarget === 'titleText') {
                mockupTitle.style.fontFamily = font;
                selectedTitleFontName.textContent = font;
            }
            
            document.querySelectorAll('.font-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            
            fontModalOverlay.style.display = 'none';
        });
    });

    // Color Picker Logic
    function handleColorPicker(trigger, type) {
        trigger.addEventListener('click', (e) => {
            activePicker = type;
            const rect = trigger.getBoundingClientRect();
            
            const popupHeight = 320;
            let top = rect.top - popupHeight - 10;
            if (top < 20) top = rect.bottom + 10;

            colorPickerPopup.style.position = 'fixed';
            colorPickerPopup.style.top = `${top}px`;
            colorPickerPopup.style.left = `${rect.left}px`;
            colorPickerPopup.style.display = colorPickerPopup.style.display === 'block' ? 'none' : 'block';
            e.stopPropagation();
        });
    }

    handleColorPicker(colorPickerTrigger, 'font');
    handleColorPicker(bgColorPickerTrigger, 'bg');
    handleColorPicker(pageTextColorPickerTrigger, 'pageText');
    handleColorPicker(titleTextColorPickerTrigger, 'titleText');
    handleColorPicker(btnColorPickerTrigger, 'btn');
    handleColorPicker(btnTextColorPickerTrigger, 'btnText');

    // Handle Centralized Pickers
    handleColorPicker(centralBgPickerTrigger, 'bg');
    handleColorPicker(centralBtnPickerTrigger, 'btn');
    handleColorPicker(centralBtnTextPickerTrigger, 'btnText');
    handleColorPicker(centralPageTextPickerTrigger, 'pageText');
    handleColorPicker(centralTitleTextPickerTrigger, 'titleText');

    document.addEventListener('click', (e) => {
        if (!colorPickerPopup.contains(e.target) && 
            !colorPickerTrigger.contains(e.target) && 
            !bgColorPickerTrigger.contains(e.target) &&
            !pageTextColorPickerTrigger.contains(e.target) &&
            !titleTextColorPickerTrigger.contains(e.target) &&
            !btnColorPickerTrigger.contains(e.target) &&
            !btnTextColorPickerTrigger.contains(e.target) &&
            !centralBgPickerTrigger.contains(e.target) &&
            !centralBtnPickerTrigger.contains(e.target) &&
            !centralBtnTextPickerTrigger.contains(e.target) &&
            !centralPageTextPickerTrigger.contains(e.target) &&
            !centralTitleTextPickerTrigger.contains(e.target)) {
            colorPickerPopup.style.display = 'none';
        }
    });

    cpHueSlider.addEventListener('mousedown', startHueDrag);
    cpSaturation.addEventListener('mousedown', startSatDrag);

    function startHueDrag(e) {
        updateHue(e);
        window.addEventListener('mousemove', updateHue);
        window.addEventListener('mouseup', () => window.removeEventListener('mousemove', updateHue));
    }

    function updateHue(e) {
        const rect = cpHueSlider.getBoundingClientRect();
        let x = e.clientX - rect.left;
        x = Math.max(0, Math.min(x, rect.width));
        const percent = x / rect.width;
        currentHue = percent * 360;
        
        cpHueCursor.style.left = `${percent * 100}%`;
        cpSaturation.style.backgroundColor = `hsl(${currentHue}, 100%, 50%)`;
        applyColor();
    }

    function startSatDrag(e) {
        updateSat(e);
        window.addEventListener('mousemove', updateSat);
        window.addEventListener('mouseup', () => window.removeEventListener('mousemove', updateSat));
    }

    function updateSat(e) {
        const rect = cpSaturation.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;
        x = Math.max(0, Math.min(x, rect.width));
        y = Math.max(0, Math.min(y, rect.height));
        
        currentSat = (x / rect.width) * 100;
        currentVal = 100 - (y / rect.height) * 100;

        cpCursor.style.left = `${x}px`;
        cpCursor.style.top = `${y}px`;
        applyColor();
    }

    function applyColor() {
        const color = hsvToHex(currentHue, currentSat, currentVal);
        const previewContent = document.querySelector('.preview-content');

        if (activePicker === 'font') {
            mockupTitle.style.color = color;
            fontColorPreview.style.background = color;
            fontColorText.textContent = color.toUpperCase();
            // Sync with other Title pickers
            titleTextColorPreview.style.background = color;
            titleTextColorText.textContent = color.toUpperCase();
            centralTitleTextColorPreview.style.background = color;
            centralTitleTextColorText.textContent = color.toUpperCase();
        } else if (activePicker === 'bg') {
            previewContent.style.background = color;
            bgColorPreview.style.background = color;
            bgColorText.textContent = color.toUpperCase();
            centralBgColorPreview.style.background = color;
            centralBgColorText.textContent = color.toUpperCase();
            
            // Auto adjustment for background color
            if (currentVal > 60) {
                previewContent.style.color = '#000';
                mockupBio.style.color = 'rgba(0, 0, 0, 0.6)';
            } else {
                previewContent.style.color = '#fff';
                mockupBio.style.color = 'rgba(255, 255, 255, 0.7)';
            }
        } else if (activePicker === 'pageText') {
            mockupBio.style.color = color;
            pageTextColorPreview.style.background = color;
            pageTextColorText.textContent = color.toUpperCase();
            centralPageTextColorPreview.style.background = color;
            centralPageTextColorText.textContent = color.toUpperCase();
        } else if (activePicker === 'titleText') {
            mockupTitle.style.color = color;
            titleTextColorPreview.style.background = color;
            titleTextColorText.textContent = color.toUpperCase();
            centralTitleTextColorPreview.style.background = color;
            centralTitleTextColorText.textContent = color.toUpperCase();
            // Sync with Header picker
            fontColorPreview.style.background = color;
            fontColorText.textContent = color.toUpperCase();
        } else if (activePicker === 'btn') {
            document.querySelectorAll('.preview-content .preview-btn').forEach(btn => {
                btn.style.backgroundColor = color;
                if (btn.classList.contains('outline')) btn.style.borderColor = color;
            });
            btnColorPreview.style.background = color;
            btnColorText.textContent = color.toUpperCase();
            centralBtnColorPreview.style.background = color;
            centralBtnColorText.textContent = color.toUpperCase();
        } else if (activePicker === 'btnText') {
            document.querySelectorAll('.preview-content .preview-btn').forEach(btn => {
                btn.style.color = color;
            });
            btnTextColorPreview.style.background = color;
            btnTextColorText.textContent = color.toUpperCase();
            centralBtnTextColorPreview.style.background = color;
            centralBtnTextColorText.textContent = color.toUpperCase();
        }
        cpHexInput.value = color.toUpperCase();
    }

    function hsvToHex(h, s, v) {
        s /= 100; v /= 100;
        let f = (n, k = (n + h / 60) % 6) => v * (1 - s * Math.max(Math.min(k, 4 - k, 1), 0));
        let rgb = [f(5), f(3), f(1)].map(x => Math.round(x * 255).toString(16).padStart(2, '0'));
        return `#${rgb.join('')}`;
    }

    document.querySelectorAll('.s-color').forEach(colorBtn => {
        colorBtn.addEventListener('click', () => {
            const color = colorBtn.dataset.color;
            const previewContent = document.querySelector('.preview-content');

            if (activePicker === 'font') {
                mockupTitle.style.color = color;
                fontColorPreview.style.background = color;
                fontColorText.textContent = color.toUpperCase();
                // Sync
                titleTextColorPreview.style.background = color;
                titleTextColorText.textContent = color.toUpperCase();
                centralTitleTextColorPreview.style.background = color;
                centralTitleTextColorText.textContent = color.toUpperCase();
            } else if (activePicker === 'bg') {
                previewContent.style.background = color;
                bgColorPreview.style.background = color;
                bgColorText.textContent = color.toUpperCase();
                centralBgColorPreview.style.background = color;
                centralBgColorText.textContent = color.toUpperCase();
                
                if (color === '#ffffff') {
                    previewContent.style.color = '#000';
                    document.getElementById('mockupBio').style.color = 'rgba(0,0,0,0.6)';
                } else {
                    previewContent.style.color = '#fff';
                    document.getElementById('mockupBio').style.color = 'rgba(255,255,255,0.7)';
                }
            } else if (activePicker === 'pageText') {
                mockupBio.style.color = color;
                pageTextColorPreview.style.background = color;
                pageTextColorText.textContent = color.toUpperCase();
                centralPageTextColorPreview.style.background = color;
                centralPageTextColorText.textContent = color.toUpperCase();
            } else if (activePicker === 'titleText') {
                mockupTitle.style.color = color;
                titleTextColorPreview.style.background = color;
                titleTextColorText.textContent = color.toUpperCase();
                centralTitleTextColorPreview.style.background = color;
                centralTitleTextColorText.textContent = color.toUpperCase();
                // Sync
                fontColorPreview.style.background = color;
                fontColorText.textContent = color.toUpperCase();
            } else if (activePicker === 'btn') {
                document.querySelectorAll('.preview-content .preview-btn').forEach(btn => {
                    btn.style.backgroundColor = color;
                    if (btn.classList.contains('outline')) btn.style.borderColor = color;
                });
                btnColorPreview.style.background = color;
                btnColorText.textContent = color.toUpperCase();
                centralBtnColorPreview.style.background = color;
                centralBtnColorText.textContent = color.toUpperCase();
            } else if (activePicker === 'btnText') {
                document.querySelectorAll('.preview-content .preview-btn').forEach(btn => {
                    btn.style.color = color;
                });
                btnTextColorPreview.style.background = color;
                btnTextColorText.textContent = color.toUpperCase();
                centralBtnTextColorPreview.style.background = color;
                centralBtnTextColorText.textContent = color.toUpperCase();
            }
            cpHexInput.value = color.toUpperCase();
        });
    });

    // Wallpaper Selection Logic
    document.querySelectorAll('.wallpaper-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.wallpaper-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            const style = card.dataset.wallpaper;
            const previewContent = document.querySelector('.preview-content');

            if (style === 'fill') {
                previewContent.style.backgroundImage = 'none';
            } else if (style === 'gradient') {
                previewContent.style.backgroundImage = 'linear-gradient(135deg, #1e3a8a 0%, #000 100%)';
            } else if (style === 'blur') {
                previewContent.style.backgroundImage = "url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1000&auto=format&fit=crop')";
                previewContent.style.backgroundSize = 'cover';
                previewContent.style.backdropFilter = 'blur(20px)';
            } else if (style === 'pattern') {
                previewContent.style.backgroundColor = '#000';
                previewContent.style.backgroundImage = 'radial-gradient(#333 0.5px, #000 0.5px)';
                previewContent.style.backgroundSize = '10px 10px';
            }
        });
    });

    // Profile Image Upload
    editImgBtn.addEventListener('click', () => {
        profileInput.click();
    });

    profileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const imageData = event.target.result;
                mockupProfile.src = imageData;
                profilePreview.src = imageData;
                localStorage.setItem('profilePic', imageData);
            };
            reader.readAsDataURL(file);
        }
    });

    // Title Input Sync
    creatorTitle.addEventListener('input', (e) => {
        mockupTitle.textContent = e.target.value || 'Your Title';
    });

    // Segmented Controls Handle
    document.querySelectorAll('.segmented-control').forEach(control => {
        control.addEventListener('click', (e) => {
            const segment = e.target.closest('.segment');
            if (!segment) return;

            // Update UI
            control.querySelectorAll('.segment').forEach(s => s.classList.remove('active'));
            segment.classList.add('active');

            // Handle logic based on data attributes
            if (segment.dataset.layout) {
                const layout = segment.dataset.layout;
                if (layout === 'classic') {
                    mockupProfile.style.width = '80px';
                    mockupProfile.style.height = '80px';
                    mockupProfile.style.borderRadius = '50%';
                    mockupProfile.style.marginTop = '0';
                } else {
                    mockupProfile.style.width = '100%';
                    mockupProfile.style.height = '120px';
                    mockupProfile.style.borderRadius = '0';
                    mockupProfile.style.marginTop = '-40px';
                }
            }

            if (segment.dataset.size) {
                const size = segment.dataset.size;
                mockupTitle.style.fontSize = size === 'small' ? '18px' : '28px';
            }
        });
    });

    // Category Switching
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.category-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            const category = item.dataset.cat;
            
            // Toggle settings panels
            document.querySelectorAll('.settings-section').forEach(section => {
                section.style.display = 'none';
            });
            
            const targetSection = document.getElementById(`section-${category}`);
            if (targetSection) {
                targetSection.style.display = 'block';
            }
        });
    });

    // Theme Selection Logic
    document.querySelectorAll('.theme-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            const theme = card.dataset.theme;
            const previewContent = document.querySelector('.preview-content');

            if (theme === 'custom') {
                // Return to default or open custom editor
                previewContent.style.background = '#000';
                previewContent.style.color = '#fff';
                document.getElementById('mockupBio').style.color = '#ccc';
            } else {
                // Apply theme styles to mockup
                const bgColor = card.style.getPropertyValue('--theme-bg');
                const textColor = card.style.getPropertyValue('--text-color');
                
                previewContent.style.background = bgColor;
                previewContent.style.color = textColor || '#fff';
                
                // Adjust bio text color based on main text color
                const mockupBio = document.getElementById('mockupBio');
                if (textColor === '#000') {
                    mockupBio.style.color = 'rgba(0, 0, 0, 0.6)';
                } else {
                    mockupBio.style.color = 'rgba(255, 255, 255, 0.7)';
                }
            }
        });
    });

    // Theme Tabs
    document.querySelectorAll('.theme-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.theme-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            // Logic for filtering customizable/curated themes
        });
    });

    // Buttons Customization Logic
    function updateButtonMockup() {
        const style = document.querySelector('.style-grid .button-preview-card.active').dataset.btnStyle;
        const roundness = document.querySelector('.roundness-grid .button-preview-card.active').dataset.btnRoundness;
        const shadow = document.querySelector('.shadow-grid .button-preview-card.active').dataset.btnShadow;
        
        document.querySelectorAll('.preview-content .preview-btn').forEach(btn => {
            // Reset styles
            btn.className = 'preview-btn';
            btn.style.boxShadow = 'none';
            btn.style.border = 'none';
            
            // Apply Style
            btn.classList.add(style);
            if (style === 'outline') {
                btn.style.border = `1px solid ${btnColorText.textContent}`;
                btn.style.backgroundColor = 'transparent';
            } else if (style === 'clean') {
                btn.style.backgroundColor = 'rgba(255,255,255,0.1)';
            } else {
                btn.style.backgroundColor = btnColorText.textContent;
            }

            // Apply Roundness
            if (roundness === 'square') btn.style.borderRadius = '2px';
            else if (roundness === 'round') btn.style.borderRadius = '8px';
            else if (roundness === 'rounder') btn.style.borderRadius = '16px';
            else if (roundness === 'full') btn.style.borderRadius = '50px';

            // Apply Shadow
            if (shadow === 'soft') btn.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
            else if (shadow === 'strong') btn.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
            else if (shadow === 'hard') btn.style.boxShadow = `4px 4px 0 ${btnColorText.textContent === '#000000' ? '#333' : '#000'}`;
        });
    }

    document.querySelectorAll('.button-preview-grid .button-preview-card').forEach(card => {
        card.addEventListener('click', () => {
            const grid = card.closest('.button-preview-grid');
            grid.querySelectorAll('.button-preview-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            updateButtonMockup();
        });
    });

    // Ensure mockup buttons have the right class for selection
    const mockupLinkBtn = document.querySelector('.preview-content div[style*="background: #fff; color: #000;"]');
    const mockupShopBtn = document.querySelector('.preview-content div[style*="background: transparent; border: 1px solid #fff;"]');
    
    if (mockupLinkBtn) mockupLinkBtn.classList.add('preview-btn');
    if (mockupShopBtn) mockupShopBtn.classList.add('preview-btn');
});
