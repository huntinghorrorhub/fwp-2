// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile Menu Toggle with Animation
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
let menuOpen = false;

hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (menuOpen) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
    
    // Animate menu items
    const menuItems = navLinks.querySelectorAll('.nav-link, .cta-btn');
    menuItems.forEach((item, index) => {
        if (menuOpen) {
            item.style.animation = `slideIn 0.5s ease forwards ${index * 0.1}s`;
        } else {
            item.style.animation = '';
        }
    });
});

// Add slide-in animation for menu items
const menuAnimationStyle = document.createElement('style');
menuAnimationStyle.innerHTML = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(menuAnimationStyle);

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        menuOpen = false;
        document.body.style.overflow = '';
    });
});

// Smooth Scrolling for Navigation Links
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

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
const navLinksArray = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinksArray.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Create Floating Background Shapes
function createFloatingShapes() {
    const hero = document.querySelector('.hero');
    const shapesContainer = document.createElement('div');
    shapesContainer.className = 'floating-shapes';
    
    const shapes = ['circle', 'square', 'triangle'];
    const shapeCount = window.innerWidth <= 768 ? 8 : 15; // Less shapes on mobile
    
    for (let i = 0; i < shapeCount; i++) {
        const shape = document.createElement('div');
        const shapeType = shapes[Math.floor(Math.random() * shapes.length)];
        shape.className = `shape ${shapeType}`;
        
        const size = window.innerWidth <= 768 ? 
            Math.random() * 80 + 30 : 
            Math.random() * 150 + 50;
            
        if (shapeType !== 'triangle') {
            shape.style.width = `${size}px`;
            shape.style.height = `${size}px`;
        }
        
        shape.style.left = `${Math.random() * 100}%`;
        shape.style.top = `${Math.random() * 100}%`;
        
        shape.style.animationDuration = `${Math.random() * 20 + 15}s`;
        shape.style.animationDelay = `${Math.random() * 5}s`;
        
        shapesContainer.appendChild(shape);
    }
    
    hero.insertBefore(shapesContainer, hero.firstChild);
}

createFloatingShapes();

// Parallax Effect - Only for desktop
if (window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroText = document.querySelector('.hero-text');
        
        if (heroText) {
            heroText.style.transform = `translateY(${scrolled * 0.15}px)`;
        }
    });
}

// Mobile Touch Swipe Detection for Product Image
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

const productImage = document.querySelector('.product-image');
const imageContainer = document.querySelector('.image-container');

if (productImage && imageContainer && window.innerWidth <= 768) {
    imageContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    });

    imageContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const xDiff = touchEndX - touchStartX;
        const yDiff = touchEndY - touchStartY;

        if (Math.abs(xDiff) > swipeThreshold || Math.abs(yDiff) > swipeThreshold) {
            productImage.style.transition = 'transform 0.5s ease';
            productImage.style.transform = 'scale(1.05) rotate(2deg)';
            
            setTimeout(() => {
                productImage.style.transform = 'scale(1) rotate(0deg)';
            }, 500);
        }
    }
}

// Desktop hover effect for product image
if (window.innerWidth > 768) {
    setTimeout(() => {
        if (productImage && imageContainer) {
            imageContainer.addEventListener('mouseenter', function() {
                productImage.style.transition = 'transform 0.1s ease';
            });
            
            imageContainer.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateY = (x - centerX) / 20;
                const rotateX = (centerY - y) / 20;
                
                productImage.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
            
            imageContainer.addEventListener('mouseleave', function() {
                productImage.style.transition = 'transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
                productImage.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
            });
        }
    }, 500);
}

// Advanced Scroll Animation Observer
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

const animateElements = document.querySelectorAll('.benefit-card, .feature-item, .quality-point, .about-text, .about-image-wrapper');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease';
    observer.observe(el);
});

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Observe stats section
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat h3');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                if (text === '100%') {
                    stat.textContent = '0';
                    animateCounter(stat, 100, 2000);
                    setTimeout(() => {
                        stat.textContent = '100%';
                    }, 2000);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Mobile: Touch Ripple Effect on Cards
document.querySelectorAll('.benefit-card, .feature-item').forEach(card => {
    card.addEventListener('touchstart', function(e) {
        const ripple = document.createElement('span');
        ripple.className = 'touch-ripple';
        this.appendChild(ripple);
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.touches[0].clientX - rect.left - size / 2;
        const y = e.touches[0].clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add touch ripple styles
const touchRippleStyle = document.createElement('style');
touchRippleStyle.innerHTML = `
    .touch-ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(212, 165, 116, 0.4);
        transform: scale(0);
        animation: touch-ripple-animation 0.6s ease-out;
        pointer-events: none;
        z-index: 10;
    }
    @keyframes touch-ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(touchRippleStyle);

// Desktop: Tilt Effect on Benefit Cards
if (window.innerWidth > 768) {
    document.querySelectorAll('.benefit-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// Mobile: Shake animation on tap for cards
if (window.innerWidth <= 768) {
    document.querySelectorAll('.benefit-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
    
    const shakeAnimation = document.createElement('style');
    shakeAnimation.innerHTML = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(shakeAnimation);
}

// Particle System - Optimized for mobile
class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1;
    }
    
    draw(ctx) {
        ctx.fillStyle = `rgba(212, 165, 116, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Only create particles on non-mobile devices for performance
if (window.innerWidth > 768) {
    const particleCanvas = document.createElement('canvas');
    particleCanvas.style.position = 'fixed';
    particleCanvas.style.top = '0';
    particleCanvas.style.left = '0';
    particleCanvas.style.width = '100%';
    particleCanvas.style.height = '100%';
    particleCanvas.style.pointerEvents = 'none';
    particleCanvas.style.zIndex = '0';
    document.body.insertBefore(particleCanvas, document.body.firstChild);

    const ctx = particleCanvas.getContext('2d');
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;

    const particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle(particleCanvas));
    }

    function animateParticles() {
        ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
        particles.forEach(particle => {
            particle.update();
            particle.draw(ctx);
        });
        requestAnimationFrame(animateParticles);
    }

    animateParticles();

    window.addEventListener('resize', () => {
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
    });
}

// Custom Cursor - Desktop Only
if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.innerHTML = '<div class="cursor-inner"></div>';
    document.body.appendChild(cursor);

    const cursorStyles = document.createElement('style');
    cursorStyles.innerHTML = `
        .custom-cursor {
            position: fixed;
            width: 40px;
            height: 40px;
            border: 2px solid var(--primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.1s ease;
            opacity: 0;
        }
        .cursor-inner {
            width: 8px;
            height: 8px;
            background: var(--primary);
            border-radius: 50%;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }
        .custom-cursor.hover {
            width: 60px;
            height: 60px;
            background: rgba(212, 165, 116, 0.1);
        }
    `;
    document.head.appendChild(cursorStyles);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverElements = document.querySelectorAll('button, a, .benefit-card, .feature-item');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
}

// Page Load Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        if (email) {
            // Add success animation
            const button = newsletterForm.querySelector('button');
            button.textContent = '✓ Subscribed!';
            button.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
            
            setTimeout(() => {
                newsletterForm.reset();
                button.textContent = 'Subscribe';
                button.style.background = '';
            }, 3000);
        }
    });
}

// Button Ripple Effect
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        this.appendChild(ripple);
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

const rippleStyles = document.createElement('style');
rippleStyles.innerHTML = `
    button {
        position: relative;
        overflow: hidden;
    }
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyles);

// Mobile: Pull to refresh indicator (visual only)
let pullStartY = 0;
let isPulling = false;

if (window.innerWidth <= 768) {
    document.addEventListener('touchstart', (e) => {
        if (window.pageYOffset === 0) {
            pullStartY = e.touches[0].clientY;
            isPulling = true;
        }
    });

    document.addEventListener('touchmove', (e) => {
        if (isPulling && window.pageYOffset === 0) {
            const pullDistance = e.touches[0].clientY - pullStartY;
            if (pullDistance > 0 && pullDistance < 100) {
                navbar.style.transform = `translateY(${pullDistance / 2}px)`;
            }
        }
    });

    document.addEventListener('touchend', () => {
        isPulling = false;
        navbar.style.transform = '';
    });
}

// Add bounce animation to CTA buttons on mobile
if (window.innerWidth <= 768) {
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
    
    const bounceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'bounce 1s ease';
                setTimeout(() => {
                    entry.target.style.animation = '';
                }, 1000);
            }
        });
    }, { threshold: 0.5 });

    ctaButtons.forEach(btn => bounceObserver.observe(btn));

    const bounceStyle = document.createElement('style');
    bounceStyle.innerHTML = `
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            25% { transform: translateY(-10px); }
            50% { transform: translateY(0); }
            75% { transform: translateY(-5px); }
        }
    `;
    document.head.appendChild(bounceStyle);
}

// Scroll progress indicator
const scrollProgress = document.createElement('div');
scrollProgress.style.position = 'fixed';
scrollProgress.style.top = '0';
scrollProgress.style.left = '0';
scrollProgress.style.height = '3px';
scrollProgress.style.background = 'linear-gradient(90deg, #D4A574 0%, #E8C79A 100%)';
scrollProgress.style.width = '0%';
scrollProgress.style.zIndex = '10000';
scrollProgress.style.transition = 'width 0.1s ease';
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// Add floating animation to badges
const floatingBadges = document.querySelectorAll('.floating-badge');
floatingBadges.forEach((badge, index) => {
    badge.style.animationDelay = `${index * 0.5}s`;
});

console.log('🔥 GurChana Mobile Website Loaded with EPIC Effects! 📱');
