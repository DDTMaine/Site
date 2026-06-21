/* ===========================================================
   Digital Duct Tape Computer Repair — main.js
   Mobile nav, smooth scroll, contact form (mailto), a11y.
   =========================================================== */
(function () {
  'use strict';

  // ---- Mobile nav toggle ----
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close menu when a nav link is clicked (mobile)
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---- Mark current page in nav ----
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(function (a) {
    const href = (a.getAttribute('href') || '').split('#')[0];
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('is-active');
    }
  });

  // ---- Smooth scroll for in-page anchors ----
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      }
    });
  });

  // ---- Contact form: validate, build mailto ----
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors(form);

      const name = form.querySelector('#name').value.trim();
      const phone = form.querySelector('#phone').value.trim();
      const email = form.querySelector('#email').value.trim();
      const computer = form.querySelector('#computer').value;
      const problem = form.querySelector('#problem').value.trim();
      const contactMethod = form.querySelector('#contact-method').value;
      const consent = form.querySelector('#consent').checked;

      let valid = true;

      if (!name) {
        flagError(form, 'name', 'Please tell us your name.');
        valid = false;
      }
      if (!phone && !email) {
        flagError(form, 'phone', 'Add a phone number');
        flagError(form, 'email', '— or an email address.');
        valid = false;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        flagError(form, 'email', 'That email doesn’t look right.');
        valid = false;
      }
      if (!problem) {
        flagError(form, 'problem', 'A short description helps us help you.');
        valid = false;
      }
      if (!consent) {
        flagError(form, 'consent', 'Please confirm we can contact you back.');
        valid = false;
      }

      if (!valid) {
        const firstError = form.querySelector('.form__field--error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      // Build mailto
      const subject = 'Computer repair request from ' + name;
      const lines = [
        'Name: ' + name,
        'Phone: ' + (phone || '—'),
        'Email: ' + (email || '—'),
        'Computer: ' + (computer || '—'),
        'Preferred contact: ' + (contactMethod || '—'),
        '',
        'Problem:',
        problem
      ];
      const body = lines.join('\n');
      const mailto = 'mailto:Derek.computerrepair@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      // Show success state
      form.style.display = 'none';
      const success = document.querySelector('#form-success');
      if (success) success.removeAttribute('hidden');

      // Open the mail client
      window.location.href = mailto;
    });
  }

  function flagError(form, fieldName, message) {
    const field = form.querySelector('#' + fieldName);
    if (!field) return;
    const wrapper = field.closest('.form__field');
    if (!wrapper) return;
    wrapper.classList.add('form__field--error');
    const err = wrapper.querySelector('.form__error');
    if (err) err.textContent = message;
  }

  function clearErrors(form) {
    form.querySelectorAll('.form__field--error').forEach(function (el) {
      el.classList.remove('form__field--error');
    });
    form.querySelectorAll('.form__error').forEach(function (el) {
      el.textContent = '';
    });
  }

  // ---- Update copyright year ----
  const yearEl = document.querySelector('[data-current-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
