// Page-specific behavior for signin.html.
// Password strength indicator
const passwordInput = document.getElementById('password');
const strengthMeter = document.getElementById('strengthMeter');
const passwordHint = document.getElementById('passwordHint');

passwordInput.addEventListener('input', function() {
    const password = this.value;
    let strength = 0;
    
    // Check password length
    if (password.length >= 8) strength += 1;
    if (password.length >= 12) strength += 1;
    
    // Check for mixed case
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 1;
    
    // Check for numbers
    if (password.match(/\d/)) strength += 1;
    
    // Check for special chars
    if (password.match(/[^a-zA-Z\d]/)) strength += 1;
    
    // Update strength meter
    strengthMeter.className = 'strength-meter';
    
    if (password.length === 0) {
        passwordHint.textContent = '';
    } else if (password.length < 8) {
        strengthMeter.classList.add('strength-weak');
        passwordHint.textContent = 'Password is too short (min 8 characters)';
        passwordHint.style.color = '#ff6b6b';
    } else if (strength <= 2) {
        strengthMeter.classList.add('strength-weak');
        passwordHint.textContent = 'Weak password - try adding numbers or symbols';
        passwordHint.style.color = '#ff6b6b';
    } else if (strength <= 4) {
        strengthMeter.classList.add('strength-medium');
        passwordHint.textContent = 'Good password - could be stronger with special characters';
        passwordHint.style.color = '#ffc107';
    } else {
        strengthMeter.classList.add('strength-strong');
        passwordHint.textContent = 'Strong password!';
        passwordHint.style.color = '#28a745';
    }
});

// Toggle password visibility
const togglePassword = document.getElementById('togglePassword');
togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

// File upload display
const fileInput = document.getElementById('profile');
const fileName = document.getElementById('fileName');

fileInput.addEventListener('change', function() {
    if (this.files.length > 0) {
        fileName.textContent = this.files[0].name;
    } else {
        fileName.textContent = 'No file chosen';
    }
});

// Country selection
const countrySelect = document.getElementById('country');
const otherCountryContainer = document.getElementById('otherCountryContainer');

countrySelect.addEventListener('change', function() {
    if (this.value === 'other') {
        otherCountryContainer.style.display = 'block';
    } else {
        otherCountryContainer.style.display = 'none';
    }
});

// Form validation
const form = document.getElementById('signupForm');
form.addEventListener('submit', function(e) {
    if (!document.querySelector('input[name="terms"]:checked')) {
        e.preventDefault();
        alert('Please agree to the Terms of Service and Privacy Policy');
        return;
    }

    if (countrySelect.value === 'other' && !document.getElementById('otherCountry').value.trim()) {
        e.preventDefault();
        document.getElementById('otherCountry').focus();
        alert('Please specify your country.');
    }
});

// Date input - set max date to today for age validation
const birthInput = document.getElementById('birth');
const today = new Date().toISOString().split('T')[0];
birthInput.max = today;
