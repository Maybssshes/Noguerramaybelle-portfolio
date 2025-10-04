document.addEventListener('DOMContentLoaded', function () {
  
  document.querySelectorAll('.js-year').forEach(el => el.textContent = new Date().getFullYear());

  
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
  }

  
  const links = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (href === 'index.html' && path === '')) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });


  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));

  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (mainNav) mainNav.classList.remove('open');
      }
    });
  });

  
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const message = contactForm.querySelector('#message').value.trim();
      const out = document.getElementById('formMessage');
      if (!name || !email || !message) {
        out.textContent = 'Please fill out all fields.';
        return;
      }
      out.textContent = 'Sending…';
      setTimeout(() => {
        out.textContent = 'Message sent! I will reply to ${email} within 24–48 hours. (Demo)';
        contactForm.reset();
      }, 900);
    });
  }

  
  const nl = document.getElementById('newsletterForm');
  if (nl) {
    nl.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = nl.querySelector('input[type="email"]').value;
      if (!email) return alert('Please enter email.');
      localStorage.setItem('newsletter:' + email, Date.now());
      alert('Thanks — subscription saved locally (demo).');
      nl.reset();
    });
  }

  
  document.querySelectorAll('.progress span').forEach(sp => {
    const w = getComputedStyle(sp).getPropertyValue('--p') || sp.textContent.trim();
    sp.style.width = w;
  });
});