/* ==========================================================================
   views/servicios.js - Módulo 3: Servicios y Agendamiento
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

  /* Estado de la vista (se reinicia en cada render) */
  var filtroActual = 'Todos';
  var sel = { sede: '', servicio: '', fecha: '', hora: '' };

  /* ---------- Helpers de datos ---------- */

  function sedeById(id) {
    return D().locales.filter(function (s) { return s.id === id; })[0] || null;
  }

  function servicioById(id) {
    return D().servicios.filter(function (s) { return s.id === id; })[0] || null;
  }

  function precio(s) {
    return 'S/ ' + s.precioMin + ' - S/ ' + s.precioMax;
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function isoLocal(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function parseISO(iso) {
    var p = iso.split('-');
    return new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
  }

  function fechaLarga(iso) {
    var d = parseISO(iso);
    return DIAS[d.getDay()] + ' ' + d.getDate() + ' ' + MESES[d.getMonth()] + ' ' + d.getFullYear();
  }

  /* Ocupación base simulada y determinista por sede/fecha/hora */
  function ocupadoBase(sedeId, fecha, hora) {
    var key = sedeId + '|' + fecha + '|' + hora;
    var h = 7;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    return h % 3 === 0;
  }

  function ocupadoPorUsuario(sedeId, fecha, hora) {
    return S().getCitasActivas().some(function (c) {
      return c.sedeId === sedeId && c.fecha === fecha && c.hora === hora;
    });
  }

  /* Devuelve los bloques con su estado: libre | ocupado | pasado */
  function bloques(sedeId, fecha) {
    var lista = D().agenda.bloques[sedeId] || [];
    var ahora = new Date();
    var esHoy = fecha === isoLocal(ahora);
    var minutosAhora = ahora.getHours() * 60 + ahora.getMinutes();

    return lista.map(function (hora) {
      var partes = hora.split(':');
      var minutos = parseInt(partes[0], 10) * 60 + parseInt(partes[1], 10);
      var estado = 'libre';
      if (esHoy && minutos <= minutosAhora) estado = 'pasado';
      else if (ocupadoBase(sedeId, fecha, hora) || ocupadoPorUsuario(sedeId, fecha, hora)) estado = 'ocupado';
      return { hora: hora, estado: estado };
    });
  }

  /* Próximos días en que la sede atiende y aún quedan bloques */
  function fechasDisponibles(sedeId) {
    var sede = sedeById(sedeId);
    if (!sede) return [];
    var out = [];
    var base = new Date();
    for (var i = 0; i < D().agenda.diasVisibles; i++) {
      var d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      if (sede.dias.indexOf(d.getDay()) === -1) continue;
      var iso = isoLocal(d);
      var hayLibres = bloques(sedeId, iso).some(function (b) { return b.estado !== 'pasado'; });
      if (hayLibres) out.push({ iso: iso, dia: DIAS[d.getDay()], num: d.getDate(), mes: MESES[d.getMonth()], hoy: i === 0 });
    }
    return out;
  }

  function generarCodigo() {
    var existentes = S().getCitas().map(function (c) { return c.codigo; });
    var codigo;
    do { codigo = 'VD-' + (1000 + Math.floor(Math.random() * 9000)); }
    while (existentes.indexOf(codigo) !== -1);
    return codigo;
  }

  /* ---------- Plantillas: cabecera y catálogo ---------- */

  function pageHead() {
    return '' +
      '<section class="page-head">' +
        '<div class="container">' +
          '<span class="eyebrow">' + C().icon('paw') + ' Servicios</span>' +
          '<h1>Cuidado completo para tu mascota</h1>' +
          '<p>Explora nuestros servicios, conoce qué incluye cada uno y agenda tu cita en minutos.</p>' +
        '</div>' +
      '</section>';
  }

  function filtrosHTML() {
    var todos = D().servicios;
    var botones = ['Todos'].concat(D().serviciosCategorias).map(function (cat) {
      var total = cat === 'Todos' ? todos.length : todos.filter(function (s) { return s.categoria === cat; }).length;
      var activo = cat === filtroActual;
      return '<button type="button" class="chip' + (activo ? ' active' : '') + '" data-cat="' + E(cat) + '" aria-pressed="' + activo + '">' +
        E(cat) + ' <span class="chip-count">' + total + '</span></button>';
    }).join('');
    return '<div class="chips" role="group" aria-label="Filtrar servicios por tipo de atención">' + botones + '</div>';
  }

  function tarjetasHTML() {
    return D().servicios
      .filter(function (s) { return filtroActual === 'Todos' || s.categoria === filtroActual; })
      .map(function (s) {
        return '' +
          '<button type="button" class="service-float" data-servicio="' + E(s.id) + '" aria-label="Ver detalle de ' + E(s.nombre) + '">' +
            '<span class="service-float-top">' +
              '<span class="service-icon">' + C().icon(s.icono) + '</span>' +
              '<span class="tag">' + E(s.categoria) + '</span>' +
            '</span>' +
            '<strong class="service-float-title">' + E(s.nombre) + '</strong>' +
            '<span class="service-float-text">' + E(s.resumen) + '</span>' +
            '<span class="service-float-meta">' +
              '<span>' + C().icon('clock') + E(s.duracion) + '</span>' +
              '<span class="price">' + E(precio(s)) + '</span>' +
            '</span>' +
            '<span class="service-float-link">Ver detalle ' + C().icon('arrow') + '</span>' +
          '</button>';
      }).join('');
  }

  function catalogoSection() {
    return '' +
      '<section class="section" aria-labelledby="catalogo-title">' +
        '<div class="container">' +
          '<header class="section-head">' +
            '<span class="eyebrow">Catálogo</span>' +
            '<h2 id="catalogo-title">Servicios veterinarios</h2>' +
            '<p>Selecciona un servicio para ver qué incluye, las recomendaciones previas y dónde se ofrece.</p>' +
          '</header>' +
          '<div id="srv-filtros">' + filtrosHTML() + '</div>' +
          '<div class="service-grid" id="srv-grid">' + tarjetasHTML() + '</div>' +
          '<p class="price-note">* Precios referenciales. El costo final se confirma en la consulta.</p>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Plantillas: agendamiento ---------- */

  function fieldHTML(id, label, control) {
    return '' +
      '<div class="field" data-field="' + id + '">' +
        '<label for="' + id + '">' + label + '</label>' +
        control +
        '<small class="field-error" role="alert"></small>' +
      '</div>';
  }

  function stepHead(n, title, text) {
    return '' +
      '<header class="step-head">' +
        '<span class="step-num">' + n + '</span>' +
        '<div><h3>' + title + '</h3><p>' + text + '</p></div>' +
      '</header>';
  }

  function agendarSection() {
    var sedes = '<option value="">Selecciona una sede</option>' + D().locales.map(function (s) {
      return '<option value="' + E(s.id) + '">' + E(s.nombre) + ' · ' + E(s.direccion) + '</option>';
    }).join('');
    var especies = '<option value="">Selecciona</option>' + D().especies.map(function (e) {
      return '<option value="' + E(e) + '">' + E(e) + '</option>';
    }).join('');

    return '' +
      '<section class="section section-alt" id="agendar" aria-labelledby="agendar-title">' +
        '<div class="container">' +
          '<header class="section-head">' +
            '<span class="eyebrow">Agenda tu cita</span>' +
            '<h2 id="agendar-title">Reserva en cuatro pasos</h2>' +
            '<p>Elige sede, servicio y horario, cuéntanos de tu mascota y recibe tu código de reserva.</p>' +
          '</header>' +
          '<div class="booking-grid">' +
            '<form id="booking-form" class="booking-form" novalidate>' +

              '<div class="booking-step card">' +
                stepHead(1, 'Sede y servicio', 'Dónde y qué atención necesitas.') +
                '<div class="form-row">' +
                  fieldHTML('bk-sede', 'Sede', '<select id="bk-sede" name="sede">' + sedes + '</select>') +
                  fieldHTML('bk-servicio', 'Servicio veterinario', '<select id="bk-servicio" name="servicio"></select>') +
                '</div>' +
              '</div>' +

              '<div class="booking-step card">' +
                stepHead(2, 'Fecha y horario', 'Los horarios reservados aparecen deshabilitados.') +
                '<div class="field" data-field="bk-fecha">' +
                  '<span class="field-label">Fecha</span>' +
                  '<div id="bk-fechas"></div>' +
                  '<small class="field-error" role="alert"></small>' +
                '</div>' +
                '<div class="field" data-field="bk-hora">' +
                  '<span class="field-label">Horario</span>' +
                  '<div id="bk-horas"></div>' +
                  '<small class="field-error" role="alert"></small>' +
                '</div>' +
              '</div>' +

              '<div class="booking-step card">' +
                stepHead(3, 'Datos de la mascota', 'Para preparar la atención con anticipación.') +
                '<div class="form-row">' +
                  fieldHTML('bk-mascota', 'Nombre de la mascota', '<input type="text" id="bk-mascota" name="mascota" maxlength="40" placeholder="Ej. Rocky">') +
                  fieldHTML('bk-especie', 'Especie', '<select id="bk-especie" name="especie">' + especies + '</select>') +
                '</div>' +
                fieldHTML('bk-raza', 'Raza y edad <small class="optional">(opcional)</small>', '<input type="text" id="bk-raza" name="raza" maxlength="60" placeholder="Ej. Labrador, 4 años">') +
              '</div>' +

              '<div class="booking-step card">' +
                stepHead(4, 'Datos del propietario', 'Para confirmar y contactarte si es necesario.') +
                '<div class="form-row">' +
                  fieldHTML('bk-propietario', 'Nombre completo', '<input type="text" id="bk-propietario" name="propietario" maxlength="60" autocomplete="name" placeholder="Tu nombre">') +
                  fieldHTML('bk-telefono', 'Teléfono', '<input type="tel" id="bk-telefono" name="telefono" maxlength="20" autocomplete="tel" placeholder="999 000 111">') +
                '</div>' +
                fieldHTML('bk-notas', 'Notas <small class="optional">(opcional)</small>', '<textarea id="bk-notas" name="notas" rows="3" maxlength="300" placeholder="Síntomas, alergias o cualquier indicación importante"></textarea>') +
              '</div>' +

              '<button type="submit" class="btn btn-primary btn-lg btn-block">Confirmar cita</button>' +
            '</form>' +

            '<aside class="booking-summary card" id="bk-resumen" aria-label="Resumen de tu cita"></aside>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Actualización parcial del formulario ---------- */

  function refreshServicioOptions(root) {
    var select = root.querySelector('#bk-servicio');
    var html = '<option value="">Selecciona un servicio</option>' + D().servicios.map(function (s) {
      var noDisp = sel.sede && s.sedes.indexOf(sel.sede) === -1;
      return '<option value="' + E(s.id) + '"' + (noDisp ? ' disabled' : '') + (s.id === sel.servicio ? ' selected' : '') + '>' +
        E(s.nombre) + (noDisp ? ' (no disponible en esta sede)' : '') + '</option>';
    }).join('');
    select.innerHTML = html;
    select.value = sel.servicio;
  }

  function refreshFechas(root) {
    var cont = root.querySelector('#bk-fechas');
    if (!sel.sede) {
      cont.innerHTML = '<p class="hint">Primero selecciona una sede para ver las fechas disponibles.</p>';
      return;
    }
    var fechas = fechasDisponibles(sel.sede);
    if (!fechas.length) {
      cont.innerHTML = '<p class="hint">No hay fechas disponibles en esta sede por ahora.</p>';
      return;
    }
    cont.innerHTML = '<div class="date-strip" role="group" aria-label="Fechas disponibles">' + fechas.map(function (f) {
      var activo = f.iso === sel.fecha;
      return '' +
        '<button type="button" class="date-chip' + (activo ? ' active' : '') + '" data-fecha="' + f.iso + '" aria-pressed="' + activo + '">' +
          '<small>' + (f.hoy ? 'hoy' : f.dia) + '</small><strong>' + f.num + '</strong><small>' + f.mes + '</small>' +
        '</button>';
    }).join('') + '</div>';
  }

  function refreshHoras(root) {
    var cont = root.querySelector('#bk-horas');
    if (!sel.sede || !sel.fecha) {
      cont.innerHTML = '<p class="hint">Elige una fecha para ver los horarios disponibles.</p>';
      return;
    }
    var lista = bloques(sel.sede, sel.fecha).filter(function (b) { return b.estado !== 'pasado'; });
    cont.innerHTML = '' +
      '<div class="slot-grid" role="group" aria-label="Horarios disponibles">' + lista.map(function (b) {
        var activo = b.hora === sel.hora;
        var libre = b.estado === 'libre';
        return '' +
          '<button type="button" class="slot' + (activo ? ' active' : '') + (libre ? '' : ' taken') + '" data-hora="' + b.hora + '"' +
            (libre ? '' : ' disabled') + ' aria-pressed="' + activo + '">' +
            '<strong>' + b.hora + '</strong><small>' + (libre ? 'Disponible' : 'Reservado') + '</small>' +
          '</button>';
      }).join('') + '</div>';
  }

  function refreshResumen(root) {
    var sede = sedeById(sel.sede);
    var srv = servicioById(sel.servicio);
    function fila(label, valor) {
      return '<li><small>' + label + '</small><strong class="' + (valor ? '' : 'muted') + '">' + (valor ? E(valor) : 'Por seleccionar') + '</strong></li>';
    }
    root.querySelector('#bk-resumen').innerHTML = '' +
      '<h3>Resumen de tu cita</h3>' +
      '<ul class="summary-list">' +
        fila('Sede', sede && sede.nombre) +
        fila('Servicio', srv && srv.nombre) +
        fila('Fecha', sel.fecha && fechaLarga(sel.fecha)) +
        fila('Horario', sel.hora) +
        fila('Duración estimada', srv && srv.duracion) +
        fila('Precio referencial', srv && precio(srv)) +
      '</ul>' +
      '<p class="summary-note">' + C().icon('check') + ' Recibirás un código de reserva al confirmar. Puedes cancelar desde "Mis Citas".</p>';
  }

  function refreshAll(root) {
    refreshServicioOptions(root);
    refreshFechas(root);
    refreshHoras(root);
    refreshResumen(root);
  }

  function setError(root, id, msg) {
    var wrap = root.querySelector('[data-field="' + id + '"]');
    if (!wrap) return;
    wrap.classList.toggle('has-error', !!msg);
    wrap.querySelector('.field-error').textContent = msg || '';
  }

  function clearErrors(root) {
    root.querySelectorAll('.field.has-error').forEach(function (f) { f.classList.remove('has-error'); });
  }

  /* ---------- Acciones ---------- */

  function onSedeChange(root, value) {
    sel.sede = value;
    sel.fecha = '';
    sel.hora = '';
    var srv = servicioById(sel.servicio);
    if (srv && value && srv.sedes.indexOf(value) === -1) {
      sel.servicio = '';
      C().toast('Ese servicio no está disponible en la sede elegida.', 'error');
    }
    refreshAll(root);
  }

  function seleccionarServicioDesdeDetalle(root, servicioId) {
    var srv = servicioById(servicioId);
    sel.servicio = servicioId;
    if (sel.sede && srv.sedes.indexOf(sel.sede) === -1) {
      sel.sede = '';
      sel.fecha = '';
      sel.hora = '';
      root.querySelector('#bk-sede').value = '';
    }
    clearErrors(root);
    refreshAll(root);
    var destino = root.querySelector('#agendar');
    if (destino) destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    C().toast('Servicio seleccionado: ' + srv.nombre);
  }

  function detalleHTML(s) {
    var lista = function (arr) { return arr.map(function (i) { return '<li>' + C().icon('check') + '<span>' + E(i) + '</span></li>'; }).join(''); };
    var sedes = s.sedes.map(function (id) {
      var sede = sedeById(id);
      return '<span class="pill">' + E(sede ? sede.nombre : id) + '</span>';
    }).join('');

    return '' +
      '<div class="service-detail">' +
        '<div class="service-detail-head">' +
          '<span class="service-icon">' + C().icon(s.icono) + '</span>' +
          '<span class="tag">' + E(s.categoria) + '</span>' +
        '</div>' +
        '<p class="service-detail-text">' + E(s.resumen) + '</p>' +
        '<div class="detail-meta">' +
          '<div>' + C().icon('clock') + '<span><small>Duración</small><strong>' + E(s.duracion) + '</strong></span></div>' +
          '<div>' + C().icon('activity') + '<span><small>Precio referencial</small><strong>' + E(precio(s)) + '</strong></span></div>' +
        '</div>' +
        '<div class="detail-cols">' +
          '<div><h4>Qué incluye</h4><ul class="check-list check-list-1">' + lista(s.incluye) + '</ul></div>' +
          '<div><h4>Recomendaciones previas</h4><ul class="check-list check-list-1">' + lista(s.recomendaciones) + '</ul></div>' +
        '</div>' +
        '<div class="detail-sedes"><h4>Sedes donde aplica</h4><div class="pills">' + sedes + '</div></div>' +
        '<button type="button" class="btn btn-primary btn-block btn-lg" data-agendar-servicio="' + E(s.id) + '">Agendar este servicio</button>' +
      '</div>';
  }

  function abrirDetalle(root, servicioId) {
    var s = servicioById(servicioId);
    if (!s) return;
    var body = C().openModal({ title: s.nombre, size: 'lg', body: detalleHTML(s) });
    body.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-agendar-servicio]');
      if (!btn) return;
      C().closeModal();
      seleccionarServicioDesdeDetalle(root, btn.getAttribute('data-agendar-servicio'));
    });
  }

  function validarTelefono(v) {
    return /^[\d\s()+\-]+$/.test(v) && v.replace(/\D/g, '').length >= 7;
  }

  function enviar(root, form) {
    var ok = true;
    clearErrors(root);

    var mascota = form.mascota.value.trim();
    var especie = form.especie.value;
    var propietario = form.propietario.value.trim();
    var telefono = form.telefono.value.trim();

    function fail(id, msg) { setError(root, id, msg); ok = false; }

    if (!sel.sede) fail('bk-sede', 'Selecciona una sede.');
    if (!sel.servicio) fail('bk-servicio', 'Selecciona un servicio.');
    if (!sel.fecha) fail('bk-fecha', 'Selecciona una fecha.');
    if (!sel.hora) fail('bk-hora', 'Selecciona un horario.');
    if (mascota.length < 2) fail('bk-mascota', 'Ingresa el nombre de tu mascota.');
    if (!especie) fail('bk-especie', 'Selecciona la especie.');
    if (propietario.length < 3) fail('bk-propietario', 'Ingresa tu nombre completo.');
    if (!validarTelefono(telefono)) fail('bk-telefono', 'Ingresa un teléfono válido.');

    if (!ok) {
      C().toast('Revisa los campos marcados.', 'error');
      var primero = root.querySelector('.field.has-error');
      if (primero) primero.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    /* Verifica que el horario no haya sido tomado entre tanto */
    if (ocupadoPorUsuario(sel.sede, sel.fecha, sel.hora)) {
      sel.hora = '';
      refreshHoras(root);
      refreshResumen(root);
      setError(root, 'bk-hora', 'Ese horario ya fue reservado. Elige otro.');
      return;
    }

    var sede = sedeById(sel.sede);
    var srv = servicioById(sel.servicio);
    var cita = S().addCita({
      codigo: generarCodigo(),
      estado: 'confirmada',
      sedeId: sede.id,
      sedeNombre: sede.nombre,
      servicioId: srv.id,
      servicioNombre: srv.nombre,
      fecha: sel.fecha,
      hora: sel.hora,
      mascota: { nombre: mascota, especie: especie, razaEdad: form.raza.value.trim() },
      propietario: { nombre: propietario, telefono: telefono },
      notas: form.notas.value.trim(),
      creada: new Date().toISOString()
    });

    mostrarComprobante(cita, srv, sede);

    /* Limpia el formulario y libera la selección */
    form.reset();
    sel = { sede: '', servicio: '', fecha: '', hora: '' };
    refreshAll(root);
  }

  function mostrarComprobante(cita, srv, sede) {
    function fila(label, valor) { return '<li><small>' + label + '</small><strong>' + E(valor) + '</strong></li>'; }
    var body = C().openModal({
      title: '¡Cita confirmada!',
      body: '' +
        '<div class="receipt">' +
          '<span class="success-icon">' + C().icon('check') + '</span>' +
          '<p class="receipt-lead">Guarda tu código de reserva</p>' +
          '<div class="receipt-code">' + E(cita.codigo) + '</div>' +
          '<ul class="summary-list">' +
            fila('Servicio', srv.nombre) +
            fila('Sede', sede.nombre + ' · ' + sede.direccion) +
            fila('Fecha y hora', fechaLarga(cita.fecha) + ' · ' + cita.hora) +
            fila('Mascota', cita.mascota.nombre + ' (' + cita.mascota.especie + ')') +
            fila('Propietario', cita.propietario.nombre + ' · ' + cita.propietario.telefono) +
          '</ul>' +
          '<p class="summary-note">Llega 10 minutos antes. Si necesitas cancelar, hazlo desde "Mis Citas".</p>' +
          '<div class="receipt-actions">' +
            '<button type="button" class="btn btn-outline" data-receipt="citas">Ver mis citas</button>' +
            '<button type="button" class="btn btn-primary" data-receipt="cerrar">Entendido</button>' +
          '</div>' +
        '</div>'
    });
    body.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-receipt]');
      if (!btn) return;
      C().closeModal();
      if (btn.getAttribute('data-receipt') === 'citas') {
        setTimeout(function () { global.document.getElementById('btn-mis-citas').click(); }, 230);
      }
    });
  }

  /* ---------- Vista ---------- */

  VetApp.Views.servicios = {
    title: 'Servicios',

    render: function () {
      filtroActual = 'Todos';
      sel = { sede: '', servicio: '', fecha: '', hora: '' };
      return pageHead() + catalogoSection() + agendarSection();
    },

    init: function (root) {
      var form = root.querySelector('#booking-form');

      /* Preselección proveniente de Inicio (sede) u otros módulos (servicio) */
      var pre = S().getPreselect();
      var vieneConPreseleccion = false;
      if (pre.sede && sedeById(pre.sede)) { sel.sede = pre.sede; vieneConPreseleccion = true; }
      if (pre.servicio && servicioById(pre.servicio)) {
        var srvPre = servicioById(pre.servicio);
        if (!sel.sede || srvPre.sedes.indexOf(sel.sede) !== -1) { sel.servicio = pre.servicio; vieneConPreseleccion = true; }
      }
      S().clearPreselect();
      if (sel.sede) form.sede.value = sel.sede;

      refreshAll(root);

      if (vieneConPreseleccion) {
        setTimeout(function () {
          var destino = root.querySelector('#agendar');
          if (destino) destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
          var sede = sedeById(sel.sede);
          if (sede) C().toast('Sede seleccionada: ' + sede.nombre);
        }, 150);
      }

      /* Selects del formulario */
      form.sede.addEventListener('change', function () { onSedeChange(root, form.sede.value); });
      form.servicio.addEventListener('change', function () {
        sel.servicio = form.servicio.value;
        refreshResumen(root);
      });

      form.addEventListener('input', function (e) {
        var wrap = e.target.closest('.field');
        if (wrap) wrap.classList.remove('has-error');
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        enviar(root, form);
      });

      /* Delegación de clics de la vista */
      root.addEventListener('click', function (e) {
        var chip = e.target.closest('[data-cat]');
        if (chip) {
          filtroActual = chip.getAttribute('data-cat');
          root.querySelector('#srv-filtros').innerHTML = filtrosHTML();
          root.querySelector('#srv-grid').innerHTML = tarjetasHTML();
          return;
        }

        var card = e.target.closest('[data-servicio]');
        if (card) { abrirDetalle(root, card.getAttribute('data-servicio')); return; }

        var fecha = e.target.closest('[data-fecha]');
        if (fecha) {
          sel.fecha = fecha.getAttribute('data-fecha');
          sel.hora = '';
          setError(root, 'bk-fecha', '');
          refreshFechas(root);
          refreshHoras(root);
          refreshResumen(root);
          return;
        }

        var slot = e.target.closest('[data-hora]');
        if (slot && !slot.disabled) {
          sel.hora = slot.getAttribute('data-hora');
          setError(root, 'bk-hora', '');
          refreshHoras(root);
          refreshResumen(root);
        }
      });
    }
  };
})(window);
