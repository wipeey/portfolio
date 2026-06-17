// === NAVBAR SCROLL ===
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// === HAMBURGER MENU ===
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// === FADE-IN OBSERVER ===
const fadeEls = document.querySelectorAll(
  '.skill-card, .project-card, .timeline-card, .about-grid, .contact-wrapper, .bars-section, .xp-card'
);
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

fadeEls.forEach(el => observer.observe(el));

// === SKILL BARS ANIMATION ===
const barFills = document.querySelectorAll('.bar-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      setTimeout(() => { target.style.width = target.dataset.width + '%'; }, 150);
      barObserver.unobserve(target);
    }
  });
}, { threshold: 0.3 });

barFills.forEach(el => barObserver.observe(el));

// === CONTACT FORM ===
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const name    = document.getElementById('name').value;
  const email   = document.getElementById('email').value;
  const subject = document.getElementById('subject').value || 'Contact Portfolio';
  const message = document.getElementById('message').value;
  window.location.href = `mailto:kenzy.laboyrie@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('De: ' + name + ' (' + email + ')\n\n' + message)}`;
});

// === ACTIVE NAV LINK ===
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) current = s.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
}, { passive: true });
