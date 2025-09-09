// NSUT Campus Genie - Universal Form Handler
// Handles all form submissions across the website

class FormHandler {
    constructor() {
        // Determine API URL based on environment
        this.API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
            ? 'http://localhost:3001'
            : 'https://nsut-genie-email-backend.onrender.com'
        this.init();
    }

    init() {
        // Initialize all forms on page load
        document.addEventListener('DOMContentLoaded', () => {
            this.bindAllForms();
        });
    }

    bindAllForms() {
        // Bind Contact Form
        const contactForm = document.getElementById('studyHubContactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleSubmit(e, 'contact'));
        }

        // Bind Newsletter Forms
        const newsletterForms = document.querySelectorAll('[data-form-type="newsletter"]');
        newsletterForms.forEach(form => {
            form.addEventListener('submit', (e) => this.handleSubmit(e, 'newsletter'));
        });

        // Bind Feedback Forms
        const feedbackForms = document.querySelectorAll('[data-form-type="feedback"]');
        feedbackForms.forEach(form => {
            form.addEventListener('submit', (e) => this.handleSubmit(e, 'feedback'));
        });

        // Bind Bug Report Forms
        const bugForms = document.querySelectorAll('[data-form-type="bug"]');
        bugForms.forEach(form => {
            form.addEventListener('submit', (e) => this.handleSubmit(e, 'bug'));
        });
    }

    async handleSubmit(event, defaultFormType = 'contact') {
        event.preventDefault();
        
        const form = event.target;
        const formData = new FormData(form);
        const formType = formData.get('form_type') || defaultFormType;
        
        // Get status elements
        const statusElement = form.querySelector('#formStatus') || form.querySelector('.form-status');
        const submitBtn = form.querySelector('[type="submit"]');
        const submitText = form.querySelector('#submitText') || submitBtn.querySelector('span');
        const submitIcon = form.querySelector('#submitIcon') || submitBtn.querySelector('i');

        // Prepare data
        const data = {
            form_type: formType,
            name: formData.get('name') || '',
            email: formData.get('email') || '',
            message: formData.get('message') || '',
            feedback: formData.get('feedback') || '',
            subject: formData.get('subject') || ''
        };

        try {
            // Show loading state
            this.showStatus(statusElement, 'loading', 'Sending your message...');
            this.setButtonLoading(submitBtn, submitText, submitIcon, true);

            // Send to backend
            const response = await fetch(`${this.API_BASE}/send`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                // Success
                this.showStatus(statusElement, 'success', 
                    `✅ Message sent successfully! We'll get back to you soon.`);
                form.reset();
                
                // Auto-hide success message after 5 seconds
                setTimeout(() => {
                    this.hideStatus(statusElement);
                }, 5000);
                
            } else {
                // Server error
                throw new Error(result.error || 'Failed to send message');
            }

        } catch (error) {
            console.error('Form submission error:', error);
            
            // Check if it's a network error
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                this.showStatus(statusElement, 'error', 
                    '❌ Connection failed. Please check if the email server is running or try again later.');
            } else {
                this.showStatus(statusElement, 'error', 
                    `❌ Failed to send message: ${error.message}. Please try again or contact us directly.`);
            }
        } finally {
            // Reset button state
            this.setButtonLoading(submitBtn, submitText, submitIcon, false);
        }
    }

    showStatus(element, type, message) {
        if (!element) return;
        
        element.className = `form-status ${type}`;
        element.innerHTML = message;
        element.style.display = 'block';
        
        // Smooth scroll to status
        element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    hideStatus(element) {
        if (!element) return;
        element.style.display = 'none';
    }

    setButtonLoading(btn, textElement, iconElement, isLoading) {
        if (!btn) return;

        if (isLoading) {
            btn.classList.add('loading');
            btn.disabled = true;
            
            if (textElement) textElement.textContent = 'Sending...';
            if (iconElement) {
                iconElement.className = 'spinner';
            }
        } else {
            btn.classList.remove('loading');
            btn.disabled = false;
            
            if (textElement) textElement.textContent = 'Send Message';
            if (iconElement) {
                iconElement.className = 'fas fa-paper-plane';
            }
        }
    }

    // Utility method to create newsletter signup forms
    static createNewsletterForm(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const form = document.createElement('form');
        form.setAttribute('data-form-type', 'newsletter');
        form.innerHTML = `
            <input type="hidden" name="form_type" value="newsletter">
            <div class="form-status"></div>
            <div class="newsletter-input-group">
                <input type="email" name="email" placeholder="Enter your email" required>
                <button type="submit">
                    <span>Subscribe</span>
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        `;
        
        container.appendChild(form);
        return form;
    }

    // Utility method to create feedback forms
    static createFeedbackForm(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const form = document.createElement('form');
        form.setAttribute('data-form-type', 'feedback');
        form.innerHTML = `
            <input type="hidden" name="form_type" value="feedback">
            <div class="form-status"></div>
            <div class="form-group">
                <label for="feedback-name">Name</label>
                <input type="text" id="feedback-name" name="name" required>
            </div>
            <div class="form-group">
                <label for="feedback-email">Email</label>
                <input type="email" id="feedback-email" name="email" required>
            </div>
            <div class="form-group">
                <label for="feedback-message">Feedback</label>
                <textarea id="feedback-message" name="feedback" rows="4" required></textarea>
            </div>
            <button type="submit">
                <span>Send Feedback</span>
                <i class="fas fa-paper-plane"></i>
            </button>
        `;
        
        container.appendChild(form);
        return form;
    }
}

// Initialize the form handler
const formHandler = new FormHandler();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FormHandler;
}

// Global utility functions
window.NSUTForms = {
    createNewsletterForm: FormHandler.createNewsletterForm,
    createFeedbackForm: FormHandler.createFeedbackForm,
    handler: formHandler
};
