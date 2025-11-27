// Global State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    loadProducts();
});

// Product Data (In real app, this would be from API)
function loadProducts() {
    products = [
        {
            id: 1,
            name: "Wireless Earbuds Pro",
            price: 79.99,
            category: "electronics",
            supplier: "TechGlobal",
            image: "🎧",
            rating: 4.5
        },
        {
            id: 2,
            name: "Smart Fitness Watch",
            price: 149.99,
            category: "electronics",
            supplier: "FitTech",
            image: "⌚",
            rating: 4.8
        },
        {
            id: 3,
            name: "Minimalist Backpack",
            price: 45.99,
            category: "fashion",
            supplier: "UrbanGear",
            image: "🎒",
            rating: 4.3
        },
        {
            id: 4,
            name: "LED Desk Lamp",
            price: 34.99,
            category: "home",
            supplier: "HomeEssentials",
            image: "💡",
            rating: 4.6
        },
        {
            id: 5,
            name: "Bluetooth Speaker",
            price: 59.99,
            category: "electronics",
            supplier: "AudioPro",
            image: "🔊",
            rating: 4.4
        },
        {
            id: 6,
            name: "Yoga Mat Premium",
            price: 29.99,
            category: "home",
            supplier: "FitLife",
            image: "🧘",
            rating: 4.7
        }
    ];

    renderProducts();
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <div class="product-card" data-category="${product.category}" data-price="${product.price}">
            <div class="product-image">
                ${product.image}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price}</div>
                <div class="product-meta">
                    <span>⭐ ${product.rating}/5</span>
                    <span>${product.supplier}</span>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show confirmation
    alert(`${product.name} added to cart!`);
}

function updateCartCount() {
    const countElement = document.getElementById('cartCount');
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.textContent = totalItems;
    }
}

// Authentication
function toggleAuth() {
    const modal = document.getElementById('authModal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

function accessDashboard() {
    window.location.href = 'dashboard.html';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('authModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}