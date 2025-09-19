
// Popup for Project One images.png image
document.addEventListener('DOMContentLoaded', function() {
    const showImagesBtn = document.getElementById('show-images-btn');
    const imagesModal = document.getElementById('images-modal');
    const imagesCloseBtn = imagesModal ? imagesModal.querySelector('.close') : null;
    if (showImagesBtn && imagesModal && imagesCloseBtn) {
        showImagesBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            imagesModal.style.display = 'block';
        });
        imagesCloseBtn.addEventListener('click', function() {
            imagesModal.style.display = 'none';
        });
        window.addEventListener('click', function(event) {
            if (event.target === imagesModal) {
                imagesModal.style.display = 'none';
            }
        });
    }
});
// Popup for Project Two amodia.png image
document.addEventListener('DOMContentLoaded', function() {
    const showAmodiaBtn = document.getElementById('show-amodia-btn');
    const amodiaModal = document.getElementById('amodia-modal');
    const amodiaCloseBtn = amodiaModal ? amodiaModal.querySelector('.close') : null;
    if (showAmodiaBtn && amodiaModal && amodiaCloseBtn) {
        showAmodiaBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            amodiaModal.style.display = 'block';
        });
        amodiaCloseBtn.addEventListener('click', function() {
            amodiaModal.style.display = 'none';
        });
        window.addEventListener('click', function(event) {
            if (event.target === amodiaModal) {
                amodiaModal.style.display = 'none';
            }
        });
    }
});
// Popup for Project Three CV image
document.addEventListener('DOMContentLoaded', function() {
    const showCvBtn = document.getElementById('show-cv-btn');
    const modal = document.getElementById('cv-modal');
    const closeBtn = document.querySelector('.modal .close');
    if (showCvBtn && modal && closeBtn) {
        showCvBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            modal.style.display = 'block';
        });
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
});

// Burger menu for mobile nav
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    burger.classList.toggle('toggle');
});

// Smooth scroll for nav links
const links = document.querySelectorAll('nav ul li a');
links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 60,
                behavior: 'smooth'
            });
            navLinks.classList.remove('open');
            burger.classList.remove('toggle');
        }
    });
});

// Hero text animation on load
window.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.hero-content').style.opacity = 1;
});

// Project card hover effect (optional JS for extra effect)
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.transform = `rotateX(${-(y-90)/20}deg) rotateY(${(x-160)/20}deg) scale(1.04)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// Contact form animation
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    this.querySelector('button').textContent = 'Sending...';
    setTimeout(() => {
        this.querySelector('button').textContent = 'Send Message';
        alert('Message sent! (Demo only)');
        this.reset();
    }, 1200);
});
