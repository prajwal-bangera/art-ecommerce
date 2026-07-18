import os

pages = {
    'orders': ('Orders', 'fa-box-open', 'Manage your orders and fulfillments here.'),
    'payments': ('Payments', 'fa-wallet', 'View transaction history and manage payouts.'),
    'products': ('Products', 'fa-layer-group', 'Add, edit, or remove artwork and merchandise.'),
    'customers': ('Customers', 'fa-users', 'View your customer database and purchase history.'),
    'inventory': ('Inventory', 'fa-boxes-stacked', 'Track stock levels and set low-stock alerts.'),
    'analytics': ('Analytics', 'fa-chart-line', 'Deep dive into your store performance.'),
    'shipping': ('Shipping', 'fa-truck-fast', 'Manage tracking, couriers, and packing queues.'),
    'coupons': ('Coupons', 'fa-ticket', 'Create and manage discount codes.'),
    'reviews': ('Reviews', 'fa-star', 'Read and respond to customer reviews.'),
    'settings': ('Settings', 'fa-gear', 'Configure your store, tax, and admin preferences.')
}

template = """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title} - Admin Dashboard - Art by Yuktii</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="admin.css">
</head>
<body>

    <div class="admin-layout">
        
        <!-- Sidebar -->
        <aside class="sidebar" id="sidebar">
            <div class="sidebar-header">
                <a href="#" class="logo">
                    <i class="fa-solid fa-shapes"></i>
                    <span class="logo-text">ArtbyYuktii Admin</span>
                </a>
            </div>
            
            <nav class="sidebar-menu">
                <a href="index.html" class="menu-item {active_index}">
                    <i class="fa-solid fa-house"></i>
                    <span>Dashboard</span>
                </a>
                <a href="orders.html" class="menu-item {active_orders}">
                    <i class="fa-solid fa-box-open"></i>
                    <span>Orders</span>
                </a>
                <a href="payments.html" class="menu-item {active_payments}">
                    <i class="fa-solid fa-wallet"></i>
                    <span>Payments</span>
                </a>
                <a href="products.html" class="menu-item {active_products}">
                    <i class="fa-solid fa-layer-group"></i>
                    <span>Products</span>
                </a>
                <a href="customers.html" class="menu-item {active_customers}">
                    <i class="fa-solid fa-users"></i>
                    <span>Customers</span>
                </a>
                <a href="inventory.html" class="menu-item {active_inventory}">
                    <i class="fa-solid fa-boxes-stacked"></i>
                    <span>Inventory</span>
                </a>
                <a href="analytics.html" class="menu-item {active_analytics}">
                    <i class="fa-solid fa-chart-line"></i>
                    <span>Analytics</span>
                </a>
                <a href="shipping.html" class="menu-item {active_shipping}">
                    <i class="fa-solid fa-truck-fast"></i>
                    <span>Shipping</span>
                </a>
                <a href="coupons.html" class="menu-item {active_coupons}">
                    <i class="fa-solid fa-ticket"></i>
                    <span>Coupons</span>
                </a>
                <a href="reviews.html" class="menu-item {active_reviews}">
                    <i class="fa-solid fa-star"></i>
                    <span>Reviews</span>
                </a>
                
                <div style="flex: 1;"></div>
                
                <a href="settings.html" class="menu-item {active_settings}">
                    <i class="fa-solid fa-gear"></i>
                    <span>Settings</span>
                </a>
                <a href="../index.html" class="menu-item">
                    <i class="fa-solid fa-arrow-right-from-bracket"></i>
                    <span>Storefront</span>
                </a>
            </nav>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
            
            <!-- Topbar -->
            <header class="topbar">
                <div class="topbar-left">
                    <button class="toggle-sidebar" id="toggle-sidebar">
                        <i class="fa-solid fa-bars"></i>
                    </button>
                    
                    <div class="search-bar">
                        <i class="fa-solid fa-search"></i>
                        <input type="text" placeholder="Search...">
                    </div>
                </div>
                
                <div class="topbar-right">
                    <button class="icon-btn" title="Theme Toggle">
                        <i class="fa-regular fa-moon"></i>
                    </button>
                    <button class="icon-btn" title="Notifications" style="position: relative;">
                        <i class="fa-regular fa-bell"></i>
                        <span style="position: absolute; top: 8px; right: 8px; width: 8px; height: 8px; background: #EF4444; border-radius: 50%;"></span>
                    </button>
                    
                    <div class="profile-dropdown">
                        <div class="profile-avatar">Y</div>
                        <div class="profile-info">
                            <span class="profile-name">Yuktii</span>
                            <span class="profile-role">Administrator</span>
                        </div>
                        <i class="fa-solid fa-chevron-down" style="font-size: 0.7rem; color: var(--text-tertiary); margin-left: 4px;"></i>
                    </div>
                </div>
            </header>

            <!-- Scrollable Dashboard Area -->
            <div class="dashboard-scroll">
                <div class="page-header">
                    <div class="page-title">
                        <h1>{title}</h1>
                        <p>{description}</p>
                    </div>
                </div>
                
                <div class="table-card" style="padding: 40px; text-align: center; color: var(--text-secondary);">
                    <i class="fa-solid {icon}" style="font-size: 3rem; color: var(--border-strong); margin-bottom: 20px;"></i>
                    <h2>{title} Module</h2>
                    <p style="margin-top: 10px;">This page is ready to be built out.</p>
                </div>

            </div>
        </main>
    </div>

    <script src="admin.js"></script>
</body>
</html>
"""

for key, (title, icon, desc) in pages.items():
    format_kwargs = {
        'title': title,
        'icon': icon,
        'description': desc,
        'active_index': '',
        'active_orders': '',
        'active_payments': '',
        'active_products': '',
        'active_customers': '',
        'active_inventory': '',
        'active_analytics': '',
        'active_shipping': '',
        'active_coupons': '',
        'active_reviews': '',
        'active_settings': ''
    }
    format_kwargs[f'active_{key}'] = 'active'
    
    with open(f'{key}.html', 'w', encoding='utf-8') as f:
        f.write(template.format(**format_kwargs))

print('Generated all pages successfully.')
