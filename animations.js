// THIRD HOUSE THEORY - Animation Script
// Handles scroll-triggered animations and dynamic effects

// Intersection Observer for scroll-triggered animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, observerOptions);

// Observe all elements with scroll-reveal class
document.addEventListener('DOMContentLoaded', () => {
    const scrollElements = document.querySelectorAll('.scroll-reveal');
    scrollElements.forEach(el => observer.observe(el));
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Smooth scroll for anchor links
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
    
    // Add parallax effect to orbs on mouse move
    const orbs = document.querySelectorAll('.gradient-orb');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 20;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            
            orb.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    // Pricing card pulse effect on hover
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.4s ease';
        });
    });
    
    // Add typing cursor effect to hero title (subtle)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        setTimeout(() => {
            heroTitle.style.borderRight = '3px solid var(--copper)';
            heroTitle.style.animation = 'fadeInUp 0.8s ease-out forwards, blink 1s step-end infinite';
            
            setTimeout(() => {
                heroTitle.style.borderRight = 'none';
            }, 2000);
        }, 800);
    }
    
    // Counter animation for pricing
    const animateCounter = (element, target, duration = 1000) => {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = `$${target.toLocaleString()}`;
                clearInterval(timer);
            } else {
                element.textContent = `$${Math.floor(start).toLocaleString()}`;
            }
        }, 16);
    };
    
    // Observe pricing cards for counter animation
    const pricingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const priceElement = entry.target.querySelector('.pricing-price');
                const priceText = priceElement.textContent.replace(/[^0-9]/g, '');
                const priceValue = parseInt(priceText);
                
                if (priceValue) {
                    priceElement.innerHTML = '<span class="counter">$0</span><span>/month</span>';
                    const counter = priceElement.querySelector('.counter');
                    animateCounter(counter, priceValue, 1500);
                    entry.target.classList.add('counted');
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.pricing-card').forEach(card => {
        pricingObserver.observe(card);
    });
});

// Add CSS for blink animation
const style = document.createElement('style');
style.textContent = `
    @keyframes blink {
        0%, 100% { border-color: transparent; }
        50% { border-color: var(--copper); }
    }
`;
document.head.appendChild(style);

// Preloader (optional - shows loading animation)
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
