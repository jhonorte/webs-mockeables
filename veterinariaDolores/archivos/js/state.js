/* ==========================================================================
   state.js - Estado simulado persistido en localStorage
   ========================================================================== */
(function (global) {
  'use strict';

  var VetApp = global.VetApp = global.VetApp || {};
  var KEY = 'vd_state_v1';

  function defaults() {
    return {
      citas: [],
      contactos: [],
      testimonios: [],
      inscripciones: []
    };
  }

  function load() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (!raw) return defaults();
      var parsed = JSON.parse(raw);
      var base = defaults();
      Object.keys(base).forEach(function (k) {
        if (Array.isArray(parsed[k])) base[k] = parsed[k];
      });
      return base;
    } catch (e) {
      return defaults();
    }
  }

  var data = load();
  var listeners = [];
  /* Preselección en memoria para el agendamiento (sede / servicio) */
  var preselect = { sede: null, servicio: null };

  function save() {
    try { global.localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* almacenamiento no disponible */ }
    listeners.forEach(function (fn) { fn(); });
  }

  VetApp.State = {
    onChange: function (fn) { listeners.push(fn); },

    /* Citas */
    getCitas: function () { return data.citas.slice(); },
    getCitasActivas: function () {
      return data.citas.filter(function (c) { return c.estado !== 'cancelada'; });
    },
    addCita: function (cita) {
      data.citas.push(cita);
      save();
      return cita;
    },
    cancelarCita: function (codigo) {
      data.citas.forEach(function (c) { if (c.codigo === codigo) c.estado = 'cancelada'; });
      save();
    },

    /* Mensajes de contacto */
    getContactos: function () { return data.contactos.slice(); },
    addContacto: function (msg) {
      msg.id = 'MSG-' + Date.now();
      msg.fecha = new Date().toISOString();
      data.contactos.push(msg);
      save();
      return msg;
    },

    /* Testimonios agregados por el usuario (los iniciales viven en MockData) */
    getTestimonios: function () { return data.testimonios.slice(); },
    addTestimonio: function (t) {
      t.id = 'u-' + Date.now();
      t.fecha = new Date().toISOString().slice(0, 10);
      data.testimonios.push(t);
      save();
      return t;
    },

    /* Inscripciones a eventos */
    getInscripciones: function () { return data.inscripciones.slice(); },
    estaInscrito: function (eventoId) {
      return data.inscripciones.some(function (i) { return i.eventoId === eventoId; });
    },
    addInscripcion: function (eventoId) {
      if (this.estaInscrito(eventoId)) return;
      data.inscripciones.push({ eventoId: eventoId, fecha: new Date().toISOString() });
      save();
    },
    cancelarInscripcion: function (eventoId) {
      data.inscripciones = data.inscripciones.filter(function (i) { return i.eventoId !== eventoId; });
      save();
    },

    /* Preselección sede/servicio para #servicios */
    setPreselect: function (p) {
      preselect.sede = p.sede || null;
      preselect.servicio = p.servicio || null;
    },
    getPreselect: function () { return { sede: preselect.sede, servicio: preselect.servicio }; },
    clearPreselect: function () { preselect.sede = null; preselect.servicio = null; },

    /* Acceso genérico para módulos futuros */
    getData: function () { return data; },
    persist: save,

    reset: function () {
      data = defaults();
      preselect.sede = null;
      preselect.servicio = null;
      save();
    }
  };
})(window);
