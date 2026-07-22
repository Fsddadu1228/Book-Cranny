// Page-specific behavior for complete-purchase.html.
function displayOrderSummary() {
    const cartItemsContainer = document.getElementById('cartItems');
    cartItemsContainer.innerHTML = '';

    let order;
    try {
        order = JSON.parse(localStorage.getItem('lastOrder'));
    } catch (error) {
        order = null;
    }

    if (!order || !Array.isArray(order.items) || order.items.length === 0) {
        const message = document.createElement('p');
        message.textContent = 'No completed order was found. Your cart may still be waiting for checkout.';
        cartItemsContainer.appendChild(message);
        document.getElementById('totalPrice').textContent = 'Total: ₱0.00';
        document.getElementById('shippingInfo').textContent = 'Shipping information is unavailable.';
        return;
    }

    order.items.forEach(item => {
        const itemDiv = document.createElement('div');
        const price = Number(item.price);
        const quantity = Number(item.quantity);
        const itemTotal = price * quantity;
        itemDiv.className = 'cartItem';
        itemDiv.textContent = `${item.title} — ₱${price.toFixed(2)} × ${quantity} = ₱${itemTotal.toFixed(2)}`;
        cartItemsContainer.appendChild(itemDiv);
    });

    const shippingLabel = Number(order.shipping) === 0 ? 'FREE' : `₱${Number(order.shipping).toFixed(2)}`;
    document.getElementById('totalPrice').textContent =
        `Subtotal: ₱${Number(order.subtotal).toFixed(2)} · Shipping: ${shippingLabel} · Total: ₱${Number(order.total).toFixed(2)}`;

    const info = order.shippingInfo;
    if (info) {
        const shippingInfo = document.getElementById('shippingInfo');
        shippingInfo.textContent = '';
        [
            ['Name', info.name],
            ['Address', info.address],
            ['Email', info.email],
            ['Payment Method', info.payment]
        ].forEach(([label, value]) => {
            const line = document.createElement('span');
            line.textContent = `${label}: ${value}`;
            shippingInfo.append(line, document.createElement('br'));
        });
    }
}

function continueShopping() {
    window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', displayOrderSummary);
