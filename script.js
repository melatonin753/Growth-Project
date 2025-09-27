// Initialize EmailJS
(function(){
  emailjs.init("oCjS_BQz0qJJXAec8"); // replace with your real public key
})();

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth Scrolling for Navigation Links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // FAQ Accordion Functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });

    // Scroll-triggered Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.about-card, .mission-card, .team-card, .faq-item, .contact-method');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    // Navbar Background Change on Scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const scrolled = window.pageYOffset;
        
        if (scrolled > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });

    // Animated Counter for Mission Cards
    function animateCounters() {
        const counters = document.querySelectorAll('.card-number');
        counters.forEach(counter => {
            const target = parseInt(counter.textContent);
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current).toString().padStart(2, '0');
                    setTimeout(updateCounter, 20);
                } else {
                    counter.textContent = target.toString().padStart(2, '0');
                }
            };
            
            // Start animation when element is visible
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        counterObserver.unobserve(entry.target);
                    }
                });
            });
            
            counterObserver.observe(counter);
        });
    }

    // Initialize counter animation
    animateCounters();

    // Contact Form Handling
    const contactForm = document.querySelector('.form');
    if (contactForm) {
        // Add proper labels and accessibility
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.setAttribute('aria-required', input.hasAttribute('required'));
        });

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form elements
            const nameInput = this.querySelector('input[type="text"]');
            const emailInput = this.querySelector('input[type="email"]');
            const phoneInput = this.querySelector('input[type="tel"]');
            const messageInput = this.querySelector('textarea');
            const submitBtn = this.querySelector('button[type="submit"]');
            
            // Get form data
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const phone = phoneInput.value.trim();
            const message = messageInput.value.trim();
            
            // Reset previous error states
            [nameInput, emailInput, phoneInput, messageInput].forEach(input => {
                input.style.borderColor = '';
                input.style.backgroundColor = '';
            });
            
            let hasErrors = false;
            
            // Validate required fields
            if (!name) {
                nameInput.style.borderColor = '#f44336';
                nameInput.style.backgroundColor = '#fff5f5';
                hasErrors = true;
            }
            
            if (!email) {
                emailInput.style.borderColor = '#f44336';
                emailInput.style.backgroundColor = '#fff5f5';
                hasErrors = true;
            }
            
            if (!message) {
                messageInput.style.borderColor = '#f44336';
                messageInput.style.backgroundColor = '#fff5f5';
                hasErrors = true;
            }
            
            if (hasErrors) {
                showNotification('Please fill in all required fields (marked in red).', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                emailInput.style.borderColor = '#f44336';
                emailInput.style.backgroundColor = '#fff5f5';
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Phone validation (optional but if provided, should be valid)
            if (phone && phone.length < 10) {
                phoneInput.style.borderColor = '#f44336';
                phoneInput.style.backgroundColor = '#fff5f5';
                showNotification('Please enter a valid phone number (at least 10 digits).', 'error');
                return;
            }
            
            // Show loading state
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            // Create WhatsApp message for immediate contact
            const whatsappMessage = encodeURIComponent(
                `Hello NGI Team!

I'm interested in your growth programs. Here are my details:

Name: ${name}
Email: ${email}
${phone ? `Phone: ${phone}` : ''}

Message: ${message}

Please contact me to get started with my growth journey!`
            );
            
            // Simulate form processing
            setTimeout(() => {
                // Reset form and button
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                
                // Reset field styles
                [nameInput, emailInput, phoneInput, messageInput].forEach(input => {
                    input.style.borderColor = '';
                    input.style.backgroundColor = '';
                });
                
                // Show success message with action options
                showSuccessWithActions(whatsappMessage);
                
            }, 1500);
        });
    }

    // Enhanced success notification with action buttons
    function showSuccessWithActions(whatsappMessage) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create enhanced notification
        const notification = document.createElement('div');
        notification.className = 'notification notification-success';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <div class="notification-text">
                    <h4>Message Sent Successfully!</h4>
                    <p>Thank you for your interest in NGI! We'll get back to you soon.</p>
                    <div class="notification-actions">
                        <a href="https://wa.me/+2347076783547?text=${whatsappMessage}" target="_blank" class="notification-btn whatsapp-btn">
                            <i class="fab fa-whatsapp"></i> Continue on WhatsApp
                        </a>
                        <button class="notification-btn close-btn">Got it!</button>
                    </div>
                </div>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add enhanced styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 400px;
            font-family: 'Poppins', sans-serif;
        `;
        
        // Style the content
        const content = notification.querySelector('.notification-content');
        content.style.cssText = 'display: flex; align-items: flex-start; gap: 15px;';
        
        const text = notification.querySelector('.notification-text');
        text.style.cssText = 'flex: 1;';
        
        const title = notification.querySelector('h4');
        title.style.cssText = 'margin: 0 0 8px 0; font-size: 1.1em; font-weight: 600;';
        
        const description = notification.querySelector('p');
        description.style.cssText = 'margin: 0 0 15px 0; opacity: 0.9; font-size: 0.9em;';
        
        const actions = notification.querySelector('.notification-actions');
        actions.style.cssText = 'display: flex; gap: 10px; flex-wrap: wrap;';
        
        const buttons = notification.querySelectorAll('.notification-btn');
        buttons.forEach(btn => {
            btn.style.cssText = `
                padding: 8px 15px;
                border: none;
                border-radius: 8px;
                font-size: 0.85em;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s ease;
                text-decoration: none;
                display: flex;
                align-items: center;
                gap: 5px;
            `;
        });
        
        const whatsappBtn = notification.querySelector('.whatsapp-btn');
        whatsappBtn.style.backgroundColor = '#25D366';
        whatsappBtn.style.color = 'white';
        
        const closeBtn = notification.querySelector('.close-btn');
        closeBtn.style.backgroundColor = 'rgba(255,255,255,0.2)';
        closeBtn.style.color = 'white';
        
        const closeX = notification.querySelector('.notification-close');
        closeX.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 18px;
            cursor: pointer;
            opacity: 0.7;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        // Add to document and animate
        document.body.appendChild(notification);
        setTimeout(() => notification.style.transform = 'translateX(0)', 100);
        
        // Event listeners
        closeX.addEventListener('click', () => removeNotification(notification));
        closeBtn.addEventListener('click', () => removeNotification(notification));
        
        // Auto remove after 10 seconds
        setTimeout(() => {
            if (notification.parentNode) removeNotification(notification);
        }, 10000);
        
        function removeNotification(notif) {
            notif.style.transform = 'translateX(400px)';
            setTimeout(() => notif.remove(), 300);
        }
    }

    // Notification System
    function showNotification(message, type = 'success') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 350px;
        `;
        
        notification.querySelector('.notification-content').style.cssText = `
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        notification.querySelector('.notification-close').style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 18px;
            cursor: pointer;
            margin-left: auto;
        `;
        
        // Add to document
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // Image Loading with Fade-in Effect
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
        }
    });

    // WhatsApp Contact Button
    const whatsappButton = document.querySelector('.whatsapp');
    if (whatsappButton) {
        whatsappButton.addEventListener('click', function(e) {
            e.preventDefault();
            const message = encodeURIComponent('Hello! I\'m interested in learning more about NGI and your growth programs. Can you help me get started?');
            const whatsappURL = `https://wa.me/+2347076783547?text=${message}`;
            window.open(whatsappURL, '_blank');
        });
    }

    // Parallax Effect for Hero Section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const shapes = document.querySelectorAll('.shape');
        
        if (hero) {
            const speed = scrolled * 0.5;
            shapes.forEach((shape, index) => {
                const speedMultiplier = (index + 1) * 0.1;
                shape.style.transform = `translateY(${speed * speedMultiplier}px)`;
            });
        }
    });

    // Add some interactive hover effects
    const cards = document.querySelectorAll('.about-card, .mission-card, .team-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add loading animation for the page
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Add a subtle entrance animation to main sections
        const sections = document.querySelectorAll('section');
        sections.forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }, index * 200);
        });
    });

    // Add smooth reveal animations for text content
    function revealText() {
        const textElements = document.querySelectorAll('h1, h2, h3, p');
        textElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('text-revealed');
            }
        });
    }

    window.addEventListener('scroll', revealText);
    revealText(); // Check on initial load

    console.log('NGI Website JavaScript loaded successfully! 🚀');
});



// Handle form submit
document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault(); // stop the page from refreshing

    emailjs.sendForm("service_ixoyzdw", "template_85voqck", this)
      .then(function() {
        alert("Message sent successfully!");
      }, function(error) {
        alert("Failed to send message. Please try again.");
        console.error("Error:", error);
      });
  });
});
