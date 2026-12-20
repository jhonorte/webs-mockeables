/* ==========================================================================
   views/galeria.js - Módulo 2: Galería y Testimonios
   ========================================================================== */
(function (global) {
  'use strict';

  var VetApp = global.VetApp = global.VetApp || {};
  VetApp.Views = VetApp.Views || {};

  var C = function () { return VetApp.Components; };
  var D = function () { return VetApp.MockData; };
  var E = function (v) { return C().escapeHTML(v); };

  var MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  /* Estado de la vista (se reinicia al volver a montarla) */
  var filtroActual = 'Todos';
  var ultimoTestimonioId = null;
  var lightboxKeyHandler = null;

  /* ---------- Helpers ---------- */

  function formatFecha(iso) {
    var p = String(iso || '').split('-');
    if (p.length !== 3) return '';
    return parseInt(p[2], 10) + ' ' + MESES[parseInt(p[1], 10) - 1] + ' ' + p[0];
  }

  function iniciales(nombre) {
    var partes = String(nombre).trim().split(/\s+/).slice(0, 2);
    return partes.map(function (p) { return p.charAt(0).toUpperCase(); }).join('');
  }

  function categoriaSlug(cat) {
    return cat.toLowerCase().replace(/\s+/g, '-');
  }

  function galeriaFiltrada() {
    return D().galeria.filter(function (g) {
      return filtroActual === 'Todos' || g.categoria === filtroActual;
    });
  }

  /* Los testimonios del usuario aparecen primero, luego los iniciales */
  function todosTestimonios() {
    return VetApp.State.getTestimonios().reverse().concat(D().testimonios);
  }

  /* ---------- Cabecera ---------- */

  function pageHead() {
    return '' +
      '<section class="page-head">' +
        '<div class="container">' +
          '<span class="eyebrow">' + C().icon('paw') + ' Galería y Testimonios</span>' +
          '<h1>Mascotas felices, familias tranquilas</h1>' +
          '<p>Conoce cómo cuidamos a nuestros pacientes y lo que opinan quienes confían en VeterinariaDolores.</p>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Galería ---------- */

  function filtrosHTML() {
    var items = D().galeria;
    var botones = ['Todos'].concat(D().galeriaCategorias).map(function (cat) {
      var total = cat === 'Todos' ? items.length : items.filter(function (g) { return g.categoria === cat; }).length;
      var activo = cat === filtroActual;
      return '<button type="button" class="chip' + (activo ? ' active' : '') + '" data-filtro="' + E(cat) + '" aria-pressed="' + activo + '">' +
        E(cat) + ' <span class="chip-count">' + total + '</span></button>';
    }).join('');
    return '<div class="chips" role="group" aria-label="Filtrar galería por categoría">' + botones + '</div>';
  }

  function gridHTML() {
    var lista = galeriaFiltrada();
    if (!lista.length) {
      return '<p class="empty-note">No hay fotos en esta categoría todavía.</p>';
    }
    return lista.map(function (g, i) {
      return '' +
        '<button type="button" class="gallery-card" data-index="' + i + '" aria-label="Ampliar foto: ' + E(g.titulo) + '">' +
          '<span class="gallery-media">' +
            C().renderImage({ src: g.imagen.src, ratio: g.imagen.ratio, alt: g.imagen.alt }) +
            '<span class="gallery-zoom">' + C().icon('expand') + '<span>Ver foto</span></span>' +
          '</span>' +
          '<span class="gallery-caption">' +
            '<span class="tag cat-' + categoriaSlug(g.categoria) + '">' + E(g.categoria) + '</span>' +
            '<strong>' + E(g.titulo) + '</strong>' +
            '<small>' + C().icon('paw') + ' ' + E(g.mascota) + '</small>' +
          '</span>' +
        '</button>';
    }).join('');
  }

  function galeriaSection() {
    return '' +
      '<section class="section" aria-labelledby="galeria-title">' +
        '<div class="container">' +
          '<header class="section-head">' +
            '<span class="eyebrow">Galería</span>' +
            '<h2 id="galeria-title">Mascotas en cuidado veterinario</h2>' +
            '<p>Momentos reales de consultas, vacunación, estética y recuperación en nuestras sedes.</p>' +
          '</header>' +
          '<div id="galeria-filtros">' + filtrosHTML() + '</div>' +
          '<div class="gallery-grid" id="galeria-grid">' + gridHTML() + '</div>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Lightbox ---------- */

  function lightboxHTML(lista, idx) {
    var g = lista[idx];
    var multiple = lista.length > 1;
    return '' +
      '<div class="lightbox">' +
        '<div class="lightbox-media">' +
          C().renderImage({ src: g.imagen.src, ratio: g.imagen.ratio, alt: g.imagen.alt }) +
        '</div>' +
        '<div class="lightbox-info">' +
          '<span class="tag cat-' + categoriaSlug(g.categoria) + '">' + E(g.categoria) + '</span>' +
          '<h2>' + E(g.titulo) + '</h2>' +
          '<p class="lightbox-pet">' + C().icon('paw') + ' Paciente: <strong>' + E(g.mascota) + '</strong></p>' +
          '<p>' + E(g.descripcion) + '</p>' +
          '<div class="lightbox-nav">' +
            '<button type="button" class="btn btn-outline btn-sm" data-lb="prev"' + (multiple ? '' : ' disabled') + '>' + C().icon('chevron-left') + ' Anterior</button>' +
            '<span class="lightbox-count">' + (idx + 1) + ' / ' + lista.length + '</span>' +
            '<button type="button" class="btn btn-outline btn-sm" data-lb="next"' + (multiple ? '' : ' disabled') + '>Siguiente ' + C().icon('chevron-right') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function stopLightboxKeys() {
    if (lightboxKeyHandler) {
      global.document.removeEventListener('keydown', lightboxKeyHandler);
      lightboxKeyHandler = null;
    }
  }

  function openLightbox(startIndex) {
    var lista = galeriaFiltrada();
    var idx = startIndex;

    var body = C().openModal({
      size: 'lg',
      ariaLabel: 'Foto ampliada de la galería',
      body: lightboxHTML(lista, idx),
      onClose: stopLightboxKeys
    });

    function go(step) {
      if (lista.length < 2) return;
      idx = (idx + step + lista.length) % lista.length;
      body.innerHTML = lightboxHTML(lista, idx);
      C().checkBrokenImages(body);
    }

    body.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-lb]');
      if (!btn || btn.disabled) return;
      go(btn.getAttribute('data-lb') === 'next' ? 1 : -1);
    });

    stopLightboxKeys();
    lightboxKeyHandler = function (e) {
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    global.document.addEventListener('keydown', lightboxKeyHandler);
  }

  /* ---------- Testimonios ---------- */

  function resumenHTML(lista) {
    var total = lista.length;
    var suma = lista.reduce(function (acc, t) { return acc + t.rating; }, 0);
    var promedio = total ? suma / total : 0;

    var barras = [5, 4, 3, 2, 1].map(function (n) {
      var cant = lista.filter(function (t) { return t.rating === n; }).length;
      var pct = total ? Math.round((cant / total) * 100) : 0;
      return '' +
        '<li>' +
          '<span class="bar-label">' + n + ' <span class="bar-star">★</span></span>' +
          '<span class="bar"><span class="bar-fill" style="width:' + pct + '%"></span></span>' +
          '<span class="bar-pct">' + pct + '%</span>' +
        '</li>';
    }).join('');

    return '' +
      '<div class="rating-summary card">' +
        '<div class="rating-score">' +
          '<strong>' + promedio.toFixed(1).replace('.', ',') + '</strong>' +
          C().stars(promedio, 'stars-lg') +
          '<small>' + total + (total === 1 ? ' reseña' : ' reseñas') + '</small>' +
        '</div>' +
        '<ul class="rating-bars" aria-label="Distribución de calificaciones">' + barras + '</ul>' +
        '<div class="rating-cta">' +
          '<p>¿Tu mascota fue atendida en VeterinariaDolores?</p>' +
          '<button type="button" class="btn btn-primary" data-action="compartir">' + C().icon('plus') + ' Compartir mi experiencia</button>' +
        '</div>' +
      '</div>';
  }

  function testimonioCard(t) {
    var esNuevo = t.id === ultimoTestimonioId;
    return '' +
      '<article class="card testimonial' + (esNuevo ? ' is-new' : '') + '">' +
        '<header class="testimonial-head">' +
          '<span class="avatar" aria-hidden="true">' + E(iniciales(t.nombre)) + '</span>' +
          '<div>' +
            '<strong>' + E(t.nombre) + '</strong>' +
            '<small>' + E(t.mascota) + (t.especie ? ' · ' + E(t.especie) : '') + '</small>' +
          '</div>' +
          (esNuevo ? '<span class="tag">Nuevo</span>' : '') +
        '</header>' +
        '<div class="testimonial-meta">' + C().stars(t.rating) + '<time>' + E(formatFecha(t.fecha)) + '</time></div>' +
        '<p>“' + E(t.comentario) + '”</p>' +
      '</article>';
  }

  function testimoniosInner() {
    var lista = todosTestimonios();
    return resumenHTML(lista) + '<div class="testimonial-grid">' + lista.map(testimonioCard).join('') + '</div>';
  }

  function testimoniosSection() {
    return '' +
      '<section class="section section-alt" id="testimonios" aria-labelledby="testimonios-title">' +
        '<div class="container">' +
          '<header class="section-head">' +
            '<span class="eyebrow">Testimonios</span>' +
            '<h2 id="testimonios-title">Experiencias de nuestros clientes</h2>' +
            '<p>Opiniones reales de familias que nos confían el cuidado de sus mascotas.</p>' +
          '</header>' +
          '<div id="testimonios-wrap">' + testimoniosInner() + '</div>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Formulario "Compartir mi experiencia" ---------- */

  function formularioHTML() {
    var radios = [5, 4, 3, 2, 1].map(function (n) {
      return '' +
        '<input type="radio" name="rating" id="rt-' + n + '" value="' + n + '">' +
        '<label for="rt-' + n + '" title="' + n + (n === 1 ? ' estrella' : ' estrellas') + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' +
          '<span class="sr-only">' + n + ' estrellas</span>' +
        '</label>';
    }).join('');

    return '' +
      '<form id="testimonio-form" novalidate>' +
        '<div class="form-row">' +
          fieldHTML('tf-nombre', 'Tu nombre', '<input type="text" id="tf-nombre" name="nombre" maxlength="60" autocomplete="name" placeholder="Ej. María Torres">') +
          fieldHTML('tf-mascota', 'Nombre y especie de tu mascota', '<input type="text" id="tf-mascota" name="mascota" maxlength="50" placeholder="Ej. Rocky, perro">') +
        '</div>' +
        '<div class="field" data-field="tf-rating">' +
          '<span class="field-label" id="rating-label">Tu calificación</span>' +
          '<div class="rating-input" role="radiogroup" aria-labelledby="rating-label">' + radios + '</div>' +
          '<small class="field-error" role="alert"></small>' +
        '</div>' +
        fieldHTML('tf-comentario', 'Tu experiencia', '<textarea id="tf-comentario" name="comentario" rows="4" maxlength="400" placeholder="Cuéntanos cómo fue la atención"></textarea>') +
        '<button type="submit" class="btn btn-primary btn-block">Publicar mi experiencia</button>' +
      '</form>';
  }

  function fieldHTML(id, label, control) {
    return '' +
      '<div class="field" data-field="' + id + '">' +
        '<label for="' + id + '">' + label + '</label>' +
        control +
        '<small class="field-error" role="alert"></small>' +
      '</div>';
  }

  function setError(form, id, msg) {
    var wrap = form.querySelector('[data-field="' + id + '"]');
    wrap.classList.toggle('has-error', !!msg);
    wrap.querySelector('.field-error').textContent = msg || '';
  }

  function abrirFormulario(root) {
    var body = C().openModal({ title: 'Compartir mi experiencia', body: formularioHTML() });
    var form = body.querySelector('#testimonio-form');

    form.addEventListener('input', function (e) {
      var wrap = e.target.closest('.field');
      if (wrap) wrap.classList.remove('has-error');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      var mascotaRaw = form.mascota.value.trim();
      var comentario = form.comentario.value.trim();
      var checked = form.querySelector('input[name="rating"]:checked');
      var ok = true;

      if (nombre.length < 3) { setError(form, 'tf-nombre', 'Ingresa tu nombre.'); ok = false; }
      if (mascotaRaw.length < 2) { setError(form, 'tf-mascota', 'Ingresa el nombre de tu mascota.'); ok = false; }
      if (!checked) { setError(form, 'tf-rating', 'Selecciona una calificación.'); ok = false; }
      if (comentario.length < 15) { setError(form, 'tf-comentario', 'Cuéntanos un poco más (mínimo 15 caracteres).'); ok = false; }

      if (!ok) {
        C().toast('Revisa los campos marcados.', 'error');
        return;
      }

      /* "Rocky, perro" -> mascota: Rocky, especie: perro */
      var partes = mascotaRaw.split(',');
      var nuevo = VetApp.State.addTestimonio({
        nombre: nombre,
        mascota: partes[0].trim(),
        especie: partes.slice(1).join(',').trim(),
        rating: parseInt(checked.value, 10),
        comentario: comentario
      });
      ultimoTestimonioId = nuevo.id;

      C().closeModal();
      root.querySelector('#testimonios-wrap').innerHTML = testimoniosInner();
      C().toast('¡Gracias por compartir tu experiencia!');

      var card = root.querySelector('.testimonial.is-new');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- Vista ---------- */

  VetApp.Views.galeria = {
    title: 'Galería y Testimonios',

    render: function () {
      filtroActual = 'Todos';
      ultimoTestimonioId = null;
      return pageHead() + galeriaSection() + testimoniosSection();
    },

    init: function (root) {
      root.addEventListener('click', function (e) {
        var chip = e.target.closest('[data-filtro]');
        if (chip) {
          filtroActual = chip.getAttribute('data-filtro');
          root.querySelector('#galeria-filtros').innerHTML = filtrosHTML();
          root.querySelector('#galeria-grid').innerHTML = gridHTML();
          C().checkBrokenImages(root);
          return;
        }

        var card = e.target.closest('.gallery-card');
        if (card) {
          openLightbox(parseInt(card.getAttribute('data-index'), 10));
          return;
        }

        if (e.target.closest('[data-action="compartir"]')) {
          abrirFormulario(root);
        }
      });
    }
  };
})(window);
