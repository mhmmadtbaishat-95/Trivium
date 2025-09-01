/**
 * Generic Service Page JavaScript
 */

class ServicePage {
    constructor() {
        this.serviceType = null;
        this.serviceData = null;
        this.init();
    }

    init() {
        this.getServiceType();
        this.loadMainContent();
        this.loadServiceData();
        this.setupEventListeners();
    }

    getServiceType() {
        // Get service type from URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        this.serviceType = urlParams.get('type');
        
        if (!this.serviceType) {
            // Fallback: try to get from URL hash or default to construction
            const hash = window.location.hash.substring(1);
            if (hash && ['construction', 'trading', 'manufacturing'].includes(hash)) {
                this.serviceType = hash;
            } else {
                this.serviceType = 'construction';
            }
        }
        
        console.log('Service type:', this.serviceType);
    }

    loadMainContent() {
        if (!window.CONTENT_DATA) {
            console.error('Main content data not available');
            return;
        }

        // Load navigation
        this.loadNavigation();
        
        // Load footer
        this.loadFooter();
    }

    loadNavigation() {
        const nav = window.CONTENT_DATA.navigation;
        if (!nav) return;
        
        // Update navigation links
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu && nav.links) {
            navMenu.innerHTML = nav.links.map(link => 
                `<li><a href="${link.href}" class="nav-link">${link.text}</a></li>`
            ).join('');
        }
    }

    loadFooter() {
        const footer = window.CONTENT_DATA.footer;
        if (!footer) return;
        
        // Update logo and description
        const footerLogo = document.querySelector('.footer-logo');
        if (footerLogo) footerLogo.textContent = footer.logo;
        
        const footerDescription = document.querySelector('.footer-description');
        if (footerDescription) footerDescription.textContent = footer.description;
        
        // Update footer sections
        const footerContent = document.querySelector('.footer-content');
        if (footerContent && footer.sections) {
            const sectionsHTML = footer.sections.map(section => `
                <div class="footer-section">
                    <h3>${section.title}</h3>
                    <ul class="footer-links">
                        ${section.links.map(link => `
                            <li><a href="${link.href}" 
                                   ${link.external ? 'target="_blank" rel="noopener"' : ''}>
                                ${link.text}
                            </a></li>
                        `).join('')}
                    </ul>
                </div>
            `).join('');
            
            // Insert after the first section (logo and description)
            const firstSection = footerContent.querySelector('.footer-section');
            if (firstSection) {
                firstSection.insertAdjacentHTML('afterend', sectionsHTML);
            }
        }
        
        // Update copyright
        const footerBottom = document.querySelector('.footer-bottom p');
        if (footerBottom) footerBottom.textContent = footer.copyright;
    }

    loadServiceData() {
        if (!window.SERVICE_DATA || !window.SERVICE_DATA[this.serviceType]) {
            console.error('Service data not found for:', this.serviceType);
            this.handleError();
            return;
        }

        this.serviceData = window.SERVICE_DATA[this.serviceType];
        this.populatePage();
        this.setupAnimations();
    }

    populatePage() {
        // Update page title and meta tags
        this.updateMetaTags();
        
        // Update hero section
        this.updateHeroSection();
        
        // Update overview section
        this.updateOverviewSection();
        
        // Update services section
        this.updateServicesSection();
        
        // Update process section
        this.updateProcessSection();
        
        // Update contact section
        this.updateContactSection();
        
        // Update hero background
        this.updateHeroBackground();
    }

    updateMetaTags() {
        const data = this.serviceData;
        
        // Update page title
        document.title = `${data.title} - Trivium`;
        
        // Update meta description
        document.getElementById('page-description').setAttribute('content', data.description);
        
        // Update meta keywords
        document.getElementById('page-keywords').setAttribute('content', `Trivium, ${data.name.toLowerCase()}, solutions, expertise`);
        
        // Update Open Graph tags
        document.getElementById('og-title').setAttribute('content', `${data.title} - Trivium`);
        document.getElementById('og-description').setAttribute('content', data.description);
        document.getElementById('og-url').setAttribute('content', window.location.href);
        
        // Update Twitter tags
        document.getElementById('twitter-title').setAttribute('content', `${data.title} - Trivium`);
        document.getElementById('twitter-description').setAttribute('content', data.description);
        document.getElementById('twitter-url').setAttribute('content', window.location.href);
    }

    updateHeroSection() {
        const data = this.serviceData;
        
        // Update breadcrumb
        document.getElementById('service-name').textContent = data.name;
        
        // Update hero content
        document.getElementById('service-title').textContent = data.title;
        document.getElementById('service-subtitle').textContent = data.subtitle;
        document.getElementById('service-description').textContent = data.description;
    }

    updateOverviewSection() {
        const data = this.serviceData.overview;
        
        document.getElementById('overview-title').textContent = data.title;
        document.getElementById('overview-description').textContent = data.description;
        document.getElementById('overview-image').src = data.image;
        document.getElementById('overview-image').alt = `${this.serviceData.name} Overview`;
        
        // Update stats
        const statsContainer = document.getElementById('service-stats');
        statsContainer.innerHTML = this.serviceData.stats.map(stat => `
            <div class="stat-item">
                <div class="stat-number">${stat.number}</div>
                <div class="stat-label">${stat.label}</div>
            </div>
        `).join('');
    }

    updateServicesSection() {
        const data = this.serviceData.services;
        
        document.getElementById('services-title').textContent = data.title;
        document.getElementById('services-subtitle').textContent = data.subtitle;
        
        // Update services grid
        const servicesGrid = document.getElementById('services-grid');
        servicesGrid.innerHTML = data.items.map(service => `
            <div class="service-item">
                <div class="service-icon">
                    <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor">
                        <path d="${service.icon}"/>
                    </svg>
                </div>
                <h3 class="service-item-title">${service.title}</h3>
                <p class="service-item-description">${service.description}</p>
            </div>
        `).join('');
    }

    updateProcessSection() {
        const data = this.serviceData.process;
        
        document.getElementById('process-title').textContent = data.title;
        document.getElementById('process-subtitle').textContent = data.subtitle;
        
        // Update process timeline
        const processTimeline = document.getElementById('process-timeline');
        processTimeline.innerHTML = data.steps.map(step => `
            <div class="process-step">
                <div class="process-number">${step.number}</div>
                <div class="process-content">
                    <h3 class="process-title">${step.title}</h3>
                    <p class="process-description">${step.description}</p>
                </div>
            </div>
        `).join('');
    }

    updateContactSection() {
        // Use main site contact data
        const contactData = window.CONTENT_DATA.contact;
        if (contactData) {
            document.getElementById('contact-title').textContent = contactData.title;
            document.getElementById('contact-description').textContent = contactData.description;
        }
        
        // Set the service type in the form
        document.getElementById('form-service').value = this.serviceData.id;
        
        // Pre-select the current service in the service dropdown
        const serviceSelect = document.getElementById('service-select');
        if (serviceSelect) {
            serviceSelect.value = this.serviceData.id;
        }
    }

    updateHeroBackground() {
        const heroSection = document.getElementById('service-hero');
        if (heroSection && this.serviceData.heroImage) {
            heroSection.style.setProperty('--hero-bg-image', `url(${this.serviceData.heroImage})`);
            heroSection.classList.add('hero-bg-loaded');
        }
    }

    setupEventListeners() {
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

        // Header scroll effects
        this.setupHeaderEffects();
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

    setupAnimations() {
        // Wait for GSAP to be available
        if (typeof gsap === 'undefined') {
            console.log('GSAP not loaded, skipping animations');
            this.setupFallbackAnimations();
            return;
        }

        gsap.registerPlugin(ScrollTrigger);
        this.setupGSAPAnimations();
    }

    setupGSAPAnimations() {
        // Hero section animations
        this.animateHeroSection();
        
        // Overview section animations
        this.animateOverviewSection();
        
        // Services section animations
        this.animateServicesSection();
        
        // Process section animations
        this.animateProcessSection();
        
        // Contact section uses main site styles
    }

    animateHeroSection() {
        const tl = gsap.timeline();
        
        tl.from('.service-breadcrumb', {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: "power2.out"
        })
        .from('.service-hero-title', {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power2.out"
        }, "-=0.5")
        .from('.service-hero-subtitle', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.5")
        .from('.service-hero-description', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.3")
        .from('.service-hero-cta', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.3");
    }

    animateOverviewSection() {
        gsap.from('.service-overview-text', {
            opacity: 0,
            x: -50,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.service-overview',
                start: "top 70%",
                end: "bottom 30%",
                toggleActions: "play none none reverse"
            }
        });
        
        gsap.from('.service-overview-image', {
            opacity: 0,
            x: 50,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.service-overview',
                start: "top 70%",
                end: "bottom 30%",
                toggleActions: "play none none reverse"
            }
        });

        // Animate stats
        gsap.from('.stat-item', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.service-stats',
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        });
    }

    animateServicesSection() {
        gsap.from('.service-item', {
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
    }

    animateProcessSection() {
        gsap.from('.process-step', {
            opacity: 0,
            x: -50,
            duration: 0.8,
            stagger: 0.3,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.process-timeline',
                start: "top 70%",
                end: "bottom 30%",
                toggleActions: "play none none reverse"
            }
        });
    }



    setupFallbackAnimations() {
        // Fallback animations using CSS classes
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
        document.querySelectorAll('.service-overview, .services-offered, .process-section, .contact').forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });
    }

    handleError() {
        console.error('Failed to load service data');
        // Redirect to services page or show error message
        window.location.href = 'services.html';
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Service page initializing...');
    window.servicePage = new ServicePage();
});
