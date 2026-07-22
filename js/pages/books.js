// Page-specific behavior for books.html.
function searchBooks() {
    const input = document.querySelector('.searchInput').value.toLowerCase();
    const categories = document.querySelectorAll('.categoryItem');
    let hasResults = false;
    
    categories.forEach(category => {
        const title = category.querySelector('.categoryTitle').textContent.toLowerCase();
        const desc = category.querySelector('.categoryDesc').textContent.toLowerCase();
        
        if (title.includes(input) || desc.includes(input)) {
            category.style.display = "flex";
            hasResults = true;
        } else {
            category.style.display = "none";
        }
    });
    
    // Show message if no results found
    const titleElement = document.querySelector('.title');
    if (!hasResults && input.length > 0) {
        if (!document.querySelector('.no-results')) {
            const noResults = document.createElement('p');
            noResults.className = 'no-results';
            noResults.textContent = 'No matching categories found. Try a different search term.';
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

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add animation on scroll
document.addEventListener('DOMContentLoaded', () => {
    const query = new URLSearchParams(window.location.search).get('search');
    if (query) {
        document.querySelector('.searchInput').value = query;
        searchBooks();
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.categoryItem').forEach(item => {
        observer.observe(item);
    });
});
