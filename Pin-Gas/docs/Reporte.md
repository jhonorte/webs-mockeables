# Reporte de pruebas — Pin-Gas

**Fecha:** 20 de diciembre de 2026  
**Tipo de prueba:** revisión simple de estructura, arquitectura y funcionalidad básica  
**Referencia:** `docs/ARQUITECTURA.md`  
**Sitio bajo prueba:** `archivos/` (servido en `http://localhost:8080/`)  
**Fuera de alcance de esta pasada:** `archivos/nada.txt`

Esta pasada cubre pruebas cortas, pensadas para un primer filtro. Quedan pendientes las revisiones más profundas a cargo de una persona.

---

## 1. Resumen

El sitio está armado según la arquitectura: cuatro páginas HTML, CSS y JS vanilla, datos mock locales y flujos principales operativos.

| Área | Resultado |
| --- | --- |
| Estructura de archivos | Cumple |
| Arquitectura y contratos | Cumple, con observaciones menores |
| Navegación y cáscara común | Cumple |
| Inicio | Cumple |
| Cobertura | Cumple |
| Productos, carrito y pedido | Cumple, con un hallazgo en distritos |
| Ayuda | Cumple |
| Persistencia (`localStorage`) | Cumple |

**Conclusión de esta pasada:** la web es usable para el flujo mock descrito. Hay un hallazgo funcional a revisar (pedido en zona no cubierta) y varios detalles menores de interfaz.

---

## 2. Cómo se probó

- Revisión de carpetas, HTML, CSS, JS y datos contra `docs/ARQUITECTURA.md`.
- Apertura de las cuatro páginas en el navegador.
- Clics y formularios simples: cookies, menú, slider, búsqueda, filtros, carrito, pedido y FAQ.
- Vista estrecha (menú móvil) y vista de escritorio (1280 px).
- Comprobación HTTP 200 de las páginas y de los CSS/JS principales.

No se hicieron pruebas de carga, seguridad avanzada, lectores de pantalla ni recorridos exhaustivos de teclado.

---

## 3. Estructura y arquitectura

### 3.1 Carpetas

La raíz publicable está en `archivos/`. La documentación permanece en `docs/`.

Archivos esperados y encontrados:

- Páginas: `index.html`, `cobertura.html`, `productos.html`, `ayuda.html`
- CSS: `base.css`, `layout.css`, `components.css`, `pages.css`
- JS de datos: `productos.js`, `cobertura.js`, `locales.js`, `contactos.js`, `resenas.js`, `faq.js`, `pagos.js`, `beneficios.js`
- JS de comportamiento: `cookies.js`, `slider.js`, `cart.js`, `coverage.js`, `order.js`, `nav.js`, `main.js`
- `assets/img/` existe (solo `.gitkeep`)

`nada.txt` está en `archivos/` y no aparece enlazado en la web.

### 3.2 Contratos técnicos

| Requisito | Observado |
| --- | --- |
| HTML, CSS y JS vanilla | Sí |
| Sin frameworks, bundler ni CDN | Sí |
| Sin llamadas de red ni backend | Sí |
| Idioma `es` | Sí |
| Moneda `S/` con dos decimales | Sí |
| Orden de CSS en las cuatro páginas | Sí |
| Scripts clásicos al final del `body`, `main.js` al cierre | Sí |
| Datos en `js/data/` | Sí |
| Claves `pingas.cookies` y `pingas.carrito` | Sí |
| Un solo `<h1>` por página | Sí |
| Paleta azul, blanco y morado | Sí |

### 3.3 Datos mock

- Catálogo mínimo de 8 productos, con ids, tipos y precios de la arquitectura.
- Zonas de Lima, Arequipa y Trujillo, más `LIM-CHO` (Chorrillos) con `cubierta: false`.
- Seis locales: dos por ciudad.
- Centrales y correos coinciden con el documento.
- Cinco reseñas, seis preguntas frecuentes, cuatro métodos de pago y cuatro beneficios premium.

---

## 4. Pruebas funcionales

### 4.1 Cáscara común

| Prueba | Resultado |
| --- | --- |
| Las cuatro páginas abren | Pasa |
| Menú con Inicio, Cobertura, Productos, Ayuda y **Pedir gas** | Pasa |
| Página actual marcada con `aria-current="page"` | Pasa |
| Header, footer y banner de cookies en todas las páginas | Pasa |
| Footer con lema, enlaces, centrales, texto legal y año 2026 | Pasa |
| Enlace “Saltar al contenido” | Pasa |
| Menú **Menú** en vista estrecha | Pasa |
| En escritorio el menú se muestra horizontal y se oculta el botón móvil | Pasa |

### 4.2 Cookies

| Prueba | Resultado |
| --- | --- |
| Banner visible si no hay decisión | Pasa |
| **Aceptar** guarda `aceptadas` y oculta el banner | Pasa |
| **Rechazar** guarda `rechazadas` y oculta el banner | Pasa |
| La decisión se mantiene al cambiar de página | Pasa |

### 4.3 Inicio

| Prueba | Resultado |
| --- | --- |
| Slider con los tres textos sugeridos | Pasa |
| Avance automático (cambio de diapositiva tras ~5 s) | Pasa |
| Botón siguiente cambia de diapositiva | Pasa |
| **Contactar** baja a `#contactos` | Pasa |
| Resumen de 6 productos con precio en soles | Pasa |
| Cuatro pasos para pedir gas | Pasa |
| Cinco reseñas | Pasa |
| Centrales, correo `pedidos@pingas.example` y horario | Pasa |

### 4.4 Cobertura

| Prueba | Resultado |
| --- | --- |
| Estado inicial pide un criterio de búsqueda | Pasa |
| Búsqueda vacía muestra aviso | Pasa |
| `Miraflores` muestra zona cubierta, local y teléfono | Pasa |
| `Chorrillos` muestra zona sin cobertura y las centrales | Pasa |
| `victor larco` encuentra **Víctor Larco** (sin tilde) | Pasa |
| Listado de 6 locales | Pasa |
| Filtro por Arequipa deja 2 locales | Pasa |
| Bloque “Por qué nosotros” con las cuatro razones | Pasa |

### 4.5 Productos y pedido

| Prueba | Resultado |
| --- | --- |
| Catálogo con 8 productos y precios `S/` | Pasa |
| Filtro **Cilindros** deja 3 tarjetas | Pasa |
| **Agregar** suma al carrito y actualiza el total | Pasa |
| Cambio de cantidad recalcula el total (`2 × 58.00 = 116.00`) | Pasa |
| Cantidad 11 se limita a 10 | Pasa |
| **Quitar** vacía el ítem | Pasa |
| El carrito sobrevive a recarga y al cambio de página | Pasa |
| Contador del header lee el carrito | Pasa |
| Pedido vacío muestra resumen y errores por campo | Pasa |
| Pedido válido muestra código `PG-734178`, total y central de Lima | Pasa |
| Tras confirmar, el carrito queda vacío | Pasa |
| Centrales visibles con carrito vacío | Pasa |
| En escritorio el carrito queda al costado del catálogo | Pasa |
| JSON inválido en `pingas.carrito` se recupera como carrito vacío | Pasa |

### 4.6 Ayuda

| Prueba | Resultado |
| --- | --- |
| Cuatro beneficios premium desde datos | Pasa |
| Cuatro métodos de pago mock, con aviso de cobro por central | Pasa |
| Seis preguntas frecuentes | Pasa |
| El acordeón abre una pregunta y cierra la anterior | Pasa |

---

## 5. Hallazgos

### 5.1 Funcional — pedido en zona no cubierta

En **Productos**, al elegir Lima el distrito **Chorrillos** aparece en la lista. La validación acepta ciudad y distrito si existen en los datos, aunque `cubierta` sea `false`.

En **Cobertura**, Chorrillos sí se informa como zona no habilitada. El pedido no replica ese criterio.

**Impacto:** se puede confirmar un pedido mock hacia una zona marcada sin cobertura.  
**Sugerencia para la revisión humana:** decidir si el formulario debe listar solo zonas cubiertas o rechazar el envío.

### 5.2 Menores

1. **Imágenes.** Los datos apuntan a archivos como `assets/img/cilindro-10kg.png`, pero la carpeta no tiene esas imágenes. La interfaz usa bloques de color, permitido por la arquitectura.
2. **Indicadores del slider.** Los puntos miden unos 12 px. Los botones anterior/siguiente sí llegan a 44 px.
3. **Anclas con header fijo.** Al usar **Contactar**, el título de Contactos puede quedar tapado por el header sticky.
4. **Búsqueda amplia.** Buscar `Miraflores` también muestra San Isidro, porque ambas zonas usan el local “Pin-Gas Miraflores”.
5. **Contacto.** Teléfonos y correo se muestran como texto. La arquitectura permite `tel:` y `mailto:` como simulación; no son obligatorios.
6. **Teléfono del pedido.** Un número de 9 dígitos que no empieza por 9 también puede pasar, porque la regla local acepta 7 a 9 dígitos.

---

## 6. Checklist de entrega

| Ítem | Estado |
| --- | --- |
| Las cuatro páginas abren y el menú marca la actual | Cumple |
| Header, footer y cookies en todas las páginas | Cumple |
| Slider automático y manual | Cumple |
| Inicio muestra productos, pasos, reseñas y contactos | Cumple |
| Cobertura encuentra un distrito válido | Cumple |
| Cobertura informa zona no habilitada | Cumple |
| Productos filtra, agrega y calcula total en soles | Cumple |
| El carrito permanece al recargar | Cumple |
| El formulario rechaza datos incompletos y carrito vacío | Cumple |
| Pedido válido muestra código `PG-` y central | Cumple |
| Ayuda muestra beneficios, pagos y FAQ | Cumple |
| Datos desde `js/data/` y sin llamadas de red | Cumple |
| Interfaz usable en vista estrecha y escritorio | Cumple, con detalles menores |
| Arquitectura fuera de `archivos/` | Cumple |

---

## 7. Pendiente para revisión humana

- Recorrido completo con teclado y foco visible.
- Contraste y lectura en móvil real.
- Confirmar pausa del slider al pasar el cursor o enfocar un control.
- Validar teléfonos límite (6, 7, 9 y 10 dígitos).
- Decidir el tratamiento de Chorrillos en el formulario de pedido.
- Revisar si se agregan imágenes o se dejan los bloques de color.
- Probar el sitio abriendo `archivos/index.html` también como archivo local, si ese es el modo de entrega.

---

## 8. Cierre

La implementación sigue la arquitectura y cubre los flujos simples de Inicio, Cobertura, Productos y Ayuda. Esta pasada no reemplaza la prueba manual completa.
