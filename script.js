document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkEls = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('navbar');

  // ===========================
  // MOBILE NAV TOGGLE
  // ===========================
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });
  navLinkEls.forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) navLinks.classList.remove('open');
  });

  // ===========================
  // ACTIVE NAV LINK ON SCROLL
  // ===========================
  const sections = document.querySelectorAll('main section[id]');
  const observerOpts = { root: null, rootMargin: '-35% 0px -45% 0px', threshold: 0 };
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (entry.isIntersecting) {
        navLinkEls.forEach(n => n.classList.remove('active'));
        if (link) link.classList.add('active');
      }
    });
  }, observerOpts);
  sections.forEach(s => sectionObserver.observe(s));

  // ===========================
  // SCROLL REVEAL
  // ===========================
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  // ===========================
  // NAVBAR SHADOW ON SCROLL
  // ===========================
  window.addEventListener('scroll', () => {
    if(window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ===========================
  // CONTACT FORM (DUMMY HANDLER)
  // ===========================
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    formMsg.textContent = '✅ Message sent — thanks! (demo)';
    form.reset();
    setTimeout(() => formMsg.textContent = '', 4000);
  });

  // ===========================
  // PAGE FADE-IN ON LOAD
  // ===========================
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });
});
