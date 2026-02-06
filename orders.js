document.addEventListener('DOMContentLoaded', () => {
    console.log('Orders JS initialized');

    // Sample Orders Data
    const orders = [
        {
            id: 'LF-1001',
            date: '2024-02-01',
            buyer: { name: 'Sarah Wilson', email: 'sarah.w@example.com', address: '456 Oak Ave, London, UK' },
            product: { name: 'Summer Dreams Lip Oil', type: 'Physical Product', price: 26.00, img: '#FFC0CB' },
            total: 31.00,
            status: 'pending',
            transactionId: 'ch_3Nabc123x789'
        },
        {
            id: 'LF-1002',
            date: '2024-02-02',
            buyer: { name: 'Michael Chen', email: 'm.chen@example.com', address: 'Digital Delivery' },
            product: { name: 'Creator Portfolio Template', type: 'Digital Product', price: 45.00, img: '#E5E7EB' },
            total: 45.00,
            status: 'completed',
            transactionId: 'ch_3Nxyz456p012'
        },
        {
            id: 'LF-1003',
            date: '2024-02-03',
            buyer: { name: 'Emma Thompson', email: 'emma.t@example.com', address: '789 Pine St, New York, US' },
            product: { name: 'Premium Texture Pack', type: 'Digital Product', price: 15.00, img: '#6366F1' },
            total: 15.00,
            status: 'shipped',
            transactionId: 'ch_3Nabcp098qwe',
            tracking: 'TRK9988776655'
        }
    ];

    const ordersTableBody = document.getElementById('ordersTableBody');
    const ordersEmptyState = document.getElementById('ordersEmptyState');
    const orderDetailsModal = document.getElementById('orderDetailsModal');
    const trackingModal = document.getElementById('trackingModal');
    let currentSelectedOrder = null;

    function capitalize(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Render Orders
    function renderOrders(filter = 'all') {
        const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);
        
        if (!ordersTableBody) return;

        if (filteredOrders.length === 0) {
            ordersTableBody.innerHTML = '';
            ordersEmptyState.style.display = 'block';
            return;
        }

        if (ordersEmptyState) ordersEmptyState.style.display = 'none';
        
        ordersTableBody.innerHTML = filteredOrders.map(order => `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>${order.date}</td>
                <td>
                    <div style="font-weight: 600;">${order.buyer.name}</div>
                    <div style="font-size: 12px; color: #64748B;">${order.buyer.email}</div>
                </td>
                <td>${order.product.name}</td>
                <td>$${order.total.toFixed(2)}</td>
                <td><span class="status-badge badge-${order.status}">${capitalize(order.status)}</span></td>
                <td><button class="btn-view-order" data-id="${order.id}">View Details</button></td>
            </tr>
        `).join('');
    }

    // Show Details
    function showOrderDetails(orderId) {
        console.log('Showing details for:', orderId);
        const order = orders.find(o => o.id === orderId);
        if (!order) return;
        
        currentSelectedOrder = order;

        if (document.getElementById('detailOrderId')) document.getElementById('detailOrderId').textContent = `Order ${order.id}`;
        
        const statusBadge = document.getElementById('detailStatus');
        if (statusBadge) {
            statusBadge.textContent = capitalize(order.status);
            statusBadge.className = `status-badge badge-${order.status}`;
        }

        if (document.getElementById('buyerName')) document.getElementById('buyerName').textContent = order.buyer.name;
        if (document.getElementById('buyerEmail')) document.getElementById('buyerEmail').textContent = order.buyer.email;
        if (document.getElementById('buyerAddress')) document.getElementById('buyerAddress').textContent = order.buyer.address;

        if (document.getElementById('productName')) document.getElementById('productName').textContent = order.product.name;
        if (document.getElementById('productType')) document.getElementById('productType').textContent = order.product.type;
        if (document.getElementById('productImg')) document.getElementById('productImg').style.backgroundColor = order.product.img;
        if (document.getElementById('paymentTotal')) document.getElementById('paymentTotal').textContent = `$${order.total.toFixed(2)}`;
        if (document.getElementById('transactionId')) document.getElementById('transactionId').textContent = order.transactionId;

        // Shipping logic
        const shippingText = document.getElementById('shippingStatusText');
        const trackingInfo = document.getElementById('trackingInfo');
        const fulfillmentActions = document.getElementById('fulfillmentActions');

        if (shippingText) {
            if (order.status === 'shipped' || order.status === 'completed') {
                shippingText.textContent = order.status === 'shipped' ? 'Shipped' : 'Completed';
                if (fulfillmentActions) fulfillmentActions.style.display = 'none';
                if (trackingInfo) {
                    if (order.tracking) {
                        trackingInfo.style.display = 'block';
                        const tLink = document.getElementById('trackingLink');
                        if (tLink) tLink.textContent = order.tracking;
                    } else {
                        trackingInfo.style.display = 'none';
                    }
                }
            } else {
                shippingText.textContent = 'Not yet shipped';
                if (fulfillmentActions) fulfillmentActions.style.display = 'flex';
                if (trackingInfo) trackingInfo.style.display = 'none';
            }
        }

        if (orderDetailsModal) {
            orderDetailsModal.style.display = 'flex';
            console.log('Modal displayed');
        }
    }

    // Event Delegation for View Details Buttons
    if (ordersTableBody) {
        ordersTableBody.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn-view-order');
            if (btn) {
                showOrderDetails(btn.dataset.id);
            }
        });
    }

    // Modal Closing Logic (Reusable)
    function setupModalClose(modalId, closeBtnId, cancelBtnId) {
        const modal = document.getElementById(modalId);
        const closeBtn = document.getElementById(closeBtnId);
        const cancelBtn = document.getElementById(cancelBtnId);

        const close = () => { if (modal) modal.style.display = 'none'; };

        if (closeBtn) closeBtn.addEventListener('click', close);
        if (cancelBtn) cancelBtn.addEventListener('click', close);
        
        // Close on overlay click
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) close();
            });
        }
    }

    setupModalClose('orderDetailsModal', 'closeDetailsModal', null);
    setupModalClose('trackingModal', 'closeTrackingModal', 'cancelTrackingBtn');

    // Fulfillment Actions
    const markShippedBtn = document.getElementById('markShippedBtn');
    if (markShippedBtn) {
        markShippedBtn.addEventListener('click', () => {
            if (currentSelectedOrder) {
                currentSelectedOrder.status = 'shipped';
                renderOrders();
                showOrderDetails(currentSelectedOrder.id);
            }
        });
    }

    const addTrackingBtn = document.getElementById('addTrackingBtn');
    if (addTrackingBtn) {
        addTrackingBtn.addEventListener('click', () => {
            if (trackingModal) trackingModal.style.display = 'flex';
        });
    }

    const saveTrackingBtn = document.getElementById('saveTrackingBtn');
    if (saveTrackingBtn) {
        saveTrackingBtn.addEventListener('click', () => {
            const trackingVal = document.getElementById('trackingInput').value;
            if (trackingVal && currentSelectedOrder) {
                currentSelectedOrder.tracking = trackingVal;
                currentSelectedOrder.status = 'shipped';
                if (trackingModal) trackingModal.style.display = 'none';
                renderOrders();
                showOrderDetails(currentSelectedOrder.id);
            }
        });
    }

    const refundOrderBtn = document.getElementById('refundOrderBtn');
    if (refundOrderBtn) {
        refundOrderBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to refund this order?')) {
                currentSelectedOrder.status = 'refunded';
                renderOrders();
                showOrderDetails(currentSelectedOrder.id);
            }
        });
    }

    // Filter Tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderOrders(tab.dataset.filter);
        });
    });

    // Initial Render
    renderOrders();
});
