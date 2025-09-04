// ===== CONCEITO SEGURANÇA ELETRÔNICA - LANDING PAGE SCRIPT =====

// DOM Elements
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const header = document.querySelector('.header');
const sections = document.querySelectorAll('section[id]');
const scrollElements = document.querySelectorAll('.scroll-animate');
const contactForm = document.getElementById('contact-form');
const whatsappButtons = document.querySelectorAll('[data-whatsapp]');

// ===== MOBILE NAVIGATION =====
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden';
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = 'auto';
    });
}

// Close menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = 'auto';
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = 'auto';
    }
});

// ===== HEADER SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    if (scrollY >= 50) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
});

// ===== ACTIVE LINK HIGHLIGHTING =====
function highlightActiveLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 150;
        const sectionId = current.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav__menu a[href*=${sectionId}]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            correspondingLink?.classList.add('active-link');
        } else {
            correspondingLink?.classList.remove('active-link');
        }
    });
}

window.addEventListener('scroll', highlightActiveLink);

// ===== SMOOTH SCROLLING =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

scrollElements.forEach(element => {
    observer.observe(element);
});

// ===== FORM VALIDATION AND SUBMISSION =====
if (contactForm) {
    const formInputs = contactForm.querySelectorAll('.form__input');
    const submitButton = contactForm.querySelector('button[type="submit"]');
    
    // Real-time validation
    formInputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearErrors);
    });
    
    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        const fieldName = field.name;
        
        clearFieldError(field);
        
        switch (fieldName) {
            case 'name':
                if (value.length < 2) {
                    showFieldError(field, 'Nome deve ter pelo menos 2 caracteres');
                    return false;
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    showFieldError(field, 'Por favor, insira um email válido');
                    return false;
                }
                break;
                
            case 'phone':
                const phoneRegex = /^\(?\d{2}\)?[\s-]?\d{4,5}[\s-]?\d{4}$/;
                if (!phoneRegex.test(value)) {
                    showFieldError(field, 'Por favor, insira um telefone válido');
                    return false;
                }
                break;
                
            case 'message':
                if (value.length < 10) {
                    showFieldError(field, 'Mensagem deve ter pelo menos 10 caracteres');
                    return false;
                }
                break;
        }
        
        return true;
    }
    
    function showFieldError(field, message) {
        field.style.borderColor = '#EF4444';
        
        let errorElement = field.parentNode.querySelector('.field-error');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'field-error';
            errorElement.style.cssText = 'color: #EF4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;';
            field.parentNode.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
    }
    
    function clearFieldError(field) {
        field.style.borderColor = '#E2E8F0';
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    function clearErrors() {
        const field = this;
        clearFieldError(field);
    }
    
    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validate all fields
        let isValid = true;
        formInputs.forEach(input => {
            if (!validateField({ target: input })) {
                isValid = false;
            }
        });
        
        // Check privacy policy
        const privacyCheckbox = contactForm.querySelector('input[name="privacy"]');
        if (privacyCheckbox && !privacyCheckbox.checked) {
            showNotification('Por favor, aceite a política de privacidade', 'error');
            isValid = false;
        }
        
        if (!isValid) {
            showNotification('Por favor, corrija os erros no formulário', 'error');
            return;
        }
        
        // Show loading state
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;
        
        try {
            // Simulate form submission (replace with actual endpoint)
            await simulateFormSubmission(new FormData(contactForm));
            
            // Success
            showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
            contactForm.reset();
            
            // Optional: Redirect to WhatsApp
            setTimeout(() => {
                sendWhatsAppMessage();
            }, 2000);
            
        } catch (error) {
            console.error('Erro ao enviar formulário:', error);
            showNotification('Erro ao enviar mensagem. Tente novamente ou entre em contato via WhatsApp.', 'error');
        } finally {
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    });
}

// ===== FORM SUBMISSION SIMULATION =====
function simulateFormSubmission(formData) {
    return new Promise((resolve, reject) => {
        // Simulate API call delay
        setTimeout(() => {
            // Simulate success (90% success rate)
            if (Math.random() > 0.1) {
                resolve({ success: true });
            } else {
                reject(new Error('Simulated network error'));
            }
        }, 2000);
    });
}

// ===== WHATSAPP INTEGRATION =====
function sendWhatsAppMessage(customMessage = null) {
    const phoneNumber = '5512999999999'; // Replace with actual WhatsApp number
    
    let message;
    if (customMessage) {
        message = customMessage;
    } else {
        // Get form data if available
        const form = document.getElementById('contact-form');
        if (form) {
            const formData = new FormData(form);
            const name = formData.get('name') || 'Cliente';
            const service = formData.get('service') || 'Informações gerais';
            
            message = `Olá! Meu nome é ${name} e gostaria de mais informações sobre ${service}. Vi o site da Conceito Segurança Eletrônica e tenho interesse nos serviços.`;
        } else {
            message = 'Olá! Vi o site da Conceito Segurança Eletrônica e gostaria de mais informações sobre os serviços de segurança eletrônica.';
        }
    }
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// WhatsApp button click handlers
whatsappButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const customMessage = button.dataset.whatsapp;
        sendWhatsAppMessage(customMessage);
        
        // Analytics tracking (optional)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'whatsapp_click', {
                'event_category': 'engagement',
                'event_label': customMessage || 'default'
            });
        }
    });
});

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification__content">
            <i class="notification__icon ${getNotificationIcon(type)}"></i>
            <span class="notification__message">${message}</span>
            <button class="notification__close" onclick="this.parentElement.parentElement.remove()">
                <i class="ri-close-line"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
        font-family: Inter, sans-serif;
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'ri-check-line';
        case 'error': return 'ri-error-warning-line';
        case 'warning': return 'ri-alert-line';
        default: return 'ri-information-line';
    }
}

function getNotificationColor(type) {
    switch (type) {
        case 'success': return '#10B981';
        case 'error': return '#EF4444';
        case 'warning': return '#F59E0B';
        default: return '#1E40AF';
    }
}

// ===== PERFORMANCE OPTIMIZATIONS =====

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Debounced scroll handler
let scrollTimeout;
function debounceScroll(func, wait) {
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(scrollTimeout);
            func(...args);
        };
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(later, wait);
    };
}

const debouncedHighlightActiveLink = debounceScroll(highlightActiveLink, 10);
window.addEventListener('scroll', debouncedHighlightActiveLink);

// ===== ACCESSIBILITY ENHANCEMENTS =====

// Keyboard navigation for mobile menu
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = 'auto';
        navToggle.focus();
    }
});

// Focus management for form
if (contactForm) {
    const formElements = contactForm.querySelectorAll('input, textarea, button');
    
    formElements.forEach((element, index) => {
        element.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                // Custom tab handling if needed
            }
        });
    });
}

// ===== ANALYTICS INTEGRATION =====
function trackEvent(eventName, parameters = {}) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, parameters);
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, parameters);
    }
    
    // Custom analytics
    console.log('Event tracked:', eventName, parameters);
}

// Track form interactions
if (contactForm) {
    contactForm.addEventListener('submit', () => {
        trackEvent('form_submit', {
            'form_name': 'contact_form',
            'page_location': window.location.href
        });
    });
}

// Track WhatsApp clicks
whatsappButtons.forEach(button => {
    button.addEventListener('click', () => {
        trackEvent('whatsapp_click', {
            'button_location': button.dataset.location || 'unknown',
            'page_location': window.location.href
        });
    });
});

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animations for elements already in view
    scrollElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            element.classList.add('animate');
        }
    });
    
    // Set initial active link
    highlightActiveLink();
    
    // Add loading complete class to body
    document.body.classList.add('loaded');
    
    console.log('Conceito Segurança Eletrônica - Landing Page carregada com sucesso!');
});

// ===== CSS ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification__content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .notification__close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 0.25rem;
        transition: background-color 0.2s;
    }
    
    .notification__close:hover {
        background-color: rgba(255, 255, 255, 0.2);
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .lazy.loaded {
        opacity: 1;
    }
    
    body.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(style);

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // Optional: Send error to analytics
    trackEvent('javascript_error', {
        'error_message': e.message,
        'error_filename': e.filename,
        'error_lineno': e.lineno
    });
});

// ===== FAQ FUNCTIONALITY =====
const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');
    const toggle = item.querySelector('.faq__toggle i');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQ items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
                const otherToggle = otherItem.querySelector('.faq__toggle i');
                otherToggle.classList.remove('fa-minus');
                otherToggle.classList.add('fa-plus');
            }
        });
        
        // Toggle current item
        if (isActive) {
            item.classList.remove('active');
            toggle.classList.remove('fa-minus');
            toggle.classList.add('fa-plus');
        } else {
            item.classList.add('active');
            toggle.classList.remove('fa-plus');
            toggle.classList.add('fa-minus');
        }
    });
});