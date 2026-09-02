/* ===================================
   VARUN SD - Product Engineer JavaScript
   Interactivity & Recruiter Quick View
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initQuickViewModal();
    initScrollReveal();
    initFormHandler();
    initSmoothScroll();
});

/* ===================================
   Navigation
   =================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
}

/* ===================================
   Recruiter Quick View Modal (⌘K)
   =================================== */
function initQuickViewModal() {
    const modal = document.getElementById('quickViewModal');
    const openBtn = document.getElementById('quickViewOpenBtn');
    const closeBtn = document.getElementById('quickViewCloseBtn');
    const overlay = document.getElementById('quickViewOverlay');

    if (!modal) return;

    function openModal() {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (overlay) overlay.addEventListener('click', closeModal);

    // Keyboard shortcut: Cmd + K or Ctrl + K / Escape
    window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            if (modal.classList.contains('active')) {
                closeModal();
            } else {
                openModal();
            }
        }
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/* ===================================
   Scroll Reveal Animations
   =================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.section-header-left, .case-study-card, .pipeline-step-card, ' +
        '.experience-story-card, .stack-category, .lab-card, .quote-text, ' +
        '.compact-ed-item, .compact-lead-item, .contact-box'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

/* ===================================
   Form Handler
   =================================== */
function initFormHandler() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;

        submitBtn.innerHTML = `<span>SENDING...</span>`;
        submitBtn.disabled = true;

        await new Promise(resolve => setTimeout(resolve, 1200));

        submitBtn.innerHTML = `<span>MESSAGE SENT!</span>`;
        submitBtn.style.background = '#22c55e';

        form.reset();

        setTimeout(() => {
            submitBtn.innerHTML = originalContent;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 3000);
    });
}

/* ===================================
   Smooth Scroll
   =================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

