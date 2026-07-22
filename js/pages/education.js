// Page-specific behavior for education.html.
// Search functionality
function searchBooks() {
    const input = document.querySelector('.searchInput').value.toLowerCase();
    const rows = document.querySelectorAll('.table tbody tr');
    let hasResults = false;
    
    rows.forEach(row => {
        const title = row.cells[1].textContent.toLowerCase();
        const desc = row.cells[2].textContent.toLowerCase();
        
        if (title.includes(input) || desc.includes(input)) {
            row.style.display = "";
            hasResults = true;
        } else {
            row.style.display = "none";
        }
    });
    
    // Show message if no results found
    const titleElement = document.querySelector('.title');
    if (!hasResults && input.length > 0) {
        if (!document.querySelector('.no-results')) {
            const noResults = document.createElement('p');
            noResults.className = 'no-results';
            noResults.textContent = 'No matching books found. Try a different search term.';
            noResults.style.textAlign = 'center';
            noResults.style.marginTop = '2rem';
            noResults.style.color = 'var(--dark)';
            titleElement.insertAdjacentElement('afterend', noResults);
        }
    } else {
        const noResults = document.querySelector('.no-results');
        if (noResults) noResults.remove();
    }
}

// Add to cart functionality with toast notification
function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        localStorage.removeItem('cart');
        return [];
    }
}

function addToCart(title, price, isbn, image, quantity) {
    quantity = Number.parseInt(quantity, 10);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        showToast('Please enter a quantity from 1 to 10', 'error');
        return;
    }
    
    const cart = getCart();
    const existingItem = cart.find(item => item.isbn === isbn);
    
    if (existingItem) {
        const updatedQuantity = Number(existingItem.quantity) + quantity;
        if (updatedQuantity > 10) {
            showToast('The maximum quantity per book is 10', 'error');
            return;
        }
        existingItem.quantity = updatedQuantity;
    } else {
        cart.push({
            title,
            price,
            isbn,
            image,
            quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    showToast(`${quantity} ${quantity > 1 ? 'copies' : 'copy'} of "${title}" added to cart!`);
    updateCartCount();
}

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Update cart count in navigation
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const cartLink = document.querySelector('.signin a[href="addtocart.html"]');
    
    if (totalItems > 0) {
        const existingBadge = cartLink.querySelector('.cart-badge');
        if (existingBadge) {
            existingBadge.textContent = totalItems;
        } else {
            const badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.textContent = totalItems;
            badge.style.marginLeft = '0.5rem';
            badge.style.backgroundColor = 'var(--accent)';
            badge.style.color = 'white';
            badge.style.borderRadius = '50%';
            badge.style.width = '20px';
            badge.style.height = '20px';
            badge.style.display = 'inline-flex';
            badge.style.justifyContent = 'center';
            badge.style.alignItems = 'center';
            badge.style.fontSize = '0.8rem';
            cartLink.appendChild(badge);
        }
    } else {
        const badge = cartLink.querySelector('.cart-badge');
        if (badge) {
            badge.remove();
        }
    }
}

// Sorting functionality
document.getElementById('sortBy').addEventListener('change', function() {
    const sortValue = this.value;
    const tbody = document.querySelector('.table tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    rows.sort((a, b) => {
        const aTitle = a.cells[1].textContent.toLowerCase();
        const bTitle = b.cells[1].textContent.toLowerCase();
        const aPrice = parseFloat(a.cells[3].textContent.replace(/[^\d.]/g, ''));
        const bPrice = parseFloat(b.cells[3].textContent.replace(/[^\d.]/g, ''));
        
        switch(sortValue) {
            case 'title-asc':
                return aTitle.localeCompare(bTitle);
            case 'title-desc':
                return bTitle.localeCompare(aTitle);
            case 'price-asc':
                return aPrice - bPrice;
            case 'price-desc':
                return bPrice - aPrice;
            default:
                return 0;
        }
    });
    
    // Remove all rows
    rows.forEach(row => tbody.removeChild(row));
    
    // Add sorted rows
    rows.forEach(row => tbody.appendChild(row));
});

// Price filtering
document.getElementById('filterPrice').addEventListener('change', function() {
    const filterValue = this.value;
    const rows = document.querySelectorAll('.table tbody tr');
    
    rows.forEach(row => {
        const price = parseFloat(row.cells[3].textContent.replace(/[^\d.]/g, ''));
        let showRow = true;
        
        switch(filterValue) {
            case '0-1000':
                showRow = price < 1000;
                break;
            case '1000-1500':
                showRow = price >= 1000 && price < 1500;
                break;
            case '1500-2000':
                showRow = price >= 1500 && price < 2000;
                break;
            case '2000':
                showRow = price >= 2000;
                break;
            default:
                showRow = true;
        }
        
        row.style.display = showRow ? "" : "none";
    });
});

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});
