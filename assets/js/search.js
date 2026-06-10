/**
 * search.js — Sistema de Gestión e Inventario Minimarket GOYA
 * Handles in-site search across project chapters and sections.
 * Pure vanilla JS, no external dependencies.
 */

(function () {
  'use strict';

  /* ── Search Index ───────────────────────────────────────── */
  var SEARCH_INDEX = [
    /* ---- Inicio ---- */
    { title: 'Inicio',            subtitle: 'Página principal',      url: '../index.html',                       icon: 'fa-home',           keywords: ['inicio', 'home', 'principal', 'bienvenida'] },

    /* ---- Capítulo 1 ---- */
    { title: 'Introducción',      subtitle: 'Capítulo 01',           url: '../pages/introduccion.html',          icon: 'fa-book-open',      keywords: ['introduccion', 'presentacion', 'contexto', 'minimarket', 'goya'] },

    /* ---- Capítulo 2 ---- */
    { title: 'Antecedentes',      subtitle: 'Capítulo 02',           url: '../pages/antecedentes.html',          icon: 'fa-history',        keywords: ['antecedentes', 'estudios', 'previos', 'similares'] },

    /* ---- Capítulo 3 ---- */
    { title: 'Planteamiento del Problema', subtitle: 'Capítulo 03',  url: '../pages/planteamiento.html',         icon: 'fa-exclamation-circle', keywords: ['planteamiento', 'problema', 'deficiencias', 'procesos'] },

    /* ---- Capítulo 4 ---- */
    { title: 'Formulación del Problema', subtitle: 'Capítulo 04',    url: '../pages/formulacion.html',           icon: 'fa-question-circle', keywords: ['formulacion', 'problema central', 'secundarios'] },

    /* ---- Capítulo 5 ---- */
    { title: 'Objetivos',         subtitle: 'Capítulo 05',           url: '../pages/objetivos.html',             icon: 'fa-bullseye',       keywords: ['objetivos', 'general', 'especificos', 'metas'] },

    /* ---- Capítulo 6 ---- */
    { title: 'Justificación',     subtitle: 'Capítulo 06',           url: '../pages/justificacion.html',         icon: 'fa-check-circle',   keywords: ['justificacion', 'argumentos', 'tecnico', 'economico', 'social'] },

    /* ---- Capítulo 7 ---- */
    { title: 'Alcances y Limitaciones', subtitle: 'Capítulo 07',     url: '../pages/alcances.html',              icon: 'fa-ruler',          keywords: ['alcances', 'limitaciones', 'scope'] },

    /* ---- Capítulo 8 ---- */
    { title: 'Metodología',       subtitle: 'Capítulo 08 · Scrum',   url: '../pages/metodologia.html',           icon: 'fa-users-cog',      keywords: ['metodologia', 'scrum', 'agil', 'sprints', 'roles', 'investigacion'] },

    /* ---- Capítulo 9 ---- */
    { title: 'Planificación de Actividades', subtitle: 'Capítulo 09', url: '../pages/planificacion.html',        icon: 'fa-calendar-alt',   keywords: ['planificacion', 'gantt', 'pert', 'actividades', 'cronograma'] },

    /* ---- Capítulo 10 ---- */
    { title: 'Herramientas Utilizadas', subtitle: 'Capítulo 10',     url: '../pages/herramientas.html',          icon: 'fa-tools',          keywords: ['herramientas', 'tecnologias', 'php', 'mysql', 'bootstrap', 'javascript', 'html', 'css'] },

    /* ---- Capítulo 11 ---- */
    { title: 'Análisis Estructurado', subtitle: 'Capítulo 11',       url: '../pages/analisis-estructurado.html', icon: 'fa-project-diagram', keywords: ['analisis estructurado', 'modelo ambiental', 'dfd', 'mer', 'diccionario', 'nivel 0', 'nivel 1', 'nivel 2'] },
    { title: 'Modelo Ambiental',  subtitle: 'Capítulo 11',           url: '../pages/analisis-estructurado.html#modelo-ambiental', icon: 'fa-sitemap', keywords: ['modelo ambiental', 'contexto', 'entidades externas'] },
    { title: 'DFD por Niveles',   subtitle: 'Capítulo 11',           url: '../pages/analisis-estructurado.html#dfd', icon: 'fa-stream',    keywords: ['dfd', 'diagrama flujo datos', 'nivel0', 'nivel1', 'nivel2', 'nivel3'] },
    { title: 'MER',               subtitle: 'Capítulo 11 · Modelo Entidad Relación', url: '../pages/analisis-estructurado.html#mer', icon: 'fa-database', keywords: ['mer', 'entidad relacion', 'er', 'modelo datos'] },
    { title: 'Diccionario de Datos', subtitle: 'Capítulo 11',        url: '../pages/analisis-estructurado.html#diccionario', icon: 'fa-list-alt', keywords: ['diccionario datos', 'atributos', 'tablas', 'campos'] },

    /* ---- Capítulo 12 ---- */
    { title: 'Análisis Orientado a Objetos', subtitle: 'Capítulo 12', url: '../pages/analisis-oo.html',          icon: 'fa-cube',           keywords: ['analisis oo', 'orientado objetos', 'uml', 'casos de uso', 'clases', 'procesos'] },
    { title: 'Casos de Uso',      subtitle: 'Capítulo 12',           url: '../pages/analisis-oo.html#casos-uso', icon: 'fa-user-check',     keywords: ['casos de uso', 'actores', 'escenarios'] },
    { title: 'Diagrama de Clases', subtitle: 'Capítulo 12',          url: '../pages/analisis-oo.html#clases',    icon: 'fa-object-group',   keywords: ['diagrama clases', 'herencia', 'atributos', 'metodos'] },
    { title: 'Diagrama de Procesos', subtitle: 'Capítulo 12',        url: '../pages/analisis-oo.html#procesos',  icon: 'fa-bezier-curve',   keywords: ['diagrama procesos', 'bpmn', 'flujo'] },

    /* ---- Capítulo 13 ---- */
    { title: 'Desarrollo e Implementación', subtitle: 'Capítulo 13', url: '../pages/desarrollo.html',            icon: 'fa-code',           keywords: ['desarrollo', 'implementacion', 'construccion', 'pruebas', 'despliegue'] },

    /* ---- Capítulo 14 ---- */
    { title: 'Conclusiones',      subtitle: 'Capítulo 14',           url: '../pages/conclusiones.html',          icon: 'fa-flag-checkered', keywords: ['conclusiones', 'resultados', 'logros', 'cumplimiento'] },

    /* ---- Capítulo 15-17 ---- */
    { title: 'Recomendaciones',   subtitle: 'Capítulo 15',           url: '../pages/recomendaciones.html',       icon: 'fa-lightbulb',      keywords: ['recomendaciones', 'sugerencias', 'mejoras'] },
    { title: 'Bibliografía',      subtitle: 'Capítulo 16',           url: '../pages/recomendaciones.html#bibliografia', icon: 'fa-book', keywords: ['bibliografia', 'referencias', 'fuentes'] },
    { title: 'Anexos',            subtitle: 'Capítulo 17',           url: '../pages/recomendaciones.html#anexos', icon: 'fa-paperclip',    keywords: ['anexos', 'material complementario', 'apendice'] },

    /* ---- Contacto ---- */
    { title: 'Contacto',          subtitle: 'Información de contacto', url: '../index.html#contacto',            icon: 'fa-headset',        keywords: ['contacto', 'email', 'telefono', 'ubicacion', 'la paz'] }
  ];

  /* ── Search Engine ──────────────────────────────────────── */
  function searchItems(query) {
    if (!query || query.trim().length < 2) return [];

    var q      = normalizeText(query.trim());
    var tokens = q.split(/\s+/);

    var results = SEARCH_INDEX.filter(function (item) {
      var haystack = normalizeText(
        item.title + ' ' + item.subtitle + ' ' + (item.keywords || []).join(' ')
      );
      // Every token must appear somewhere
      return tokens.every(function (token) {
        return haystack.indexOf(token) !== -1;
      });
    });

    // Score: title match > subtitle match > keyword match
    results.sort(function (a, b) {
      return score(b, q) - score(a, q);
    });

    return results.slice(0, 8);
  }

  function score(item, q) {
    var title    = normalizeText(item.title);
    var subtitle = normalizeText(item.subtitle);
    if (title.indexOf(q) === 0)   return 100;
    if (title.indexOf(q) > -1)    return 80;
    if (subtitle.indexOf(q) > -1) return 50;
    return 20;
  }

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');  // strip accents
  }

  /* ── DOM Helpers ────────────────────────────────────────── */
  function renderResults(container, results, query) {
    container.innerHTML = '';

    if (!query || query.trim().length < 2) {
      container.classList.remove('show');
      return;
    }

    if (results.length === 0) {
      container.innerHTML =
        '<div class="search-no-results"><i class="fas fa-search-minus" style="color:var(--text-light);margin-right:8px;"></i>' +
        'Sin resultados para "<strong>' + escapeHtml(query) + '</strong>"</div>';
      container.classList.add('show');
      return;
    }

    results.forEach(function (item, idx) {
      var div = document.createElement('div');
      div.className = 'search-result-item';
      div.setAttribute('role', 'option');
      div.setAttribute('tabindex', '0');
      div.dataset.url = item.url;
      div.innerHTML =
        '<span class="result-icon"><i class="fas ' + item.icon + '"></i></span>' +
        '<span class="result-text">' + highlightMatch(item.title, query) +
          '<span>' + escapeHtml(item.subtitle) + '</span>' +
        '</span>';

      div.addEventListener('click', function () {
        navigateTo(item.url);
      });
      div.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') navigateTo(item.url);
      });

      container.appendChild(div);
    });

    container.classList.add('show');
  }

  function highlightMatch(text, query) {
    var safe   = escapeHtml(text);
    var safeQ  = escapeHtml(query.trim());
    var regex  = new RegExp('(' + safeQ.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    return safe.replace(regex, '<mark style="background:rgba(183,46,59,0.1);color:var(--primary);border-radius:2px;padding:0 2px;">$1</mark>');
  }

  function escapeHtml(str) {
    return (str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function navigateTo(url) {
    // From inside a page, strip the leading ../
    if (window.location.pathname.includes('/pages/')) {
      window.location.href = url.replace('../', '../');
    } else {
      // From index, strip the ../
      window.location.href = url.replace('../', '');
    }
  }

  /* ── Init Search Widget ─────────────────────────────────── */
  function initSearch(inputEl, dropdownEl) {
    if (!inputEl || !dropdownEl) return;

    var debounceTimer;
    var currentQuery = '';

    inputEl.addEventListener('input', function () {
      clearTimeout(debounceTimer);
      var q = this.value;
      currentQuery = q;
      debounceTimer = setTimeout(function () {
        var results = searchItems(q);
        renderResults(dropdownEl, results, q);
      }, 180);
    });

    // Keyboard navigation inside results
    inputEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        var first = dropdownEl.querySelector('.search-result-item');
        if (first) first.focus();
      }
      if (e.key === 'Escape') {
        dropdownEl.classList.remove('show');
        this.blur();
      }
      if (e.key === 'Enter') {
        var results = searchItems(this.value);
        if (results.length > 0) navigateTo(results[0].url);
      }
    });

    dropdownEl.addEventListener('keydown', function (e) {
      var items = Array.from(dropdownEl.querySelectorAll('.search-result-item'));
      var idx   = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (idx < items.length - 1) items[idx + 1].focus();
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (idx > 0) items[idx - 1].focus();
        else inputEl.focus();
      }
      if (e.key === 'Escape') {
        dropdownEl.classList.remove('show');
        inputEl.focus();
      }
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!inputEl.closest('.search-form').contains(e.target)) {
        dropdownEl.classList.remove('show');
      }
    });
  }

  /* ── Bootstrap: find all search forms ──────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.search-form').forEach(function (form) {
      var input    = form.querySelector('input[type="text"]');
      var existing = form.querySelector('.search-results-dropdown');
      var dropdown;

      if (existing) {
        dropdown = existing;
      } else {
        dropdown = document.createElement('div');
        dropdown.className = 'search-results-dropdown';
        dropdown.setAttribute('role', 'listbox');
        form.style.position = 'relative';
        form.appendChild(dropdown);
      }

      initSearch(input, dropdown);

      // Search button
      var btn = form.querySelector('button');
      if (btn) {
        btn.addEventListener('click', function () {
          var results = searchItems(input.value);
          renderResults(dropdown, results, input.value);
        });
      }
    });
  });

  /* ── Expose ─────────────────────────────────────────────── */
  window.GoyaApp         = window.GoyaApp || {};
  window.GoyaApp.search  = searchItems;
  window.GoyaApp.SEARCH_INDEX = SEARCH_INDEX;

})();