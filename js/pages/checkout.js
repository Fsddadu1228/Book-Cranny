// Page-specific behavior for checkout.html.
const SHIPPING_THRESHOLD = 799;
const SHIPPING_FEE = 50;

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        localStorage.removeItem('cart');
        return [];
    }
}

function createButton(label, iconClass, onClick, disabled = false) {
    const button = document.createElement('button');
    button.type = 'button';
    button.disabled = disabled;
    button.setAttribute('aria-label', label);
    button.innerHTML = `<i class="${iconClass}" aria-hidden="true"></i>`;
    button.addEventListener('click', onClick);
    return button;
}

function displayCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const cart = getCart();
    let subtotal = 0;

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.textContent = 'Your cart is empty. Add a book before checking out.';
        cartItemsContainer.appendChild(emptyMessage);
        document.getElementById('totalPrice').textContent = 'Total: ₱0.00';
        placeOrderBtn.disabled = true;
        return;
    }

    cart.forEach((item, index) => {
        const price = Number(item.price);
        const quantity = Number(item.quantity);
        const itemTotal = price * quantity;
        subtotal += itemTotal;

        const itemDiv = document.createElement('div');
        itemDiv.className = 'cartItem';

        const details = document.createElement('div');
        const title = document.createElement('strong');
        title.textContent = item.title;
        const priceLine = document.createElement('div');
        priceLine.textContent = `₱${price.toFixed(2)} × ${quantity}`;
        details.append(title, priceLine);

        const controls = document.createElement('div');
        controls.className = 'item-controls';
        controls.append(
            createButton(`Decrease ${item.title} quantity`, 'fas fa-minus', () => updateQuantity(index, quantity - 1), quantity <= 1),
            Object.assign(document.createElement('span'), { textContent: quantity }),
            createButton(`Increase ${item.title} quantity`, 'fas fa-plus', () => updateQuantity(index, quantity + 1), quantity >= 10),
            createButton(`Remove ${item.title}`, 'fas fa-trash', () => removeItem(index))
        );

        const total = document.createElement('div');
        total.textContent = `₱${itemTotal.toFixed(2)}`;
        itemDiv.append(details, controls, total);
        cartItemsContainer.appendChild(itemDiv);
    });

    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    document.getElementById('totalPrice').textContent =
        `Subtotal: ₱${subtotal.toFixed(2)} · Shipping: ${shipping === 0 ? 'FREE' : `₱${shipping.toFixed(2)}`} · Total: ₱${(subtotal + shipping).toFixed(2)}`;
    placeOrderBtn.disabled = false;
}

function updateQuantity(index, quantity) {
    const cart = getCart();
    if (!cart[index] || quantity < 1 || quantity > 10) return;
    cart[index].quantity = quantity;
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

function removeItem(index) {
    const cart = getCart();
    if (!cart[index]) return;
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

document.getElementById('checkoutForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const cart = getCart();
    if (cart.length === 0) {
        displayCart();
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const order = {
        items: cart,
        subtotal,
        shipping,
        total: subtotal + shipping,
        shippingInfo: {
            name: document.getElementById('name').value.trim(),
            address: document.getElementById('address').value.trim(),
            email: document.getElementById('email').value.trim(),
            payment: document.getElementById('payment').value
        }
    };

    localStorage.setItem('lastOrder', JSON.stringify(order));
    localStorage.removeItem('cart');
    window.location.href = 'complete-purchase.html';
});

document.addEventListener('DOMContentLoaded', displayCart);
