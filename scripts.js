/* =============================================
   YOGA FITX — script.js
   ============================================= */

// === NAVBAR: scroll effect + hamburger ===
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
    }
});

// === SMOOTH SCROLL for anchor links ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// === SCROLL REVEAL ANIMATION ===
const revealElements = document.querySelectorAll(
    '.service-card, .about-grid, .testimonial-card, .phase, .day-card, .metric, .gallery-item, .contact-method'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('revealed');
            }, 60 * (entry.target.dataset.revealIndex || 0));
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach((el, i) => {
    el.dataset.revealIndex = i % 6;
    el.classList.add('reveal-hidden');
    revealObserver.observe(el);
});

// === CONTACT FORM — Google Sheets integration ===
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz74b_iopimjcotqRDvDos89P8nGUTanLfkZnsEuHwej-eVr3iKpeuO3UOXySefX7hEfg/exec';

const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');
const errorMsg = document.getElementById('form-error');
const submitBtn = document.getElementById('submit-form-btn');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;
        successMsg.style.display = 'none';
        errorMsg.style.display = 'none';

        const data = {
            name: document.getElementById('name').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            email: document.getElementById('email').value.trim(),
            goal: document.getElementById('goal').value,
            message: document.getElementById('message').value.trim(),
            date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        };

        try {
            const res = await fetch(APPS_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            successMsg.style.display = 'block';
            form.reset();
        } catch (err) {
            errorMsg.style.display = 'block';
        } finally {
            submitBtn.textContent = 'Book Free Consultation';
            submitBtn.disabled = false;
        }
    });
}

// === COUNTDOWN spots left (urgency) ===
const spotsEl = document.getElementById('spots-left');
if (spotsEl) {
    const stored = sessionStorage.getItem('yogafitx_spots');
    const spots = stored ? parseInt(stored) : (Math.floor(Math.random() * 4) + 5);
    sessionStorage.setItem('yogafitx_spots', spots);
    spotsEl.textContent = spots + ' spots';
}
