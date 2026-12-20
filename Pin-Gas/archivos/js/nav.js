const PinGasNav = {
  init: function () {
    this.marcarPaginaActual();
    this.activarMenuMovil();
    this.escribirAnio();
  },

  marcarPaginaActual: function () {
    var page = document.body.getAttribute("data-page");
    var mapa = {
      inicio: "index.html",
      cobertura: "cobertura.html",
      productos: "productos.html",
      ayuda: "ayuda.html"
    };
    var actual = mapa[page];
    var enlaces = document.querySelectorAll(".site-nav .nav-list > li:not(.nav-cta) a[href]");

    enlaces.forEach(function (enlace) {
      var href = enlace.getAttribute("href");
      if (href === actual) {
        enlace.setAttribute("aria-current", "page");
      } else {
        enlace.removeAttribute("aria-current");
      }
    });
  },

  activarMenuMovil: function () {
    var boton = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!boton || !nav) {
      return;
    }

    boton.addEventListener("click", function () {
      var abierto = nav.classList.toggle("is-open");
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        nav.classList.remove("is-open");
        boton.setAttribute("aria-expanded", "false");
      });
    });
  },

  escribirAnio: function () {
    var nodos = document.querySelectorAll("[data-year]");
    var anio = String(new Date().getFullYear());
    nodos.forEach(function (nodo) {
      nodo.textContent = anio;
    });
  }
};
