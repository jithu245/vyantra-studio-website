document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       Loading Screen
    ========================================= */
    const loadingScreen = document.getElementById('loading-screen');
    
    // Hide loading screen after page is fully loaded
    const hideLoader = () => {
        if (loadingScreen) {
            loadingScreen.classList.add('loaded');
            // Remove from DOM after transition
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 700);
        }
    };

    // Trigger after a minimum delay for visual effect
    setTimeout(hideLoader, 2000);


    /* =========================================
       Mobile Menu Toggle
    ========================================= */
    const mobileToggle = document.getElementById('mobileToggle');
    const mainNav = document.getElementById('mainNav');

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mainNav.classList.toggle('open');
        });

        // Close menu when a link is clicked
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mainNav.classList.remove('open');
            });
        });
    }


    /* =========================================
       Ghost Cursor Logic (Desktop Only)
    ========================================= */
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
        const cursor = document.querySelector('.ghost-cursor');
        const follower = document.querySelector('.ghost-cursor-follower');
        
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = `${mouseX}px`;
            cursor.style.top = `${mouseY}px`;
        });

        const animateCursorFollower = () => {
            followerX += (mouseX - followerX) * 0.12;
            followerY += (mouseY - followerY) * 0.12;
            follower.style.left = `${followerX}px`;
            follower.style.top = `${followerY}px`;
            requestAnimationFrame(animateCursorFollower);
        };
        animateCursorFollower();

        // Hover states
        const interactables = document.querySelectorAll('a, button, .demo-card, .service-card, .pricing-card, .faq-item summary');
        
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                follower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                follower.classList.remove('hover');
            });
        });
    }


    /* =========================================
       Header Scroll State
    ========================================= */
    let ticking = false;
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    });


    /* =========================================
       GSAP Scroll Animations
    ========================================= */
    const isMobileDevice = window.innerWidth < 768;

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !isMobileDevice) {
        gsap.registerPlugin(ScrollTrigger);

        // Hero entrance
        const heroTl = gsap.timeline({ delay: 2.1 }); // After loading screen
        heroTl.from('.badge', { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' })
              .from('.hero h1', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
              .from('.hero p', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
              .from('.hero-actions', { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3')
              .from('.hero-stats', { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2')
              .from('.cube-container', { scale: 0, opacity: 0, duration: 1.2, ease: 'elastic.out(1, 0.5)' }, '-=0.6');

        // Services
        gsap.from('.services .section-top', {
            scrollTrigger: { trigger: '.services', start: 'top 80%' },
            y: 30, opacity: 0, duration: 0.7
        });

        gsap.from('.service-card', {
            scrollTrigger: { trigger: '.service-grid', start: 'top 85%' },
            y: 40, opacity: 0, duration: 0.5, stagger: 0.12, ease: 'power2.out'
        });

        // Portfolio / Demo
        gsap.from('.portfolio .section-top', {
            scrollTrigger: { trigger: '.portfolio', start: 'top 80%' },
            y: 30, opacity: 0, duration: 0.7
        });

        gsap.from('.demo-card', {
            scrollTrigger: { trigger: '.demo-grid', start: 'top 85%' },
            y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out'
        });

        // Pricing
        gsap.from('.pricing-section .section-top', {
            scrollTrigger: { trigger: '.pricing-section', start: 'top 80%' },
            y: 30, opacity: 0, duration: 0.7
        });

        gsap.from('.pricing-card', {
            scrollTrigger: { trigger: '.pricing-grid', start: 'top 85%' },
            y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out'
        });

        // FAQ
        gsap.from('.faq-section .section-top', {
            scrollTrigger: { trigger: '.faq-section', start: 'top 80%' },
            y: 30, opacity: 0, duration: 0.7
        });

        gsap.from('.faq-item', {
            scrollTrigger: { trigger: '.faq-grid', start: 'top 90%' },
            y: 30, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out'
        });

        // CTA
        gsap.from('.cta-content', {
            scrollTrigger: { trigger: '.cta-section', start: 'top 80%' },
            y: 40, opacity: 0, duration: 0.8, ease: 'power3.out'
        });
    }

});
