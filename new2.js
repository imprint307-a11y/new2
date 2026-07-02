/**
 * Elite Medical Frontend Portfolio Engine
 * Author: Frontend Engineering & UI/UX Specialist Taskforce
 * Architectural Scope: Vanilla ES6+ Performance Optimizations
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Core Module Instantiations
    HeaderEngine.initialize();
    SmoothScrollEngine.initialize();
    ScrollRevealEngine.initialize();
    MetricCounterEngine.initialize();
    TestimonialSliderEngine.initialize();
    FormValidationEngine.initialize();
});

/* ==========================================================================
   1. HEADER CONTROLLER ENGINE (STIKY GLASS RESIZE & MOBILE MENU)
   ========================================================================== */
const HeaderEngine = {
    headerElement: null,
    toggleButton: null,
    navLinks: null,

    initialize() {
        this.headerElement = document.querySelector('.site-header');
        this.toggleButton = document.querySelector('.mobile-nav-toggle');
        this.navLinks = document.querySelectorAll('.nav-link');

        if (this.headerElement) {
            window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
            // Direct call to align configuration upon mid-page reloads
            this.handleScroll();
        }

        if (this.toggleButton) {
            this.toggleButton.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Close full panel overlay view upon single navigation selections
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.headerElement.classList.contains('mobile-menu-active')) {
                    this.toggleMobileMenu();
                }
            });
        });
    },

    handleScroll() {
        if (window.scrollY > 30) {
            this.headerElement.classList.add('shrunk');
        } else {
            this.headerElement.classList.remove('shrunk');
        }
    },

    toggleMobileMenu() {
        this.headerElement.classList.toggle('mobile-menu-active');
        document.body.classList.toggle('overflow-locked');
    }
};

/* ==========================================================================
   2. CUSTOM SMOOTH SCROLL ENGINE WITH TRACKED ACTIVE NAV STATES
   ========================================================================== */
const SmoothScrollEngine = {
    links: null,
    sections: null,

    initialize() {
        this.links = document.querySelectorAll('.nav-link, .btn[href^="#"], a[href^="#"]');
        this.sections = document.querySelectorAll('section[id]');

        this.links.forEach(link => {
            link.addEventListener('click', (e) => this.executeScroll(e));
        });

        window.addEventListener('scroll', () => this.trackActiveSection(), { passive: true });
    },

    executeScroll(e) {
        const targetId = e.currentTarget.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (!targetSection) return;

        e.preventDefault();

        const headerHeight = document.querySelector('.site-header').offsetHeight;
        const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    },

    trackActiveSection() {
        const scrollPosition = window.scrollY + 120; // Offset alignment configuration

        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                const activeNav = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeNav) {
                    document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
                    activeNav.classList.add('active');
                }
            }
        });
    }
};

/* ==========================================================================
   3. MOTION REVEAL INTERSECTION OBSERVER MATRIX
   ========================================================================== */
const ScrollRevealEngine = {
    targets: null,

    initialize() {
        this.targets = document.querySelectorAll('.scroll-reveal');
        
        const observerOptions = {
            root: null,
            threshold: 0.12, // Trigger calculation point profile execution
            rootMargin: '0px 0px -40px 0px'
        };

        const observer = new IntersectionObserver((entries, observerInstance) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observerInstance.unobserve(entry.target); // Self-terminate tracing allocation after visibility confirmed
                }
            });
        }, observerOptions);

        this.targets.forEach(target => observer.observe(target));
    }
};

/* ==========================================================================
   4. ANALYTIC INTUITIVE METRICS COUNTER ENGINE
   ========================================================================== */
const MetricCounterEngine = {
    metricsContainer: null,
    counters: null,
    hasRun: false,

    initialize() {
        this.metricsContainer = document.querySelector('.metrics-bar');
        this.counters = document.querySelectorAll('.metric-number');

        if (!this.metricsContainer || this.counters.length === 0) return;

        const observerOptions = {
            root: null,
            threshold: 0.3
        };

        const observer = new IntersectionObserver((entries, observerInstance) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasRun) {
                    this.executeCounters();
                    this.hasRun = true;
                    observerInstance.unobserve(this.metricsContainer);
                }
            });
        }, observerOptions);

        observer.observe(this.metricsContainer);
    },

    executeCounters() {
        this.counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const duration = 2000; // Miliseconds optimization timeline allocation
            const startTime = performance.now();

            const animateLoop = (currentTime) => {
                const elapsedTime = currentTime - startTime;
                const progress = Math.min(elapsedTime / duration, 1);
                
                // Ease-Out Cubic mathematical progress mapping matrix
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.floor(easeProgress * target);

                counter.textContent = currentValue.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(animateLoop);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };

            requestAnimationFrame(animateLoop);
        });
    }
};

/* ==========================================================================
   5. PRODUCTION VANILLA AUTO-PLAY/TOUCH TESTIMONIAL SLIDER MODULE
   ========================================================================== */
const TestimonialSliderEngine = {
    viewport: null,
    wrapper: null,
    slides: null,
    prevBtn: null,
    nextBtn: null,
    dotsContainer: null,
    
    currentIndex: 0,
    autoPlayTimer: null,
    autoPlayInterval: 6000,
    touchStartX: 0,
    touchEndX: 0,

    initialize() {
        this.viewport = document.querySelector('.slider-viewport');
        this.wrapper = document.querySelector('.slider-wrapper');
        this.slides = document.querySelectorAll('.testimonial-slide');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        this.dotsContainer = document.querySelector('.slider-dots');

        if (!this.viewport || this.slides.length === 0) return;

        this.buildDots();
        this.registerInteractions();
        this.startAutoPlay();
        this.updateView();
    },

    buildDots() {
        this.slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Maps configuration slide frame location ${index + 1}`);
            this.dotsContainer.appendChild(dot);
        });
    },

    registerInteractions() {
        // Button Triggers
        this.nextBtn.addEventListener('click', () => {
            this.interruptionReset();
            this.navigateNext();
        });

        this.prevBtn.addEventListener('click', () => {
            this.interruptionReset();
            this.navigatePrev();
        });

        // Dot Navigation Node Triggers
        const generatedDots = this.dotsContainer.querySelectorAll('.dot');
        generatedDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.interruptionReset();
                this.currentIndex = index;
                this.updateView();
            });
        });

        // Touch Navigation Configuration Hooks
        this.viewport.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        this.viewport.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipeAction();
        }, { passive: true });
    },

    navigateNext() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.updateView();
    },

    navigatePrev() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.updateView();
    },

    handleSwipeAction() {
        const threshold = 50;
        if (this.touchStartX - this.touchEndX > threshold) {
            this.interruptionReset();
            this.navigateNext(); // Swiped Left
        } else if (this.touchEndX - this.touchStartX > threshold) {
            this.interruptionReset();
            this.navigatePrev(); // Swiped Right
        }
    },

    updateView() {
        // Perform structural transformation translation manipulation
        this.wrapper.style.transform = `translateX(-${this.currentIndex * 100}%)`;
        
        // Align active dot rendering configurations
        const generatedDots = this.dotsContainer.querySelectorAll('.dot');
        generatedDots.forEach((dot, idx) => {
            if (idx === this.currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    },

    startAutoPlay() {
        this.autoPlayTimer = setInterval(() => this.navigateNext(), this.autoPlayInterval);
    },

    interruptionReset() {
        clearInterval(this.autoPlayTimer);
        this.startAutoPlay(); // Reset pipeline window timelines
    }
};

/* ==========================================================================
   6. HIGH-SECURITY SECURE CLIENT-SIDE FORM VALIDATION ENGINE
   ========================================================================== */
const FormValidationEngine = {
    form: null,
    inputs: null,
    successBanner: null,

    initialize() {
        this.form = document.getElementById('appointmentForm');
        this.successBanner = document.getElementById('formSuccessMessage');
        
        if (!this.form) return;
        
        this.inputs = this.form.querySelectorAll('input[required], select[required]');

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Remove individual contextual layout execution alerts dynamic upon structural keypress variations
        this.inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim() !== "") {
                    input.parentElement.classList.remove('invalid');
                }
            });
            if(input.tagName === 'SELECT') {
                input.addEventListener('change', () => {
                    input.parentElement.classList.remove('invalid');
                });
            }
        });
    },

    handleSubmit(e) {
        e.preventDefault();
        let isFormValid = true;

        this.inputs.forEach(input => {
            if (!this.validateInput(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            this.executeSuccessSequence();
        }
    },

    validateInput(input) {
        let isValid = true;
        const val = input.value.trim();
        const parent = input.parentElement;

        if (val === "") {
            isValid = false;
        } else if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(val)) {
                isValid = false;
            }
        } else if (input.type === 'tel') {
            // Evaluates telephone sequences structural length variations
            if (val.length < 7) {
                isValid = false;
            }
        }

        if (!isValid) {
            parent.classList.add('invalid');
        } else {
            parent.classList.remove('invalid');
        }

        return isValid;
    },

    executeSuccessSequence() {
        this.successBanner.classList.add('triggered');
        
        // Structural integration payload transmission logging mock pipeline simulation interface architecture
        const formData = new FormData(this.form);
        console.log('Secure Dental Matrix Payload Handshake Initialized:', Object.fromEntries(formData.entries()));

        setTimeout(() => {
            this.form.reset();
            this.successBanner.classList.remove('triggered');
        }, 6000); // Retain confirmation window visible briefly for solid UI layout tracking updates
    }
};