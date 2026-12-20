const PinGasCookies = {
  clave: "pingas.cookies",

  init: function () {
    var banner = document.getElementById("cookie-banner");
    if (!banner) {
      return;
    }

    var decision = null;
    try {
      decision = localStorage.getItem(this.clave);
    } catch (error) {
      decision = null;
    }

    if (decision === "aceptadas" || decision === "rechazadas") {
      this.ocultar(banner);
      return;
    }

    this.mostrar(banner);

    var aceptar = document.getElementById("cookie-aceptar");
    var rechazar = document.getElementById("cookie-rechazar");
    var self = this;

    if (aceptar) {
      aceptar.addEventListener("click", function () {
        self.aceptar();
      });
    }

    if (rechazar) {
      rechazar.addEventListener("click", function () {
        self.rechazar();
      });
    }
  },

  aceptar: function () {
    this.guardar("aceptadas");
  },

  rechazar: function () {
    this.guardar("rechazadas");
  },

  guardar: function (valor) {
    try {
      localStorage.setItem(this.clave, valor);
    } catch (error) {
      /* El banner igual se oculta si el almacenamiento no está disponible. */
    }
    this.ocultar(document.getElementById("cookie-banner"));
  },

  mostrar: function (banner) {
    banner.hidden = false;
    banner.classList.add("is-visible");
  },

  ocultar: function (banner) {
    if (!banner) {
      return;
    }
    banner.classList.remove("is-visible");
    banner.hidden = true;
  }
};
