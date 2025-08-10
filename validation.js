/**
 * Form Validation - Main JavaScript
 * Handles form validation, submission, and UI feedback
 * 
 * @author      Molla Samser
 * @email       help@rskworld.in
 * @website     https://rskworld.in
 * @contact     +91 9330539277
 * 
 * For website or application development, contact us today!
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const form = document.getElementById('validationForm');
    if (!form) return;

    // Form elements
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const submitBtn = form.querySelector('.submit-btn');
    const btnText = submitBtn?.querySelector('.btn-text');
    const btnIcon = submitBtn?.querySelector('i');
    
    // Password strength elements
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.getElementById('passwordStrengthText');
    const passwordStrength = document.querySelector('.password-strength');

    // Configuration
    const config = {
        debounceDelay: 300,
        animationDuration: 300,
        minPasswordLength: 8,
        strengthLevels: [
            { text: 'Very Weak', color: '#ff3860', width: '20%' },
            { text: 'Weak', color: '#ff5c5c', width: '40%' },
            { text: 'Fair', color: '#ffb74d', width: '60%' },
            { text: 'Good', color: '#4caf50', width: '80%' },
            { text: 'Strong', color: '#2ecc71', width: '100%' }
        ]
    };

    // Validation patterns
    const patterns = {
        fullname: /^[a-zA-Z\s']{3,50}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
        password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    };

    // Error messages
    const messages = {
        fullname: 'Please enter a valid name (3-50 characters, letters and spaces only)',
        email: 'Please enter a valid email address',
        phone: 'Please enter a valid phone number',
        password: 'Password must be at least 8 characters, with uppercase, lowercase, number and special character',
        confirmPassword: 'Passwords do not match',
        required: 'This field is required'
    };

    // Debounce function
    const debounce = (func, delay) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    };

    // Toggle password visibility
    const setupPasswordToggle = () => {
        form.addEventListener('click', (e) => {
            const toggleBtn = e.target.closest('.toggle-password');
            if (!toggleBtn) return;
            
            const input = toggleBtn.previousElementSibling;
            const icon = toggleBtn.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
                toggleBtn.setAttribute('aria-label', 'Hide password');
            } else {
                input.type = 'password';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
                toggleBtn.setAttribute('aria-label', 'Show password');
            }
            
            input.focus();
        });
    };

    // Update password strength
    const updatePasswordStrength = (password) => {
        if (!password) {
            passwordStrength.style.display = 'none';
            return;
        }

        passwordStrength.style.display = 'block';
        
        let strength = 0;
        if (password.length >= config.minPasswordLength) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        // Cap strength at max level
        strength = Math.min(strength, config.strengthLevels.length - 1);
        const level = config.strengthLevels[strength];
        
        // Update UI in a single operation
        requestAnimationFrame(() => {
            strengthBar.style.cssText = `width: ${level.width}; background-color: ${level.color};`;
            strengthText.textContent = `Password Strength: ${level.text}`;
        });
    };

    // Debounced password strength update
    const debouncedPasswordCheck = debounce(updatePasswordStrength, config.debounceDelay);

    // Show error message
    const showError = (input, message) => {
        const fieldName = input.name;
        const errorElement = document.getElementById(`${fieldName}Error`);
        const inputGroup = input.closest('.input-group');
        
        if (inputGroup) {
            inputGroup.classList.remove('success');
            inputGroup.classList.add('error');
        }
        
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
        
        input.setAttribute('aria-invalid', 'true');
    };

    // Show success state
    const showSuccess = (input) => {
        const fieldName = input.name;
        const errorElement = document.getElementById(`${fieldName}Error`);
        const inputGroup = input.closest('.input-group');
        
        if (inputGroup) {
            inputGroup.classList.remove('error');
            inputGroup.classList.add('success');
        }
        
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
        
        input.removeAttribute('aria-invalid');
    };

    // Clear error state
    const clearError = (input) => {
        const fieldName = input.name;
        const errorElement = document.getElementById(`${fieldName}Error`);
        const inputGroup = input.closest('.input-group');
        
        if (inputGroup) {
            inputGroup.classList.remove('error', 'success');
        }
        
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
        
        input.removeAttribute('aria-invalid');
    };

    // Validate input field
    const validateInput = (input) => {
        const value = input.value.trim();
        const fieldName = input.name;
        
        // Skip validation for disabled or readonly fields
        if (input.disabled || input.readOnly) return true;
        
        // Check required fields
        if (input.required && !value) {
            showError(input, messages.required);
            return false;
        }
        
        // Skip further validation if field is empty and not required
        if (!value) {
            clearError(input);
            return true;
        }
        
        // Special case for confirm password
        if (fieldName === 'confirmPassword' && value !== passwordInput.value) {
            showError(input, messages.confirmPassword);
            return false;
        }
        
        // Validate based on field type
        if (fieldName in patterns && !patterns[fieldName].test(value)) {
            showError(input, messages[fieldName] || 'Invalid input');
            return false;
        }
        
        showSuccess(input);
        return true;
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Disable submit button
        submitBtn.disabled = true;
        btnText.textContent = 'Processing...';
        btnIcon.className = 'fas fa-spinner fa-spin';
        
        try {
            // Validate all fields
            const inputs = form.querySelectorAll('input[required]:not([disabled])');
            let isValid = true;
            
            for (const input of inputs) {
                if (!validateInput(input)) {
                    isValid = false;
                }
            }
            
            if (!isValid) {
                form.classList.add('shake');
                setTimeout(() => form.classList.remove('shake'), 500);
                return;
            }
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success state
            showSuccessState();
            
        } catch (error) {
            console.error('Form submission error:', error);
            // In a real app, show error message to user
        } finally {
            submitBtn.disabled = false;
            btnText.textContent = 'Create Account';
            btnIcon.className = 'fas fa-arrow-right';
        }
    };

    // Show success state
    const showSuccessState = () => {
        // Update button state
        btnText.textContent = 'Account Created!';
        btnIcon.className = 'fas fa-check';
        
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <h3>Account Created Successfully!</h3>
            <p>Welcome to RSK World. Redirecting to your dashboard...</p>
        `;
        
        // Replace form with success message
        form.innerHTML = '';
        form.appendChild(successMessage);
        form.style.textAlign = 'center';
        
        // In a real app, you would redirect to dashboard
        // setTimeout(() => window.location.href = '/dashboard', 2000);
    };

    // Initialize event listeners
    const initEventListeners = () => {
        // Input event for real-time validation
        form.addEventListener('input', (e) => {
            const input = e.target;
            
            // Skip if not an input element
            if (input.tagName !== 'INPUT') return;
            
            // Handle password strength meter
            if (input === passwordInput) {
                debouncedPasswordCheck(input.value);
            }
            
            // Validate confirm password when password changes
            if (input === passwordInput && confirmPasswordInput.value) {
                validateInput(confirmPasswordInput);
            }
            
            // Validate current field
            validateInput(input);
        });
        
        // Blur event for final validation
        form.addEventListener('focusout', (e) => {
            if (e.target.tagName === 'INPUT') {
                validateInput(e.target);
            }
        }, true);
        
        // Form submission
        form.addEventListener('submit', handleSubmit);
    };

    // Initialize the form
    const init = () => {
        setupPasswordToggle();
        initEventListeners();
        
        // Set initial password strength visibility
        passwordStrength.style.display = 'none';
    };

    // Start the application
    init();
});
