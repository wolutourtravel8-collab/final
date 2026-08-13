/**
 * WOLU TOUR — RENDER ENGINE
 * ---------------------------------------------------------------
 * Mengubah data di folder /data menjadi kartu HTML.
 * Setiap fungsi hanya berjalan jika kontainer targetnya ada di
 * halaman (jadi file ini aman dimuat di semua halaman sekaligus).
 * Tidak perlu diedit — cukup edit file di /data.
 * ---------------------------------------------------------------
 */
(function () {
  'use strict';

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function waLink(message) {
    var number = (window.WOLU_CONFIG && window.WOLU_CONFIG.whatsappNumber) || '6285154065337';
    return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
  }

  /* ---------- Hero Carousel (data berbeda per halaman) ---------- */
  function renderHeroCarousel() {
    var mounts = document.querySelectorAll('[data-render="hero-carousel"]');
    if (!mounts.length || !window.WOLU_HERO) return;

    mounts.forEach(function (mount) {
      var pageKey = mount.getAttribute('data-hero-page');
      var items = window.WOLU_HERO[pageKey] || [];
      if (!items.length) return;

      mount.innerHTML =
        '<div class="hero-carousel__viewport">' +
          '<div class="hero-carousel__track">' +
            items.map(function (item, index) {
              var tags = (item.tags || []).map(function (tag) {
                return '<span><b aria-hidden="true">●</b> ' + escapeHtml(tag) + '</span>';
              }).join('');

              return (
                '<article class="hero-carousel__slide' + (index === 0 ? ' is-active' : '') + '" data-slide-index="' + index + '">' +
                  '<div class="hero__feature-media">' +
                    '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + ' — Wolu Tour" loading="' + (index === 0 ? 'eager' : 'lazy') + '" width="560" height="420">' +
                  '</div>' +
                  '<div class="hero__feature-body">' +
                    '<h3>' + escapeHtml(item.name) + '</h3>' +
                    '<p>' + escapeHtml(item.description || '') + '</p>' +
                    '<div class="hero__feature-meta">' +
                      '<div class="hero__feature-tags">' + tags + '</div>' +
                    '</div>' +
                  '</div>' +
                '</article>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
        '<button class="hero-carousel__btn hero-carousel__btn--prev" type="button" aria-label="Card sebelumnya">‹</button>' +
        '<button class="hero-carousel__btn hero-carousel__btn--next" type="button" aria-label="Card berikutnya">›</button>' +
        '<div class="hero-carousel__dots" role="tablist" aria-label="Pilihan card"></div>';

      var track = mount.querySelector('.hero-carousel__track');
      var slides = Array.prototype.slice.call(mount.querySelectorAll('.hero-carousel__slide'));
      var dots = mount.querySelector('.hero-carousel__dots');
      var current = 0;

      slides.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'hero-carousel__dot' + (i === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', 'Tampilkan card ' + (i + 1));
        dot.setAttribute('role', 'tab');
        dot.addEventListener('click', function () {
          goTo(i);
          resetAutoplay();
        });
        dots.appendChild(dot);
      });

      function goTo(index) {
        current = (index + slides.length) % slides.length;
        track.style.transform = 'translateX(-' + (current * 100) + '%)';
        slides.forEach(function (slide, i) {
          slide.classList.toggle('is-active', i === current);
        });
        dots.querySelectorAll('.hero-carousel__dot').forEach(function (dot, i) {
          dot.classList.toggle('is-active', i === current);
        });
      }

      mount.querySelector('.hero-carousel__btn--prev').addEventListener('click', function () {
        goTo(current - 1);
        resetAutoplay();
      });
      mount.querySelector('.hero-carousel__btn--next').addEventListener('click', function () {
        goTo(current + 1);
        resetAutoplay();
      });

      var autoplayTimer = null;
      var AUTOPLAY_DELAY = 5000;

      function startAutoplay() {
        if (slides.length < 2) return;
        clearInterval(autoplayTimer);
        autoplayTimer = setInterval(function () {
          goTo(current + 1);
        }, AUTOPLAY_DELAY);
      }

      function resetAutoplay() {
        startAutoplay();
      }

      var startX = 0;
      var dragging = false;
      mount.addEventListener('touchstart', function (e) {
        startX = e.touches[0].clientX;
        dragging = true;
      }, { passive: true });
      mount.addEventListener('touchend', function (e) {
        if (!dragging) return;
        var diff = e.changedTouches[0].clientX - startX;
        dragging = false;
        if (Math.abs(diff) > 45) {
          goTo(current + (diff < 0 ? 1 : -1));
          resetAutoplay();
        }
      }, { passive: true });

      startAutoplay();
    });
  }

  /* ---------- Armada / Vehicles (Home + Charter) ---------- */
  function renderVehicles() {
    var mount = document.querySelector('[data-render="vehicles"]');
    if (!mount || !window.WOLU_VEHICLES) return;
    var msgTpl = (window.WOLU_CONFIG && window.WOLU_CONFIG.waMessages.charter) || 'Halo Wolu Tour, saya ingin menanyakan Charter Mobil.';

    mount.innerHTML = window.WOLU_VEHICLES.map(function (v) {
      return (
        '<article class="fleet-card">' +
          '<div class="fleet-card__media">' +
            '<img src="' + escapeHtml(v.image) + '" alt="' + escapeHtml(v.name) + ' — armada Wolu Tour" loading="lazy" width="560" height="385">' +
          '</div>' +
          '<h3>' + escapeHtml(v.name) + '</h3>' +
          '<p>' + escapeHtml(v.description) + '</p>' +
          '<div class="fleet-card__meta">' +
            '<div class="tags">' +
              '<span>' + escapeHtml(v.capacity) + '</span>' +
              (v.tags || []).map(function (t) { return '<span>' + escapeHtml(t) + '</span>'; }).join('') +
            '</div>' +
            '<a class="btn btn-dark btn-sm" href="' + waLink(msgTpl + ' (' + v.name + ')') + '" target="_blank" rel="noopener noreferrer">Tanya ↗</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ---------- Promo (Travel) ---------- */
  function renderPromotions() {
    var mount = document.querySelector('[data-render="promotions"]');
    if (!mount || !window.WOLU_PROMOTIONS) return;

    mount.innerHTML = window.WOLU_PROMOTIONS.map(function (p) {
      return (
        '<div class="promo-card">' +
          '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.alt || 'Promo Wolu Tour') + '" loading="lazy" width="500" height="667">' +
        '</div>'
      );
    }).join('');
  }

  /* ---------- Harga Travel ---------- */
  function renderTravelPrices() {
    var mount = document.querySelector('[data-render="travel-prices"]');
    if (!mount || !window.WOLU_TRAVEL_PRICES) return;
    var msgTpl = (window.WOLU_CONFIG && window.WOLU_CONFIG.waMessages.travel) || 'Halo Wolu Tour, saya ingin menanyakan layanan Travel.';

    mount.innerHTML = window.WOLU_TRAVEL_PRICES.map(function (p) {
      var priceText = p.price ? p.price : 'Hubungi Kami';
      return (
        '<a class="price-card" href="' + waLink(msgTpl + ' Rute ' + p.route + '.') + '" target="_blank" rel="noopener noreferrer">' +
          '<h3>' + escapeHtml(p.route) + '</h3>' +
          '<span class="price-card__price">' + escapeHtml(priceText) + '</span>' +
        '</a>'
      );
    }).join('');
  }

  /* ---------- Jadwal Travel (route tabs + cards) ---------- */
  function renderScheduleCards(routeKey) {
    var mount = document.querySelector('[data-render="schedule-cards"]');
    if (!mount || !window.WOLU_TRAVEL_SCHEDULE) return;

    var routeData = window.WOLU_TRAVEL_SCHEDULE[routeKey];
    var schedules = (routeData && routeData.schedules) || [];
    var noteMount = document.querySelector('[data-schedule-note]');

    if (noteMount) {
      var noteHtml = '';
      if (routeData && routeData.note) {
        noteHtml += '<p>' + escapeHtml(routeData.note) + '</p>';
      }
      if (routeData && routeData.subnote) {
        noteHtml += '<p>' + escapeHtml(routeData.subnote) + '</p>';
      }
      noteMount.innerHTML = noteHtml;
    }

    if (!schedules.length) {
      mount.innerHTML = '<div class="schedule-card schedule-card--empty">Jadwal untuk rute ini belum tersedia — hubungi kami langsung via WhatsApp.</div>';
      return;
    }

    mount.innerHTML = schedules.map(function (s) {
      var details = (s.details || []).map(function (d) {
        return (
          '<div class="schedule-card__meta">' +
            '<span>' + escapeHtml(d.label || '') + '</span>' +
            '<strong>' + escapeHtml(d.value || '') + '</strong>' +
          '</div>'
        );
      }).join('');

      return (
        '<article class="schedule-card">' +
          '<div class="schedule-card__time">' + escapeHtml(s.time) + '</div>' +
          details +
        '</article>'
      );
    }).join('');
  }

  function initScheduleSelect() {
    var routes = document.querySelectorAll('.schedule-route[data-route]');
    if (!routes.length || !window.WOLU_TRAVEL_SCHEDULE) return;

    function setRoute(routeKey, activeButton) {
      routes.forEach(function (button) {
        var active = button === activeButton;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderScheduleCards(routeKey);
    }

    var initial = document.querySelector('.schedule-route.is-active[data-route]') || routes[0];
    setRoute(initial.getAttribute('data-route'), initial);

    routes.forEach(function (button) {
      button.addEventListener('click', function () {
        setRoute(button.getAttribute('data-route'), button);
      });
    });
  }

  /* ---------- Tour packages (Wisata) ---------- */
  function renderTours() {
    var mount = document.querySelector('[data-render="tours"]');
    if (!mount || !window.WOLU_TOURS) return;
    var msgTpl = (window.WOLU_CONFIG && window.WOLU_CONFIG.waMessages.wisata) || 'Halo Wolu Tour, saya ingin menanyakan Paket Wisata.';

    mount.innerHTML = window.WOLU_TOURS.map(function (t) {
      var duration = t.duration ? t.duration : 'Hubungi kami untuk durasi';
      var price = t.price ? t.price : 'Hubungi Kami';

      return (
        '<article class="offer-card">' +
          '<div class="offer-card__media">' +
            '<img src="' + escapeHtml(t.image) + '" alt="' + escapeHtml(t.name) + ' — Wolu Tour" loading="lazy" width="500" height="400">' +
          '</div>' +
          '<div class="offer-card__body">' +
            '<h3>' + escapeHtml(t.name) + '</h3>' +
            '<p>' + escapeHtml(t.description) + '</p>' +
            '<div class="offer-card__meta">' +
              '<span>' + escapeHtml(duration) + '</span>' +
              '<span class="offer-card__price">' + escapeHtml(price) + '</span>' +
            '</div>' +
            '<a class="btn btn-primary btn-sm" href="' + waLink(msgTpl + ' (' + t.name + ')') + '" target="_blank" rel="noopener noreferrer">Tanya Sekarang ↗</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ---------- Testimonials ---------- */
  function renderTestimonials() {
    var mount = document.querySelector('[data-render="testimonials"]');
    if (!mount || !window.WOLU_TESTIMONIALS) return;

    mount.innerHTML = window.WOLU_TESTIMONIALS.map(function (t) {
      var stars = Array.from({ length: 5 }, function (_, i) {
        return '<span aria-hidden="true">' + (i < t.rating ? '★' : '☆') + '</span>';
      }).join('');
      var initial = (t.name || '?').trim().charAt(0).toUpperCase();
      var avatar = t.image
        ? '<img src="' + escapeHtml(t.image) + '" alt="Foto ' + escapeHtml(t.name) + '" loading="lazy" width="48" height="48">'
        : '<span aria-hidden="true">' + escapeHtml(initial) + '</span>';

      return (
        '<article class="testimonial-card">' +
          '<div class="testimonial-card__rating" role="img" aria-label="Rating ' + t.rating + ' dari 5">' + stars + '</div>' +
          '<p class="testimonial-card__text">&ldquo;' + escapeHtml(t.text) + '&rdquo;</p>' +
          '<div class="testimonial-card__author">' +
            '<span class="testimonial-card__avatar">' + avatar + '</span>' +
            '<span class="testimonial-card__name">' + escapeHtml(t.name) + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderHeroCarousel();
  renderVehicles();
    renderPromotions();
    renderTravelPrices();
    initScheduleSelect();
    renderTours();
    renderTestimonials();
  });
})();
