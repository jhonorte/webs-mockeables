/* ==========================================================================
   views/inicio.js - Módulo 1: Inicio
   ========================================================================== */
(function (global) {
  'use strict';

  var VetApp = global.VetApp = global.VetApp || {};
  VetApp.Views = VetApp.Views || {};

  var C = function () { return VetApp.Components; };
  var D = function () { return VetApp.MockData; };

  /* ---------- Secciones ---------- */

  function hero() {
    var h = D().hero;
    var stats = h.indicadores.map(function (i) {
      return '<li class="stat"><strong>' + C().escapeHTML(i.valor) + '</strong><span>' + C().escapeHTML(i.etiqueta) + '</span></li>';
    }).join('');

    return '' +
      '<section class="hero" aria-labelledby="hero-title">' +
        '<div class="container hero-grid">' +
          '<div class="hero-copy">' +
            '<span class="eyebrow">' + C().icon('paw') + ' Clínica veterinaria</span>' +
            '<h1 id="hero-title">Bienvenido a <span class="hl">VeterinariaDolores</span></h1>' +
            '<p class="lead">' + C().escapeHTML(h.subtitulo) + '</p>' +
            '<div class="hero-ctas">' +
              '<a href="#servicios" class="btn btn-primary btn-lg">Agendar cita</a>' +
              '<a href="#servicios" class="btn btn-outline btn-lg">Conocer servicios</a>' +
            '</div>' +
            '<ul class="stats">' + stats + '</ul>' +
          '</div>' +
          '<div class="hero-media">' +
            C().renderImage({ src: h.imagen.src, ratio: h.imagen.ratio, alt: h.imagen.alt, cls: 'img-hero' }) +
            '<div class="hero-chip">' + C().icon('heart') + '<span>Cuidado con cariño</span></div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* Determina si la sede abre hoy según su calendario mock */
  function estadoSede(sede) {
    var abre = sede.dias.indexOf(new Date().getDay()) !== -1;
    return abre
      ? '<span class="status status-open"><i></i>Abierto hoy</span>'
      : '<span class="status status-closed"><i></i>Cerrado hoy</span>';
  }

  function locales() {
    var cards = D().locales.map(function (s) {
      return '' +
        '<article class="card card-local">' +
          C().renderImage({ src: s.imagen.src, ratio: s.imagen.ratio, alt: s.imagen.alt }) +
          '<div class="card-body">' +
            '<div class="card-row">' +
              '<h3>' + C().escapeHTML(s.nombre) + '</h3>' +
              estadoSede(s) +
            '</div>' +
            '<ul class="info-list">' +
              '<li>' + C().icon('pin') + '<span>' + C().escapeHTML(s.direccion) + '</span></li>' +
              '<li>' + C().icon('clock') + '<span>' + C().escapeHTML(s.horarioTexto) + '</span></li>' +
              '<li>' + C().icon('phone') + '<span>' + C().escapeHTML(s.telefono) + '</span></li>' +
            '</ul>' +
            '<button type="button" class="btn btn-primary btn-block" data-action="agendar-sede" data-sede="' + C().escapeHTML(s.id) + '">Agendar en esta sede</button>' +
          '</div>' +
        '</article>';
    }).join('');

    return '' +
      '<section class="section" id="locales" aria-labelledby="locales-title">' +
        '<div class="container">' +
          sectionHead('Nuestras sedes', 'locales-title', 'Encuentra la sede más cercana a ti', 'Tres locales equipados para atender a tu mascota con comodidad.') +
          '<div class="grid grid-3">' + cards + '</div>' +
        '</div>' +
      '</section>';
  }

  function servicios() {
    var cards = D().serviciosResumen.map(function (s) {
      return '' +
        '<article class="card card-service">' +
          '<span class="service-icon">' + C().icon(s.icono) + '</span>' +
          '<span class="tag">' + C().escapeHTML(s.categoria) + '</span>' +
          '<h3>' + C().escapeHTML(s.nombre) + '</h3>' +
          '<p>' + C().escapeHTML(s.descripcion) + '</p>' +
        '</article>';
    }).join('');

    return '' +
      '<section class="section section-alt" aria-labelledby="servicios-title">' +
        '<div class="container">' +
          sectionHead('Servicios', 'servicios-title', 'Todo lo que tu mascota necesita', 'Un resumen de nuestras atenciones más solicitadas.') +
          '<div class="grid grid-3">' + cards + '</div>' +
          '<div class="section-cta">' +
            '<a href="#servicios" class="btn btn-outline">Ver todos los servicios ' + C().icon('arrow') + '</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function nosotros() {
    var n = D().nosotrosResumen;
    var parrafos = n.parrafos.map(function (p) { return '<p>' + C().escapeHTML(p) + '</p>'; }).join('');
    var puntos = n.puntos.map(function (p) {
      return '<li>' + C().icon('check') + '<span>' + C().escapeHTML(p) + '</span></li>';
    }).join('');

    return '' +
      '<section class="section" aria-labelledby="nosotros-title">' +
        '<div class="container split">' +
          '<div class="split-media">' +
            C().renderImage({ src: n.imagen.src, ratio: n.imagen.ratio, alt: n.imagen.alt }) +
          '</div>' +
          '<div class="split-copy">' +
            '<span class="eyebrow">Nosotros</span>' +
            '<h2 id="nosotros-title">' + C().escapeHTML(n.titulo) + '</h2>' +
            parrafos +
            '<ul class="check-list">' + puntos + '</ul>' +
            '<a href="#historia" class="btn btn-primary">Leer nuestra historia completa</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function contacto() {
    var c = D().contacto;
    var opcionesSede = '<option value="">Sin preferencia</option>' + D().locales.map(function (s) {
      return '<option value="' + C().escapeHTML(s.id) + '">' + C().escapeHTML(s.nombre) + '</option>';
    }).join('');
    var redes = c.redes.map(function (r) {
      return '<span class="pill">' + C().escapeHTML(r) + '</span>';
    }).join('');

    return '' +
      '<section class="section section-alt" id="contacto" aria-labelledby="contacto-title">' +
        '<div class="container">' +
          sectionHead('Contacto', 'contacto-title', 'Estamos para ayudarte', 'Escríbenos o llámanos y resolvemos tus dudas.') +
          '<div class="contact-grid">' +
            '<div class="contact-info card">' +
              '<ul class="info-list info-list-lg">' +
                '<li>' + C().icon('phone') + '<div><small>Teléfono central</small><strong>' + C().escapeHTML(c.telefono) + '</strong></div></li>' +
                '<li>' + C().icon('chat') + '<div><small>WhatsApp</small><strong>' + C().escapeHTML(c.whatsapp) + '</strong></div></li>' +
                '<li>' + C().icon('mail') + '<div><small>Correo</small><strong>' + C().escapeHTML(c.correo) + '</strong></div></li>' +
                '<li>' + C().icon('clock') + '<div><small>Horario general</small><strong>' + C().escapeHTML(c.horario) + '</strong></div></li>' +
              '</ul>' +
              '<div class="social"><small>Síguenos</small><div class="pills">' + redes + '</div></div>' +
            '</div>' +
            '<div class="contact-form card" id="contact-card">' +
              '<form id="contact-form" novalidate>' +
                field('cf-nombre', 'Nombre completo', '<input type="text" id="cf-nombre" name="nombre" autocomplete="name" placeholder="Tu nombre">') +
                field('cf-contacto', 'Correo o teléfono', '<input type="text" id="cf-contacto" name="contacto" autocomplete="email" placeholder="correo@ejemplo.com o 999 000 111">') +
                field('cf-sede', 'Sede de interés', '<select id="cf-sede" name="sede">' + opcionesSede + '</select>') +
                field('cf-mensaje', 'Mensaje', '<textarea id="cf-mensaje" name="mensaje" rows="4" placeholder="Cuéntanos cómo podemos ayudarte"></textarea>') +
                '<button type="submit" class="btn btn-primary btn-block">Enviar mensaje</button>' +
              '</form>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Helpers de plantilla ---------- */

  function sectionHead(eyebrow, id, title, subtitle) {
    return '' +
      '<header class="section-head">' +
        '<span class="eyebrow">' + C().escapeHTML(eyebrow) + '</span>' +
        '<h2 id="' + id + '">' + C().escapeHTML(title) + '</h2>' +
        '<p>' + C().escapeHTML(subtitle) + '</p>' +
      '</header>';
  }

  function field(id, label, control) {
    return '' +
      '<div class="field" data-field="' + id + '">' +
        '<label for="' + id + '">' + label + '</label>' +
        control +
        '<small class="field-error" role="alert"></small>' +
      '</div>';
  }

  /* ---------- Formulario de contacto ---------- */

  function setError(form, id, message) {
    var wrap = form.querySelector('[data-field="' + id + '"]');
    wrap.classList.toggle('has-error', !!message);
    wrap.querySelector('.field-error').textContent = message || '';
  }

  function validarContacto(valor) {
    var esCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    var digitos = valor.replace(/\D/g, '');
    var esTelefono = /^[\d\s()+\-]+$/.test(valor) && digitos.length >= 7;
    return esCorreo || esTelefono;
  }

  function bindContactForm(root) {
    var form = root.querySelector('#contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      var contacto = form.contacto.value.trim();
      var mensaje = form.mensaje.value.trim();
      var ok = true;

      setError(form, 'cf-nombre', nombre.length < 3 ? 'Ingresa tu nombre completo.' : '');
      if (nombre.length < 3) ok = false;

      var contactoValido = validarContacto(contacto);
      setError(form, 'cf-contacto', contactoValido ? '' : 'Ingresa un correo o teléfono válido.');
      if (!contactoValido) ok = false;

      setError(form, 'cf-mensaje', mensaje.length < 10 ? 'Escribe un mensaje de al menos 10 caracteres.' : '');
      if (mensaje.length < 10) ok = false;

      if (!ok) {
        C().toast('Revisa los campos marcados.', 'error');
        return;
      }

      VetApp.State.addContacto({ nombre: nombre, contacto: contacto, sede: form.sede.value, mensaje: mensaje });

      var card = root.querySelector('#contact-card');
      card.innerHTML = '' +
        '<div class="success-panel">' +
          '<span class="success-icon">' + C().icon('check') + '</span>' +
          '<h3>¡Mensaje enviado!</h3>' +
          '<p>Gracias, ' + C().escapeHTML(nombre.split(' ')[0]) + '. Nuestro equipo te responderá muy pronto.</p>' +
          '<button type="button" class="btn btn-outline" data-action="nuevo-mensaje">Enviar otro mensaje</button>' +
        '</div>';
      C().toast('Mensaje enviado correctamente.');
    });

    /* Limpia el error al escribir */
    form.addEventListener('input', function (e) {
      var wrap = e.target.closest('.field');
      if (wrap) wrap.classList.remove('has-error');
    });
  }

  /* ---------- Vista ---------- */

  VetApp.Views.inicio = {
    title: 'Inicio',

    render: function () {
      return hero() + locales() + servicios() + nosotros() + contacto();
    },

    init: function (root) {
      bindContactForm(root);

      root.addEventListener('click', function (e) {
        var btnSede = e.target.closest('[data-action="agendar-sede"]');
        if (btnSede) {
          VetApp.State.setPreselect({ sede: btnSede.getAttribute('data-sede') });
          global.location.hash = '#servicios';
          return;
        }
        if (e.target.closest('[data-action="nuevo-mensaje"]')) {
          /* Re-renderiza la vista para restaurar el formulario */
          VetApp.Router.refresh();
        }
      });
    }
  };
})(window);
