document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.settings-nav-item');
    const sections = document.querySelectorAll('.settings-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.dataset.tab;

            // Update nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update sections
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === `${tabId}-section`) {
                    section.classList.add('active');
                }
            });
        });
    });

    // --- PAYMENT SETTINGS LOGIC ---
    const withdrawalModal = document.getElementById('withdrawalModal');
    const addWithdrawalBtn = document.getElementById('addWithdrawalBtn');
    const closeWithdrawalModal = document.getElementById('closeWithdrawalModal');
    const cancelWithdrawal = document.getElementById('cancelWithdrawal');
    const withdrawalType = document.getElementById('withdrawalType');
    const bankFields = document.getElementById('bankFields');
    const saveWithdrawal = document.getElementById('saveWithdrawal');
    const withdrawalList = document.getElementById('withdrawalList');

    // Toggle fields based on type
    if (withdrawalType) {
        withdrawalType.addEventListener('change', () => {
            if (withdrawalType.value === 'bank') {
                bankFields.style.display = 'block';
            } else {
                bankFields.style.display = 'none';
            }
        });
    }

    // Modal Control
    const openModal = (title = 'Add Withdrawal Method', data = null) => {
        document.getElementById('withdrawalModalTitle').textContent = title;
        if (data) {
            // Fill form with data (mock)
            withdrawalType.value = data.type;
            withdrawalType.dispatchEvent(new Event('change'));
        } else {
            document.getElementById('withdrawalForm').reset();
            withdrawalType.dispatchEvent(new Event('change'));
        }
        withdrawalModal.style.display = 'flex';
    };

    if (addWithdrawalBtn) {
        addWithdrawalBtn.addEventListener('click', () => openModal());
    }

    [closeWithdrawalModal, cancelWithdrawal].forEach(btn => {
        if (btn) btn.addEventListener('click', () => {
            withdrawalModal.style.display = 'none';
        });
    });

    if (saveWithdrawal) {
        saveWithdrawal.addEventListener('click', () => {
            saveWithdrawal.textContent = 'Saving...';
            saveWithdrawal.disabled = true;
            setTimeout(() => {
                withdrawalModal.style.display = 'none';
                saveWithdrawal.textContent = 'Save Account';
                saveWithdrawal.disabled = false;
                alert('Withdrawal method saved successfully!');
            }, 1000);
        });
    }

    // Dynamic Actions (Delegation)
    if (withdrawalList) {
        withdrawalList.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;

            if (btn.classList.contains('edit-withdrawal')) {
                openModal('Edit Withdrawal Method', { type: 'bank' });
            } else if (btn.classList.contains('delete-withdrawal')) {
                if (confirm('Are you sure you want to remove this withdrawal method?')) {
                    btn.closest('.withdrawal-card').remove();
                }
            }
        });
    }

    // Disconnect Logic
    document.querySelectorAll('.btn-text-danger').forEach(btn => {
        btn.addEventListener('click', () => {
            const method = btn.closest('.payment-method-card').querySelector('.method-name').textContent;
            if (confirm(`Are you sure you want to disconnect ${method}? You won't be able to accept payments through this method until re-connected.`)) {
                const card = btn.closest('.payment-method-card');
                card.classList.add('disconnected');
                card.querySelector('.method-status').textContent = 'Not connected';
                card.querySelector('.method-status').classList.remove('connected');
                btn.textContent = 'Connect';
                btn.className = 'btn-text-primary';
            }
        });
    });

    // Handle form submissions
    document.querySelectorAll('.settings-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = 'Saving...';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'Saved!';
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                }, 2000);
            }, 1000);
        });
    });
});
