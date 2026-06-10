/**
 * animations.js — Sistema de Gestión e Inventario Minimarket GOYA
 * Handles: IntersectionObserver reveals, scroll progress,
 *          mini-chart bars, AOS init, stat counters, page transitions
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initAOS();
    initScrollReveal();
    initScrollProgress();
    initMiniChartBars();
    initStatCounters();
    initHoverEffects();
  });

  /* ── AOS (Animate On Scroll) ────────────────────────────── */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        once:     true,
        offset:   60,
        easing:   'ease-out-quad'
      });
    }
  }

  /* ── IntersectionObserver Reveal ───────────────────────── */
  function initScrollReveal() {
    var revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length || !window.IntersectionObserver) {
      // Fallback: show all immediately
      revealEls.forEach(function (el) { el.classList.add('revealed'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold:  0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* ── Scroll Progress Bar ───────────────────────────────── */
  function initScrollProgress() {
    // Create bar if not present
    var bar = document.querySelector('.scroll-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'scroll-progress';
      document.body.insertBefore(bar, document.body.firstChild);
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          var total = document.documentElement.scrollHeight - window.innerHeight;
          var pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
          bar.style.width = pct + '%';
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /* ── Mini Chart Bar Animation ──────────────────────────── */
  function initMiniChartBars() {
    var charts = document.querySelectorAll('.mini-chart');
    if (!charts.length || !window.IntersectionObserver) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var bars = entry.target.querySelectorAll('.mini-bar');
          bars.forEach(function (bar, i) {
            bar.style.transformOrigin = 'bottom';
            bar.style.transform       = 'scaleY(0)';
            bar.style.transition      = 'transform 0.5s ease ' + (i * 0.06) + 's';
            // Trigger reflow
            bar.getBoundingClientRect();
            bar.style.transform = 'scaleY(1)';
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    charts.forEach(function (c) { observer.observe(c); });
  }

  /* ── Animated Stat Counters ────────────────────────────── */
  function initStatCounters() {
    var statNums = document.querySelectorAll('.about-stat .stat-num, .stat-card .stat-number');
    if (!statNums.length || !window.IntersectionObserver) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });

    statNums.forEach(function (el) {
      // Only if text is a plain number
      var val = parseInt(el.textContent.replace(/\D/g, ''), 10);
      if (!isNaN(val) && val > 0) {
        el.setAttribute('data-target', val);
        observer.observe(el);
      }
    });
  }

  function animateNumber(el) {
    var target    = parseInt(el.getAttribute('data-target'), 10);
    var suffix    = el.textContent.replace(/[\d,]/g, '').trim();
    var duration  = 1400;
    var startTime = null;

    function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

    function step(ts) {
      if (!startTime) startTime = ts;
      var p = Math.min((ts - startTime) / duration, 1);
      el.textContent = Math.floor(easeOut(p) * target) + (suffix || '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ── Hover Effects (card tilt, icon bounce) ─────────────── */
  function initHoverEffects() {
    // Banner icon hover bounce
    document.querySelectorAll('.banner-card').forEach(function (card) {
      var icon = card.querySelector('.banner-icon');
      if (!icon) return;
      card.addEventListener('mouseenter', function () {
        icon.style.transform = 'scale(1.15) rotate(-8deg)';
        icon.style.opacity   = '0.28';
      });
      card.addEventListener('mouseleave', function () {
        icon.style.transform = '';
        icon.style.opacity   = '';
      });
    });

    // Feature icon color pop on hover
    document.querySelectorAll('.feature-item').forEach(function (item) {
      var icon = item.querySelector('.feature-icon');
      if (!icon) return;
      item.addEventListener('mouseenter', function () {
        icon.style.transform = 'scale(1.12)';
      });
      item.addEventListener('mouseleave', function () {
        icon.style.transform = '';
      });
    });
  }

  /* ── Expose ─────────────────────────────────────────────── */
  window.GoyaApp               = window.GoyaApp || {};
  window.GoyaApp.animateNumber = animateNumber;

})();