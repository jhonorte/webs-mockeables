const PinGasOrder = {
  normalizar: function (texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  },

  soloDigitos: function (telefono) {
    return String(telefono || "").replace(/\D/g, "");
  },

  telefonoValido: function (telefono) {
    var digitos = this.soloDigitos(telefono);
    if (digitos.length === 9 && digitos.charAt(0) === "9") {
      return true;
    }
    return digitos.length >= 7 && digitos.length <= 9;
  },

  zonaValida: function (ciudad, distrito) {
    var ciudadNorm = this.normalizar(ciudad);
    var distritoNorm = this.normalizar(distrito);
    if (typeof PIN_GAS_COBERTURA === "undefined") {
      return false;
    }
    return PIN_GAS_COBERTURA.some(function (zona) {
      return (
        PinGasOrder.normalizar(zona.ciudad) === ciudadNorm &&
        PinGasOrder.normalizar(zona.distrito) === distritoNorm
      );
    });
  },

  leerFormulario: function (formulario) {
    return {
      nombre: formulario.nombre.value.trim(),
      telefono: formulario.telefono.value.trim(),
      ciudad: formulario.ciudad.value.trim(),
      distrito: formulario.distrito.value.trim(),
      direccion: formulario.direccion.value.trim(),
      referencia: formulario.referencia.value.trim(),
      horario: formulario.horario.value.trim(),
      notas: formulario.notas.value.trim()
    };
  },

  validar: function (formulario, carrito) {
    var datos = this.leerFormulario(formulario);
    var errores = [];

    if (!carrito || carrito.length === 0) {
      errores.push({ campo: "carrito", mensaje: "El carrito no puede estar vacío." });
    }
    if (!datos.nombre) {
      errores.push({ campo: "nombre", mensaje: "Ingresa tu nombre." });
    }
    if (!datos.telefono) {
      errores.push({ campo: "telefono", mensaje: "Ingresa un teléfono." });
    } else if (!this.telefonoValido(datos.telefono)) {
      errores.push({
        campo: "telefono",
        mensaje: "Usa un celular de 9 dígitos o un teléfono local de 7 a 9 dígitos."
      });
    }
    if (!datos.ciudad) {
      errores.push({ campo: "ciudad", mensaje: "Selecciona una ciudad." });
    }
    if (!datos.distrito) {
      errores.push({ campo: "distrito", mensaje: "Selecciona un distrito." });
    } else if (datos.ciudad && !this.zonaValida(datos.ciudad, datos.distrito)) {
      errores.push({
        campo: "distrito",
        mensaje: "La ciudad y el distrito deben existir en la cobertura mock."
      });
    }
    if (!datos.direccion) {
      errores.push({ campo: "direccion", mensaje: "Ingresa la dirección de entrega." });
    }
    if (!datos.horario) {
      errores.push({ campo: "horario", mensaje: "Selecciona un horario preferido." });
    }

    return {
      valido: errores.length === 0,
      errores: errores,
      datos: datos
    };
  },

  crearCodigoPedido: function () {
    var n = Math.floor(100000 + Math.random() * 900000);
    return "PG-" + n;
  },

  centralDeCiudad: function (ciudad) {
    if (typeof PIN_GAS_CONTACTOS === "undefined") {
      return null;
    }
    return PIN_GAS_CONTACTOS.centrales.find(function (central) {
      return central.ciudad === ciudad;
    }) || null;
  },

  confirmar: function (datos) {
    var catalogo = typeof PIN_GAS_PRODUCTOS !== "undefined" ? PIN_GAS_PRODUCTOS : [];
    var items = (datos.carrito || []).map(function (item) {
      var producto = catalogo.find(function (p) {
        return p.id === item.id;
      });
      return {
        id: item.id,
        nombre: producto ? producto.nombre : item.id,
        cantidad: item.cantidad,
        precio: producto ? producto.precio : 0,
        subtotal: producto ? producto.precio * item.cantidad : 0
      };
    });

    var total = items.reduce(function (suma, item) {
      return suma + item.subtotal;
    }, 0);

    return {
      codigo: this.crearCodigoPedido(),
      nombre: datos.nombre,
      telefono: datos.telefono,
      ciudad: datos.ciudad,
      distrito: datos.distrito,
      direccion: datos.direccion,
      referencia: datos.referencia,
      horario: datos.horario,
      notas: datos.notas,
      items: items,
      total: total,
      central: this.centralDeCiudad(datos.ciudad)
    };
  },

  renderConfirmacion: function (pedido) {
    var root = document.getElementById("pedido-confirmacion");
    if (!root || !pedido) {
      return;
    }

    var items = pedido.items
      .map(function (item) {
        return (
          "<li>" +
          item.nombre +
          " × " +
          item.cantidad +
          " · S/ " +
          item.subtotal.toFixed(2) +
          "</li>"
        );
      })
      .join("");

    var central = pedido.central
      ? pedido.central.ciudad + ": " + pedido.central.telefono
      : "Central no disponible";

    root.hidden = false;
    root.innerHTML =
      '<div class="status-message status-ok">' +
      "<p><strong>Pedido confirmado.</strong> Código " +
      pedido.codigo +
      ".</p>" +
      "<p>Nombre: " +
      pedido.nombre +
      "</p>" +
      "<p>Ciudad: " +
      pedido.ciudad +
      ", " +
      pedido.distrito +
      "</p>" +
      "<ul>" +
      items +
      "</ul>" +
      "<p><strong>Total: S/ " +
      pedido.total.toFixed(2) +
      "</strong></p>" +
      "<p>Central: " +
      central +
      "</p>" +
      "<p>El pago se acuerda con la central. No hay cobro en línea.</p>" +
      "</div>";
  }
};
