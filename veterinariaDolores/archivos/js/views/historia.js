/* ==========================================================================
   views/historia.js - Módulo 4: Historia, Investigaciones y Eventos
   ========================================================================== */
(function (global) {
  'use strict';

  var VetApp = global.VetApp = global.VetApp || {};
  VetApp.Views = VetApp.Views || {};

  var C = function () { return VetApp.Components; };
  var D = function () { return VetApp.MockData; };
  var S = function () { return VetApp.State; };
  var E = function (v) { return C().escapeHTML(v); };

  var DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  var MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  var tabActual = 'Todos';

  /* ---------- Helpers ---------- */

  function fechaCorta(iso) {
    var p = iso.split('-');
    return parseInt(p[2], 10) + ' ' + MESES[parseInt(p[1], 10) - 1] + ' ' + p[0];
  }

  function fechaEvento(ev) {
    var hoy = new Date();
    var d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + ev.diasDesdeHoy);
    return DIAS[d.getDay()] + ' ' + d.getDate() + ' ' + MESES[d.getMonth()] + ' ' + d.getFullYear() + ' · ' + ev.hora;
  }

  function sedeNombre(id) {
    var s = D().locales.filter(function (l) { return l.id === id; })[0];
    return s ? s.nombre : id;
  }

  function cuposDisponibles(ev) {
    var libres = ev.cuposTotal - ev.cuposOcupados - (S().estaInscrito(ev.id) ? 1 : 0);
    return Math.max(libres, 0);
  }

  function eventoPorId(id) {
    return D().eventos.filter(function (e) { return e.id === id; })[0];
  }

  function articuloPorId(id) {
    return D().investigaciones.filter(function (a) { return a.id === id; })[0];
  }

  /* ---------- Cabecera ---------- */

  function pageHead() {
    return '' +
      '<section class="page-head">' +
        '<div class="container">' +
          '<span class="eyebrow">' + C().icon('paw') + ' Historia</span>' +
          '<h1>Nuestra historia, nuestro equipo</h1>' +
          '<p>Conoce quiénes somos, cómo hemos crecido y lo que estamos investigando y compartiendo con la comunidad.</p>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Nosotros extenso ---------- */

  function portadaSection() {
    var h = D().historia;
    var parrafos = h.parrafos.map(function (p) { return '<p>' + E(p) + '</p>'; }).join('');
    var cifras = h.cifras.map(function (c) {
      return '<li class="stat"><strong>' + E(c.valor) + '</strong><span>' + E(c.etiqueta) + '</span></li>';
    }).join('');

    return '' +
      '<section class="section" aria-labelledby="historia-title">' +
        '<div class="container">' +
          '<div class="history-intro">' +
            '<div class="history-copy">' +
              '<span class="eyebrow">Nosotros</span>' +
              '<h2 id="historia-title">' + E(h.titulo) + '</h2>' +
              parrafos +
              '<ul class="stats">' + cifras + '</ul>' +
            '</div>' +
            '<div class="history-media">' +
              C().renderImage({ src: h.imagen.src, ratio: h.imagen.ratio, alt: h.imagen.alt }) +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function pilaresSection() {
    var p = D().pilares;
    var valores = p.valores.map(function (v) {
      return '<li>' + C().icon('check') + '<span><strong>' + E(v.titulo) + '.</strong> ' + E(v.texto) + '</span></li>';
    }).join('');

    return '' +
      '<section class="section section-alt" aria-labelledby="pilares-title">' +
        '<div class="container">' +
          '<header class="section-head">' +
            '<span class="eyebrow">Nuestros pilares</span>' +
            '<h2 id="pilares-title">Lo que nos guía cada día</h2>' +
            '<p>Misión, visión y valores que orientan cada decisión en VeterinariaDolores.</p>' +
          '</header>' +
          '<div class="pillars">' +
            '<article class="pillar pillar-yellow">' +
              '<span class="service-icon">' + C().icon('heart') + '</span>' +
              '<h3>Misión</h3><p>' + E(p.mision) + '</p>' +
            '</article>' +
            '<article class="pillar">' +
              '<span class="service-icon">' + C().icon('search') + '</span>' +
              '<h3>Visión</h3><p>' + E(p.vision) + '</p>' +
            '</article>' +
            '<article class="pillar pillar-values">' +
              '<span class="service-icon">' + C().icon('shield') + '</span>' +
              '<h3>Valores</h3><ul class="values-list">' + valores + '</ul>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function timelineSection() {
    var items = D().hitos.map(function (h) {
      return '' +
        '<li class="timeline-item">' +
          '<span class="timeline-dot" aria-hidden="true"></span>' +
          '<div class="timeline-card">' +
            '<span class="timeline-year">' + E(h.anio) + '</span>' +
            '<h3>' + E(h.titulo) + '</h3>' +
            '<p>' + E(h.texto) + '</p>' +
          '</div>' +
        '</li>';
    }).join('');

    return '' +
      '<section class="section" aria-labelledby="timeline-title">' +
        '<div class="container">' +
          '<header class="section-head">' +
            '<span class="eyebrow">Trayectoria</span>' +
            '<h2 id="timeline-title">Hitos de VeterinariaDolores</h2>' +
            '<p>Un recorrido por los momentos que marcaron nuestro crecimiento.</p>' +
          '</header>' +
          '<ol class="timeline">' + items + '</ol>' +
        '</div>' +
      '</section>';
  }

  function equipoSection() {
    var cards = D().equipo.map(function (m) {
      return '' +
        '<article class="card team-card">' +
          C().renderImage({ src: m.imagen.src, ratio: m.imagen.ratio, alt: m.imagen.alt }) +
          '<div class="card-body">' +
            '<h3>' + E(m.nombre) + '</h3>' +
            '<span class="tag">' + E(m.especialidad) + '</span>' +
            '<p>' + E(m.bio) + '</p>' +
          '</div>' +
        '</article>';
    }).join('');

    return '' +
      '<section class="section section-alt" aria-labelledby="equipo-title">' +
        '<div class="container">' +
          '<header class="section-head">' +
            '<span class="eyebrow">Nuestro equipo</span>' +
            '<h2 id="equipo-title">Médicos veterinarios que aman lo que hacen</h2>' +
            '<p>Profesionales especializados que cuidan de tu mascota con experiencia y cariño.</p>' +
          '</header>' +
          '<div class="team-grid">' + cards + '</div>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Blog: investigaciones y eventos ---------- */

  function tabsHTML() {
    var todos = D().investigaciones.length + D().eventos.length;
    var botones = D().blogTabs.map(function (tab) {
      var total = tab === 'Todos' ? todos : (tab === 'Investigaciones' ? D().investigaciones.length : D().eventos.length);
      var activo = tab === tabActual;
      return '<button type="button" class="chip' + (activo ? ' active' : '') + '" data-tab="' + E(tab) + '" aria-pressed="' + activo + '">' +
        E(tab) + ' <span class="chip-count">' + total + '</span></button>';
    }).join('');
    return '<div class="chips" role="group" aria-label="Filtrar el blog">' + botones + '</div>';
  }

  function articuloCard(a) {
    return '' +
      '<article class="card blog-card">' +
        C().renderImage({ src: a.imagen.src, ratio: a.imagen.ratio, alt: a.imagen.alt }) +
        '<div class="card-body">' +
          '<div class="blog-tags"><span class="tag">Investigación</span><span class="tag tag-gray">' + E(a.categoria) + '</span></div>' +
          '<h3>' + E(a.titulo) + '</h3>' +
          '<p>' + E(a.resumen) + '</p>' +
          '<ul class="blog-meta">' +
            '<li>' + C().icon('clock') + '<span>' + E(fechaCorta(a.fecha)) + ' · ' + E(a.lectura) + ' de lectura</span></li>' +
            '<li>' + C().icon('paw') + '<span>' + E(a.autor) + '</span></li>' +
          '</ul>' +
          '<button type="button" class="btn btn-outline btn-block" data-leer="' + E(a.id) + '">Leer artículo ' + C().icon('arrow') + '</button>' +
        '</div>' +
      '</article>';
  }

  function eventoCard(ev) {
    var inscrito = S().estaInscrito(ev.id);
    var libres = cuposDisponibles(ev);
    var pct = Math.round(((ev.cuposTotal - libres) / ev.cuposTotal) * 100);
    var agotado = libres === 0 && !inscrito;
    var boton;

    if (inscrito) {
      boton = '<button type="button" class="btn btn-outline btn-block" data-desinscribir="' + E(ev.id) + '">Cancelar inscripción</button>';
    } else if (agotado) {
      boton = '<button type="button" class="btn btn-outline btn-block" disabled>Cupos agotados</button>';
    } else {
      boton = '<button type="button" class="btn btn-primary btn-block" data-inscribir="' + E(ev.id) + '">Inscribirme al evento</button>';
    }

    return '' +
      '<article class="card blog-card event-card' + (inscrito ? ' is-enrolled' : '') + '">' +
        C().renderImage({ src: ev.imagen.src, ratio: ev.imagen.ratio, alt: ev.imagen.alt }) +
        '<div class="card-body">' +
          '<div class="blog-tags">' +
            '<span class="tag">Evento</span><span class="tag tag-gray">' + E(ev.categoria) + '</span>' +
            (inscrito ? '<span class="tag tag-ok">' + C().icon('check') + ' Inscrito</span>' : '') +
          '</div>' +
          '<h3>' + E(ev.titulo) + '</h3>' +
          '<p>' + E(ev.resumen) + '</p>' +
          '<ul class="blog-meta">' +
            '<li>' + C().icon('clock') + '<span>' + E(fechaEvento(ev)) + '</span></li>' +
            '<li>' + C().icon('pin') + '<span>' + E(sedeNombre(ev.sedeId)) + '</span></li>' +
          '</ul>' +
          '<div class="quota">' +
            '<div class="quota-text"><span>Cupos disponibles</span><strong>' + libres + ' de ' + ev.cuposTotal + '</strong></div>' +
            '<div class="bar"><span class="bar-fill" style="width:' + pct + '%"></span></div>' +
          '</div>' +
          boton +
        '</div>' +
      '</article>';
  }

  function blogGridHTML() {
    var out = '';
    if (tabActual === 'Todos' || tabActual === 'Investigaciones') out += D().investigaciones.map(articuloCard).join('');
    if (tabActual === 'Todos' || tabActual === 'Eventos') out += D().eventos.map(eventoCard).join('');
    return out;
  }

  function blogSection() {
    return '' +
      '<section class="section" id="blog" aria-labelledby="blog-title">' +
        '<div class="container">' +
          '<header class="section-head">' +
            '<span class="eyebrow">Blog</span>' +
            '<h2 id="blog-title">Investigaciones y eventos</h2>' +
            '<p>Artículos de nuestro equipo y actividades para aprender y cuidar juntos a tus mascotas.</p>' +
          '</header>' +
          '<div id="blog-tabs">' + tabsHTML() + '</div>' +
          '<div class="blog-grid" id="blog-grid">' + blogGridHTML() + '</div>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Lector de artículo ---------- */

  function articuloHTML(a) {
    var parrafos = a.contenido.map(function (p) { return '<p>' + E(p) + '</p>'; }).join('');
    return '' +
      '<article class="reader">' +
        C().renderImage({ src: a.imagen.src, ratio: a.imagen.ratio, alt: a.imagen.alt }) +
        '<div class="blog-tags"><span class="tag">Investigación</span><span class="tag tag-gray">' + E(a.categoria) + '</span></div>' +
        '<ul class="reader-meta">' +
          '<li>' + C().icon('clock') + '<span>' + E(fechaCorta(a.fecha)) + ' · ' + E(a.lectura) + ' de lectura</span></li>' +
          '<li>' + C().icon('paw') + '<span>Por ' + E(a.autor) + '</span></li>' +
        '</ul>' +
        '<p class="reader-lead">' + E(a.resumen) + '</p>' +
        '<div class="reader-body">' + parrafos + '</div>' +
        '<div class="reader-foot">' +
          '<a href="#servicios" class="btn btn-primary" data-reader-agendar>Agendar una consulta</a>' +
        '</div>' +
      '</article>';
  }

  function abrirArticulo(id) {
    var a = articuloPorId(id);
    if (!a) return;
    var body = C().openModal({ title: a.titulo, size: 'lg', body: articuloHTML(a) });
    body.addEventListener('click', function (e) {
      if (e.target.closest('[data-reader-agendar]')) C().closeModal();
    });
  }

  /* ---------- Inscripciones ---------- */

  function renderBlog(root) {
    root.querySelector('#blog-tabs').innerHTML = tabsHTML();
    root.querySelector('#blog-grid').innerHTML = blogGridHTML();
    C().checkBrokenImages(root.querySelector('#blog-grid'));
  }

  function inscribir(root, id) {
    var ev = eventoPorId(id);
    if (!ev || S().estaInscrito(id) || cuposDisponibles(ev) === 0) return;
    S().addInscripcion(id);
    renderBlog(root);
    C().toast('¡Inscripción confirmada en "' + ev.titulo + '"!');
  }

  function desinscribir(root, id) {
    var ev = eventoPorId(id);
    if (!ev) return;
    S().cancelarInscripcion(id);
    renderBlog(root);
    C().toast('Inscripción cancelada. El cupo fue liberado.');
  }

  /* ---------- Vista ---------- */

  VetApp.Views.historia = {
    title: 'Historia',

    render: function () {
      tabActual = 'Todos';
      return pageHead() + portadaSection() + pilaresSection() + timelineSection() + equipoSection() + blogSection();
    },

    init: function (root) {
      root.addEventListener('click', function (e) {
        var tab = e.target.closest('[data-tab]');
        if (tab) {
          tabActual = tab.getAttribute('data-tab');
          renderBlog(root);
          return;
        }
        var leer = e.target.closest('[data-leer]');
        if (leer) { abrirArticulo(leer.getAttribute('data-leer')); return; }

        var ins = e.target.closest('[data-inscribir]');
        if (ins) { inscribir(root, ins.getAttribute('data-inscribir')); return; }

        var des = e.target.closest('[data-desinscribir]');
        if (des) desinscribir(root, des.getAttribute('data-desinscribir'));
      });
    }
  };
})(window);
