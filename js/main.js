/* ==========================================================================
   WOLU TOUR — shared behaviour
   Mobile nav toggle, WA link builder (reads data/config.js), footer year,
   contact form -> WhatsApp.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Navbar scroll state ---------- */
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    var scrollThreshold = 24;
    var applyScrollState = function () {
      if (window.scrollY > scrollThreshold) {
        navbar.classList.add('is-scrolled');
      } else {
        navbar.classList.remove('is-scrolled');
      }
    };
    applyScrollState();
    window.addEventListener('scroll', applyScrollState, { passive: true });
  }

  /* ---------- Service navigation (fixed bottom, section highlight) ---------- */
  var serviceNav = document.querySelector('.service-nav');
  if (serviceNav) {
    document.body.classList.add('has-service-nav');
    var serviceLinks = Array.prototype.slice.call(serviceNav.querySelectorAll('a[href^="#"]'));
    var targets = serviceLinks
      .map(function (a) { return document.querySelector(a.getAttribute('href')); })
      .filter(Boolean);

    if (targets.length && 'IntersectionObserver' in window) {
      var setActive = function (id) {
        serviceLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
        });
      };
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
      targets.forEach(function (t) { observer.observe(t); });
    }
  }

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  var scrim = document.querySelector('.nav-scrim');

  function closeNav() {
    if (!toggle || !links) return;
    toggle.setAttribute('aria-expanded', 'false');
    links.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function openNav() {
    if (!toggle || !links) return;
    toggle.setAttribute('aria-expanded', 'true');
    links.classList.add('is-open');
    if (scrim) scrim.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeNav() : openNav();
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeNav);
    });
    if (scrim) scrim.addEventListener('click', closeNav);
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ---------- WhatsApp link builder ----------
     Every element with [data-wa-message] gets its href built from
     data/config.js (window.WOLU_CONFIG.whatsappNumber) + the message
     in the attribute, URL-encoded. Change the number in ONE place:
     data/config.js — every button on every page updates automatically. */
  function buildWaLinks() {
    var number = (window.WOLU_CONFIG && window.WOLU_CONFIG.whatsappNumber) || '6285154065337';
    document.querySelectorAll('[data-wa-message]').forEach(function (el) {
      var msg = el.getAttribute('data-wa-message');
      el.setAttribute('href', 'https://wa.me/' + number + '?text=' + encodeURIComponent(msg));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });
  }
  buildWaLinks();

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Contact form -> WhatsApp (kontak.html only) ---------- */
  var contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var number = (window.WOLU_CONFIG && window.WOLU_CONFIG.whatsappNumber) || '6285154065337';
      var name = contactForm.querySelector('#cf-name').value.trim();
      var service = contactForm.querySelector('#cf-service').value;
      var message = contactForm.querySelector('#cf-message').value.trim();
      var text = 'Halo Wolu Tour, saya ' + name + '.';
      if (service) text += ' Saya ingin menanyakan layanan ' + service + '.';
      if (message) text += ' ' + message;
      window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
    });
  }
})();
