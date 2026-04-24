// Product data
const products = [
    {
        id: 1,
        name: 'Wireless Headphones',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&h=200&q=80'
    },
    {
        id: 2,
        name: 'Smart Watch',
        price: 199.99,
        image: 'https://images.pexels.com/photos/280234/pexels-photo-280234.jpeg?auto=compress&cs=tinysrgb&w=250&h=200&fit=crop'
    },
    {
        id: 3,
        name: 'Bluetooth Speaker',
        price: 129.99,
        image: 'https://images.pexels.com/photos/4439835/pexels-photo-4439835.jpeg?auto=compress&cs=tinysrgb&w=250&h=200&fit=crop'
    },
    {
        id: 4,
        name: 'Phone Case',
        price: 109.99,
        image: 'https://images.pexels.com/photos/4433488/pexels-photo-4433488.jpeg?auto=compress&cs=tinysrgb&w=250&h=200&fit=crop'
    },
    {
        id: 5,
        name: 'USB-C Charger',
        price: 119.99,
        image: 'https://images.pexels.com/photos/9099079/pexels-photo-9099079.jpeg?auto=compress&cs=tinysrgb&w=250&h=200&fit=crop'
    },
    {
        id: 6,
        name: 'Laptop Stand',
        price: 159.99,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&h=200&q=80'
    }
];

// Cart array to store items
let cart = [];

// DOM elements
const productsList = document.getElementById('products-list');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartSection = document.querySelector('.cart-section');
const checkoutBtn = document.getElementById('checkout-btn');
const paymentSection = document.getElementById('payment-section');
const confirmPaymentBtn = document.getElementById('confirm-payment');
const backToCartBtn = document.getElementById('back-to-cart');
const thankYouSection = document.getElementById('thank-you-section');

// Function to render products
function renderProducts() {
    productsList.innerHTML = '';
    products.forEach(product => {
        const productEl = document.createElement('div');
        productEl.className = 'product';
        productEl.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="price">₹${product.price.toFixed(2)}</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;
        productsList.appendChild(productEl);
    });
}

// Function to add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    renderCart();
}

// Function to render cart
function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <span class="quantity">Qty: ${item.quantity}</span>
                <div class="item-price">₹${itemTotal.toFixed(2)}</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">×</button>
        `;
        cartItems.appendChild(cartItemEl);
    });
    
    cartTotal.textContent = total.toFixed(2);
}

// Function to remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCart();
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    paymentSection.style.display = 'block';
    cartSection.scrollIntoView({ behavior: 'smooth' });
}

// Confirm payment
function confirmPayment() {
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    paymentSection.style.display = 'none';
    thankYouSection.style.display = 'block';
    thankYouSection.scrollIntoView({ behavior: 'smooth' });
    
    // Clear cart after short delay to show thank you first
    setTimeout(() => {
        cart = [];
        renderCart();
    }, 2000);
}

// Back to cart
function backToCart() {
    paymentSection.style.display = 'none';
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCart();
});
