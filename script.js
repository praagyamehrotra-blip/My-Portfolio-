/* ===================================
   PORTFOLIO WEBSITE - MAIN JAVASCRIPT
   Smooth interactions and animations
   =================================== */

// ===== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =====
// Triggers animations when elements enter the viewport

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate elements with 'animate-on-scroll' class
            entry.target.classList.add('in-view');
            
            // Stop observing after animation is applied
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

/**
 * Initialize scroll animations for all elements with 'animate-on-scroll' class
 */
function initScrollAnimations() {
    // Add animation class to section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.classList.add('animate-on-scroll');
        observer.observe(title);
    });

    // Add animation class to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.classList.add('animate-on-scroll');
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });

    // Add animation to about and vision text
    const texts = document.querySelectorAll('.about-text, .vision-text, .contact-text');
    texts.forEach(text => {
        text.classList.add('animate-on-scroll');
        observer.observe(text);
    });

    // Add animation to skills
    const skills = document.querySelectorAll('.skill-tag');
    skills.forEach((skill, index) => {
        skill.classList.add('animate-on-scroll');
        skill.style.animationDelay = `${index * 0.05}s`;
        observer.observe(skill);
    });
}

// ===== SMOOTH SCROLL NAVIGATION =====
/**
 * Handle smooth scrolling for navigation links using event delegation
 */
function setupSmoothScroll() {
    // Use event delegation to handle both existing and dynamically created nav links
    document.addEventListener('click', (e) => {
        const link = e.target.closest('.nav-link');
        
        if (!link) return;
        
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // Close mobile menu if open
            closeMenu();
            
            // Smooth scroll with offset for navbar
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
}

// ===== MOBILE NAVIGATION TOGGLE =====
/**
 * Setup mobile hamburger menu functionality
 */
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Create mobile menu container if it doesn't exist
    if (!document.querySelector('.mobile-menu')) {
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        
        // Clone nav links into mobile menu
        const linksClone = navLinks.cloneNode(true);
        mobileMenu.appendChild(linksClone);
        
        document.body.appendChild(mobileMenu);
    }

    hamburger.addEventListener('click', toggleMenu);
}

/**
 * Toggle mobile menu visibility
 */
function toggleMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const hamburger = document.querySelector('.hamburger');
    
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
}

/**
 * Close mobile menu
 */
function closeMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const hamburger = document.querySelector('.hamburger');
    
    if (hamburger && mobileMenu) {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
}

// ===== NAVBAR BACKGROUND ON SCROLL =====
/**
 * Add shadow to navbar when page is scrolled
 */
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const scrollThreshold = 5;

    window.addEventListener('scroll', () => {
        if (window.scrollY > scrollThreshold) {
            navbar.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.08)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}

// ===== ACTIVE SECTION HIGHLIGHTING =====
/**
 * Highlight active navigation link based on current scroll position
 */
function setupActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').slice(1);
            if (href === current) {
                link.style.color = 'var(--accent-rose)';
            } else {
                link.style.color = 'var(--text-dark)';
            }
        });
    });
}

// ===== SCROLL TO TOP ON LOGO CLICK =====
/**
 * Scroll to top when clicking logo
 */
function setupLogoScroll() {
    const logo = document.querySelector('.nav-logo');
    
    if (logo) {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Add cursor pointer to logo
        logo.style.cursor = 'pointer';
    }
}

// ===== LAZY LOAD OPTIMIZATION =====
/**
 * Add loading states to project cards for better UX
 */
function setupProjectCardInteractions() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        // Add ripple effect on click (subtle feedback)
        card.addEventListener('click', function(e) {
            // Subtle visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// ===== CONTACT LINK INTERACTION =====
/**
 * Add visual feedback to contact email link
 */
function setupContactLink() {
    const contactLink = document.querySelector('.contact-link');
    
    if (contactLink) {
        contactLink.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });

        contactLink.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    }
}

// ===== KEYBOARD NAVIGATION =====
/**
 * Support keyboard navigation (Tab through sections)
 */
function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Close menu on Escape
        if (e.key === 'Escape') {
            closeMenu();
        }
    });
}

// ===== PERFORMANCE: DEBOUNCE SCROLL =====
/**
 * Debounce function to improve scroll performance
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== INITIALIZATION =====
/**
 * Initialize all interactive features when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing portfolio...');

    // Initialize all features
    initScrollAnimations();
    setupSmoothScroll();
    setupMobileMenu();
    setupNavbarScroll();
    setupActiveNavigation();
    setupLogoScroll();
    setupProjectCardInteractions();
    setupContactLink();
    setupKeyboardNavigation();

    console.log('Portfolio initialized successfully!');
});

// ===== ERROR HANDLING =====
/**
 * Handle errors gracefully
 */
window.addEventListener('error', (event) => {
    console.warn('An error occurred:', event.error);
});

// ===== PAGE VISIBILITY =====
/**
 * Handle animations when page visibility changes
 */
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Reduce animations when tab is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});
