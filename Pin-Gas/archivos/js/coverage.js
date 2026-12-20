const PinGasCoverage = {
  init: function () {
    var form = document.getElementById("coverage-form");
    var filtro = document.getElementById("locales-ciudad");
    var self = this;

    this.renderResultado({ estado: "inicial" });
    this.renderLocales("");

    if (form) {
      form.addEventListener("submit", function (evento) {
        evento.preventDefault();
        var texto = document.getElementById("coverage-texto").value;
        var ciudad = document.getElementById("coverage-ciudad").value;
        self.renderResultado(self.buscar(texto, ciudad));
      });
    }

    if (filtro) {
      filtro.addEventListener("change", function () {
        self.renderLocales(filtro.value);
      });
    }
  },

  normalizar: function (texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  },

  localesDeZona: function (zona) {
    var ids = zona.localIds || [];
    return PIN_GAS_LOCALES.filter(function (local) {
      return ids.indexOf(local.id) !== -1;
    });
  },

  buscar: function (texto, ciudad) {
    var consulta = this.normalizar(texto);
    var ciudadNorm = this.normalizar(ciudad);
    var self = this;

    if (!consulta) {
      return { estado: "vacio" };
    }

    var zonas = PIN_GAS_COBERTURA.filter(function (zona) {
      if (ciudadNorm && self.normalizar(zona.ciudad) !== ciudadNorm) {
        return false;
      }

      var coincideZona =
        self.normalizar(zona.distrito).indexOf(consulta) !== -1 ||
        self.normalizar(zona.codigo).indexOf(consulta) !== -1;

      var coincideLocal = self.localesDeZona(zona).some(function (local) {
        return self.normalizar(local.nombre).indexOf(consulta) !== -1;
      });

      return coincideZona || coincideLocal;
    });

    if (zonas.length === 0) {
      return { estado: "fuera", consulta: texto, ciudad: ciudad };
    }

    var cubiertas = zonas.filter(function (zona) {
      return zona.cubierta;
    });

    if (cubiertas.length === 0) {
      return { estado: "fuera", consulta: texto, ciudad: ciudad, zonas: zonas };
    }

    return { estado: "cubierta", zonas: cubiertas };
  },

  renderResultado: function (resultado) {
    var root = document.getElementById("coverage-resultado");
    if (!root) {
      return;
    }

    if (!resultado || resultado.estado === "inicial") {
      root.innerHTML =
        '<p class="status-message status-empty">Escribe un distrito, un local o un código de zona para consultar la cobertura.</p>';
      return;
    }

    if (resultado.estado === "vacio") {
      root.innerHTML =
        '<p class="status-message status-warn">Indica un criterio de búsqueda: distrito, nombre de local o código como LIM-MIR.</p>';
      return;
    }

    if (resultado.estado === "fuera") {
      var centrales = PIN_GAS_CONTACTOS.centrales
        .map(function (central) {
          return "<li>" + central.ciudad + ": " + central.telefono + "</li>";
        })
        .join("");

      root.innerHTML =
        '<div class="status-message status-error">' +
        "<p><strong>Sin cobertura.</strong> Esa zona aún no está habilitada.</p>" +
        "<p>Puedes comunicarte con una central:</p>" +
        "<ul>" +
        centrales +
        "</ul>" +
        "</div>";
      return;
    }

    var self = this;
    var bloques = resultado.zonas
      .map(function (zona) {
        var locales = self.localesDeZona(zona);
        var lista = locales
          .map(function (local) {
            return (
              '<article class="card local-card">' +
              "<h3>" +
              local.nombre +
              "</h3>" +
              '<p><span class="badge badge-city">' +
              local.ciudad +
              "</span></p>" +
              "<p>" +
              local.distrito +
              " · " +
              local.direccion +
              "</p>" +
              "<p>Horario: " +
              local.horario +
              "</p>" +
              "<p>Teléfono: " +
              local.telefono +
              "</p>" +
              "</article>"
            );
          })
          .join("");

        return (
          '<div class="coverage-hit">' +
          '<p class="status-message status-ok"><strong>Zona cubierta.</strong> ' +
          zona.distrito +
          ", " +
          zona.ciudad +
          " (" +
          zona.codigo +
          ").</p>" +
          '<div class="grid-cards">' +
          lista +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    root.innerHTML = bloques;
  },

  renderLocales: function (ciudad) {
    var root = document.getElementById("coverage-locales");
    if (!root) {
      return;
    }

    var ciudadNorm = this.normalizar(ciudad);
    var self = this;
    var locales = PIN_GAS_LOCALES.filter(function (local) {
      return !ciudadNorm || self.normalizar(local.ciudad) === ciudadNorm;
    });

    if (locales.length === 0) {
      root.innerHTML =
        '<p class="status-message status-empty">No hay locales para la ciudad seleccionada.</p>';
      return;
    }

    root.innerHTML = locales
      .map(function (local) {
        return (
          '<article class="card local-card">' +
          "<h3>" +
          local.nombre +
          "</h3>" +
          '<p><span class="badge badge-city">' +
          local.ciudad +
          "</span></p>" +
          "<p>" +
          local.distrito +
          "</p>" +
          "<p>" +
          local.direccion +
          "</p>" +
          "<p>Horario: " +
          local.horario +
          "</p>" +
          "<p>Teléfono: " +
          local.telefono +
          "</p>" +
          "</article>"
        );
      })
      .join("");
  }
};
