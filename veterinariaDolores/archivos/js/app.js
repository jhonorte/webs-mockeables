/* ==========================================================================
   app.js - Inicialización, router por hash, menú móvil y "Mis Citas"
   ========================================================================== */
(function (global) {
  'use strict';

  var VetApp = global.VetApp = global.VetApp || {};
  VetApp.Views = VetApp.Views || {};
  var doc = global.document;

  var ROUTES = ['inicio', 'galeria', 'servicios', 'historia'];
  var DEFAULT_ROUTE = 'inicio';
  var TITLES = {
    inicio: 'Inicio',
    galeria: 'Galería y Testimonios',
    servicios: 'Servicios',
    historia: 'Historia'
  };

  var view; /* contenedor #app-view */
  var currentRoute = null;

  /* ---------- Router ---------- */

  function getRoute() {
    var name = (global.location.hash || '').replace('#', '');
    return ROUTES.indexOf(name) !== -1 ? name : DEFAULT_ROUTE;
  }

  function renderComingSoon(name) {
    return '' +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="coming-soon card">' +
            '<span class="service-icon">' + VetApp.Components.icon('paw') + '</span>' +
            '<h2>' + VetApp.Components.escapeHTML(TITLES[name]) + '</h2>' +
            '<p>Este módulo estará disponible muy pronto.</p>' +
            '<a href="#inicio" class="btn btn-primary">Volver al inicio</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function mount(name, keepScroll) {
    var mod = VetApp.Views[name];

    /* Reemplaza el contenedor por un clon vacío para descartar listeners previos */
    var fresh = view.cloneNode(false);
    fresh.className = '';
    view.parentNode.replaceChild(fresh, view);
    view = fresh;

    if (mod && typeof mod.render === 'function') {
      view.innerHTML = mod.render();
      if (typeof mod.init === 'function') mod.init(view);
    } else {
      view.innerHTML = renderComingSoon(name);
    }

    VetApp.Components.checkBrokenImages(view);
    void view.offsetWidth; /* reinicia la animación */
    view.classList.add('view-enter');

    if (!keepScroll) global.scrollTo(0, 0);
  }

  function updateNav(name) {
    doc.querySelectorAll('[data-nav]').forEach(function (a) {
      var active = a.getAttribute('data-nav') === name;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function navigate() {
    var name = getRoute();
    currentRoute = name;
    updateNav(name);
    doc.title = TITLES[name] + ' | VeterinariaDolores';
    closeMenu();
    VetApp.Components.closeModal();
    mount(name, false);
  }

  VetApp.Router = {
    refresh: function () { mount(currentRoute || getRoute(), true); }
  };

  /* ---------- Menú móvil ---------- */

  function closeMenu() {
    var nav = doc.getElementById('main-nav');
    var btn = doc.getElementById('nav-toggle');
    if (!nav) return;
    nav.classList.remove('open');
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }

  function bindMenu() {
    var nav = doc.getElementById('main-nav');
    var btn = doc.getElementById('nav-toggle');
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    doc.addEventListener('click', function (e) {
      if (!e.target.closest('#main-nav') && !e.target.closest('#nav-toggle')) closeMenu();
    });
  }

  /* ---------- Mis Citas ---------- */

  function updateBadge() {
    var badge = doc.getElementById('citas-badge');
    var total = VetApp.State.getCitasActivas().length;
    badge.textContent = total;
    badge.hidden = total === 0;
  }

  function formatFecha(iso) {
    if (!iso) return '';
    var p = String(iso).split('-');
    return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso;
  }

  function citaHTML(c) {
    var E = VetApp.Components.escapeHTML;
    var cancelada = c.estado === 'cancelada';
    return '' +
      '<li class="cita' + (cancelada ? ' cita-cancelada' : '') + '">' +
        '<div class="cita-head">' +
          '<strong>' + E(c.codigo) + '</strong>' +
          '<span class="tag ' + (cancelada ? 'tag-gray' : '') + '">' + (cancelada ? 'Cancelada' : 'Confirmada') + '</span>' +
        '</div>' +
        '<p>' + E(c.servicioNombre || c.servicio || 'Servicio veterinario') + '</p>' +
        '<small>' + E(c.sedeNombre || c.sede || '') + ' · ' + E(formatFecha(c.fecha)) + ' · ' + E(c.hora || '') + '</small>' +
        (c.mascota ? '<small>Mascota: ' + E(typeof c.mascota === 'object' ? c.mascota.nombre : c.mascota) + '</small>' : '') +
        (cancelada ? '' : '<button type="button" class="btn btn-outline btn-sm" data-cancelar="' + E(c.codigo) + '">Cancelar cita</button>') +
      '</li>';
  }

  function openCitas() {
    var citas = VetApp.State.getCitas().reverse();
    var body;
    if (!citas.length) {
      body = '' +
        '<div class="empty-state">' +
          '<span class="service-icon">' + VetApp.Components.icon('clock') + '</span>' +
          '<p>Aún no tienes citas agendadas.</p>' +
          '<a href="#servicios" class="btn btn-primary" data-close-modal>Agendar una cita</a>' +
        '</div>';
    } else {
      body = '<ul class="citas-list">' + citas.map(citaHTML).join('') + '</ul>';
    }

    var container = VetApp.Components.openModal({ title: 'Mis Citas', body: body });

    container.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-modal]')) {
        VetApp.Components.closeModal();
        return;
      }
      var btn = e.target.closest('[data-cancelar]');
      if (btn) {
        VetApp.State.cancelarCita(btn.getAttribute('data-cancelar'));
        VetApp.Components.toast('Cita cancelada. El horario fue liberado.');
        VetApp.Components.closeModal();
        setTimeout(openCitas, 220);
      }
    });
  }

  /* ---------- Inicialización ---------- */

  function init() {
    view = doc.getElementById('app-view');
    doc.getElementById('year').textContent = new Date().getFullYear();

    bindMenu();
    VetApp.State.onChange(updateBadge);
    updateBadge();

    doc.getElementById('btn-mis-citas').addEventListener('click', openCitas);
    doc.getElementById('btn-reset-demo').addEventListener('click', function () {
      if (global.confirm('¿Restablecer la demo? Se borrarán citas, mensajes y datos guardados.')) {
        VetApp.State.reset();
        VetApp.Components.toast('Demo restablecida.');
        VetApp.Router.refresh();
      }
    });

    /* Sombra del header al hacer scroll */
    var header = doc.getElementById('site-header');
    function onScroll() { header.classList.toggle('scrolled', global.scrollY > 8); }
    global.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    global.addEventListener('hashchange', navigate);
    navigate();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
