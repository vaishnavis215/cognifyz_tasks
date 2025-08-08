// Interactive Demo JavaScript
class InteractiveDemo {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupCards();
        this.setupForm();
        this.setupNotifications();
        this.setupAnimations();
    }

    // Navigation functionality
    setupNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        const sections = document.querySelectorAll('.section');

        navButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetSection = button.getAttribute('data-section');
                
                // Update active nav button
                navButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Show target section
                sections.forEach(section => {
                    section.classList.remove('active');
                    if (section.id === targetSection) {
                        section.classList.add('active');
                    }
                });

                this.showNotification('Section changed!', 'info');
            });
        });
    }

    // Interactive cards functionality
    setupCards() {
        const cards = document.querySelectorAll('.interactive-card');
        const likeButtons = document.querySelectorAll('.like-btn');

        cards.forEach(card => {
            // Card click effects
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('like-btn') && !e.target.classList.contains('btn')) {
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.transform = '';
                    }, 150);
                    
                    this.showNotification(`Card ${card.dataset.card} clicked!`, 'info');
                }
            });

            // Hover effects
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });

        // Like button functionality
        likeButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const card = button.closest('.interactive-card');
                const likeCount = card.querySelector('.like-count');
                const currentLikes = parseInt(likeCount.textContent);
                
                likeCount.textContent = currentLikes + 1;
                button.style.transform = 'scale(1.2)';
                button.style.background = '#27ae60';
                
                setTimeout(() => {
                    button.style.transform = '';
                    button.style.background = '';
                }, 300);

                this.showNotification('Liked!', 'success');
            });
        });

        // Card action buttons
        const actionButtons = document.querySelectorAll('.card-actions .btn');
        actionButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const action = button.textContent.trim();
                this.showNotification(`${action} action triggered!`, 'info');
            });
        });
    }

    // Form functionality
    setupForm() {
        const form = document.querySelector('.interactive-form');
        const inputs = form.querySelectorAll('input, textarea');
        const colorOptions = form.querySelectorAll('.color-option');

        // Input focus effects
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });

            // Real-time validation
            input.addEventListener('input', () => {
                this.validateInput(input);
            });
        });

        // Color picker functionality
        colorOptions.forEach(option => {
            option.addEventListener('click', () => {
                const color = option.classList[1]; // red, blue, green, purple
                document.body.style.setProperty('--accent-color', `var(--${color}-color)`);
                this.showNotification(`Color changed to ${color}!`, 'info');
            });
        });

        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission
            this.showNotification('Form submitted successfully!', 'success');
            
            // Reset form
            setTimeout(() => {
                form.reset();
                inputs.forEach(input => {
                    input.parentElement.classList.remove('focused');
                });
            }, 1000);
        });
    }



    // Input validation
    validateInput(input) {
        const value = input.value;
        const parent = input.parentElement;
        
        // Remove existing validation classes
        parent.classList.remove('valid', 'invalid');
        
        if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value && !emailRegex.test(value)) {
                parent.classList.add('invalid');
            } else if (value) {
                parent.classList.add('valid');
            }
        } else if (input.required && value.length < 2) {
            parent.classList.add('invalid');
        } else if (value) {
            parent.classList.add('valid');
        }
    }

    // Notification system
    setupNotifications() {
        this.notification = document.getElementById('notification');
    }

    showNotification(message, type = 'info') {
        this.notification.textContent = message;
        this.notification.className = `notification ${type} show`;
        
        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 3000);
    }

    // Animation setup
    setupAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'slideIn 0.6s ease-out';
                }
            });
        }, observerOptions);

        // Observe cards for animation
        document.querySelectorAll('.interactive-card').forEach(card => {
            observer.observe(card);
        });

        // Add loading states
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', () => {
                if (!button.classList.contains('calc-btn')) {
                    button.classList.add('loading');
                    setTimeout(() => {
                        button.classList.remove('loading');
                    }, 1000);
                }
            });
        });
    }
}

// Initialize the interactive demo when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new InteractiveDemo();
    
    // Add some fun Easter eggs
    let clickCount = 0;
    document.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 10) {
            document.body.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%)';
            setTimeout(() => {
                document.body.style.background = '';
            }, 2000);
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    document.querySelector('[data-section="cards"]').click();
                    break;
                case '2':
                    e.preventDefault();
                    document.querySelector('[data-section="form"]').click();
                    break;
            }
        }
    });
}); 