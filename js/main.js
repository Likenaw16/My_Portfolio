// main.js - small interactions: mobile nav toggle, form validation, year injection, gallery click
document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  const years = document.querySelectorAll('[id^=year]');
  years.forEach(el => el.textContent = new Date().getFullYear());

  // Mobile nav toggles (works with multiple toggles on multiple pages)
  document.querySelectorAll('.nav-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('aria-controls') || 'main-nav';
      const nav = document.getElementById(target) || btn.closest('.header-inner').querySelector('.nav');
      if (!nav) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.style.display = expanded ? 'none' : 'block';
    });
  });

  // Contact form validation + fake submit (client-only)
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const status = document.getElementById('form-status');
      // simple validation
      if (name.length < 2) { status.textContent = 'Please enter your name (2+ characters).'; form.name.focus(); return; }
      if (!/^\S+@\S+\.\S+$/.test(email)) { status.textContent = 'Please enter a valid email.'; form.email.focus(); return; }
      if (message.length < 10) { status.textContent = 'Message must be at least 10 characters.'; form.message.focus(); return; }

      // simulate sending (replace with real AJAX / server endpoint)
      status.textContent = 'Sending…';
      setTimeout(() => {
        status.textContent = 'Thanks! Your message has been sent (simulation).';
        form.reset();
      }, 700);
    });
  }

  // Simple gallery click to open image in new tab / larger view
  document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
      const full = img.dataset.full || img.src;
      // opens full image in new tab — in production you might show a modal instead
      window.open(full, '_blank');
    });
  });
});
