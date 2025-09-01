/**
 * Services Page JavaScript
 */

class ServicesPage {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupSmoothScrolling();
        this.setupHeaderEffects();
        this.setupServiceCards();
        this.setupGSAPAnimations();
    }

    setupScrollAnimations() {
        // Intersection Observer for fade-in animations
        if (!window.IntersectionObserver) {
            this.showAllElements();
            return;
        }

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.service-card, .service-details, .services-cta').forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });

        // Staggered animation for service cards
        document.querySelectorAll('.service-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;
        });
    }

    showAllElements() {
        document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
            el.classList.add('visible');
        });
    }

    setupSmoothScrolling() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    setupHeaderEffects() {
        const header = document.querySelector('header');
        if (!header) return;

        let ticking = false;
        
        const updateHeader = () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        });
    }

    setupServiceCards() {
        const serviceCards = document.querySelectorAll('.service-card');
        
        serviceCards.forEach(card => {
            // Add hover effects
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });

            // Add click effect
            card.addEventListener('click', (e) => {
                if (e.target.tagName !== 'A') {
                    const link = card.querySelector('.service-card-link');
                    if (link) {
                        link.click();
                    }
                }
            });
        });
    }

    setupGSAPAnimations() {
        // Wait for GSAP to be available
        if (typeof gsap === 'undefined') {
            console.log('GSAP not loaded, skipping animations');
            return;
        }

        gsap.registerPlugin(ScrollTrigger);

        // Hero section animations
        this.animateHeroSection();
        
        // Service cards animations
        this.animateServiceCards();
        
        // Service details animations
        this.animateServiceDetails();
        
        // CTA section animation
        this.animateCTASection();
    }

    animateHeroSection() {
        const tl = gsap.timeline();
        
        tl.from('.services-hero-title', {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power2.out"
        })
        .from('.services-hero-subtitle', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.5")
        .from('.services-hero-description', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.3");
    }

    animateServiceCards() {
        gsap.from('.service-card', {
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.services-grid',
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        });

        // Individual card hover animations
        document.querySelectorAll('.service-card').forEach(card => {
            const icon = card.querySelector('.service-icon');
            const number = card.querySelector('.service-number');
            
            card.addEventListener('mouseenter', () => {
                gsap.to(icon, {
                    scale: 1.1,
                    rotation: 5,
                    duration: 0.3,
                    ease: "power2.out"
                });
                
                gsap.to(number, {
                    scale: 1.1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(icon, {
                    scale: 1,
                    rotation: 0,
                    duration: 0.3,
                    ease: "power2.out"
                });
                
                gsap.to(number, {
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });
    }

    animateServiceDetails() {
        document.querySelectorAll('.service-details').forEach((section, index) => {
            const isEven = index % 2 === 0;
            
            gsap.from(section.querySelector('.service-details-text'), {
                opacity: 0,
                x: isEven ? -50 : 50,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 70%",
                    end: "bottom 30%",
                    toggleActions: "play none none reverse"
                }
            });
            
            gsap.from(section.querySelector('.service-details-image'), {
                opacity: 0,
                x: isEven ? 50 : -50,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 70%",
                    end: "bottom 30%",
                    toggleActions: "play none none reverse"
                }
            });
        });
    }

    animateCTASection() {
        gsap.from('.services-cta-content', {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.services-cta',
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        });

        // Button hover animations
        document.querySelectorAll('.cta-button').forEach(button => {
            button.addEventListener('mouseenter', () => {
                gsap.to(button, {
                    scale: 1.05,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
            
            button.addEventListener('mouseleave', () => {
                gsap.to(button, {
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });
    }

    // Utility method to scroll to a specific service
    scrollToService(serviceId) {
        const target = document.getElementById(serviceId);
        if (target) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Services page initializing...');
    window.servicesPage = new ServicesPage();
});

// Handle navigation from main page
if (window.location.hash) {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            const hash = window.location.hash;
            if (hash && document.querySelector(hash)) {
                window.servicesPage.scrollToService(hash.substring(1));
            }
        }, 500);
    });
}
