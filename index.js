// script.js

// Mini Cart Logic
let cart = [];
const cartToggle = document.getElementById('cartToggle');
const miniCart = document.getElementById('miniCart');
const cartItemsDiv = document.getElementById('cartItems');
const cartTotalDiv = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

cartToggle.addEventListener('click', () => {
    miniCart.style.display = miniCart.style.display === 'block' ? 'none' : 'block';
});

function addToCart(productName, productPrice) {
    cart.push({ name: productName, price: productPrice });
    updateCartUI();
}

function updateCartUI() {
    cartItemsDiv.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.textContent = `${item.name} - $${item.price}`;
        cartItemsDiv.appendChild(div);
        total += parseFloat(item.price);
    });
    cartTotalDiv.textContent = `Total: $${total}`;
    cartToggle.textContent = `Cart (${cart.length})`;
}

checkoutBtn.addEventListener('click', () => {
    if(cart.length === 0) return alert('Cart is empty!');
    let message = 'Hello, I would like to order the following items:%0A';
    cart.forEach(item => {
        message += `- ${item.name}: $${item.price}%0A`;
    });
    const phone = '+2347015767301';
    const url = `https://wa.me/${phone}?text=${message}`;
    window.open(url, '_blank');
});

// Product Modal Logic
const modal = document.getElementById('productModal');
const modalImg = document.getElementById('modalImg');
const modalName = document.getElementById('modalName');
const modalPrice = document.getElementById('modalPrice');
const closeModal = document.getElementById('closeModal');
const modalBuyBtn = document.getElementById('modalBuyBtn');

const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    card.addEventListener('click', () => {
        modal.style.display = 'flex';
        modalImg.src = card.querySelector('img').src;
        modalName.textContent = card.dataset.name;
        modalPrice.textContent = `$${card.dataset.price}`;
        modalBuyBtn.onclick = () => {
            addToCart(card.dataset.name, card.dataset.price);
            modal.style.display = 'none';
        };
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target == modal) modal.style.display = 'none';
});

// Reveal on Scroll
const reveals = document.querySelectorAll('.reveal');
window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add('active');
        }
    });
});