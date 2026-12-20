(function () {
  function formatearPrecio(valor) {
    return "S/ " + Number(valor).toFixed(2);
  }

  function iniciales(nombre) {
    return String(nombre)
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map(function (parte) {
        return parte.charAt(0).toUpperCase();
      })
      .join("");
  }

  function estrellas(puntaje) {
    var llenas = Math.max(0, Math.min(5, Number(puntaje) || 0));
    return "★★★★★".slice(0, llenas) + "☆☆☆☆☆".slice(0, 5 - llenas);
  }

  function renderProductosInicio() {
    var root = document.getElementById("home-productos");
    if (!root || typeof PIN_GAS_PRODUCTOS === "undefined") {
      return;
    }

    var destacados = PIN_GAS_PRODUCTOS.slice(0, 6);
    root.innerHTML = destacados
      .map(function (producto) {
        return (
          '<article class="card product-card">' +
          '<div class="product-visual" aria-hidden="true">' +
          producto.nombre +
          "</div>" +
          "<h3>" +
          producto.nombre +
          "</h3>" +
          "<p>" +
          producto.descripcion +
          "</p>" +
          '<p class="price">' +
          formatearPrecio(producto.precio) +
          "</p>" +
          '<a class="btn btn-primary" href="productos.html">Ver en productos</a>' +
          "</article>"
        );
      })
      .join("");
  }

  function renderResenasInicio() {
    var root = document.getElementById("home-resenas");
    if (!root || typeof PIN_GAS_RESENAS === "undefined") {
      return;
    }

    root.innerHTML = PIN_GAS_RESENAS.map(function (resena) {
      return (
        '<article class="card review-card">' +
        '<div class="review-top">' +
        '<div class="review-avatar" aria-hidden="true">' +
        iniciales(resena.nombre) +
        "</div>" +
        "<div>" +
        "<h3>" +
        resena.nombre +
        "</h3>" +
        '<span class="badge badge-city">' +
        resena.ciudad +
        "</span>" +
        "</div>" +
        "</div>" +
        '<p class="review-stars" aria-label="Puntaje ' +
        resena.puntaje +
        ' de 5">' +
        estrellas(resena.puntaje) +
        "</p>" +
        "<p>" +
        resena.comentario +
        "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderContactosInicio() {
    var root = document.getElementById("home-contactos");
    var meta = document.getElementById("home-contacto-meta");
    if (!root || typeof PIN_GAS_CONTACTOS === "undefined") {
      return;
    }

    root.innerHTML = PIN_GAS_CONTACTOS.centrales
      .map(function (central) {
        return (
          '<article class="card contact-card">' +
          "<h3>Central " +
          central.ciudad +
          "</h3>" +
          "<p>" +
          central.telefono +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    if (meta) {
      meta.innerHTML =
        "<p>Correo: " +
        PIN_GAS_CONTACTOS.correo +
        "</p>" +
        "<p>Horario: " +
        PIN_GAS_CONTACTOS.horario +
        "</p>" +
        "<p>" +
        PIN_GAS_CONTACTOS.horarioNota +
        "</p>";
    }
  }

  function renderFooterContactos() {
    var lista = document.getElementById("footer-centrales");
    if (!lista || typeof PIN_GAS_CONTACTOS === "undefined") {
      return;
    }
    lista.innerHTML = PIN_GAS_CONTACTOS.centrales
      .map(function (central) {
        return (
          "<li>" +
          central.ciudad +
          ": " +
          central.telefono +
          "</li>"
        );
      })
      .join("");
  }

  function actualizarContadorCarrito() {
    var badge = document.getElementById("cart-count");
    if (!badge || typeof PinGasCart === "undefined") {
      return;
    }
    var total = PinGasCart.contar();
    badge.textContent = String(total);
    badge.hidden = total === 0;
  }

  function iniciarInicio() {
    renderProductosInicio();
    renderResenasInicio();
    renderContactosInicio();
    if (typeof PinGasSlider !== "undefined") {
      PinGasSlider.init(document.getElementById("hero-slider"));
    }
  }

  function iniciarCobertura() {
    if (typeof PinGasCoverage === "undefined") {
      return;
    }
    PinGasCoverage.init();
  }

  function tipoEtiqueta(tipo) {
    if (tipo === "cilindro") {
      return "Cilindro";
    }
    if (tipo === "recarga") {
      return "Recarga";
    }
    return "Servicio";
  }

  function renderCatalogo(tipo) {
    var root = document.getElementById("catalogo");
    if (!root || typeof PIN_GAS_PRODUCTOS === "undefined") {
      return;
    }

    var lista = PIN_GAS_PRODUCTOS.filter(function (producto) {
      return tipo === "todos" || producto.tipo === tipo;
    });

    root.innerHTML = lista
      .map(function (producto) {
        return (
          '<article class="card product-card">' +
          '<div class="product-visual" aria-hidden="true">' +
          producto.nombre +
          "</div>" +
          '<p><span class="badge badge-city">' +
          tipoEtiqueta(producto.tipo) +
          "</span></p>" +
          "<h3>" +
          producto.nombre +
          "</h3>" +
          "<p>" +
          producto.descripcion +
          "</p>" +
          '<p class="price">' +
          formatearPrecio(producto.precio) +
          "</p>" +
          '<button class="btn btn-primary" type="button" data-add="' +
          producto.id +
          '">Agregar</button>' +
          "</article>"
        );
      })
      .join("");
  }

  function renderCentralesProductos() {
    var root = document.getElementById("productos-centrales");
    if (!root || typeof PIN_GAS_CONTACTOS === "undefined") {
      return;
    }
    root.innerHTML = PIN_GAS_CONTACTOS.centrales
      .map(function (central) {
        return (
          '<article class="card contact-card">' +
          "<h3>Central " +
          central.ciudad +
          "</h3>" +
          "<p>" +
          central.telefono +
          "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function llenarDistritos(ciudad) {
    var select = document.getElementById("pedido-distrito");
    if (!select) {
      return;
    }
    select.innerHTML = '<option value="">Selecciona un distrito</option>';
    if (!ciudad || typeof PIN_GAS_COBERTURA === "undefined") {
      return;
    }
    PIN_GAS_COBERTURA.filter(function (zona) {
      return zona.ciudad === ciudad;
    }).forEach(function (zona) {
      var opcion = document.createElement("option");
      opcion.value = zona.distrito;
      opcion.textContent = zona.distrito;
      select.appendChild(opcion);
    });
  }

  function mostrarErroresPedido(errores) {
    var resumen = document.getElementById("pedido-errores");
    var campos = ["nombre", "telefono", "ciudad", "distrito", "direccion", "horario"];

    campos.forEach(function (campo) {
      var nodo = document.getElementById("error-" + campo);
      if (nodo) {
        nodo.hidden = true;
        nodo.textContent = "";
      }
    });

    if (!resumen) {
      return;
    }

    if (!errores || errores.length === 0) {
      resumen.hidden = true;
      resumen.innerHTML = "";
      return;
    }

    resumen.hidden = false;
    resumen.innerHTML =
      "<p><strong>Revisa el pedido.</strong></p><ul>" +
      errores
        .map(function (error) {
          return "<li>" + error.mensaje + "</li>";
        })
        .join("") +
      "</ul>";

    errores.forEach(function (error) {
      var nodo = document.getElementById("error-" + error.campo);
      if (nodo) {
        nodo.hidden = false;
        nodo.textContent = error.mensaje;
      }
    });
  }

  function refrescarCarrito() {
    if (typeof PinGasCart !== "undefined") {
      PinGasCart.render(document.getElementById("carrito-items"));
    }
    actualizarContadorCarrito();
  }

  function iniciarProductos() {
    var filtroActual = "todos";
    var catalogo = document.getElementById("catalogo");
    var carrito = document.getElementById("carrito-items");
    var form = document.getElementById("pedido-form");
    var ciudad = document.getElementById("pedido-ciudad");

    renderCatalogo(filtroActual);
    renderCentralesProductos();
    refrescarCarrito();
    llenarDistritos("");

    document.querySelectorAll(".filter-btn").forEach(function (boton) {
      boton.addEventListener("click", function () {
        filtroActual = boton.getAttribute("data-tipo");
        document.querySelectorAll(".filter-btn").forEach(function (otro) {
          var activo = otro === boton;
          otro.setAttribute("aria-pressed", activo ? "true" : "false");
          otro.classList.toggle("btn-primary", activo);
          otro.classList.toggle("btn-ghost-dark", !activo);
        });
        renderCatalogo(filtroActual);
      });
    });

    if (catalogo) {
      catalogo.addEventListener("click", function (evento) {
        var boton = evento.target.closest("[data-add]");
        if (!boton || typeof PinGasCart === "undefined") {
          return;
        }
        PinGasCart.agregar(boton.getAttribute("data-add"));
        refrescarCarrito();
      });
    }

    if (carrito) {
      carrito.addEventListener("click", function (evento) {
        var boton = evento.target.closest("[data-cart-remove]");
        if (!boton || typeof PinGasCart === "undefined") {
          return;
        }
        PinGasCart.quitar(boton.getAttribute("data-cart-remove"));
        refrescarCarrito();
      });

      carrito.addEventListener("change", function (evento) {
        var campo = evento.target.closest("[data-cart-qty]");
        if (!campo || typeof PinGasCart === "undefined") {
          return;
        }
        PinGasCart.cambiarCantidad(campo.getAttribute("data-cart-qty"), campo.value);
        refrescarCarrito();
      });
    }

    if (ciudad) {
      ciudad.addEventListener("change", function () {
        llenarDistritos(ciudad.value);
      });
    }

    if (form && typeof PinGasOrder !== "undefined") {
      form.addEventListener("submit", function (evento) {
        evento.preventDefault();
        var carritoActual = typeof PinGasCart !== "undefined" ? PinGasCart.obtener() : [];
        var resultado = PinGasOrder.validar(form, carritoActual);
        mostrarErroresPedido(resultado.errores);

        if (!resultado.valido) {
          return;
        }

        resultado.datos.carrito = carritoActual;
        var pedido = PinGasOrder.confirmar(resultado.datos);
        PinGasOrder.renderConfirmacion(pedido);
        PinGasCart.vaciar();
        refrescarCarrito();
        form.reset();
        llenarDistritos("");
        var confirmacion = document.getElementById("pedido-confirmacion");
        if (confirmacion) {
          confirmacion.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  }

  function renderBeneficiosAyuda() {
    var root = document.getElementById("ayuda-beneficios");
    if (!root || typeof PIN_GAS_BENEFICIOS === "undefined") {
      return;
    }

    root.innerHTML = PIN_GAS_BENEFICIOS.map(function (beneficio) {
      return (
        '<article class="card">' +
        '<p><span class="badge badge-premium">Premium</span></p>' +
        "<h3>" +
        beneficio.titulo +
        "</h3>" +
        "<p>" +
        beneficio.descripcion +
        "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderPagosAyuda() {
    var root = document.getElementById("ayuda-pagos");
    if (!root || typeof PIN_GAS_PAGOS === "undefined") {
      return;
    }

    root.innerHTML = PIN_GAS_PAGOS.map(function (pago) {
      return (
        '<article class="card">' +
        "<h3>" +
        pago.nombre +
        "</h3>" +
        "<p>" +
        pago.descripcion +
        "</p>" +
        "<p>" +
        (pago.disponible ? "Disponible" : "No disponible") +
        "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderFaqAyuda() {
    var root = document.getElementById("ayuda-faq");
    if (!root || typeof PIN_GAS_FAQ === "undefined") {
      return;
    }

    root.innerHTML = PIN_GAS_FAQ.map(function (item) {
      return (
        '<div class="faq-item">' +
        '<h3>' +
        '<button class="faq-trigger" type="button" id="btn-' +
        item.id +
        '" aria-expanded="false" aria-controls="panel-' +
        item.id +
        '">' +
        item.pregunta +
        "</button>" +
        "</h3>" +
        '<div class="faq-panel" id="panel-' +
        item.id +
        '" role="region" aria-labelledby="btn-' +
        item.id +
        '" hidden>' +
        "<p>" +
        item.respuesta +
        "</p>" +
        "</div>" +
        "</div>"
      );
    }).join("");
  }

  function iniciarAyuda() {
    var lista = document.getElementById("ayuda-faq");

    renderBeneficiosAyuda();
    renderPagosAyuda();
    renderFaqAyuda();

    if (!lista) {
      return;
    }

    lista.addEventListener("click", function (evento) {
      var boton = evento.target.closest(".faq-trigger");
      if (!boton) {
        return;
      }

      var abierto = boton.getAttribute("aria-expanded") === "true";
      lista.querySelectorAll(".faq-trigger").forEach(function (otro) {
        otro.setAttribute("aria-expanded", "false");
        var panel = document.getElementById(otro.getAttribute("aria-controls"));
        if (panel) {
          panel.hidden = true;
        }
      });

      if (!abierto) {
        boton.setAttribute("aria-expanded", "true");
        var actual = document.getElementById(boton.getAttribute("aria-controls"));
        if (actual) {
          actual.hidden = false;
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");

    if (typeof PinGasNav !== "undefined") {
      PinGasNav.init();
    }
    if (typeof PinGasCookies !== "undefined") {
      PinGasCookies.init();
    }

    renderFooterContactos();
    actualizarContadorCarrito();

    if (page === "inicio") {
      iniciarInicio();
    }

    if (page === "cobertura") {
      iniciarCobertura();
    }

    if (page === "productos") {
      iniciarProductos();
    }

    if (page === "ayuda") {
      iniciarAyuda();
    }
  });
})();
