document.addEventListener('DOMContentLoaded', () => {
    // Sample Transaction Data
    const transactions = [
        { id: 'TX-9901', date: '2024-02-04', type: 'Earning', amount: 26.00, status: 'escrow', details: 'Order LF-1004' },
        { id: 'TX-9902', date: '2024-02-03', type: 'Earning', amount: 45.00, status: 'escrow', details: 'Order LF-1005' },
        { id: 'TX-9890', date: '2024-02-01', type: 'Payout', amount: -500.00, status: 'completed', details: 'Withdrawal to Chase' },
        { id: 'TX-9885', date: '2024-01-28', type: 'Earning', amount: 15.00, status: 'released', details: 'Order LF-0988' },
        { id: 'TX-9880', date: '2024-01-25', type: 'Payout', amount: -250.00, status: 'failed', details: 'Withdrawal to Chase' }
    ];

    // Sample Payout Schedule
    const schedule = [
        { date: 'Feb 10, 2024', amount: 120.00 },
        { date: 'Feb 15, 2024', amount: 350.00 },
        { date: 'Feb 18, 2024', amount: 370.00 }
    ];

    const transactionsBody = document.getElementById('transactionsBody');
    const payoutSchedule = document.getElementById('payoutSchedule');
    const withdrawModal = document.getElementById('withdrawModal');
    const withdrawBtn = document.getElementById('withdrawBtn');
    const closeWithdrawModal = document.getElementById('closeWithdrawModal');
    const confirmWithdrawBtn = document.getElementById('confirmWithdrawBtn');

    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Render Transactions
    function renderTransactions(filter = 'all') {
        let filtered = transactions;
        if (filter === 'earnings') filtered = transactions.filter(t => t.type === 'Earning');
        if (filter === 'payouts') filtered = transactions.filter(t => t.type === 'Payout');

        if (!transactionsBody) return;

        transactionsBody.innerHTML = filtered.map(tx => `
            <tr>
                <td>
                    <div style="font-weight: 600;">${tx.id}</div>
                    <div style="font-size: 11px; color: #64748B;">${tx.details}</div>
                </td>
                <td>${tx.date}</td>
                <td>${tx.type}</td>
                <td style="font-weight: 700; color: ${tx.amount > 0 ? '#10B981' : '#0F172A'};">
                    ${tx.amount > 0 ? '+' : ''}${tx.amount.toFixed(2)}
                </td>
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span class="status-badge badge-${tx.status}">${capitalize(tx.status)}</span>
                        ${tx.status === 'failed' ? '<button class="btn-retry" data-id="'+tx.id+'">Retry</button>' : ''}
                    </div>
                </td>
            </tr>
        `).join('');

        // Retry listeners
        document.querySelectorAll('.btn-retry').forEach(btn => {
            btn.addEventListener('click', () => {
                const txId = btn.dataset.id;
                alert(`Retrying payout ${txId}...`);
                const tx = transactions.find(t => t.id === txId);
                if (tx) tx.status = 'pending';
                renderTransactions();
            });
        });
    }

    // Render Schedule
    function renderSchedule() {
        if (!payoutSchedule) return;
        payoutSchedule.innerHTML = schedule.map(item => `
            <div class="payout-item">
                <div class="payout-date">${item.date}</div>
                <div class="payout-amount">$${item.amount.toFixed(2)}</div>
            </div>
        `).join('');
    }

    // Modal Logic
    if (withdrawBtn) {
        withdrawBtn.addEventListener('click', () => {
            withdrawModal.style.display = 'flex';
        });
    }

    if (closeWithdrawModal) {
        closeWithdrawModal.addEventListener('click', () => {
            withdrawModal.style.display = 'none';
        });
    }

    if (confirmWithdrawBtn) {
        confirmWithdrawBtn.addEventListener('click', () => {
            const amount = document.getElementById('withdrawAmount').value;
            if (amount > 0 && amount <= 2450) {
                alert(`Withdrawal of $${amount} initiated successfully!`);
                withdrawModal.style.display = 'none';
                
                // Add to history
                transactions.unshift({
                    id: 'TX-' + Math.floor(1000 + Math.random() * 9000),
                    date: new Date().toISOString().split('T')[0],
                    type: 'Payout',
                    amount: -parseFloat(amount),
                    status: 'completed',
                    details: 'Withdrawal to Chase'
                });
                renderTransactions();
            } else {
                alert('Please enter a valid amount.');
            }
        });
    }

    // Filter Listeners
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTransactions(btn.textContent.toLowerCase());
        });
    });

    // Initial Render
    renderTransactions();
    renderSchedule();
});
