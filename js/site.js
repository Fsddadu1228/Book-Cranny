// Shared navigation, cart badge, and footer behavior.
document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    const navTop = nav?.querySelector('.navTop');
    const navBottom = nav?.querySelector('.navBottom');

    if (navTop && navBottom && !navTop.querySelector('.navToggle')) {
        if (!navBottom.id) navBottom.id = 'primary-navigation';

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'navToggle';
        toggle.setAttribute('aria-controls', navBottom.id);
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
        toggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';

        toggle.addEventListener('click', () => {
            const isOpen = navBottom.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
            toggle.innerHTML = `<i class="fas ${isOpen ? 'fa-times' : 'fa-bars'}" aria-hidden="true"></i>`;
        });

        navTop.appendChild(toggle);
    }

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navBottom a[href]').forEach((link) => {
        const target = link.getAttribute('href')?.split('?')[0];
        const isBooksSection = target === 'books.html' && ['education.html', 'novel.html', 'children.html'].includes(currentPage);
        if (target === currentPage || isBooksSection) link.classList.add('is-active');
    });

    let cart = [];
    try {
        const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
        cart = Array.isArray(storedCart) ? storedCart : [];
    } catch (error) {
        localStorage.removeItem('cart');
    }

    const itemCount = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const cartLink = document.querySelector('a[href="addtocart.html"]');
    if (cartLink) {
        let badge = cartLink.querySelector('.cart-badge');
        if (itemCount > 0) {
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'cart-badge';
                cartLink.appendChild(badge);
            }
            badge.textContent = itemCount;
            cartLink.setAttribute('aria-label', `Cart with ${itemCount} item${itemCount === 1 ? '' : 's'}`);
        } else if (badge) {
            badge.remove();
        }
    }

    document.querySelectorAll('[data-current-year]').forEach((element) => {
        element.textContent = new Date().getFullYear();
    });
});
