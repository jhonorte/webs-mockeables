# Arquitectura de Pin-Gas

Documento de referencia para construir el sitio web de **Pin-Gas**, distribuidora mock de gas doméstico e industrial. Los programadores deben seguir esta guía para implementar páginas, estilos, datos y comportamiento de forma consistente.

Este archivo vive en `docs/` y queda **fuera** de la estructura publicable de la web.

---

## 1. Objetivo, alcance y restricciones

### 1.1 Objetivo

Entregar un sitio multi-HTML, navegable y 100 % mockeable, que presente la marca Pin-Gas, muestre productos y servicios, permita consultar cobertura en tres ciudades del Perú y simule un pedido con carrito hasta una confirmación local.

### 1.2 Alcance funcional

El sitio debe cubrir:

- Presentación de marca con slider automático y acceso rápido a contacto.
- Catálogo de productos y servicios.
- Búsqueda de cobertura por ciudad, distrito o código de zona.
- Listado de locales y teléfonos.
- Carrito persistente en el navegador.
- Formulario de pedido con validación y confirmación mock.
- Información de confianza: por qué nosotros, beneficios premium, pasos para pedir, pagos, preguntas frecuentes y reseñas.
- Aviso de cookies con persistencia de la decisión.

### 1.3 Restricciones técnicas

| Tema | Decisión |
| --- | --- |
| Lenguajes | HTML, CSS y JavaScript vanilla |
| Estructura | Multi-HTML; se permiten CSS, JS e imágenes adicionales |
| Backend | No existe. Ningún formulario envía datos a un servidor |
| Datos | 100 % mock, definidos en archivos JS locales |
| Persistencia | `localStorage` para carrito y cookies |
| Idioma de la interfaz | Español |
| Mercado mock | Perú: Lima, Arequipa y Trujillo |
| Moneda | Soles (`S/`) |
| Dependencias | Sin frameworks, sin bundler, sin CDN obligatorio |

### 1.4 Fuera de alcance

- Autenticación de usuarios.
- Pagos reales o pasarelas.
- Geolocalización del navegador.
- Panel administrativo.
- Internacionalización.
- Envío de correos o WhatsApp reales. Los enlaces `tel:` y `mailto:` pueden existir como simulación de contacto.

### 1.5 Ubicación de carpetas

```
Pin-Gas/                  raíz del proyecto (no se publica)
  docs/                   documentación
    ARQUITECTURA.md       este documento
    Reporte.md            reporte del proyecto
  archivos/               raíz publicable de la web
    ...                   HTML, CSS, JS e imágenes
```

La web se abre desde `archivos/index.html`. Las rutas internas son relativas a `archivos/`.

---

## 2. Contexto de negocio mock

Pin-Gas distribuye gas en cilindros y ofrece servicios asociados en tres ciudades.

| Ciudad | Código de zona | Central mock |
| --- | --- | --- |
| Lima | `LIM` | `(01) 555-0100` |
| Arequipa | `AQP` | `(054) 555-0200` |
| Trujillo | `TRU` | `(044) 555-0300` |

Los teléfonos, direcciones, precios, reseñas y números de pedido son ficticios. Deben verse realistas y usar formato peruano.

Horario mock de atención: lunes a sábado, 7:00 a 20:00. Domingos: solo emergencias en central.

---

## 3. Mapa del sitio y navegación

```mermaid
flowchart TD
  Inicio["index.html Inicio"]
  Cobertura["cobertura.html Cobertura"]
  Productos["productos.html Productos"]
  Ayuda["ayuda.html Ayuda"]

  Inicio --> Cobertura
  Inicio --> Productos
  Inicio --> Ayuda
  Cobertura --> Productos
  Productos --> Ayuda
  Ayuda --> Productos
```

### 3.1 Páginas

| Archivo | Nombre visible | Propósito |
| --- | --- | --- |
| `index.html` | Inicio | Presentar la marca y dirigir a pedido o contacto |
| `cobertura.html` | Cobertura | Consultar si Pin-Gas llega a una zona y mostrar locales |
| `productos.html` | Productos | Elegir productos, armar carrito y enviar pedido mock |
| `ayuda.html` | Ayuda | Beneficios, pagos y preguntas frecuentes |

### 3.2 Menú principal

Presente en header de todas las páginas, en este orden:

1. Inicio
2. Cobertura
3. Productos
4. Ayuda
5. Botón destacado **Pedir gas** que apunta a `productos.html`

La página actual debe marcarse con `aria-current="page"`.

### 3.3 Footer compartido

- Nombre y lema: **Pin-Gas. Gas seguro, a tiempo.**
- Enlaces a las cuatro páginas.
- Centrales de Lima, Arequipa y Trujillo.
- Texto legal mock: “Sitio demostrativo. Datos ficticios.”
- Año actual generado con JavaScript o escrito de forma estática.

---

## 4. Estructura de archivos de la web

La implementación debe respetar esta estructura dentro de `archivos/`:

```
archivos/
  index.html
  cobertura.html
  productos.html
  ayuda.html
  css/
    base.css
    layout.css
    components.css
    pages.css
  js/
    data/
      productos.js
      cobertura.js
      locales.js
      contactos.js
      resenas.js
      faq.js
      pagos.js
      beneficios.js
    cookies.js
    slider.js
    cart.js
    coverage.js
    order.js
    nav.js
    main.js
  assets/
    img/
```

`js/data/beneficios.js` se añade a la estructura porque los beneficios premium se renderizan desde datos mock. Si el archivo aún no existe, debe crearse.

`archivos/nada.txt` no forma parte de la web y no debe enlazarse.

### 4.1 Responsabilidad de cada CSS

| Archivo | Contenido |
| --- | --- |
| `base.css` | Reset, tokens, tipografía, utilidades mínimas |
| `layout.css` | Header, footer, grillas, contenedor, breakpoints |
| `components.css` | Botones, tarjetas, formularios, slider, carrito, cookies, alertas, acordeón |
| `pages.css` | Ajustes exclusivos de Inicio, Cobertura, Productos y Ayuda |

Orden de carga en cada HTML:

1. `css/base.css`
2. `css/layout.css`
3. `css/components.css`
4. `css/pages.css`

### 4.2 Responsabilidad de cada JS

| Archivo | Contenido |
| --- | --- |
| `js/data/*.js` | Arrays y objetos mock. Sin manipulación del DOM |
| `js/nav.js` | Menú móvil, enlace activo, año del footer |
| `js/cookies.js` | Banner, aceptar, rechazar, persistencia |
| `js/slider.js` | Slider automático y controles manuales |
| `js/cart.js` | Estado del carrito, `localStorage`, render y totales |
| `js/coverage.js` | Búsqueda, filtros y estados de cobertura |
| `js/order.js` | Validación del formulario y confirmación mock |
| `js/main.js` | Arranque por página, render de listas y orquestación |

Los scripts se cargan al final del `body`, en este orden:

1. Archivos de `js/data/` necesarios para esa página
2. Módulos de comportamiento
3. `js/main.js`

No usar `type="module"` salvo que todo el equipo acuerde lo contrario. El contrato por defecto es scripts clásicos que exponen datos y funciones en el ámbito global, con nombres claros (`PIN_GAS_PRODUCTOS`, `PinGasCart`, etc.).

---

## 5. Sistema de diseño

### 5.1 Paleta

Colores principales: **azul, blanco y morado**.

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-blue-900` | `#0B2E59` | Header, footer, textos fuertes |
| `--color-blue-700` | `#1557A0` | Botón primario, enlaces, foco |
| `--color-blue-100` | `#E8F1FB` | Fondos suaves de sección |
| `--color-purple-700` | `#6B2D8B` | Acento, botón secundario, badges |
| `--color-purple-100` | `#F3EAF8` | Fondos de beneficios o destacados |
| `--color-white` | `#FFFFFF` | Fondo principal y texto sobre azul |
| `--color-ink` | `#1C2430` | Texto de cuerpo |
| `--color-muted` | `#5C6B7A` | Texto secundario |
| `--color-line` | `#D5DEE8` | Bordes |
| `--color-ok` | `#1F7A4D` | Éxito y cobertura disponible |
| `--color-warn` | `#B45309` | Aviso |
| `--color-error` | `#B42318` | Error de validación |

El contraste de texto sobre azul o morado debe ser blanco. El contraste de texto sobre blanco debe usar `--color-ink` o `--color-blue-900`.

### 5.2 Tipografía

- Familia: `Segoe UI`, `Tahoma`, `sans-serif`.
- Título principal: 2rem a 2.75rem, peso 700.
- Título de sección: 1.5rem a 1.75rem, peso 700.
- Cuerpo: 1rem, interlineado 1.5.
- Texto pequeño: 0.875rem.

### 5.3 Espaciado y forma

- Contenedor máximo: `1120px`, con padding lateral de `16px` en móvil y `24px` desde tablet.
- Radio de tarjetas y botones: `12px`.
- Sombra suave: `0 8px 24px rgba(11, 46, 89, 0.08)`.
- Espacio entre secciones: `64px` en escritorio y `40px` en móvil.

### 5.4 Componentes obligatorios

- Header fijo o sticky con logo textual **Pin-Gas** y menú.
- Botón primario azul y botón secundario morado.
- Tarjeta de producto, tarjeta de local, tarjeta de reseña.
- Slider horizontal.
- Banner de cookies.
- Buscador de cobertura.
- Panel de carrito.
- Formulario de pedido.
- Acordeón de preguntas frecuentes.
- Mensajes de estado: vacío, éxito, error y fuera de cobertura.
- Badge de ciudad o de “Premium”.

### 5.5 Imágenes

Las imágenes son opcionales. Criterio de uso:

- Preferir ilustraciones o fotos libres de cilindros, repartidores y locales.
- Si no hay imágenes, usar bloques de color, iconos SVG inline o iniciales.
- Toda imagen informativa lleva `alt` descriptivo en español.
- Guardar archivos en `assets/img/` con nombres en minúsculas y guiones: `cilindro-10kg.png`, `local-lima.jpg`.

---

## 6. Layout compartido

Todas las páginas usan la misma cáscara:

```html
<body data-page="inicio">
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <header>...</header>
  <main id="contenido">...</main>
  <footer>...</footer>
  <div id="cookie-banner">...</div>
  <!-- scripts -->
</body>
```

Valores de `data-page`: `inicio`, `cobertura`, `productos`, `ayuda`.

`main.js` lee `data-page` y arranca solo los módulos de esa vista.

---

## 7. Especificación página por página

### 7.1 Inicio (`index.html`)

Orden de secciones:

1. **Cookies.** Banner visible si no hay decisión guardada.
2. **Presentación / slider.** Tres diapositivas horizontales, avance automático cada 5 segundos, botones anterior/siguiente e indicadores. Cada diapositiva incluye título, texto corto y botón **Contactar** que baja a la sección de contactos o abre `tel:` de la central de Lima.
3. **Productos y servicios.** Resumen de 4 a 6 ítems con enlace a `productos.html`.
4. **Pasos para pedir gas.** Cuatro pasos: elegir producto, confirmar cobertura, completar pedido, recibir confirmación y llamada de central.
5. **Reseñas.** Tres a seis testimonios mock.
6. **Contactos.** Centrales por ciudad, correo mock `pedidos@pingas.example` y horario.

Textos sugeridos del slider:

1. “Gas a domicilio en Lima, Arequipa y Trujillo.”
2. “Cilindros de 10 kg, 15 kg y 45 kg con entrega programada.”
3. “Pide hoy y recibe confirmación de nuestra central.”

### 7.2 Cobertura (`cobertura.html`)

Orden de secciones:

1. **Buscador.** Campo de texto y selector de ciudad. Busca por distrito, nombre de local o código (`LIM-MIR`, `AQP-CAY`, `TRU-CEN`).
2. **Resultado.** Tres estados: instrucción inicial, zona cubierta con locales y teléfonos, o zona fuera de cobertura.
3. **Locales.** Listado completo filtrable por ciudad. Cada local muestra nombre, distrito, dirección, horario y teléfono.
4. **Por qué nosotros.** Cuatro razones: cobertura en tres ciudades, entrega el mismo día en zonas habilitadas, personal capacitado y precios visibles.

La búsqueda ocurre en el cliente, sin recargar la página. El texto se normaliza a minúsculas y sin tildes.

### 7.3 Productos (`productos.html`)

Orden de secciones:

1. **Tipos de producto.** Filtros: Todos, Cilindros, Recargas, Servicios.
2. **Catálogo.** Tarjetas con nombre, descripción, precio en soles y botón **Agregar**.
3. **Carrito.** Visible en la misma página, lateral en escritorio y debajo del catálogo en móvil. Permite cambiar cantidad, quitar ítem y ver total.
4. **Formulario de pedido.** Nombre, teléfono, ciudad, distrito, dirección, referencia, horario preferido y notas.
5. **Números de central.** Bloque fijo con las tres centrales, visible aunque el carrito esté vacío.

Reglas del pedido:

- El carrito no puede estar vacío.
- Teléfono peruano: 9 dígitos si es celular, o formato local de 7 a 9 dígitos.
- Ciudad y distrito deben existir en los datos mock de cobertura.
- Al confirmar, se genera un código `PG-` más 6 dígitos, se muestra resumen y se vacía el carrito.
- No hay redirección a una pasarela de pago. El pago se acuerda con la central.

### 7.4 Ayuda (`ayuda.html`)

Orden de secciones:

1. **Beneficios premium.** Lista renderizada desde `beneficios.js`.
2. **Pagos.** Métodos mock: efectivo contra entrega, transferencia y Yape/Plin simulados. Aclarar que el cobro lo confirma la central.
3. **Preguntas frecuentes.** Acordeón. Solo un ítem abierto a la vez.

---

## 8. Modelos de datos mock

Los datos se declaran como constantes en `js/data/`. No hardcodear catálogos dentro de los HTML, salvo textos estáticos de presentación.

### 8.1 Productos (`productos.js`)

```js
const PIN_GAS_PRODUCTOS = [
  {
    id: "cil-10",
    nombre: "Cilindro 10 kg",
    tipo: "cilindro",
    descripcion: "Ideal para hogares pequeños.",
    precio: 58.0,
    unidad: "unidad",
    imagen: "assets/img/cilindro-10kg.png"
  }
];
```

Catálogo mínimo:

| id | Nombre | Tipo | Precio mock |
| --- | --- | --- | --- |
| `cil-10` | Cilindro 10 kg | `cilindro` | 58.00 |
| `cil-15` | Cilindro 15 kg | `cilindro` | 72.00 |
| `cil-45` | Cilindro 45 kg | `cilindro` | 185.00 |
| `rec-10` | Recarga 10 kg | `recarga` | 48.00 |
| `rec-15` | Recarga 15 kg | `recarga` | 62.00 |
| `rec-45` | Recarga 45 kg | `recarga` | 165.00 |
| `srv-inst` | Instalación básica | `servicio` | 35.00 |
| `srv-rev` | Revisión de seguridad | `servicio` | 25.00 |

`tipo` solo admite `cilindro`, `recarga` o `servicio`.

### 8.2 Cobertura (`cobertura.js`)

```js
const PIN_GAS_COBERTURA = [
  {
    codigo: "LIM-MIR",
    ciudad: "Lima",
    distrito: "Miraflores",
    cubierta: true,
    localIds: ["loc-lim-01"]
  }
];
```

Zonas mínimas:

- Lima: Miraflores, San Isidro, Santiago de Surco, Los Olivos, San Juan de Lurigancho.
- Arequipa: Cercado, Cayma, Yanahuara, Cerro Colorado.
- Trujillo: Centro, Víctor Larco, La Esperanza.

Incluir al menos una zona con `cubierta: false` para probar el estado fuera de cobertura, por ejemplo `LIM-CHO` (Chorrillos) o un distrito inventado de prueba documentado como mock.

### 8.3 Locales (`locales.js`)

```js
const PIN_GAS_LOCALES = [
  {
    id: "loc-lim-01",
    ciudad: "Lima",
    nombre: "Pin-Gas Miraflores",
    distrito: "Miraflores",
    direccion: "Av. Larco 120, Lima",
    telefono: "(01) 555-0101",
    horario: "Lun a Sáb 7:00-20:00"
  }
];
```

Mínimo: dos locales en Lima, dos en Arequipa y dos en Trujillo.

### 8.4 Contactos (`contactos.js`)

```js
const PIN_GAS_CONTACTOS = {
  correo: "pedidos@pingas.example",
  horario: "Lunes a sábado, 7:00 a 20:00",
  centrales: [
    { ciudad: "Lima", telefono: "(01) 555-0100" },
    { ciudad: "Arequipa", telefono: "(054) 555-0200" },
    { ciudad: "Trujillo", telefono: "(044) 555-0300" }
  ]
};
```

### 8.5 Reseñas (`resenas.js`)

Cada reseña: `id`, `nombre`, `ciudad`, `comentario`, `puntaje` de 1 a 5.

### 8.6 Preguntas frecuentes (`faq.js`)

Cada ítem: `id`, `pregunta`, `respuesta`. Mínimo seis preguntas sobre cobertura, tiempos de entrega, tipos de cilindro, pagos, seguridad y pedido.

### 8.7 Pagos (`pagos.js`)

Cada método: `id`, `nombre`, `descripcion`, `disponible` booleano.

Métodos: efectivo, transferencia, Yape mock, Plin mock.

### 8.8 Beneficios premium (`beneficios.js`)

Cada beneficio: `id`, `titulo`, `descripcion`.

Sugeridos:

- Entrega prioritaria en zonas habilitadas.
- Recordatorio de recarga.
- Revisión de seguridad con descuento.
- Atención de central extendida los sábados.

---

## 9. Estado, persistencia y contratos JS

### 9.1 Claves de `localStorage`

| Clave | Valor |
| --- | --- |
| `pingas.cookies` | `"aceptadas"` o `"rechazadas"` |
| `pingas.carrito` | JSON: `[{ "id": "cil-10", "cantidad": 2 }]` |

Si el JSON del carrito es inválido, se reemplaza por un arreglo vacío.

### 9.2 API mínima de módulos

`PinGasCookies`:

- `init()`
- `aceptar()`
- `rechazar()`

`PinGasSlider`:

- `init(root)`
- avance automático, pausa al pasar el cursor o al enfocar un control

`PinGasCart`:

- `obtener()`
- `agregar(id)`
- `quitar(id)`
- `cambiarCantidad(id, cantidad)`
- `vaciar()`
- `total()`
- `render(root)`

`PinGasCoverage`:

- `buscar(texto, ciudad)`
- `renderResultado(resultado)`
- `renderLocales(ciudad)`

`PinGasOrder`:

- `validar(formulario, carrito)`
- `confirmar(datos)`
- `renderConfirmacion(pedido)`

Cantidad mínima: 1. Cantidad máxima por ítem: 10.

### 9.3 Formato de precio

Usar `S/` y dos decimales: `S/ 58.00`. El cálculo se hace en número; el formato solo se aplica al pintar.

### 9.4 Número de pedido mock

```js
function crearCodigoPedido() {
  const n = Math.floor(100000 + Math.random() * 900000);
  return "PG-" + n;
}
```

El pedido confirmado no se envía a ningún lado. Se muestra en pantalla con nombre, ciudad, ítems, total y central de la ciudad elegida.

---

## 10. Flujos de usuario

### 10.1 Cookies

```mermaid
flowchart TD
  Carga[Carga de cualquier pagina]
  Decision{Existe pingas.cookies}
  Banner[Mostrar banner]
  Guardar[Guardar decision]
  Ocultar[Ocultar banner]

  Carga --> Decision
  Decision -->|No| Banner
  Decision -->|Si| Ocultar
  Banner --> Guardar
  Guardar --> Ocultar
```

El banner incluye texto breve, botón **Aceptar** y botón **Rechazar**. Rechazar también oculta el banner. No se cargan cookies de terceros.

### 10.2 Consulta de cobertura

1. El usuario entra a Cobertura.
2. Escribe un distrito o código y, si quiere, elige ciudad.
3. El sistema normaliza el texto y busca coincidencias.
4. Si hay cobertura, muestra locales y teléfonos.
5. Si no hay cobertura, informa que esa zona aún no está habilitada y ofrece las centrales.
6. Si el campo está vacío, pide un criterio de búsqueda.

### 10.3 Pedido con carrito

```mermaid
flowchart TD
  Catalogo[Ver catalogo]
  Agregar[Agregar producto]
  Carrito[Actualizar carrito]
  Formulario[Completar formulario]
  Validar{Datos validos y carrito con items}
  Error[Mostrar errores]
  Confirmar[Mostrar codigo PG y central]

  Catalogo --> Agregar
  Agregar --> Carrito
  Carrito --> Formulario
  Formulario --> Validar
  Validar -->|No| Error
  Error --> Formulario
  Validar -->|Si| Confirmar
```

El carrito sobrevive a recargas y al cambio entre páginas. El contador del header, si se implementa, lee `pingas.carrito`.

---

## 11. HTML, accesibilidad y responsive

### 11.1 HTML

- `lang="es"` en `<html>`.
- Un solo `<h1>` por página.
- Formularios con `<label>` asociado.
- Botones reales (`<button>`), no `div` clicables.
- Tablas solo si hay datos tabulares; el catálogo usa tarjetas.

### 11.2 Accesibilidad

- Enlace “Saltar al contenido”.
- Foco visible en enlaces, botones y campos.
- Slider con `aria-live="polite"` y controles con nombre accesible.
- Banner de cookies con `role="dialog"` o región etiquetada.
- Mensajes de error junto al campo y resumen al inicio del formulario.
- Acordeón operable con teclado.
- No depender solo del color para éxito o error.

### 11.3 Breakpoints

| Nombre | Ancho |
| --- | --- |
| Móvil | hasta 767px |
| Tablet | 768px a 1023px |
| Escritorio | 1024px o más |

En móvil el menú se colapsa en un botón **Menú**. El carrito de Productos pasa debajo del catálogo. El slider mantiene controles táctiles de al menos 44px.

---

## 12. Convenciones de código

- Indentación de 2 espacios.
- Nombres de archivo en minúsculas.
- Clases CSS en kebab-case: `.product-card`, `.cookie-banner`.
- IDs solo para anclas, formularios y raíces de módulos.
- Textos de interfaz en español, sin mezclar inglés.
- Comentarios solo cuando aclaren una regla de negocio mock.
- No usar `alert()` para flujos principales; usar mensajes en la página.
- No dejar `console.log` en la entrega final.

Prefijos recomendados:

- Datos: `PIN_GAS_*`
- Módulos: `PinGas*`
- Claves de almacenamiento: `pingas.*`

---

## 13. Orden de implementación sugerido

1. Tokens, layout compartido, header y footer.
2. Datos mock completos.
3. Inicio: slider, resumen de productos, pasos, reseñas y contactos.
4. Cookies y navegación móvil.
5. Cobertura: búsqueda, locales y “Por qué nosotros”.
6. Productos: catálogo, carrito y persistencia.
7. Formulario, validación y confirmación mock.
8. Ayuda: beneficios, pagos y FAQ.
9. Revisión responsive, teclado y checklist.

---

## 14. Checklist de entrega

La web se considera completa cuando se cumple todo lo siguiente:

- Las cuatro páginas abren desde `archivos/` y el menú marca la página actual.
- Header, footer y banner de cookies se ven en todas las páginas.
- El slider de Inicio avanza solo y también con botones.
- Inicio muestra productos, pasos, reseñas y contactos.
- Cobertura encuentra un distrito válido y muestra local y teléfono.
- Cobertura informa cuando la zona no está habilitada.
- Productos filtra por tipo, agrega al carrito y calcula el total en soles.
- El carrito permanece al recargar.
- El formulario rechaza datos incompletos y un carrito vacío.
- Un pedido válido muestra código `PG-` y la central de la ciudad.
- Ayuda muestra beneficios, pagos mock y FAQ operable.
- Los datos salen de `js/data/` y no hay llamadas de red.
- La interfaz funciona en móvil y escritorio.
- El documento de arquitectura permanece en `docs/`, fuera de `archivos/`.

---

## 15. Criterio de aceptación para programadores

Si una decisión no está escrita aquí, se elige la opción más simple que respete estas reglas: HTML semántico, datos mock locales, paleta azul-blanco-morado y flujos de Inicio, Cobertura, Productos y Ayuda. Cualquier cambio de alcance se actualiza primero en este documento y después en el código.
