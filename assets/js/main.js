/**
 * main.js — Sistema de Gestión e Inventario Minimarket GOYA
 * Handles: header scroll, mobile nav, smooth scroll, active nav,
 *          scroll-to-top, scroll progress, counters, chapter links
 */

(function () {
  'use strict';

  /* ── DOM Ready ─────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initMobileNav();
    initSmoothScroll();
    initScrollTop();
    initScrollProgress();
    initActiveNav();
    initCounters();
    initChapterLinks();
    initDropdownKeyboard();
    document.body.classList.add('page-loaded');
  });

  /* ── Header shadow on scroll ────────────────────────────── */
  function initHeader() {
    var header = document.querySelector('.main-header');
    if (!header) return;

    function updateHeader() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', throttle(updateHeader, 100));
    updateHeader();
  }

  /* ── Mobile Navigation ──────────────────────────────────── */
  function initMobileNav() {
    var menuToggle  = document.getElementById('menuToggle');
    var mobileNav   = document.getElementById('mobileNav');
    var overlay     = document.getElementById('mobileOverlay');
    var navClose    = document.getElementById('navClose');

    if (!menuToggle || !mobileNav) return;

    function openMenu() {
      mobileNav.classList.add('open');
      if (overlay) overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      menuToggle.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
      mobileNav.classList.remove('open');
      if (overlay) overlay.classList.remove('open');
      document.body.style.overflow = '';
      menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle.addEventListener('click', openMenu);
    if (navClose)  navClose.addEventListener('click', closeMenu);
    if (overlay)   overlay.addEventListener('click', closeMenu);

    // Close on ESC
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeMenu();
      }
    });

    // Mobile sub-menus
    var subToggleLinks = document.querySelectorAll('.mobile-nav .has-sub > a');
    subToggleLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var li      = this.closest('.has-sub');
        var subMenu = li.querySelector('.sub-menu');
        if (!subMenu) return;
        var isOpen = subMenu.classList.contains('open');
        // Close all
        document.querySelectorAll('.mobile-nav .sub-menu.open').forEach(function (s) {
          s.classList.remove('open');
        });
        if (!isOpen) subMenu.classList.add('open');
      });
    });

    // Close menu when clicking any mobile nav link (non-sub-toggle)
    var mobileLinks = document.querySelectorAll('.mobile-nav a:not(.has-sub > a)');
    mobileLinks.forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  /* ── Smooth Scroll ──────────────────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href   = this.getAttribute('href');
        if (href === '#') return;
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ── Scroll To Top ──────────────────────────────────────── */
  function initScrollTop() {
    var btn = document.getElementById('scrollTop');
    if (!btn) return;

    window.addEventListener('scroll', throttle(function () {
      btn.classList.toggle('visible', window.scrollY > 300);
    }, 100));

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Scroll Progress Bar ───────────────────────────────── */
  function initScrollProgress() {
    var bar = document.querySelector('.scroll-progress');
    if (!bar) return;

    window.addEventListener('scroll', throttle(function () {
      var total  = document.documentElement.scrollHeight - window.innerHeight;
      var pct    = total > 0 ? (window.scrollY / total) * 100 : 0;
      bar.style.width = pct + '%';
    }, 50));
  }

  /* ── Active Nav Highlighting ───────────────────────────── */
  function initActiveNav() {
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.main-nav > li > a, .chapter-nav-list a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (href && href !== '#' && currentPage && href.includes(currentPage.replace('.html', ''))) {
        a.closest('li') && a.closest('li').classList.add('active');
        a.classList.add('active');
      }
    });
  }

  /* ── Animated Counters ──────────────────────────────────── */
  function initCounters() {
    var counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  function animateCounter(el) {
    var target   = parseInt(el.getAttribute('data-counter'), 10);
    var duration = parseInt(el.getAttribute('data-duration') || '1500', 10);
    var start    = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var value    = Math.floor(easeOutQuart(progress) * target);
      el.textContent = value.toLocaleString('es-BO');
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  /* ── Chapter Card Links ─────────────────────────────────── */
  function initChapterLinks() {
    // Map chapter numbers to their page files
    var chapterMap = {
      '01': 'pages/proyecto.html',
      '02': 'pages/proyecto.html',
      '03': 'pages/proyecto.html',
      '04': 'pages/proyecto.html',
      '05': 'pages/proyecto.html',
      '06': 'pages/proyecto.html',
      '07': 'pages/proyecto.html',
      '08': 'pages/metodologia.html',
      '09': 'pages/metodologia.html',
      '10': 'pages/diseno.html',
      '11': 'pages/analisis.html',
      '12': 'pages/analisis.html',
      '13': 'pages/diseno.html',
      '14': 'pages/diseno.html',
      '15': 'pages/diseno.html'
    };

    document.querySelectorAll('.chapter-card .btn-chapter').forEach(function (btn) {
      var card     = btn.closest('.chapter-card');
      var numEl    = card && card.querySelector('.chapter-num');
      var numText  = numEl ? numEl.textContent.trim() : '';
      var key      = numText.split('–')[0].trim().padStart(2, '0');
      var target   = chapterMap[key];
      if (target) {
        btn.setAttribute('href', target);
        // Make whole card clickable
        card.style.cursor = 'pointer';
        card.addEventListener('click', function (e) {
          if (!e.target.closest('a')) {
            window.location.href = target;
          }
        });
      }
    });
  }

  /* ── Dropdown Keyboard Navigation ──────────────────────── */
  function initDropdownKeyboard() {
    document.querySelectorAll('.main-nav > li').forEach(function (li) {
      var link    = li.querySelector('a');
      var dropdown = li.querySelector('.dropdown-menu-custom');
      if (!dropdown) return;

      link.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dropdown.style.opacity   = '1';
          dropdown.style.visibility = 'visible';
          dropdown.style.transform = 'translateY(0)';
          var first = dropdown.querySelector('a');
          if (first) first.focus();
        }
      });

      dropdown.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          dropdown.style.opacity   = '';
          dropdown.style.visibility = '';
          dropdown.style.transform = '';
          link.focus();
        }
      });
    });
  }

  /* ── Throttle Utility ───────────────────────────────────── */
  function throttle(fn, ms) {
    var last = 0;
    return function () {
      var now = Date.now();
      if (now - last >= ms) {
        last = now;
        fn.apply(this, arguments);
      }
    };
  }

  /* ── Expose public API ──────────────────────────────────── */
  window.GoyaApp = window.GoyaApp || {};
  window.GoyaApp.animateCounter = animateCounter;

})();