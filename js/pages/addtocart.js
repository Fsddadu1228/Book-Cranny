// Page-specific behavior for addtocart.html.
// Initialize cart count
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    displayCart();
});

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        localStorage.removeItem('cart');
        return [];
    }
}

function searchBooks(event) {
    if (event.key !== 'Enter') return;
    const query = event.currentTarget.value.trim();
    window.location.href = query ? `books.html?search=${encodeURIComponent(query)}` : 'books.html';
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((total, item) => total + Number(item.quantity || 0), 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function displayCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummaryContainer = document.getElementById('cartSummary');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const cart = getCart();
    let subtotal = 0;
    
    // Clear containers
    cartItemsContainer.innerHTML = '';
    cartSummaryContainer.innerHTML = '';
    
    if (cart.length === 0) {
        // Show empty cart message
        cartItemsContainer.innerHTML = `
            <div class="emptyCart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added any items to your cart yet</p>
                <a href="books.html" class="emptyCartBtn">Browse Books</a>
            </div>
        `;
        checkoutBtn.disabled = true;
        return;
    }
    
    // Display each cart item
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'cartItem';
        itemElement.innerHTML = `
         
            <div class="itemDetails">
                <h3 class="itemTitle">${item.title}</h3>
                <p class="itemPrice">₱${item.price.toFixed(2)}</p>
            </div>
            <div class="itemControls">
                <div class="quantityControl">
                    <button class="quantityBtn" onclick="changeQuantity(${index}, -1)">-</button>
                    <input type="number" class="quantityInput" value="${item.quantity}" min="1" max="10"
                           onchange="updateQuantity(${index}, this.value)">
                    <button class="quantityBtn" onclick="changeQuantity(${index}, 1)">+</button>
                </div>
                <div class="itemTotal">₱${itemTotal.toFixed(2)}</div>
                <button class="removeBtn" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });
    
    // Display summary
    const shipping = subtotal >= 799 ? 0 : 50;
    const total = subtotal + shipping;
    
    cartSummaryContainer.innerHTML = `
        <div class="summaryRow">
            <span>Subtotal:</span>
            <span>₱${subtotal.toFixed(2)}</span>
        </div>
        <div class="summaryRow">
            <span>Shipping:</span>
            <span>${shipping === 0 ? 'FREE' : '₱' + shipping.toFixed(2)}</span>
        </div>
        <div class="summaryRow summaryTotal">
            <span>Total:</span>
            <span>₱${total.toFixed(2)}</span>
        </div>
        ${subtotal < 799 ? 
            `<div class="summaryRow" style="color: var(--success-color); font-style: italic;">
                Add ₱${(799 - subtotal).toFixed(2)} more to get free shipping!
            </div>` : 
            `<div class="summaryRow" style="color: var(--success-color);">
                <i class="fas fa-check-circle"></i> You've qualified for free shipping!
            </div>`
        }
    `;
    
    // Enable checkout button
    checkoutBtn.disabled = false;
}

function changeQuantity(index, change) {
    const cart = getCart();
    if (!cart[index]) return;
    const newQuantity = Number(cart[index].quantity) + change;
    
    if (newQuantity < 1 || newQuantity > 10) return;
    
    cart[index].quantity = newQuantity;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function updateQuantity(index, quantity) {
    quantity = Number.parseInt(quantity, 10);
    if (!Number.isFinite(quantity)) return;

    const cart = getCart();
    if (!cart[index]) return;
    cart[index].quantity = Math.min(10, Math.max(1, quantity));
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}


function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function checkout() {
    const cart = getCart();
    if (cart.length === 0) return;
    
    // Save total for checkout page
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal >= 799 ? 0 : 50;
    const total = subtotal + shipping;
    
    localStorage.setItem('checkoutTotal', total.toFixed(2));
    window.location.href = "checkout.html";
}

function continueShopping() {
    window.location.href = "books.html";
}
