document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('signup-form');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    // Toggle password visibility
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
                this.setAttribute('aria-label', 'Hide password');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
                this.setAttribute('aria-label', 'Show password');
            }
        });
    });
    
    // Password validation
    function validatePassword() {
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const errorElement = document.getElementById('password-error');
        const confirmErrorElement = document.getElementById('confirm-password-error');
        
        // Reset errors
        errorElement.textContent = '';
        confirmErrorElement.textContent = '';
        passwordInput.classList.remove('error');
        confirmPasswordInput.classList.remove('error');
        
        // Validate password strength
        if (password.length < 8) {
            errorElement.textContent = 'Password must be at least 8 characters long';
            passwordInput.classList.add('error');
            return false;
        }
        
        if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(password)) {
            errorElement.textContent = 'Password must contain both letters and numbers';
            passwordInput.classList.add('error');
            return false;
        }
        
        // Validate password match
        if (password !== confirmPassword && confirmPassword !== '') {
            confirmErrorElement.textContent = 'Passwords do not match';
            confirmPasswordInput.classList.add('error');
            return false;
        }
        
        return true;
    }
    
    // Real-time password validation
    passwordInput.addEventListener('input', validatePassword);
    confirmPasswordInput.addEventListener('input', validatePassword);
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isValid = validatePassword();
        
        if (isValid) {
            // Here you would typically send the form data to a server
            // For now, we'll just show a success message
            alert('Account created successfully! (This is a demo)');
            form.reset();
            
            // Reset password visibility
            toggleButtons.forEach(button => {
                const input = button.parentElement.querySelector('input');
                const icon = button.querySelector('i');
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
                button.setAttribute('aria-label', 'Show password');
            });
        } else {
            // Focus on first error
            const firstError = document.querySelector('.error');
            if (firstError) {
                firstError.focus();
            }
        }
    });
    
    // Form field validation on blur
    const requiredInputs = form.querySelectorAll('input[required]');
    requiredInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const errorElement = document.getElementById(`${this.id}-error`);
            
            if (!this.value.trim()) {
                errorElement.textContent = 'This field is required';
                this.classList.add('error');
            } else {
                errorElement.textContent = '';
                this.classList.remove('error');
                
                // Special validation for email
                if (this.type === 'email' && this.value) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(this.value)) {
                        errorElement.textContent = 'Please enter a valid email address';
                        this.classList.add('error');
                    }
                }
            }
        });
    });
});