const PinGasCart = {
  clave: "pingas.carrito",
  maxCantidad: 10,

  obtener: function () {
    try {
      var crudo = localStorage.getItem(this.clave);
      if (!crudo) {
        return [];
      }
      var datos = JSON.parse(crudo);
      if (!Array.isArray(datos)) {
        this.guardar([]);
        return [];
      }
      return datos.filter(function (item) {
        return item && typeof item.id === "string" && Number(item.cantidad) >= 1;
      }).map(function (item) {
        return {
          id: item.id,
          cantidad: Math.min(10, Math.max(1, Math.floor(Number(item.cantidad))))
        };
      });
    } catch (error) {
      this.guardar([]);
      return [];
    }
  },

  guardar: function (items) {
    try {
      localStorage.setItem(this.clave, JSON.stringify(items));
    } catch (error) {
      /* Sin persistencia si el navegador bloquea el almacenamiento. */
    }
  },

  agregar: function (id) {
    var items = this.obtener();
    var existente = items.find(function (item) {
      return item.id === id;
    });
    if (existente) {
      existente.cantidad = Math.min(this.maxCantidad, existente.cantidad + 1);
    } else {
      items.push({ id: id, cantidad: 1 });
    }
    this.guardar(items);
    return items;
  },

  quitar: function (id) {
    var items = this.obtener().filter(function (item) {
      return item.id !== id;
    });
    this.guardar(items);
    return items;
  },

  cambiarCantidad: function (id, cantidad) {
    var valor = Number(cantidad);
    if (!Number.isFinite(valor) || valor < 1) {
      return this.quitar(id);
    }
    valor = Math.min(this.maxCantidad, Math.floor(valor));
    var items = this.obtener();
    items.forEach(function (item) {
      if (item.id === id) {
        item.cantidad = valor;
      }
    });
    this.guardar(items);
    return items;
  },

  vaciar: function () {
    this.guardar([]);
    return [];
  },

  total: function () {
    var catalogo = typeof PIN_GAS_PRODUCTOS !== "undefined" ? PIN_GAS_PRODUCTOS : [];
    return this.obtener().reduce(function (suma, item) {
      var producto = catalogo.find(function (p) {
        return p.id === item.id;
      });
      return suma + (producto ? producto.precio * item.cantidad : 0);
    }, 0);
  },

  contar: function () {
    return this.obtener().reduce(function (suma, item) {
      return suma + item.cantidad;
    }, 0);
  },

  formatearPrecio: function (valor) {
    return "S/ " + Number(valor).toFixed(2);
  },

  render: function (root) {
    if (!root) {
      return;
    }

    var catalogo = typeof PIN_GAS_PRODUCTOS !== "undefined" ? PIN_GAS_PRODUCTOS : [];
    var items = this.obtener();

    if (items.length === 0) {
      root.innerHTML = '<p class="status-message status-empty">El carrito está vacío.</p>';
      return;
    }

    var filas = items
      .map(function (item) {
        var producto = catalogo.find(function (p) {
          return p.id === item.id;
        });
        if (!producto) {
          return "";
        }
        var subtotal = producto.precio * item.cantidad;
        return (
          '<div class="cart-item" data-id="' +
          item.id +
          '">' +
          "<div>" +
          "<strong>" +
          producto.nombre +
          "</strong>" +
          "<p>" +
          PinGasCart.formatearPrecio(producto.precio) +
          " c/u</p>" +
          "</div>" +
          '<div class="cart-item-controls">' +
          '<label class="visually-hidden" for="cant-' +
          item.id +
          '">Cantidad de ' +
          producto.nombre +
          "</label>" +
          '<input id="cant-' +
          item.id +
          '" type="number" min="1" max="10" value="' +
          item.cantidad +
          '" data-cart-qty="' +
          item.id +
          '">' +
          '<button class="btn btn-secondary" type="button" data-cart-remove="' +
          item.id +
          '">Quitar</button>' +
          "</div>" +
          '<p class="cart-line-total">' +
          PinGasCart.formatearPrecio(subtotal) +
          "</p>" +
          "</div>"
        );
      })
      .join("");

    root.innerHTML =
      filas +
      '<p class="cart-total"><strong>Total: ' +
      this.formatearPrecio(this.total()) +
      "</strong></p>";
  }
};
