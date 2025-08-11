/**
 * Electron Input Fix for Durrah Clinic
 * Fixes input focus and keyboard issues in Electron environment
 */

class ElectronInputFix {
    constructor() {
        this.isElectron = this.detectElectron();
        this.focusManager = null;
        this.init();
    }

    init() {
        console.log('🔧 Initializing Electron Input Fix...');
        
        if (this.isElectron) {
            this.setupElectronFixes();
        } else {
            console.log('🌐 Not running in Electron, skipping fixes');
        }
        
        // Always setup general input improvements
        this.setupGeneralFixes();
        
        console.log('✅ Electron Input Fix initialized');
    }

    detectElectron() {
        // Check if running in Electron
        return window.navigator.userAgent.toLowerCase().indexOf('electron') > -1 ||
               window.process && window.process.type === 'renderer';
    }

    setupElectronFixes() {
        console.log('🔧 Setting up Electron-specific input fixes...');
        
        // Fix input focus issues in Electron
        this.fixInputFocus();
        
        // Fix keyboard navigation
        this.fixKeyboardNavigation();
        
        // Fix form submission
        this.fixFormSubmission();
    }

    setupGeneralFixes() {
        console.log('🔧 Setting up general input improvements...');
        
        // Improve input accessibility
        this.improveInputAccessibility();
        
        // Fix mobile input issues
        this.fixMobileInput();
        
        // Setup input validation
        this.setupInputValidation();
    }

    fixInputFocus() {
        // Fix input focus issues in Electron
        document.addEventListener('focusin', (event) => {
            const target = event.target;
            if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') {
                // Ensure proper focus handling
                setTimeout(() => {
                    target.focus();
                }, 10);
            }
        });

        // Fix focus loss issues
        document.addEventListener('focusout', (event) => {
            const target = event.target;
            if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') {
                // Prevent unwanted focus loss
                if (target.dataset.preventBlur === 'true') {
                    event.preventDefault();
                    target.focus();
                }
            }
        });
    }

    fixKeyboardNavigation() {
        // Improve keyboard navigation
        document.addEventListener('keydown', (event) => {
            // Tab navigation improvements
            if (event.key === 'Tab') {
                this.handleTabNavigation(event);
            }
            
            // Enter key improvements
            if (event.key === 'Enter') {
                this.handleEnterKey(event);
            }
            
            // Escape key improvements
            if (event.key === 'Escape') {
                this.handleEscapeKey(event);
            }
        });
    }

    handleTabNavigation(event) {
        const focusableElements = this.getFocusableElements();
        const currentIndex = focusableElements.indexOf(document.activeElement);
        
        if (event.shiftKey) {
            // Shift + Tab: move backwards
            if (currentIndex <= 0) {
                event.preventDefault();
                focusableElements[focusableElements.length - 1].focus();
            }
        } else {
            // Tab: move forwards
            if (currentIndex >= focusableElements.length - 1) {
                event.preventDefault();
                focusableElements[0].focus();
            }
        }
    }

    handleEnterKey(event) {
        const target = event.target;
        
        // Handle form submission
        if (target.tagName === 'FORM') {
            event.preventDefault();
            this.submitForm(target);
        }
        
        // Handle button clicks
        if (target.tagName === 'BUTTON' && target.type === 'submit') {
            event.preventDefault();
            target.click();
        }
    }

    handleEscapeKey(event) {
        // Close modals on Escape
        const modals = document.querySelectorAll('.modal.show');
        if (modals.length > 0) {
            event.preventDefault();
            const modal = modals[modals.length - 1];
            const closeButton = modal.querySelector('.btn-close, .close');
            if (closeButton) {
                closeButton.click();
            }
        }
    }

    getFocusableElements() {
        const focusableSelectors = [
            'input:not([disabled]):not([type="hidden"])',
            'textarea:not([disabled])',
            'select:not([disabled])',
            'button:not([disabled])',
            'a[href]:not([disabled])',
            '[tabindex]:not([tabindex="-1"])',
            '[contenteditable="true"]'
        ];
        
        return Array.from(document.querySelectorAll(focusableSelectors.join(', ')))
            .filter(el => el.offsetParent !== null); // Only visible elements
    }

    fixFormSubmission() {
        // Fix form submission issues
        document.addEventListener('submit', (event) => {
            const form = event.target;
            
            // Prevent double submission
            if (form.dataset.submitting === 'true') {
                event.preventDefault();
                return;
            }
            
            // Mark form as submitting
            form.dataset.submitting = 'true';
            
            // Reset after delay
            setTimeout(() => {
                form.dataset.submitting = 'false';
            }, 2000);
        });
    }

    improveInputAccessibility() {
        // Add ARIA labels to inputs without labels
        document.querySelectorAll('input, textarea, select').forEach(input => {
            if (!input.id || !document.querySelector(`label[for="${input.id}"]`)) {
                if (!input.getAttribute('aria-label') && !input.getAttribute('placeholder')) {
                    input.setAttribute('aria-label', input.name || 'Input field');
                }
            }
        });
    }

    fixMobileInput() {
        // Fix mobile input issues
        if ('ontouchstart' in window) {
            document.querySelectorAll('input, textarea, select').forEach(input => {
                // Prevent zoom on focus for mobile
                input.style.fontSize = '16px';
                
                // Add touch-friendly styling
                input.style.minHeight = '44px';
            });
        }
    }

    setupInputValidation() {
        // Setup real-time input validation
        document.addEventListener('input', (event) => {
            const target = event.target;
            
            if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
                this.validateInput(target);
            }
        });
    }

    validateInput(input) {
        // Basic input validation
        const value = input.value;
        const type = input.type;
        
        // Remove validation classes
        input.classList.remove('is-valid', 'is-invalid');
        
        // Validate based on type
        let isValid = true;
        
        if (type === 'email' && value) {
            isValid = this.isValidEmail(value);
        } else if (type === 'tel' && value) {
            isValid = this.isValidPhone(value);
        } else if (input.required && !value) {
            isValid = false;
        }
        
        // Add validation classes
        if (value) {
            input.classList.add(isValid ? 'is-valid' : 'is-invalid');
        }
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    isValidPhone(phone) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{7,}$/;
        return phoneRegex.test(phone);
    }

    submitForm(form) {
        // Handle form submission
        const submitButton = form.querySelector('button[type="submit"]');
        if (submitButton) {
            submitButton.click();
        }
    }

    // Public API methods
    focusElement(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.focus();
            return true;
        }
        return false;
    }

    preventBlur(element, prevent = true) {
        if (element) {
            element.dataset.preventBlur = prevent.toString();
        }
    }

    // Cleanup
    destroy() {
        console.log('🧹 Electron Input Fix destroyed');
    }
}

// Global instance
window.electronInputFix = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.electronInputFix = new ElectronInputFix();
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (window.electronInputFix) {
        window.electronInputFix.destroy();
    }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ElectronInputFix;
} 