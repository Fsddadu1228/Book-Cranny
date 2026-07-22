// Page-specific behavior for index.html.
document.addEventListener("DOMContentLoaded", () => {
    // Scroll reveal for feature items
    window.addEventListener('scroll', () => {
        const features = document.querySelectorAll('.featureItem');
        const books = document.querySelectorAll('.book-card');
        
        features.forEach((feature, index) => {
            const rect = feature.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                setTimeout(() => {
                    feature.classList.add('fade-in');
                }, index * 200);
            }
        });
        
        books.forEach((book, index) => {
            const rect = book.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                setTimeout(() => {
                    book.classList.add('visible');
                }, index * 100);
            }
        });
    });
    
    // Trigger initial check for elements already in view
    window.dispatchEvent(new Event('scroll'));
});

// Scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show/hide floating action button based on scroll position
window.onscroll = function() {
    const fab = document.querySelector('.fab');
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        fab.style.display = 'flex';
    } else {
        fab.style.display = 'none';
    }
};

// Search functionality
document.querySelector('.searchInput').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const query = this.value.trim();
        window.location.href = query ? `books.html?search=${encodeURIComponent(query)}` : 'books.html';
    }
});

// Newsletter form submission
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input').value;
    alert('Thank you for subscribing with: ' + email);
    this.querySelector('input').value = '';
});

// Add to cart functionality
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const bookTitle = this.closest('.book-card').querySelector('.book-title').textContent;
        alert(bookTitle + ' has been added to your cart!');
    });
});
