/* ==========================================================================
   components.js - Utilidades de UI: imágenes con placeholder, íconos,
   toasts y modales
   ========================================================================== */
(function (global) {
  'use strict';

  var VetApp = global.VetApp = global.VetApp || {};
  var doc = global.document;

  /* ---------- Utilidades ---------- */
  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------- Íconos SVG (trazo) ---------- */
  var ICON_PATHS = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22 6 12 13 2 6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    paw: '<circle cx="5.5" cy="11" r="2"/><circle cx="9.5" cy="6.5" r="2"/><circle cx="14.5" cy="6.5" r="2"/><circle cx="18.5" cy="11" r="2"/><path d="M12 12.5c-3 0-5.5 3-5.5 5.2 0 1.7 1.5 2.3 3 2.3 1 0 1.6-.4 2.5-.4s1.5.4 2.5.4c1.5 0 3-.6 3-2.3 0-2.2-2.5-5.2-5.5-5.2z"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    expand: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    'chevron-left': '<polyline points="15 18 9 12 15 6"/>',
    'chevron-right': '<polyline points="9 18 15 12 9 6"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>'
  };

  /* Estrellas de calificación (rating 0-5, admite decimales redondeados a la media) */
  function stars(rating, cls) {
    var out = '';
    for (var i = 1; i <= 5; i++) {
      var on = rating >= i - 0.25;
      out += '<svg class="star ' + (on ? 'star-on' : 'star-off') + '" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    }
    return '<span class="stars ' + (cls || '') + '" role="img" aria-label="' + rating + ' de 5 estrellas">' + out + '</span>';
  }

  function icon(name, cls) {
    var path = ICON_PATHS[name] || ICON_PATHS.paw;
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }

  /* ---------- Imágenes con fallback a placeholder ---------- */
  /* opts: { src, ratio: '16:10', alt, cls } */
  function renderImage(opts) {
    var ratio = (opts.ratio || '4:3').split(':');
    var cssRatio = ratio[0] + ' / ' + ratio[1];
    var fileName = String(opts.src || '').split('/').pop();
    return '' +
      '<div class="img-box ' + escapeHTML(opts.cls || '') + '" style="aspect-ratio:' + cssRatio + '">' +
        '<img src="' + escapeHTML(opts.src) + '" alt="' + escapeHTML(opts.alt || '') + '" loading="lazy" data-fallback="image">' +
        '<div class="img-placeholder" aria-hidden="true">' +
          icon('paw', 'img-placeholder-icon') +
          '<span class="img-placeholder-name">' + escapeHTML(fileName) + '</span>' +
          '<span class="img-placeholder-ratio">Proporción ' + escapeHTML(opts.ratio || '4:3') + '</span>' +
        '</div>' +
      '</div>';
  }

  /* El evento "error" no burbujea: se captura en fase de captura */
  doc.addEventListener('error', function (e) {
    var el = e.target;
    if (!el || el.tagName !== 'IMG') return;
    var type = el.getAttribute('data-fallback');
    if (type === 'image') {
      el.parentNode.classList.add('is-missing');
    } else if (type === 'logo') {
      el.parentNode.classList.add('logo-missing');
    }
  }, true);

  /* Imágenes ya fallidas antes de registrar el listener (caché/carga rápida) */
  function checkBrokenImages(root) {
    (root || doc).querySelectorAll('img[data-fallback]').forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) {
        var type = img.getAttribute('data-fallback');
        img.parentNode.classList.add(type === 'logo' ? 'logo-missing' : 'is-missing');
      }
    });
  }

  /* ---------- Toasts ---------- */
  function toast(message, type) {
    var root = doc.getElementById('toast-root');
    if (!root) return;
    var el = doc.createElement('div');
    el.className = 'toast toast-' + (type || 'success');
    el.innerHTML = icon(type === 'error' ? 'close' : 'check') + '<span>' + escapeHTML(message) + '</span>';
    root.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('show'); });
    setTimeout(function () {
      el.classList.remove('show');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
    }, 3500);
  }

  /* ---------- Modales ---------- */
  var activeModal = null;

  /* opts: { title, body (HTML), size: 'md'|'lg', onClose } */
  function openModal(opts) {
    closeModal();
    var root = doc.getElementById('modal-root');
    var overlay = doc.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = '' +
      '<div class="modal modal-' + (opts.size || 'md') + '" role="dialog" aria-modal="true" aria-label="' + escapeHTML(opts.ariaLabel || opts.title || 'Ventana') + '">' +
        '<button type="button" class="modal-close" aria-label="Cerrar">' + icon('close') + '</button>' +
        (opts.title ? '<h2 class="modal-title">' + escapeHTML(opts.title) + '</h2>' : '') +
        '<div class="modal-body">' + (opts.body || '') + '</div>' +
      '</div>';
    root.appendChild(overlay);
    doc.body.classList.add('modal-open');
    requestAnimationFrame(function () { overlay.classList.add('show'); });

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.closest('.modal-close')) closeModal();
    });

    activeModal = { el: overlay, onClose: opts.onClose };
    checkBrokenImages(overlay);
    return overlay.querySelector('.modal-body');
  }

  function closeModal() {
    if (!activeModal) return;
    var modal = activeModal;
    activeModal = null;
    modal.el.classList.remove('show');
    doc.body.classList.remove('modal-open');
    setTimeout(function () { if (modal.el.parentNode) modal.el.parentNode.removeChild(modal.el); }, 200);
    if (typeof modal.onClose === 'function') modal.onClose();
  }

  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  VetApp.Components = {
    escapeHTML: escapeHTML,
    icon: icon,
    stars: stars,
    renderImage: renderImage,
    checkBrokenImages: checkBrokenImages,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal
  };
})(window);
