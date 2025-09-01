/**
 * Modern Hero Text Animations using GSAP
 */

class HeroAnimations {
    constructor() {
        this.timeline = null;
        this.isInitialized = false;
        this.init();
    }

    init() {
        // Wait for GSAP to be available
        if (typeof gsap === 'undefined') {
            console.log('GSAP not loaded yet, retrying...');
            setTimeout(() => this.init(), 100);
            return;
        }

        // Register GSAP plugins
        gsap.registerPlugin(ScrollTrigger);
        
        this.setupAnimations();
        this.isInitialized = true;
        console.log('Hero animations initialized');
    }

    setupAnimations() {
        // Create master timeline
        this.timeline = gsap.timeline({ delay: 0.5 });

        // Animate subtitle with typewriter effect
        this.animateSubtitle();
        
        // Animate title with split text effect
        this.animateTitle();
        
        // Animate description with character-by-character typing effect
        this.animateDescription();
        
        // Animate CTA button
        this.animateCTA();
        
        // Add floating animation to hero content
        this.addFloatingEffect();
        
        // Add scroll-triggered animations
        this.setupScrollAnimations();
    }

    animateSubtitle() {
        const subtitle = document.querySelector('.hero-subtitle');
        if (!subtitle) return;

        // Split text into characters for typewriter effect
        const text = subtitle.textContent;
        subtitle.innerHTML = '';
        
        // Create spans for each character
        for (let i = 0; i < text.length; i++) {
            const span = document.createElement('span');
            span.textContent = text[i];
            span.style.opacity = '0';
            span.style.transform = 'translateY(20px)';
            subtitle.appendChild(span);
        }

        const chars = subtitle.querySelectorAll('span');
        
        this.timeline.to(chars, {
            opacity: 1,
            y: 0,
            duration: 0.05,
            stagger: 0.03,
            ease: "power2.out"
        }, 0);
    }

    animateTitle() {
        const titleLines = document.querySelectorAll('.title-line');
        if (!titleLines.length) return;

        titleLines.forEach((line, index) => {
            // Split each line into words
            const words = line.textContent.split(' ');
            line.innerHTML = '';
            
            words.forEach(word => {
                const wordSpan = document.createElement('span');
                wordSpan.textContent = word + ' ';
                wordSpan.style.display = 'inline-block';
                wordSpan.style.opacity = '0';
                wordSpan.style.transform = 'translateY(50px) rotateX(90deg)';
                line.appendChild(wordSpan);
            });

            const wordSpans = line.querySelectorAll('span');
            
            this.timeline.to(wordSpans, {
                opacity: 1,
                y: 0,
                rotationX: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "back.out(1.7)"
            }, 0.5 + (index * 0.3));
        });
    }

    animateDescription() {
        const description = document.querySelector('.hero-description');
        if (!description) return;

        // Store original text
        const originalText = description.textContent;
        
        // Clear the text initially
        description.textContent = '';
        
        // Create character-by-character typing effect
        this.timeline.to(description, {
            duration: 6, 
            text: {
                value: originalText,
                delimiter: ""
            },
            ease: "none",
            onUpdate: function() {
                // Add cursor effect
                if (!description.querySelector('.typing-cursor')) {
                    const cursor = document.createElement('span');
                    cursor.className = 'typing-cursor';
                    cursor.textContent = '|';
                    cursor.style.color = 'var(--accent-color)';
                    cursor.style.animation = 'blink 1s infinite';
                    description.appendChild(cursor);
                }
            },
            onComplete: function() {
                // Remove cursor after typing is complete
                const cursor = description.querySelector('.typing-cursor');
                if (cursor) {
                    cursor.remove();
                }
            }
        }, 1.5);
    }

    animateCTA() {
        const cta = document.querySelector('.hero-cta');
        if (!cta) return;

        // Set initial state
        gsap.set(cta, { opacity: 0, scale: 0.8, rotation: -5 });
        
        this.timeline.to(cta, {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.8,
            ease: "back.out(1.7)"
        }, 2.2);

        // Add hover animations
        cta.addEventListener('mouseenter', () => {
            gsap.to(cta, {
                scale: 1.05,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(cta.querySelector('.cta-icon'), {
                x: 5,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        cta.addEventListener('mouseleave', () => {
            gsap.to(cta, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(cta.querySelector('.cta-icon'), {
                x: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    }

    addFloatingEffect() {
        const heroContent = document.querySelector('.hero-content');
        if (!heroContent) return;

        // Create floating animation
        gsap.to(heroContent, {
            y: -10,
            duration: 3,
            ease: "power1.inOut",
            yoyo: true,
            repeat: -1
        });
    }

    setupScrollAnimations() {
        // Parallax effect for hero background
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            gsap.to(heroBackground, {
                yPercent: -50,
                ease: "none",
                scrollTrigger: {
                    trigger: ".hero",
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        }

        // Fade out hero content on scroll
        const heroElements = document.querySelectorAll('.hero-subtitle, .hero-title, .hero-description, .hero-cta');
        heroElements.forEach(element => {
            gsap.to(element, {
                opacity: 0,
                y: -50,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: 1
                }
            });
        });
    }

    // Method to restart animations (useful for service changes)
    restartAnimations() {
        if (!this.isInitialized) return;
        
        // Kill existing timeline
        if (this.timeline) {
            this.timeline.kill();
        }
        
        // Reset elements
        this.resetElements();
        
        // Restart animations
        setTimeout(() => {
            this.setupAnimations();
        }, 100);
    }

    resetElements() {
        // Reset subtitle
        const subtitle = document.querySelector('.hero-subtitle');
        if (subtitle) {
            const spans = subtitle.querySelectorAll('span');
            spans.forEach(span => {
                gsap.set(span, { opacity: 0, y: 20 });
            });
        }

        // Reset title
        const titleLines = document.querySelectorAll('.title-line');
        titleLines.forEach(line => {
            const spans = line.querySelectorAll('span');
            spans.forEach(span => {
                gsap.set(span, { opacity: 0, y: 50, rotationX: 90 });
            });
        });

        // Reset description
        const description = document.querySelector('.hero-description');
        if (description) {
            const spans = description.querySelectorAll('span');
            spans.forEach(span => {
                gsap.set(span, { opacity: 0, x: 30 });
            });
        }

        // Reset CTA
        const cta = document.querySelector('.hero-cta');
        if (cta) {
            gsap.set(cta, { opacity: 0, scale: 0.8, rotation: -5 });
        }
    }

    // Method to update content and restart animations
    updateContent(newContent) {
        // Update text content
        if (newContent.subtitle) {
            const subtitle = document.querySelector('.hero-subtitle');
            if (subtitle) subtitle.textContent = newContent.subtitle;
        }
        
        if (newContent.title) {
            const titleLines = document.querySelectorAll('.title-line');
            if (titleLines.length >= 2) {
                titleLines[0].textContent = newContent.title.split(' ').slice(0, -2).join(' ') + ' ';
                titleLines[1].textContent = newContent.title.split(' ').slice(-2).join(' ');
            }
        }
        
        if (newContent.description) {
            const description = document.querySelector('.hero-description');
            if (description) description.textContent = newContent.description;
        }
        
        if (newContent.cta) {
            const ctaText = document.querySelector('.cta-text');
            if (ctaText) ctaText.textContent = newContent.cta;
        }

        // Restart animations
        this.restartAnimations();
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.heroAnimations = new HeroAnimations();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HeroAnimations;
}
