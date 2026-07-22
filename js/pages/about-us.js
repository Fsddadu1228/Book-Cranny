// Page-specific behavior for about-us.html.
// Back to Top Button
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Testimonial slider auto-scroll
const slider = document.querySelector('.testimonialSlider');
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
    isDown = false;
});

slider.addEventListener('mouseup', () => {
    isDown = false;
});

slider.addEventListener('mousemove', (e) => {
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;
    slider.scrollLeft = scrollLeft - walk;
});

// Auto-scroll testimonials
let scrollAmount = 0;
const scrollSpeed = 1;
const scrollDelay = 3000;

function autoScrollTestimonials() {
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    
    if (scrollAmount >= maxScroll) {
        scrollAmount = 0;
        slider.scrollTo({
            left: 0,
            behavior: 'instant'
        });
    } else {
        scrollAmount += scrollSpeed;
        slider.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }
    
    setTimeout(autoScrollTestimonials, scrollDelay);
}

// Start auto-scroll after page loads
window.addEventListener('load', () => {
    setTimeout(autoScrollTestimonials, scrollDelay);
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletterForm');
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input').value;
    // Here you would typically send the email to your server
    alert(`Thank you for subscribing with ${email}! You'll receive our next newsletter soon.`);
    newsletterForm.reset();
});

document.querySelector('.searchInput').addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const query = event.currentTarget.value.trim();
    window.location.href = query ? `books.html?search=${encodeURIComponent(query)}` : 'books.html';
});
