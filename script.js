/* Fempire Mindset — light interactivity (no dependencies) */
(function () {
  'use strict';

  /* ---- Current year in footer ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---- Theme toggle (persists choice; defaults to OS preference) ---- */
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('fm-theme'); } catch (e) {}
  if (stored === 'light' || stored === 'dark') {
    root.setAttribute('data-theme', stored);
  }

  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var prefersDark = window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      var current = root.getAttribute('data-theme') ||
        (prefersDark ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('fm-theme', next); } catch (e) {}
    });
  }

  /* ---- Free-guide signup ----
     Placeholder handler. Replace with a POST to your email provider
     (Mailchimp / ConvertKit / Formspree) or set the form's action/method
     in index.html. Right now it only validates and shows a confirmation. */
  var form = document.getElementById('guide-form');
  var msg = document.getElementById('guide-msg');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.querySelector('input[name="email"]');
      if (!email || !email.value || !email.checkValidity()) {
        msg.style.color = '#c0553f';
        msg.textContent = 'Please enter a valid email address.';
        if (email) { email.focus(); }
        return;
      }
      // TODO: send `email.value` to your email provider here.
      msg.style.color = '';
      msg.textContent = 'Thanks! Check your inbox for the guide.';
      form.reset();
    });
  }
})();
