// Page-specific behavior for login.html.
// Toggle password visibility
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const togglePasswordIcon = togglePassword.querySelector('i');

togglePassword.addEventListener('click', function() {
    const isPasswordVisible = passwordInput.getAttribute('type') === 'text';
    const type = isPasswordVisible ? 'password' : 'text';
    passwordInput.setAttribute('type', type);
    togglePasswordIcon.classList.toggle('fa-eye', isPasswordVisible);
    togglePasswordIcon.classList.toggle('fa-eye-slash', !isPasswordVisible);
    this.setAttribute('aria-pressed', String(!isPasswordVisible));
    this.setAttribute('aria-label', isPasswordVisible ? 'Show password' : 'Hide password');
});

// Form validation
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let isValid = true;
    
    // Email validation
    if (!emailInput.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
        emailError.style.display = 'block';
        emailInput.style.borderColor = '#e63946';
        isValid = false;
    } else {
        emailError.style.display = 'none';
        emailInput.style.borderColor = '#e9ecef';
    }
    
    // Password validation
    if (!passwordInput.value || passwordInput.value.length < 8) {
        passwordError.style.display = 'block';
        passwordInput.style.borderColor = '#e63946';
        isValid = false;
    } else {
        passwordError.style.display = 'none';
        passwordInput.style.borderColor = '#e9ecef';
    }
    
    if (isValid) {
        // Simulate form submission
        loginForm.classList.add('loading');
        document.querySelector('.login-btn').textContent = 'Logging in...';
        
        // In a real application, you would send the data to your server here
        setTimeout(() => {
            sessionStorage.setItem('bookCrannyUser', emailInput.value.trim());
            window.location.href = 'index.html';
        }, 600);
    }
});

// Create floating books animation
const floatingBooks = document.getElementById('floatingBooks');
const bookColors = ['#8d99ae', '#a8dadc', '#b8c0ff', '#ffd6ff'];

for (let i = 0; i < 10; i++) {
    const book = document.createElement('div');
    book.className = 'book';
    book.style.left = `${Math.random() * 100}%`;
    book.style.bottom = `${Math.random() * 20}px`;
    book.style.background = bookColors[Math.floor(Math.random() * bookColors.length)];
    book.style.animationDuration = `${15 + Math.random() * 15}s`;
    book.style.animationDelay = `${Math.random() * 5}s`;
    floatingBooks.appendChild(book);
}

// Forgot password modal (simplified)
const forgotPasswordLink = document.querySelector('.forgot-password');
forgotPasswordLink.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Password reset link will be sent to your email if the account exists.');
    // In a real app, you would show a modal or redirect to a password reset page
});

// Social login handlers
document.querySelector('.facebook').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Redirecting to Facebook login...');
});

document.querySelector('.google').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Redirecting to Google login...');
});

document.querySelector('.twitter').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Redirecting to Twitter login...');
});
