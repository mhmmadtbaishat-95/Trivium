/**
 * Complete App Controller with Enhanced Services - Non-module version
 */

// Configuration
const CONFIG = {
    selectors: {
        logo: '.logo',
        contentLoading: '.content-loading'
    },
    defaults: {
        loadingText: 'Loading...'
    }
};

// Utility functions
const Utils = {
    createElement(tag, attributes = {}, content = '') {
        const element = document.createElement(tag);
        Object.entries(attributes).forEach(([key, value]) => {
            if (key === 'className') {
                element.className = value;
            } else if (key === 'innerHTML') {
                element.innerHTML = value;
            } else {
                element.setAttribute(key, value);
            }
        });
        if (content) {
            element.textContent = content;
        }
        return element;
    },
    
    smoothScrollTo(target, options = {}) {
        const element = typeof target === 'string' ? document.querySelector(target) : target;
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: options.block || 'start',
                inline: options.inline || 'nearest'
            });
        }
    }
};

// Content Manager
class ContentManager {
    constructor() {
        this.content = null;
        this.isLoaded = false;
    }

    async loadContent() {
        if (window.CONTENT_DATA) {
            this.content = window.CONTENT_DATA;
            this.isLoaded = true;
            return;
        }
        throw new Error('No content data available');
    }

    updateMetaTags() {
        if (!this.content?.meta) return;
        
        const meta = this.content.meta;
        document.title = meta.title;
        
        // Update meta description
        let metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', meta.description);
        }
    }

    renderContent() {
        if (!this.content) return;

        // Render navigation
        this.renderNavigation();
        
        // Render hero
        this.renderHero();
        
        // Render about
        this.renderAbout();
        
        // Render services
        this.renderServices();
        
        // Render testimonials
        this.renderTestimonials();
        
        // Render stats
        this.renderStats();
        
        // Render contact
        this.renderContact();
        
        // Render footer
        this.renderFooter();
    }

    renderNavigation() {
        if (!this.content?.navigation) return;
        
        const nav = this.content.navigation;
        
        // Update logo
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.textContent = nav.logo;
        }
        
        // Update navigation links
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu && nav.links) {
            navMenu.innerHTML = nav.links.map(link => 
                `<li><a href="${link.href}" class="nav-link">${link.text}</a></li>`
            ).join('');
        }
    }

    renderHero() {
        if (!this.content?.hero) return;
        
        const hero = this.content.hero;
        
        // Update hero content
        const subtitle = document.querySelector('.hero-subtitle');
        if (subtitle) subtitle.textContent = hero.subtitle;
        
        const title = document.querySelector('.hero-title');
        if (title) title.textContent = hero.title;
        
        const description = document.querySelector('.hero-description');
        if (description) description.textContent = hero.description;
        
        // Update CTA
        const cta = document.querySelector('.hero-cta');
        if (cta && hero.cta) {
            cta.textContent = hero.cta.text;
            cta.href = hero.cta.href;
        }
    }

    renderAbout() {
        if (!this.content?.about) return;
        
        const about = this.content.about;
        
        // Update section header
        const title = document.querySelector('#about .section-title');
        if (title) title.textContent = about.title;
        
        const subtitle = document.querySelector('#about .section-subtitle');
        if (subtitle) subtitle.textContent = about.subtitle;
        
        // Update content
        const aboutText = document.querySelector('.about-text');
        if (aboutText && about.content) {
            aboutText.innerHTML = about.content.map(paragraph => 
                `<p>${paragraph}</p>`
            ).join('');
        }
        
        // Update image
        const aboutImage = document.querySelector('.about-image');
        if (aboutImage && about.image) {
            aboutImage.textContent = about.image.text;
            if (about.image.background) {
                aboutImage.style.background = about.image.background;
            }
        }
    }

    renderServices() {
        if (!this.content?.services) return;
        
        const services = this.content.services;
        
        // Update section header
        const title = document.querySelector('#services .section-title');
        if (title) title.textContent = services.title;
        
        const subtitle = document.querySelector('#services .section-subtitle');
        if (subtitle) subtitle.textContent = services.subtitle;
        
        // Update services grid
        const servicesGrid = document.querySelector('.services-grid');
        if (servicesGrid && services.items) {
            servicesGrid.innerHTML = services.items.map(service => `
                <div class="service-card loading">
                    <div class="service-number">${service.number}</div>
                    <h3 class="service-title">${service.title}</h3>
                    <p class="service-description">${service.description}</p>
                    <a href="${service.link.href}" class="service-link">
                        ${service.link.text}
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                            <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                        </svg>
                    </a>
                </div>
            `).join('');
        }
    }

    renderTestimonials() {
        if (!this.content?.testimonials) return;
        
        const testimonials = this.content.testimonials;
        
        // Update section header
        const title = document.querySelector('.testimonials-title');
        if (title) title.textContent = testimonials.title;
        
        const subtitle = document.querySelector('.testimonials-subtitle');
        if (subtitle) subtitle.textContent = testimonials.subtitle;
        
        // Update testimonials
        const testimonialsScroll = document.querySelector('.testimonials-scroll');
        if (testimonialsScroll && testimonials.items) {
            const allTestimonials = [...testimonials.items, ...testimonials.items];
            
            testimonialsScroll.innerHTML = allTestimonials.map(testimonial => `
                <div class="testimonial-card">
                    <div class="testimonial-content">${testimonial.content}</div>
                    <div class="testimonial-author">
                        <div class="author-avatar">${testimonial.author.avatar}</div>
                        <div class="author-info">
                            <h4>${testimonial.author.name}</h4>
                            <p>${testimonial.author.position}</p>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    renderStats() {
        if (!this.content?.stats) return;
        
        const stats = this.content.stats;
        
        // Update stats grid
        const statsGrid = document.querySelector('.stats-grid');
        if (statsGrid && stats.items) {
            statsGrid.innerHTML = stats.items.map(stat => `
                <div class="stat-item loading" data-target="${stat.number}">
                    <div class="stat-number">0</div>
                    <div class="stat-label">${stat.label}</div>
                </div>
            `).join('');
        }
    }

    renderContact() {
        if (!this.content?.contact) return;
        
        const contact = this.content.contact;
        
        // Update section header
        const title = document.querySelector('#contact .section-title');
        if (title) title.textContent = contact.title;
        
        const description = document.querySelector('.contact-description');
        if (description) description.textContent = contact.description;
        
        // Update map
        const mapIframe = document.querySelector('.map-container iframe');
        if (mapIframe && contact.map) {
            mapIframe.src = contact.map.src;
            mapIframe.title = contact.map.title;
        }
        
        // Update form
        this.renderContactForm(contact.form);
    }

    renderContactForm(formConfig) {
        const form = document.querySelector('.contact-form');
        if (!form || !formConfig) return;

        form.action = formConfig.action || '/';
        form.method = formConfig.method || 'POST';
        
        if (formConfig.netlify) {
            form.setAttribute('data-netlify', 'true');
        }
        
        // Clear existing form fields
        const existingFields = form.querySelectorAll('.form-group');
        existingFields.forEach(field => field.remove());
        
        // Add new form fields
        formConfig.fields.forEach(field => {
            const formGroup = Utils.createElement('div', { className: 'form-group' });
            
            if (field.type === 'textarea') {
                formGroup.innerHTML = `
                    <textarea name="${field.name}" 
                              placeholder="${field.placeholder}" 
                              rows="${field.rows || 5}"
                              ${field.required ? 'required' : ''}></textarea>
                `;
            } else if (field.type === 'select') {
                const options = field.options.map(option => 
                    `<option value="${option.value}">${option.text}</option>`
                ).join('');
                formGroup.innerHTML = `
                    <select name="${field.name}" ${field.required ? 'required' : ''}>
                        ${options}
                    </select>
                `;
            } else {
                formGroup.innerHTML = `
                    <input type="${field.type}" 
                           name="${field.name}" 
                           placeholder="${field.placeholder}"
                           ${field.required ? 'required' : ''}>
                `;
            }
            
            form.appendChild(formGroup);
        });
        
        // Add submit button
        const submitBtn = Utils.createElement('button', {
            type: formConfig.submit.type,
            className: 'submit-btn'
        }, formConfig.submit.text);
        form.appendChild(submitBtn);
    }

    renderFooter() {
        if (!this.content?.footer) return;
        
        const footer = this.content.footer;
        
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

    hideLoadingIndicator() {
        const loadingIndicator = document.querySelector('.content-loading');
        if (loadingIndicator) {
            // Enhanced loading animation with GSAP
            if (typeof gsap !== 'undefined') {
                const tl = gsap.timeline();
                
                // Animate the progress bar to 100%
                tl.to('.progress-bar', {
                    width: '100%',
                    duration: 0.5,
                    ease: "power2.out"
                })
                // Fade out the entire loader
                .to('.content-loading', {
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    onComplete: () => {
                        loadingIndicator.classList.add('hidden');
                    }
                }, "-=0.3");
            } else {
                // Fallback for when GSAP is not available
                setTimeout(() => {
                    loadingIndicator.classList.add('hidden');
                }, 500);
            }
        }
    }
}


// Enhanced Services Manager with Clickable Services and Circular Loader
// Enhanced Services Manager with Clickable Services and Circular Loader
class ServicesManager {
    constructor() {
        this.currentService = 0;
        this.totalServices = 3;
        this.autoAdvanceInterval = null;
        this.progressInterval = null;
        this.serviceDuration = 10000; // 10 seconds per service
        this.isTransitioning = false;
        this.isPaused = false;
        this.progress = 0;
        this.startTime = null;
        this.pausedTime = 0;
        
        // DOM elements
        this.services = document.querySelectorAll('.service-item');
        this.timerProgresses = document.querySelectorAll('.timer-progress');
        this.countdownElement = document.querySelector('.global-timer .countdown');
        this.pausePlayBtn = document.querySelector('.pause-play-btn');
        this.circularLoader = document.querySelector('.loader-progress');
        
        console.log('ServicesManager initializing...');
        console.log('Found services:', this.services.length);
        console.log('Found timer progresses:', this.timerProgresses.length);
        
        // Set CSS variable for animation duration
        if (this.pausePlayBtn) {
            this.pausePlayBtn.style.setProperty('--service-duration', `${this.serviceDuration}ms`);
        }
        
        // Verify we have the required elements
        if (this.services.length === 0) {
            console.error('No service items found!');
            return;
        }
        
        if (this.timerProgresses.length === 0) {
            console.error('No timer progress elements found!');
            return;
        }
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateServiceContent();
        this.resetAllTimers();
        this.startAutoAdvance();
        this.addParallaxEffect();
        // Removed setupScrollReveal from here since it's in AnimationManager
        console.log('ServicesManager initialized successfully');
    }

    setupEventListeners() {
        // Make service items clickable
        this.services.forEach((service, index) => {
            service.style.cursor = 'pointer';
            service.addEventListener('click', (e) => {
                e.preventDefault();
                console.log(`Service ${index} clicked`);
                this.goToService(index);
            });
            
            // Add hover effects
            service.addEventListener('mouseenter', () => {
                if (index !== this.currentService) {
                    service.style.opacity = '0.8';
                    service.style.transform = 'translateY(-2px)';
                }
            });
            
            service.addEventListener('mouseleave', () => {
                service.style.opacity = '1';
                service.style.transform = 'translateY(0)';
            });
        });

        // Pause/Play button functionality
        if (this.pausePlayBtn) {
            this.pausePlayBtn.addEventListener('click', () => {
                this.toggleAutoAdvance();
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
            
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousService();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.nextService();
                    break;
                case ' ':
                    e.preventDefault();
                    this.toggleAutoAdvance();
                    break;
            }
        });
    }

    goToService(index) {
        if (this.isTransitioning || index === this.currentService) return;
        
        console.log(`Switching to service ${index}`);
        this.isTransitioning = true;

        // Stop any ongoing progress animation
        this.stopProgress();
        this.stopAutoAdvance();

        // Remove active class from current service
        this.services[this.currentService].classList.remove('active');

        // Clear ALL timer progress bars immediately
        this.timerProgresses.forEach(timer => {
            timer.style.width = '0%';
        });

        // Update current service
        this.currentService = index;

        // Add active class to new service
        this.services[this.currentService].classList.add('active');

        // Update hero content with smooth transition
        this.updateServiceContent();

        // Reset timers and circular loader
        this.resetAllTimers();
        this.resetCircularLoader();
        
        // Restart auto-advance which will handle the progress
        setTimeout(() => {
            this.startAutoAdvance();
            this.isTransitioning = false;
        }, 100);
    }

    updateServiceContent() {
        const serviceData = [
            {
                subtitle: "CONSTRUCTION • BUILDING • INFRASTRUCTURE",
                title: "Building Tomorrow's Infrastructure",
                description: "From residential complexes to commercial towers, we deliver construction excellence with sustainable practices and cutting-edge technology.",
                cta: "Explore Construction",
                bgColor: "#ff6b35",
                bgImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2076&q=80"
            },
            {
                subtitle: "TRADING • COMMERCE • GLOBAL MARKETS",
                title: "Connecting Global Markets",
                description: "Navigate the complexities of international trade with our comprehensive trading solutions and global market expertise.",
                cta: "Discover Trading",
                bgColor: "#00d4aa",
                bgImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            },
            {
                subtitle: "MANUFACTURING • AUTOMATION • INNOVATION",
                title: "Advanced Manufacturing Solutions",
                description: "Transform your production with smart manufacturing, automation, and process optimization for maximum efficiency.",
                cta: "Learn Manufacturing",
                bgColor: "#9c27b0",
                bgImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            }
        ];

        const currentData = serviceData[this.currentService];
        if (!currentData) return;
        
        // Update background image if exists
        const bgImage = document.querySelector('.hero-background-image');
        if (bgImage) {
            bgImage.style.opacity = '0';
            setTimeout(() => {
                bgImage.src = currentData.bgImage;
                bgImage.style.opacity = '1';
            }, 300);
        }

        // Use GSAP animations if available, otherwise fallback to CSS
        if (window.heroAnimations && window.heroAnimations.isInitialized) {
            // Update content with GSAP animations
            window.heroAnimations.updateContent(currentData);
        } else {
            // Fallback to CSS animations
            this.updateContentWithCSS(currentData);
        }

        console.log(`Content updated for service: ${currentData.title}`);
    }

    updateContentWithCSS(currentData) {
        // Update hero content with CSS animation fallback
        const elements = {
            subtitle: document.querySelector('.hero-subtitle'),
            title: document.querySelector('.hero-title'),
            description: document.querySelector('.hero-description'),
            cta: document.querySelector('.hero-cta')
        };

        // Add fade out class
        Object.values(elements).forEach(el => {
            if (el) {
                el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
            }
        });

        // Update content after fade out
        setTimeout(() => {
            if (elements.subtitle) elements.subtitle.textContent = currentData.subtitle;
            if (elements.title) {
                // Update title lines
                const titleLines = elements.title.querySelectorAll('.title-line');
                if (titleLines.length >= 2) {
                    const words = currentData.title.split(' ');
                    const midPoint = Math.ceil(words.length / 2);
                    titleLines[0].textContent = words.slice(0, midPoint).join(' ') + ' ';
                    titleLines[1].textContent = words.slice(midPoint).join(' ');
                } else {
                    elements.title.textContent = currentData.title;
                }
            }
            if (elements.description) elements.description.textContent = currentData.description;
            if (elements.cta) {
                const ctaText = elements.cta.querySelector('.cta-text');
                if (ctaText) {
                    ctaText.textContent = currentData.cta;
                } else {
                    elements.cta.textContent = currentData.cta;
                }
            }

            // Fade in new content with stagger
            Object.values(elements).forEach((el, index) => {
                if (el) {
                    setTimeout(() => {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, 150);
    }

    nextService() {
        const nextIndex = (this.currentService + 1) % this.totalServices;
        this.goToService(nextIndex);
    }

    previousService() {
        const prevIndex = (this.currentService - 1 + this.totalServices) % this.totalServices;
        this.goToService(prevIndex);
    }

    startAutoAdvance() {
        this.stopAutoAdvance(); // Clear existing interval
        
        this.autoAdvanceInterval = setInterval(() => {
            if (!this.isPaused && !this.isTransitioning) {
                console.log('Auto advancing to next service');
                this.nextService();
            }
        }, this.serviceDuration);

        // Start progress animation
        this.startProgress();
        this.startCircularLoader();
    }

    stopAutoAdvance() {
        if (this.autoAdvanceInterval) {
            clearInterval(this.autoAdvanceInterval);
            this.autoAdvanceInterval = null;
        }
        
        if (this.progressInterval) {
            cancelAnimationFrame(this.progressInterval);
            this.progressInterval = null;
        }
    }

    startProgress() {
        this.stopProgress(); // Clear existing progress
        
        this.progress = 0;
        this.startTime = Date.now() - this.pausedTime;
        
        const animate = () => {
            if (this.isPaused || this.isTransitioning) {
                this.pausedTime = Date.now() - this.startTime;
                return;
            }

            const elapsed = Date.now() - this.startTime;
            this.progress = (elapsed / this.serviceDuration) * 100;

            // Reset all timers first
            this.timerProgresses.forEach((timer, index) => {
                if (index !== this.currentService) {
                    timer.style.width = '0%';
                }
            });

            // Update ONLY the active service timer
            const activeTimer = this.timerProgresses[this.currentService];
            if (activeTimer) {
                const width = Math.min(this.progress, 100);
                activeTimer.style.width = `${width}%`;
            }

            // Update global countdown
            const timeLeft = Math.max(0, (this.serviceDuration - elapsed) / 1000);
            if (this.countdownElement) {
                this.countdownElement.textContent = Math.ceil(timeLeft);
            }

            // Continue animation or stop when complete
            if (this.progress < 100) {
                this.progressInterval = requestAnimationFrame(animate);
            }
        };

        this.progressInterval = requestAnimationFrame(animate);
    }

    stopProgress() {
        if (this.progressInterval) {
            cancelAnimationFrame(this.progressInterval);
            this.progressInterval = null;
        }
    }

    startCircularLoader() {
        if (!this.circularLoader) return;
        
        // Reset and restart the circular loader animation
        this.circularLoader.style.animation = 'none';
        this.circularLoader.offsetHeight; // Trigger reflow
        this.circularLoader.style.animation = `loaderFill ${this.serviceDuration}ms linear forwards`;
    }

    resetCircularLoader() {
        if (!this.circularLoader) return;
        
        this.circularLoader.style.animation = 'none';
        this.circularLoader.style.strokeDashoffset = '126';
    }

    pauseAutoAdvance() {
        this.isPaused = true;
        console.log('Services paused');
        
        // Pause circular loader animation
        if (this.circularLoader) {
            this.circularLoader.style.animationPlayState = 'paused';
        }
        
        // Update button appearance
        if (this.pausePlayBtn) {
            this.pausePlayBtn.classList.add('paused');
            this.pausePlayBtn.setAttribute('aria-label', 'Play carousel');
        }
    }

    resumeAutoAdvance() {
        this.isPaused = false;
        console.log('Services resumed');
        
        // Resume circular loader animation
        if (this.circularLoader) {
            this.circularLoader.style.animationPlayState = 'running';
        }
        
        // Update button appearance
        if (this.pausePlayBtn) {
            this.pausePlayBtn.classList.remove('paused');
            this.pausePlayBtn.setAttribute('aria-label', 'Pause carousel');
        }
        
        // Resume progress if we have an active interval
        if (this.autoAdvanceInterval) {
            this.startTime = Date.now() - this.pausedTime;
            this.startProgress();
        }
    }

    toggleAutoAdvance() {
        if (this.isPaused) {
            this.resumeAutoAdvance();
        } else {
            this.pauseAutoAdvance();
        }
        console.log(`Auto-advance ${this.isPaused ? 'paused' : 'resumed'}`);
    }

    resetAllTimers() {
        // Reset ALL timer progress bars to 0 width
        this.timerProgresses.forEach((timer, index) => {
            timer.style.width = '0%';
            timer.style.transition = 'none'; // Remove transition for instant reset
            
            // Force a reflow to ensure the reset is applied
            timer.offsetHeight;
            
            // Re-enable transition after reset
            setTimeout(() => {
                timer.style.transition = 'width linear';
            }, 10);
        });

        // Reset countdown
        if (this.countdownElement) {
            this.countdownElement.textContent = Math.ceil(this.serviceDuration / 1000);
        }

        this.progress = 0;
        this.pausedTime = 0;
        console.log('All timers reset');
    }

    addParallaxEffect() {
        const heroBackground = document.querySelector('.hero-background');
        if (!heroBackground) return;

        let ticking = false;
        
        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const speed = 0.5;
            
            heroBackground.style.transform = `translateY(${scrolled * speed}px)`;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        });
    }

    // Cleanup method
    destroy() {
        console.log('Destroying ServicesManager');
        this.stopAutoAdvance();
        
        // Remove event listeners by cloning elements
        this.services.forEach(service => {
            service.style.cursor = '';
            const newService = service.cloneNode(true);
            service.parentNode.replaceChild(newService, service);
        });
        
        if (this.pausePlayBtn) {
            const newBtn = this.pausePlayBtn.cloneNode(true);
            this.pausePlayBtn.parentNode.replaceChild(newBtn, this.pausePlayBtn);
        }
    }
}
// Animation Manager
class AnimationManager {
    constructor() {
        this.observers = new Map();
        this.servicesManager = null;
    }

    init() {
        this.setupLoadingAnimations();
        this.setupCounterAnimations();
        this.setupHeaderEffects();
        this.initServices();
        this.setupSmoothScrolling();
    }

    initServices() {
        // Wait for DOM to be fully ready
        const initServicesManager = () => {
            const services = document.querySelectorAll('.service-item');
            const timerProgresses = document.querySelectorAll('.timer-progress');
            
            if (services.length === 0 || timerProgresses.length === 0) {
                console.log('Services elements not ready, retrying in 100ms...');
                setTimeout(initServicesManager, 100);
                return;
            }
            
            console.log('Initializing ServicesManager with', services.length, 'services');
            
            // Destroy existing manager if it exists
            if (this.servicesManager) {
                this.servicesManager.destroy();
            }
            
            this.servicesManager = new ServicesManager();
        };
        
        // Try immediately, then with delays if needed
        initServicesManager();
    }

    setupLoadingAnimations() {
        console.log('Setting up loading animations...');
        
        // Initialize loader animations
        this.initializeLoaderAnimations();
        
        // Hide loading indicator after content is loaded
        const loadingIndicator = document.querySelector('.content-loading');
        if (loadingIndicator) {
            setTimeout(() => {
                this.hideLoadingIndicator();
            }, 1500); // Show loader for at least 1.5 seconds
        }
        
        // Animate loading elements
        setTimeout(() => {
            const loadingElements = document.querySelectorAll('.loading');
            console.log('Found', loadingElements.length, 'loading elements');
            
            loadingElements.forEach((el, index) => {
                setTimeout(() => {
                    el.classList.remove('loading');
                    el.classList.add('loaded');
                }, index * 100);
            });
        }, 400);
    }

    initializeLoaderAnimations() {
        if (typeof gsap === 'undefined') return;
        
        // Create initial loader animation timeline
        const tl = gsap.timeline();
        
        // Set initial states
        gsap.set('.logo-text-animated', { opacity: 0, y: 30 });
        gsap.set('.loading-dots .dot', { scale: 0, opacity: 0 });
        gsap.set('.progress-bar', { width: '0%' });
        
        // Animate logo entrance
        tl.to('.logo-text-animated', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        })
        // Animate dots entrance with stagger
        .to('.loading-dots .dot', {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.2,
            ease: "back.out(1.7)"
        }, "-=0.5")
        // Start progress bar animation
        .to('.progress-bar', {
            width: '80%',
            duration: 1.5,
            ease: "power2.out"
        }, "-=0.3");
    }

    setupCounterAnimations() {
        if (!window.IntersectionObserver) {
            this.animateAllCounters();
            return;
        }

        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statItem = entry.target;
                    const numberElement = statItem.querySelector('.stat-number');
                    const target = parseInt(statItem.dataset.target);
                    
                    if (numberElement && target && !statItem.dataset.animated) {
                        statItem.dataset.animated = 'true';
                        this.animateCounter(numberElement, target);
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.stat-item').forEach(item => {
            observer.observe(item);
        });
    }

    animateAllCounters() {
        document.querySelectorAll('.stat-item').forEach(item => {
            const numberElement = item.querySelector('.stat-number');
            const target = parseInt(item.dataset.target);
            
            if (numberElement && target) {
                this.animateCounter(numberElement, target);
            }
        });
    }

    animateCounter(element, target) {
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        const stepDuration = duration / steps;
        let currentStep = 0;

        const timer = setInterval(() => {
            currentStep++;
            const currentValue = Math.floor(increment * currentStep);
            
            if (currentValue >= target) {
                element.textContent = target + (target === 98 ? '%' : target === 24 ? '/7' : '+');
                clearInterval(timer);
            } else {
                element.textContent = currentValue + (target === 98 ? '%' : target === 24 ? '/7' : '+');
            }
        }, stepDuration);
    }

    setupHeaderEffects() {
        const header = document.querySelector('header');
        const heroSection = document.querySelector('.hero');
        
        if (!header || !heroSection) return;

        let ticking = false;
        
        const updateHeader = () => {
            const currentScrollY = window.scrollY;
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            
            if (currentScrollY > heroBottom - 100) {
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

    setupSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Main App Controller
class AppController {
    constructor() {
        this.contentManager = null;
        this.animationManager = null;
        this.init();
    }

    async init() {
        try {
            // Initialize content manager
            this.contentManager = new ContentManager();
            await this.contentManager.loadContent();
            this.contentManager.updateMetaTags();
            this.contentManager.renderContent();
            
            // Wait for DOM updates
            await new Promise(resolve => setTimeout(resolve, 200));
            
            // Initialize animation manager
            this.animationManager = new AnimationManager();
            this.animationManager.init();
            
            // Hide loading indicator
            this.contentManager.hideLoadingIndicator();

            console.log('App initialized successfully with enhanced services!');
        } catch (error) {
            console.error('Failed to initialize app:', error);
            this.handleError(error);
        }
    }

    handleError(error) {
        console.error('App error:', error);
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = 'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 20px; border: 1px solid red; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.3); z-index: 10000; font-family: Arial, sans-serif;';
        errorDiv.innerHTML = `
            <h3 style="margin: 0 0 10px 0; color: #d32f2f;">Error Loading Page</h3>
            <p style="margin: 0 0 15px 0;">Please refresh the page and try again.</p>
            <button onclick="location.reload()" style="background: #1976d2; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Reload Page</button>
        `;
        document.body.appendChild(errorDiv);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing enhanced app...');
    window.app = new AppController();
});