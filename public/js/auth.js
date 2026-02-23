/**
 * Authentication Shared Functions
 * Used by both login and signup pages
 */

/**
 * Setup password toggle functionality for a password input field
 * @param {string} inputId - ID of the password input field
 * @param {string} eyeId - ID of the eye icon
 */
function setupPasswordToggle(inputId, eyeId) {
    const passwordInput = document.getElementById(inputId);
    const eyeIcon = document.getElementById(eyeId);

    if (!passwordInput || !eyeIcon) return;

    let passwordShown = false;

    eyeIcon.addEventListener('click', function (e) {
        e.preventDefault();

        if (!passwordShown) {
            // Show password
            passwordInput.setAttribute('type', 'text');
            eyeIcon.classList.remove('fa-eye');
            eyeIcon.classList.add('fa-eye-slash');
            passwordShown = true;
        } else {
            // Hide password
            passwordInput.setAttribute('type', 'password');
            eyeIcon.classList.remove('fa-eye-slash');
            eyeIcon.classList.add('fa-eye');
            passwordShown = false;
        }
    });
}

/**
 * Initialize password toggle for login page
 */
document.addEventListener('DOMContentLoaded', function () {
    const eyeIcon = document.getElementById('eye');

    if (eyeIcon) {
        setupPasswordToggle('pwd', 'eye');
    }
});

/**
 * Validation Functions
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} - Object with isValid and message properties
 */
function validatePassword(password) {
    if (password.length < 8) {
        return { isValid: false, message: 'Password must be at least 8 characters long' };
    }

    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

    if (!hasUpperCase || !hasLowerCase || !hasNumbers) {
        return {
            isValid: false,
            message: 'Password must contain uppercase, lowercase, and numbers'
        };
    }

    return { isValid: true, message: 'Password is strong' };
}

/**
 * Show notification/alert to user
 * @param {string} message - Message to display
 * @param {string} type - Type of notification: 'success', 'error', 'warning'
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        background: ${getNotificationColor(type)};
        color: white;
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
        font-family: 'Abel', sans-serif;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Get color for notification type
 * @param {string} type - Type of notification
 * @returns {string} - Color hex value
 */
function getNotificationColor(type) {
    const colors = {
        success: '#4CAF50',
        error: '#f5576c',
        warning: '#ff9800',
        info: '#2196F3'
    };
    return colors[type] || colors.info;
}

/**
 * Clear form fields
 * @param {HTMLElement} form - Form element to clear
 */
function clearForm(form) {
    if (form) {
        form.reset();
    }
}

/**
 * Disable/Enable form submission button during processing
 * @param {HTMLElement} button - Button element
 * @param {boolean} disabled - True to disable, false to enable
 * @param {string} originalText - Original button text to restore
 */
function setButtonState(button, disabled, originalText = null) {
    if (button) {
        button.disabled = disabled;
        button.style.opacity = disabled ? '0.6' : '1';
        button.style.cursor = disabled ? 'not-allowed' : 'pointer';

        if (originalText) {
            button.textContent = originalText;
        }
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(400px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(400px);
        }
    }
`;
document.head.appendChild(style);
