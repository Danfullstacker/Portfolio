// Dashboard functionality
function initDashboard() {
    setupTabSystem();
    loadDashboardData();
}

function setupTabSystem() {
    const menuItems = document.querySelectorAll('.menu-item');
    const tabContents = document.querySelectorAll('.tab-content');

    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active menu item
            menuItems.forEach(mi => mi.classList.remove('active'));
            this.classList.add('active');
            
            // Show active tab
            tabContents.forEach(tab => tab.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
        });
    });
}

function loadDashboardData() {
    // In real app, this would fetch from API
    console.log('Loading dashboard data...');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'index.html';
    }
}

function addProduct() {
    alert('In production, this would open a product creation form');
}

// Initialize dashboard
if (window.location.pathname.includes('dashboard.html')) {
    initDashboard();
}