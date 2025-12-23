// 1. Mohaz Store Inventory
const products = [
    { id: 1, name: "Mohaz Signature Watch", price: 150, category: "Accessories", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400" },
    { id: 2, name: "Premium Leather Bag", price: 85, category: "Accessories", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400" },
    { id: 3, name: "Wireless Headphones", price: 120, category: "Electronics", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
    { id: 4, name: "Smartphone Pro", price: 999, category: "Electronics", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" },
    { id: 5, name: "Urban Street Sneakers", price: 95, category: "Shoes", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
    { id: 6, name: "Classic Brown Loafers", price: 130, category: "Shoes", img: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=400" },
    { id: 7, name: "Mohaz UltraBook 14", price: 1200, category: "Electronics", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400" },
    { id: 8, name: "Gaming Rig Laptop", price: 2100, category: "Electronics", img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400" },
    { id: 10, name: "Velvet Lounge Chair", price: 290, category: "Furniture", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400" },
    { id: 11, name: "Midnight Oud Perfume", price: 75, category: "Beauty", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400" },
    { id: 13, name: "Smart Fitness Tracker", price: 45, category: "Fitness", img: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400" }
];

// 2. State Management
let cart = JSON.parse(localStorage.getItem('mohazCart')) || [];

// 3. UI Rendering Logic
function renderProducts(productsToDisplay = products) {
    const list = document.getElementById('product-list');
    
    if (productsToDisplay.length === 0) {
        list.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 50px;"><h3>No products found.</h3></div>`;
        return;
    }

    list.innerHTML = productsToDisplay.map(p => `
        <div class="card">
            <span class="category-tag">${p.category}</span>
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join('');
}

// 4. Cart & Notification Actions
function addToCart(id) {
    const existingItem = cart.find(item => item.id === id);
    const product = products.find(p => p.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateUI();
    showToast(`Added ${product.name} to cart!`);
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.innerText = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// 5. Search & Filter
function handleSearch() {
    const searchTerm = document.getElementById('product-search').value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) || 
        product.category.toLowerCase().includes(searchTerm)
    );
    renderProducts(filteredProducts);
}

// 6. Checkout & Receipt Logic
function showCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const modal = document.getElementById('checkout-modal');
    const receiptItems = document.getElementById('receipt-items');
    const totalAmount = document.getElementById('receipt-total-amount');

    receiptItems.innerHTML = cart.map(item => `
        <div class="receipt-item">
            <div>
                <strong>${item.name}</strong><br>
                <small>$${item.price} each</small>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <span style="margin-left:15px; font-weight:bold;">$${item.price * item.quantity}</span>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.innerText = `$${total}`;
    modal.style.display = 'block';
}

function changeQuantity(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateUI();
    if (cart.length > 0) showCheckout(); else closeModal();
}

function clearCart() {
    if(confirm("Empty Mohaz Store cart?")) {
        cart = [];
        updateUI();
    }
}

function closeModal() {
    document.getElementById('checkout-modal').style.display = 'none';
}

function confirmPurchase() {
    alert("Thank you for shopping at Mohaz Store! Your order has been placed.");
    cart = [];
    updateUI();
    closeModal();
}

// 7. Global UI Updates
function updateUI() {
    localStorage.setItem('mohazCart', JSON.stringify(cart));
    
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    document.getElementById('cart-count').innerText = count;
    document.getElementById('cart-total-price').innerText = `$${total}`;
}

// 8. Navigation & Utility (Scroll to Top)
const backToTopBtn = document.getElementById("backToTop");

window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
};

backToTopBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 9. Initialization
renderProducts();
updateUI();