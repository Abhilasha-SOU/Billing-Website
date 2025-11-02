// localStorage Helper Functions
const StorageHelper = {
    // Menu Operations
    getMenu() {
        const menu = localStorage.getItem('restaurantMenu');
        return menu ? JSON.parse(menu) : [];
    },

    saveMenu(menu) {
        localStorage.setItem('restaurantMenu', JSON.stringify(menu));
    },

    // Orders Operations
    getOrders() {
        const orders = localStorage.getItem('restaurantOrders');
        return orders ? JSON.parse(orders) : [];
    },

    saveOrder(order) {
        const orders = this.getOrders();
        orders.push(order);
        localStorage.setItem('restaurantOrders', JSON.stringify(orders));
    },

        // Initialize default menu if empty
    initializeDefaultMenu() {
        if (this.getMenu().length === 0) {
            const defaultMenu = [
                { id: Date.now() + 1, name: 'Idly', price: 10, image: 'images/idly.jpeg' },
                { id: Date.now() + 2, name: 'Puttu', price: 45, image: 'images/puttu.jpeg' },
                { id: Date.now() + 3, name: 'Poori', price: 40, image: 'images/poori.jpg' },
                { id: Date.now() + 4, name: 'Coffee', price: 20, image: 'images/coffee.jpg' },
                { id: Date.now() + 5, name: 'Dosa', price: 40, image: 'images/dosa.jpg' },
                { id: Date.now() + 6, name: 'Vada', price: 10, image: 'images/vada.jpg' },
                { id: Date.now() + 7, name: 'Tea', price: 15, image: 'images/tea.jpeg' },
                { id: Date.now() + 7, name: 'Samosa', price: 10, image: 'images/samosa.jpeg' }
            ];
            this.saveMenu(defaultMenu);
        }
    }
};

// Menu Manager
const MenuManager = {
    currentEditingId: null,

    init() {
        StorageHelper.initializeDefaultMenu();
        this.renderMenu();
        this.renderMenuList();
        this.setupEventListeners();
    },

    setupEventListeners() {
        const manageMenuBtn = document.getElementById('manageMenuBtn');
        const closeModalBtn = document.getElementById('closeModalBtn');
        const cancelBtn = document.getElementById('cancelBtn');
        const menuForm = document.getElementById('menuForm');

        manageMenuBtn.addEventListener('click', () => {
            document.getElementById('menuModal').classList.add('active');
        });

        closeModalBtn.addEventListener('click', () => {
            this.closeModal();
        });

        cancelBtn.addEventListener('click', () => {
            this.closeModal();
        });

        menuForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveMenuItem();
        });

        // Close modal on outside click
        document.getElementById('menuModal').addEventListener('click', (e) => {
            if (e.target.id === 'menuModal') {
                this.closeModal();
            }
        });
    },

    renderMenu() {
        const menuGrid = document.getElementById('menuGrid');
        const menu = StorageHelper.getMenu();
        menuGrid.innerHTML = '';

        menu.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            menuItem.innerHTML = `
                <img src="${item.image || 'https://via.placeholder.com/200x150?text=' + encodeURIComponent(item.name)}" 
                     alt="${item.name}" 
                     class="menu-item-image"
                     onerror="this.src='https://via.placeholder.com/200x150?text=' + encodeURIComponent('${item.name}')">
                <div class="menu-item-info">
                    <div class="menu-item-name">${item.name}</div>
                    <div class="menu-item-price">₹${item.price}</div>
                </div>
            `;
            menuItem.addEventListener('click', () => {
                CartManager.addToCart(item);
            });
            menuGrid.appendChild(menuItem);
        });
    },

    renderMenuList() {
        const menuList = document.getElementById('menuList');
        const menu = StorageHelper.getMenu();
        menuList.innerHTML = '';

        menu.forEach(item => {
            const listItem = document.createElement('div');
            listItem.className = 'menu-list-item';
            listItem.innerHTML = `
                <div class="menu-list-item-info">
                    <img src="${item.image || 'https://via.placeholder.com/60x60?text=' + encodeURIComponent(item.name)}" 
                         alt="${item.name}" 
                         class="menu-list-item-image"
                         onerror="this.src='https://via.placeholder.com/60x60?text=' + encodeURIComponent('${item.name}')">
                    <div>
                        <div style="font-weight: bold;">${item.name}</div>
                        <div style="color: #666;">₹${item.price}</div>
                    </div>
                </div>
                <div class="menu-list-item-actions">
                    <button class="btn btn-edit" onclick="MenuManager.editMenuItem(${item.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-delete" onclick="MenuManager.deleteMenuItem(${item.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            `;
            menuList.appendChild(listItem);
        });
    },

    editMenuItem(id) {
        const menu = StorageHelper.getMenu();
        const item = menu.find(m => m.id === id);
        if (item) {
            this.currentEditingId = id;
            document.getElementById('itemId').value = id;
            document.getElementById('itemName').value = item.name;
            document.getElementById('itemPrice').value = item.price;
            document.getElementById('itemImage').value = item.image || '';
            document.getElementById('modalTitle').textContent = 'Edit Menu Item';
            document.getElementById('menuModal').classList.add('active');
        }
    },

    deleteMenuItem(id) {
        if (confirm('Are you sure you want to delete this item?')) {
            const menu = StorageHelper.getMenu();
            const filteredMenu = menu.filter(item => item.id !== id);
            StorageHelper.saveMenu(filteredMenu);
            this.renderMenu();
            this.renderMenuList();
        }
    },

    saveMenuItem() {
        const id = document.getElementById('itemId').value;
        const name = document.getElementById('itemName').value;
        const price = parseFloat(document.getElementById('itemPrice').value);
        const image = document.getElementById('itemImage').value;

        const menu = StorageHelper.getMenu();

        if (id && this.currentEditingId) {
            // Edit existing item
            const index = menu.findIndex(item => item.id === parseInt(id));
            if (index !== -1) {
                menu[index] = { id: parseInt(id), name, price, image };
            }
        } else {
            // Add new item
            const newItem = {
                id: Date.now(),
                name,
                price,
                image
            };
            menu.push(newItem);
        }

        StorageHelper.saveMenu(menu);
        this.renderMenu();
        this.renderMenuList();
        this.closeModal();
        this.resetForm();
    },

    closeModal() {
        document.getElementById('menuModal').classList.remove('active');
        this.resetForm();
    },

    resetForm() {
        this.currentEditingId = null;
        document.getElementById('menuForm').reset();
        document.getElementById('itemId').value = '';
        document.getElementById('modalTitle').textContent = 'Add Menu Item';
    }
};

// Cart Manager
const CartManager = {
    cart: [],

    init() {
        this.setupEventListeners();
        this.updateCartDisplay();
    },

    setupEventListeners() {
        document.getElementById('clearCartBtn').addEventListener('click', () => {
            this.clearCart();
        });
    },

    addToCart(item) {
        const existingItem = this.cart.find(cartItem => cartItem.id === item.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...item, quantity: 1 });
        }
        this.updateCartDisplay();
    },

    removeFromCart(id) {
        this.cart = this.cart.filter(item => item.id !== id);
        this.updateCartDisplay();
    },

    updateQuantity(id, change) {
        const item = this.cart.find(cartItem => cartItem.id === id);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(id);
            } else {
                this.updateCartDisplay();
            }
        }
    },

    clearCart() {
        if (this.cart.length === 0) return;
        if (confirm('Are you sure you want to clear the cart?')) {
            this.cart = [];
            this.updateCartDisplay();
        }
    },

    calculateTotals() {
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const total = subtotal;
        return { subtotal, total };
    },

    updateCartDisplay() {
        const cartItems = document.getElementById('cartItems');
        const totals = this.calculateTotals();

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Cart is empty</p>';
        } else {
            cartItems.innerHTML = this.cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">₹${item.price} x ${item.quantity}</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="CartManager.updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="CartManager.updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="CartManager.removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }

        document.getElementById('total').textContent = `₹${totals.total.toFixed(2)}`;
    }
};

// Billing Manager
const BillingManager = {
    init() {
        this.setupEventListeners();
    },

    setupEventListeners() {
        document.getElementById('payNowBtn').addEventListener('click', () => {
            if (CartManager.cart.length === 0) {
                alert('Cart is empty!');
                return;
            }
            this.showQRCode();
        });

        document.getElementById('generateInvoiceBtn').addEventListener('click', () => {
            if (CartManager.cart.length === 0) {
                alert('Cart is empty!');
                return;
            }
            this.generateInvoice();
        });

        document.getElementById('downloadInvoiceBtn').addEventListener('click', () => {
            this.downloadInvoice();
        });

        document.getElementById('printInvoiceBtn').addEventListener('click', () => {
            window.print();
        });

        document.getElementById('closeInvoiceModalBtn').addEventListener('click', () => {
            document.getElementById('invoiceModal').classList.remove('active');
        });

        document.getElementById('invoiceModal').addEventListener('click', (e) => {
            if (e.target.id === 'invoiceModal') {
                document.getElementById('invoiceModal').classList.remove('active');
            }
        });

        document.getElementById('completePaymentBtn').addEventListener('click', () => {
            this.completePayment();
        });

        document.getElementById('closeQrModalBtn').addEventListener('click', () => {
            document.getElementById('qrModal').classList.remove('active');
        });

        document.getElementById('qrModal').addEventListener('click', (e) => {
            if (e.target.id === 'qrModal') {
                document.getElementById('qrModal').classList.remove('active');
            }
        });
    },

    showQRCode() {
        const totals = CartManager.calculateTotals();
        const orderData = {
            items: CartManager.cart.map(item => ({
                name: item.name,
                quantity: item.quantity,
                price: item.price,
                total: item.price * item.quantity
            })),
            subtotal: totals.subtotal,
            total: totals.total,
            date: new Date().toISOString()
        };

        // Generate payment string (you can customize this)
        const paymentString = `upi://pay?pa=your-upi-id@paytm&pn=Restaurant&am=${totals.total.toFixed(2)}&cu=INR&tn=Restaurant%20Bill`;

        // Generate QR Code
        const qrCanvas = document.getElementById('qrcode');
        QRCode.toCanvas(qrCanvas, paymentString, {
            width: 250,
            margin: 2
        }, (error) => {
            if (error) {
                console.error('QR Code generation error:', error);
                alert('Error generating QR code');
            }
        });

        // Display bill details
        const billDetails = document.getElementById('billDetails');
        billDetails.innerHTML = `
            <h3 style="margin-bottom: 1rem;">Bill Summary</h3>
            ${orderData.items.map(item => `
                <p>${item.name} x ${item.quantity} = ₹${item.total.toFixed(2)}</p>
            `).join('')}
            <hr style="margin: 0.5rem 0; border: none; border-top: 1px solid #ddd;">
            <p style="font-size: 1.2rem; color: var(--primary-color);"><strong>Total: ₹${totals.total.toFixed(2)}</strong></p>
        `;

        document.getElementById('qrModal').classList.add('active');
    },

    completePayment() {
        const totals = CartManager.calculateTotals();
        const order = {
            id: 'ORD' + Date.now(),
            date: new Date().toISOString(),
            items: CartManager.cart.map(item => ({
                name: item.name,
                quantity: item.quantity,
                price: item.price,
                total: item.price * item.quantity
            })),
            subtotal: totals.subtotal,
            total: totals.total
        };

        StorageHelper.saveOrder(order);
        CartManager.cart = [];
        CartManager.updateCartDisplay();
        document.getElementById('qrModal').classList.remove('active');
        alert('Payment completed! Order saved.');
    },

    generateInvoice() {
        const totals = CartManager.calculateTotals();
        const orderId = 'ORD' + Date.now();
        const date = new Date().toLocaleString('en-IN');
        const dateShort = new Date().toLocaleDateString('en-IN');

        const invoiceHTML = `
            <div class="invoice-content">
                <header class="bill-header">
                    <div class="bill-logo">
                        <h1><i class="fas fa-utensils"></i> Restaurant Billing</h1>
                        <p class="invoice-label">INVOICE</p>
                    </div>
                </header>
                <div class="bill-info-section">
                    <div class="bill-info-left">
                        <p><strong>Invoice Date:</strong> ${date}</p>
                    </div>
                    <div class="bill-info-right">
                        <p><strong>Bill To:</strong></p>
                        <p>Customer</p>
                    </div>
                </div>
                <table class="bill-table">
                    <thead>
                        <tr>
                            <th>Item Name</th>
                            <th>Quantity</th>
                            <th>Unit Price</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${CartManager.cart.map((item) => `
                            <tr>
                                <td>${item.name}</td>
                                <td>${item.quantity}</td>
                                <td>₹${item.price}</td>
                                <td>₹${(item.price * item.quantity).toFixed(2)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                    <tfoot>
                        <tr class="total">
                            <td colspan="3" style="text-align: right;"><strong>Total Amount:</strong></td>
                            <td><strong>₹${totals.total.toFixed(2)}</strong></td>
                        </tr>
                    </tfoot>
                </table>
                <div class="bill-notes">
                    <p><strong>Payment Terms:</strong> Payment received via QR Code/UPI</p>
                    <p><strong>Thank you for your business!</strong></p>
                </div>
                <footer class="bill-footer">
                    <p>This is a computer-generated invoice. No signature required.</p>
                </footer>
            </div>
        `;

        document.getElementById('invoiceContent').innerHTML = invoiceHTML;
        document.getElementById('invoiceModal').classList.add('active');
        
        // Store invoice data for download
        this.currentInvoiceData = {
            orderId,
            date,
            totals,
            items: CartManager.cart
        };
    },

    downloadInvoice() {
        if (!this.currentInvoiceData) return;

        const { orderId, date, totals, items } = this.currentInvoiceData;
        const dateShort = new Date().toLocaleDateString('en-IN').replace(/\//g, '-');

        const invoiceHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Invoice - ${orderId}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; padding: 2rem; background: white; }
        .invoice-content { max-width: 800px; margin: 0 auto; }
        .bill-header { text-align: center; margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 3px solid #ff6b6b; }
        .bill-header h1 { font-size: 2rem; color: #2c3e50; margin-bottom: 0.5rem; }
        .invoice-label { font-size: 1.5rem; font-weight: bold; color: #ff6b6b; margin-top: 0.5rem; }
        .bill-info-section { display: flex; justify-content: space-between; margin-bottom: 2rem; padding: 1rem; background: #f5f5f5; border-radius: 8px; }
        .bill-info-left, .bill-info-right { flex: 1; }
        .bill-info-right { text-align: right; }
        .bill-table { width: 100%; border-collapse: separate; border-spacing: 0 0.5rem; margin-bottom: 2rem; }
        .bill-table thead { background-color: #f0f0f0; }
        .bill-table th, .bill-table td { padding: 1rem; text-align: left; }
        .bill-table th { background-color: #f0f0f0; font-weight: bold; border: none; }
        .bill-table tbody tr { background-color: #fff; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); }
        .bill-table tbody td { border: none; padding: 1rem; }
        .invoice-item-image { width: 60px; height: 60px; object-fit: cover; border-radius: 8px; border: 2px solid #e0e0e0; }
        .item-image-cell { text-align: center; }
        .bill-table tfoot .total { font-weight: bold; font-size: 1.2rem; background-color: #f8f9fa; }
        .bill-notes { margin-top: 2rem; padding: 1rem; background: #f8f9fa; border-radius: 8px; border-left: 4px solid #ff6b6b; }
        .bill-footer { text-align: center; margin-top: 2rem; padding-top: 1rem; border-top: 2px solid #ddd; color: #666; }
    </style>
</head>
<body>
    <div class="invoice-content">
        <header class="bill-header">
            <div class="bill-logo">
                <h1>🍽️ Restaurant Billing</h1>
                <p class="invoice-label">INVOICE</p>
            </div>
        </header>
        <div class="bill-info-section">
            <div class="bill-info-left">
                <p><strong>Invoice Date:</strong> ${date}</p>
            </div>
            <div class="bill-info-right">
                <p><strong>Bill To:</strong></p>
                <p>Customer</p>
            </div>
        </div>
        <table class="bill-table">
            <thead>
                <tr>
                    <th>Item Name</th>
                    <th>Quantity</th>
                    <th>Unit Price</th>
                    <th>Amount</th>
                </tr>
            </thead>
            <tbody>
                ${items.map((item) => `
                    <tr>
                        <td>${item.name}</td>
                        <td>${item.quantity}</td>
                        <td>₹${item.price}</td>
                        <td>₹${(item.price * item.quantity).toFixed(2)}</td>
                    </tr>
                `).join('')}
            </tbody>
            <tfoot>
                <tr class="total">
                    <td colspan="3" style="text-align: right;"><strong>Total Amount:</strong></td>
                    <td><strong>₹${totals.total.toFixed(2)}</strong></td>
                </tr>
            </tfoot>
        </table>
        <div class="bill-notes">
            <p><strong>Payment Terms:</strong> Payment received via QR Code/UPI</p>
            <p><strong>Thank you for your business!</strong></p>
        </div>
        <footer class="bill-footer">
            <p>This is a computer-generated invoice. No signature required.</p>
        </footer>
    </div>
</body>
</html>
        `;

        const blob = new Blob([invoiceHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Invoice_${orderId}_${dateShort}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
};

// Report Manager
const ReportManager = {
    chart: null,

    init() {
        this.setupEventListeners();
    },

    setupEventListeners() {
        document.getElementById('salesReportBtn').addEventListener('click', () => {
            this.showReport();
        });

        document.getElementById('closeSalesModalBtn').addEventListener('click', () => {
            document.getElementById('salesReportModal').classList.remove('active');
        });

        document.getElementById('tableViewBtn').addEventListener('click', () => {
            this.showTableView();
        });

        document.getElementById('chartViewBtn').addEventListener('click', () => {
            this.showChartView();
        });

        document.getElementById('salesReportModal').addEventListener('click', (e) => {
            if (e.target.id === 'salesReportModal') {
                document.getElementById('salesReportModal').classList.remove('active');
            }
        });
    },

    showReport() {
        this.showTableView();
        document.getElementById('salesReportModal').classList.add('active');
    },

    showTableView() {
        document.getElementById('tableReportView').style.display = 'block';
        document.getElementById('chartReportView').style.display = 'none';
        document.getElementById('tableViewBtn').classList.add('active');
        document.getElementById('chartViewBtn').classList.remove('active');

        const orders = StorageHelper.getOrders();
        const tableBody = document.getElementById('salesTableBody');
        
        if (orders.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 2rem;">No sales data available</td></tr>';
            document.getElementById('totalSales').textContent = '₹0';
            return;
        }

        // Group by month
        const monthlyData = this.groupByMonth(orders);
        
        tableBody.innerHTML = '';
        let totalSales = 0;

        orders.forEach(order => {
            const date = new Date(order.date);
            const dateStr = date.toLocaleDateString('en-IN');
            const itemsStr = order.items.map(item => `${item.name} (${item.quantity})`).join(', ');
            totalSales += order.total;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${dateStr}</td>
                <td>${order.id}</td>
                <td>${itemsStr}</td>
                <td>₹${order.total.toFixed(2)}</td>
            `;
            tableBody.appendChild(row);
        });

        document.getElementById('totalSales').textContent = `₹${totalSales.toFixed(2)}`;
    },

    showChartView() {
        document.getElementById('tableReportView').style.display = 'none';
        document.getElementById('chartReportView').style.display = 'block';
        document.getElementById('tableViewBtn').classList.remove('active');
        document.getElementById('chartViewBtn').classList.add('active');

        const orders = StorageHelper.getOrders();
        const monthlyData = this.groupByMonth(orders);

        const ctx = document.getElementById('salesChart').getContext('2d');

        // Destroy existing chart if it exists
        if (this.chart) {
            this.chart.destroy();
        }

        const months = Object.keys(monthlyData).sort();
        const sales = months.map(month => monthlyData[month]);

        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: months,
                datasets: [{
                    label: 'Sales (₹)',
                    data: sales,
                    backgroundColor: 'rgba(255, 107, 107, 0.8)',
                    borderColor: 'rgba(255, 107, 107, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toFixed(2);
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Sales: ₹' + context.parsed.y.toFixed(2);
                            }
                        }
                    }
                }
            }
        });
    },

    groupByMonth(orders) {
        const monthlyData = {};
        orders.forEach(order => {
            const date = new Date(order.date);
            const monthKey = date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
            if (!monthlyData[monthKey]) {
                monthlyData[monthKey] = 0;
            }
            monthlyData[monthKey] += order.total;
        });
        return monthlyData;
    }
};

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    MenuManager.init();
    CartManager.init();
    BillingManager.init();
    ReportManager.init();
});

