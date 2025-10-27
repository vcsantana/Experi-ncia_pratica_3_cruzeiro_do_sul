/**
 * Validation Module - Handles form validation
 * Provides real-time validation with visual feedback
 */
class FormValidator {
    constructor() {
        this.validationRules = {
            name: {
                required: true,
                minLength: 2,
                maxLength: 50,
                pattern: /^[a-zA-ZÀ-ÿ\s]+$/,
                message: 'Nome deve conter apenas letras e ter entre 2 e 50 caracteres'
            },
            email: {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Por favor, insira um email válido'
            },
            phone: {
                required: false,
                pattern: /^[\d\s\(\)\-\+]+$/,
                message: 'Por favor, insira um telefone válido'
            },
            message: {
                required: true,
                minLength: 10,
                maxLength: 500,
                message: 'Mensagem deve ter entre 10 e 500 caracteres'
            }
        };
        
        this.init();
    }

    /**
     * Initialize validation event listeners
     */
    init() {
        // Add real-time validation on input
        document.addEventListener('input', (event) => {
            if (event.target.matches('.form-input, .form-textarea')) {
                this.validateField(event.target);
            }
        });

        // Add validation on blur
        document.addEventListener('blur', (event) => {
            if (event.target.matches('.form-input, .form-textarea')) {
                this.validateField(event.target);
            }
        }, true);
    }

    /**
     * Validate a single field
     * @param {HTMLInputElement|HTMLTextAreaElement} field - Field to validate
     * @returns {boolean} True if field is valid
     */
    validateField(field) {
        const fieldName = field.name;
        const value = field.value.trim();
        const rules = this.validationRules[fieldName];

        if (!rules) return true;

        // Clear previous validation state
        this.clearFieldValidation(field);

        // Check if field is required and empty
        if (rules.required && !value) {
            this.showFieldError(field, 'Este campo é obrigatório');
            return false;
        }

        // Skip validation if field is empty and not required
        if (!value && !rules.required) {
            return true;
        }

        // Check minimum length
        if (rules.minLength && value.length < rules.minLength) {
            this.showFieldError(field, `Mínimo de ${rules.minLength} caracteres`);
            return false;
        }

        // Check maximum length
        if (rules.maxLength && value.length > rules.maxLength) {
            this.showFieldError(field, `Máximo de ${rules.maxLength} caracteres`);
            return false;
        }

        // Check pattern
        if (rules.pattern && !rules.pattern.test(value)) {
            this.showFieldError(field, rules.message);
            return false;
        }

        // Field is valid
        this.showFieldSuccess(field);
        return true;
    }

    /**
     * Validate entire form
     * @param {HTMLFormElement} form - Form to validate
     * @returns {boolean} True if form is valid
     */
    validateForm(form) {
        const fields = form.querySelectorAll('.form-input, .form-textarea');
        let isValid = true;

        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    /**
     * Show field error state
     * @param {HTMLInputElement|HTMLTextAreaElement} field - Field to show error
     * @param {string} message - Error message
     */
    showFieldError(field, message) {
        field.classList.remove('success');
        field.classList.add('error');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Add new error message
        const errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        field.parentNode.appendChild(errorElement);
    }

    /**
     * Show field success state
     * @param {HTMLInputElement|HTMLTextAreaElement} field - Field to show success
     */
    showFieldSuccess(field) {
        field.classList.remove('error');
        field.classList.add('success');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }

    /**
     * Clear field validation state
     * @param {HTMLInputElement|HTMLTextAreaElement} field - Field to clear
     */
    clearFieldValidation(field) {
        field.classList.remove('error', 'success');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }

    /**
     * Show form success message
     * @param {HTMLFormElement} form - Form element
     * @param {string} message - Success message
     */
    showFormSuccess(form, message) {
        // Remove existing messages
        const existingMessage = form.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Add success message
        const messageElement = document.createElement('div');
        messageElement.className = 'form-message success-message';
        messageElement.textContent = message;
        messageElement.style.cssText = `
            margin-top: 20px;
            padding: 15px;
            background: #d4edda;
            border: 1px solid #c3e6cb;
            border-radius: 10px;
            text-align: center;
            font-weight: 600;
        `;
        
        form.appendChild(messageElement);
        
        // Auto-hide message after 5 seconds
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);
    }

    /**
     * Show form error message
     * @param {HTMLFormElement} form - Form element
     * @param {string} message - Error message
     */
    showFormError(form, message) {
        // Remove existing messages
        const existingMessage = form.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Add error message
        const messageElement = document.createElement('div');
        messageElement.className = 'form-message error-message';
        messageElement.textContent = message;
        messageElement.style.cssText = `
            margin-top: 20px;
            padding: 15px;
            background: #f8d7da;
            border: 1px solid #f5c6cb;
            border-radius: 10px;
            text-align: center;
            font-weight: 600;
        `;
        
        form.appendChild(messageElement);
        
        // Auto-hide message after 5 seconds
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);
    }

    /**
     * Get form data as object
     * @param {HTMLFormElement} form - Form element
     * @returns {Object} Form data object
     */
    getFormData(form) {
        const formData = new FormData(form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = value.trim();
        }
        
        return data;
    }

    /**
     * Save form data to localStorage
     * @param {Object} data - Form data to save
     */
    saveFormData(data) {
        try {
            localStorage.setItem('spa_form_data', JSON.stringify(data));
        } catch (error) {
            console.warn('Could not save form data to localStorage:', error);
        }
    }

    /**
     * Load form data from localStorage
     * @returns {Object|null} Saved form data or null
     */
    loadFormData() {
        try {
            const data = localStorage.getItem('spa_form_data');
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.warn('Could not load form data from localStorage:', error);
            return null;
        }
    }

    /**
     * Clear saved form data
     */
    clearFormData() {
        try {
            localStorage.removeItem('spa_form_data');
        } catch (error) {
            console.warn('Could not clear form data from localStorage:', error);
        }
    }

    /**
     * Populate form with saved data
     * @param {HTMLFormElement} form - Form to populate
     */
    populateForm(form) {
        const savedData = this.loadFormData();
        if (!savedData) return;

        Object.keys(savedData).forEach(key => {
            const field = form.querySelector(`[name="${key}"]`);
            if (field) {
                field.value = savedData[key];
                // Validate the field after populating
                setTimeout(() => this.validateField(field), 100);
            }
        });
    }
}

// Create global validator instance
window.formValidator = new FormValidator();
