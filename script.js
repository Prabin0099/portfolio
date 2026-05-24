/* ========================================
   PERSONAL PORTFOLIO - JAVASCRIPT
   Interactive Features & Animations
   ======================================== */

// ========== NAVIGATION FUNCTIONALITY ==========
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const logo = document.querySelector('.logo');
    
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close menu when link clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            updateActiveNav(link);
        });
    });
    
    // Update active navigation link
    function updateActiveNav(activeLink) {
        navLinks.forEach(link => link.classList.remove('active'));
        activeLink.classList.add('active');
    }
    
    // ========== SMOOTH SCROLL & ACTIVE NAV ==========
    window.addEventListener('scroll', () => {
        updateNavOnScroll();
    });
    
    function updateNavOnScroll() {
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                const id = section.getAttribute('id');
                const activeLink = document.querySelector(`a[href="#${id}"]`);
                
                if (activeLink) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    activeLink.classList.add('active');
                }
            }
        });
    }
    
    // ========== SCROLL ANIMATIONS ==========
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.skill-card, .project-card, .cert-card, .language-card, .timeline-content').forEach(el => {
        observer.observe(el);
    });
    
    // ========== SKILL PROGRESS BARS ==========
    const skillsSection = document.getElementById('skills');
    let skillsAnimated = false;
    
    window.addEventListener('scroll', () => {
        if (!skillsAnimated && isElementInViewport(skillsSection)) {
            animateSkills();
            skillsAnimated = true;
        }
    });
    
    function animateSkills() {
        const progressBars = document.querySelectorAll('.skill-progress');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }
    
    // ========== COUNTER ANIMATIONS ==========
    let statsAnimated = false;
    
    window.addEventListener('scroll', () => {
        const statsSection = document.querySelector('.about-stats');
        if (!statsAnimated && isElementInViewport(statsSection)) {
            animateCounters();
            statsAnimated = true;
        }
    });
    
    function animateCounters() {
        const numbers = document.querySelectorAll('.stat-number');
        
        numbers.forEach(number => {
            const finalNumber = parseInt(number.textContent);
            let currentNumber = 0;
            const increment = finalNumber / 30;
            
            const counter = setInterval(() => {
                currentNumber += increment;
                if (currentNumber >= finalNumber) {
                    number.textContent = finalNumber;
                    clearInterval(counter);
                } else {
                    number.textContent = Math.ceil(currentNumber);
                }
            }, 30);
        });
    }
    
    // ========== HELPER FUNCTION ==========
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= window.innerHeight &&
            rect.bottom >= 0
        );
    }
    
    // ========== BUTTON RIPPLE EFFECT ==========
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // ========== CONTACT FORM ==========
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[type="text"]').value;
            
            // Show success message
            showSuccessMessage();
            
            // Reset form
            contactForm.reset();
        });
    }
    
    function showSuccessMessage() {
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 20px 30px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            z-index: 9999;
            animation: slideIn 0.5s ease-out;
            font-weight: 600;
        `;
        message.textContent = '✅ Message sent successfully! Thank you for reaching out! 🎉';
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'slideIn 0.5s ease-out reverse';
            setTimeout(() => message.remove(), 500);
        }, 4000);
    }
    
    // ========== FLOATING SHAPES ANIMATION ==========
    const floatingShapesContainer = document.querySelector('.floating-shapes');
    
    if (floatingShapesContainer) {
        const emojis = ['🚀', '💼', '📊', '💡', '🎯', '✨', '🎨', '📈'];
        const colors = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981'];
        
        for (let i = 0; i < 8; i++) {
            const shape = document.createElement('div');
            shape.classList.add('shape', `shape-${i + 1}`);
            shape.textContent = emojis[i];
            shape.style.fontSize = Math.random() * 30 + 30 + 'px';
            shape.style.opacity = Math.random() * 0.3 + 0.1;
            shape.style.left = Math.random() * 100 + '%';
            shape.style.top = Math.random() * 100 + '%';
            
            floatingShapesContainer.appendChild(shape);
        }
    }
    
    // ========== LOGO EASTER EGG ==========
    let logoClickCount = 0;
    const clickTimeout = 5000; // 5 seconds
    
    logo.addEventListener('click', () => {
        logoClickCount++;
        
        if (logoClickCount === 5) {
            showEasterEgg();
            logoClickCount = 0;
        }
        
        setTimeout(() => {
            logoClickCount = 0;
        }, clickTimeout);
    });
    
    function showEasterEgg() {
        console.clear();
        console.log('%c🎉 YOU FOUND THE EASTER EGG! 🎉', 'font-size: 20px; color: #7c3aed; font-weight: bold;');
        console.log('%c', 'font-size: 100px;', '💼✨🚀');
        console.log('%c', 'font-size: 16px; color: #ec4899;', '😄 Welcome to Prabin\'s Secret Zone! 😄');
        console.log('%c', 'font-size: 14px; color: #f59e0b;', 'You found this by clicking the logo 5 times!');
        console.log('%c', 'font-size: 12px; color: #64748b;', 
            'Here\'s a fun fact: This portfolio was built with passion, coffee, and lots of creative energy! ☕✨');
        console.log('%c', 'font-size: 12px; color: #64748b;', 
            'Want to work with Prabin? Reach out at: prabinpokhrel234@gmail.com 📧');
        console.log('%c', 'font-size: 12px; color: #64748b;', 
            'Phone: 9765495857 📱');
        console.log('%c', 'font-size: 14px; color: #10b981; font-weight: bold;', 
            'Thanks for being awesome! 🌟');
        
        // Visual notification
        createEasterEggNotification();
    }
    
    function createEasterEggNotification() {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #7c3aed, #ec4899);
            color: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            z-index: 99999;
            text-align: center;
            animation: fadeInUp 0.6s ease-out;
            max-width: 90%;
        `;
        notification.innerHTML = `
            <div style="font-size: 48px; margin-bottom: 20px;">🎉</div>
            <h2 style="font-size: 24px; margin-bottom: 10px;">Easter Egg Found! 🥚</h2>
            <p style="font-size: 14px; margin-bottom: 15px;">Check your browser console (F12) for a secret message!</p>
            <p style="font-size: 12px; opacity: 0.9;">Made with ❤️ by Prabin Pokhrel</p>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'fadeInUp 0.6s ease-out reverse';
            setTimeout(() => notification.remove(), 600);
        }, 4000);
    }
    
    // ========== PARALLAX EFFECT ==========
    window.addEventListener('scroll', () => {
        const shapes = document.querySelectorAll('.shape');
        shapes.forEach((shape, index) => {
            const scrollPosition = window.scrollY;
            const speed = 0.5 + (index * 0.1);
            shape.style.transform = `translateY(${scrollPosition * speed}px)`;
        });
    });
    
    // ========== PROFILE IMAGE ANIMATION ==========
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.addEventListener('mouseenter', () => {
            profileImage.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        profileImage.addEventListener('mouseleave', () => {
            profileImage.style.transform = 'scale(1) rotate(0deg)';
        });
    }
    
    // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ========== INITIAL SETUP ==========
    console.log('%c✨ Welcome to Prabin\'s Portfolio! ✨', 'color: #7c3aed; font-size: 14px; font-weight: bold;');
    console.log('%c💼 Click the logo 5 times to find an easter egg! 🥚', 'color: #ec4899; font-size: 12px;');
});

// ========== PAGE LOAD ANIMATION ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Add animation class to hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease-out';
    }
});

// Set initial opacity
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.3s ease-out';

// ========== RESPONSIVE NAVIGATION ==========
function setupResponsiveNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        // Toggle menu visibility
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Animate hamburger
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(-45deg) translateY(12px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(45deg) translateY(-12px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
}

// ========== PERFORMANCE OPTIMIZATION ==========
// Lazy load images
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

console.log('%c🚀 Portfolio loaded successfully!', 'color: #10b981; font-size: 12px; font-weight: bold;');
