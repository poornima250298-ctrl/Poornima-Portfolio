/**
 * Poornima M - Personal Portfolio Script
 * Handles theme toggling, typing animation, project filtering,
 * navigation highlighting, form validation, and scroll utilities.
 */

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initAOS();
    initThemeToggle();
    initMobileNav();
    initScrollEffects();
    initTypingEffect();
    initProjectFilters();
    initContactForm();
    initFooterYear();
});

/**
 * Hide preloader once page is ready (with safety fallback).
 */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const hidePreloader = () => preloader.classList.add('hidden');
    window.addEventListener('load', hidePreloader);
    setTimeout(hidePreloader, 1200);
}

/**
 * Initialize Animate On Scroll if available.
 */
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 750,
            easing: 'ease-out-cubic',
            once: true,
            offset: 60
        });
    }
}

/**
 * Dark / Light theme toggle persisted in localStorage.
 */
function initThemeToggle() {
    const html = document.documentElement;
    const toggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    if (!toggleBtn || !themeIcon) return;

    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    applyTheme(savedTheme);

    toggleBtn.addEventListener('click', () => {
        const nextTheme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
        localStorage.setItem('portfolio-theme', nextTheme);
    });

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

/**
 * Mobile hamburger menu toggle and close-on-navigate.
 */
function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navbarNav = document.getElementById('navbarNav');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!hamburger || !navbarNav) return;

    hamburger.addEventListener('click', () => {
        const isOpen = navbarNav.classList.toggle('open');
        hamburger.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navbarNav.classList.remove('open');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

/**
 * Navbar shadow, active section highlighting, and Back-to-Top button.
 */
function initScrollEffects() {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('main .section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
        const scrollY = window.scrollY;

        if (navbar) {
            navbar.classList.toggle('scrolled', scrollY > 30);
        }

        if (backToTop) {
            backToTop.classList.toggle('visible', scrollY > 350);
        }

        let currentId = 'home';
        sections.forEach((section) => {
            const top = section.offsetTop - 120;
            if (scrollY >= top) {
                currentId = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === currentId);
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

/**
 * Animated typing effect for hero subtitle.
 */
function initTypingEffect() {
    const target = document.getElementById('typedText');
    if (!target) return;

    const phrases = [
        'Aspiring Software Developer',
        'BE CSE Student',
        'Tech Enthusiast'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            charIndex -= 1;
        } else {
            charIndex += 1;
        }

        target.textContent = currentPhrase.slice(0, charIndex);

        let delay = isDeleting ? 45 : 85;

        if (!isDeleting && charIndex === currentPhrase.length) {
            delay = 1600;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 350;
        }

        setTimeout(typeLoop, delay);
    }

    typeLoop();
}

/**
 * Filter project cards by category.
 */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach((card) => {
                const categories = (card.dataset.category || '').split(/\s+/);
                const matches = filter === 'all' || categories.includes(filter);
                card.classList.toggle('hidden', !matches);
            });
        });
    });
}

/**
 * Client-side validation and submission feedback for the contact form.
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fields = {
        name: {
            input: document.getElementById('name'),
            error: document.getElementById('nameError'),
            validate: (val) => val.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).'
        },
        email: {
            input: document.getElementById('email'),
            error: document.getElementById('emailError'),
            validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? '' : 'Please enter a valid email address.'
        },
        subject: {
            input: document.getElementById('subject'),
            error: document.getElementById('subjectError'),
            validate: (val) => val.trim().length >= 3 ? '' : 'Please enter a subject (at least 3 characters).'
        },
        message: {
            input: document.getElementById('message'),
            error: document.getElementById('messageError'),
            validate: (val) => val.trim().length >= 10 ? '' : 'Please enter a message (at least 10 characters).'
        }
    };

    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn?.querySelector('.btn-text');
    const btnLoading = submitBtn?.querySelector('.btn-loading');
    const formStatus = document.getElementById('formStatus');

    Object.values(fields).forEach(({ input, error, validate }) => {
        input?.addEventListener('input', () => {
            const msg = validate(input.value);
            if (error) error.textContent = '';
            if (!msg) input.classList.remove('invalid');
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let hasError = false;

        Object.values(fields).forEach(({ input, error, validate }) => {
            if (!input) return;
            const errorMsg = validate(input.value);
            if (error) error.textContent = errorMsg;
            input.classList.toggle('invalid', Boolean(errorMsg));
            if (errorMsg) hasError = true;
        });

        if (hasError) {
            if (formStatus) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fix the highlighted fields before submitting.';
            }
            return;
        }

        if (submitBtn) submitBtn.disabled = true;
        if (btnText) btnText.style.display = 'none';
        if (btnLoading) btnLoading.style.display = 'inline-flex';

        setTimeout(() => {
            if (submitBtn) submitBtn.disabled = false;
            if (btnText) btnText.style.display = 'inline-flex';
            if (btnLoading) btnLoading.style.display = 'none';

            if (formStatus) {
                formStatus.className = 'form-status success';
                formStatus.textContent = 'Thank you for reaching out! Your message has been validated and prepared.';
            }
            form.reset();
        }, 600);
    });
}

/**
 * Set current year in the footer.
 */
function initFooterYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}
