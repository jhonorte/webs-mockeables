---
name: Arquitectura Pin-Gas
overview: "Crear un documento de arquitectura en Markdown que defina cómo construir Pin-Gas: sitio multi-HTML mockeable, en español, para una distribuidora de gas en Lima, Arequipa y Trujillo, con paleta azul, blanco y morado."
todos:
  - id: write-architecture-md
    content: Redactar ARQUITECTURA.md con mapa del sitio, estructura de archivos, diseño, páginas, datos mock, módulos JS, flujos y checklist
    status: pending
isProject: false
---

# Documento de arquitectura Pin-Gas

## Entregable

Crear [`ARQUITECTURA.md`](ARQUITECTURA.md) en la raíz del proyecto. El documento será la guía para programar el sitio; en esta fase no se implementa HTML, CSS ni JS.

El sitio queda definido así:

- Marca: **Pin-Gas**
- Idioma: español
- Mercado mock: Perú, con cobertura en **Lima, Arequipa y Trujillo**
- Moneda: soles (`S/`)
- Stack: HTML, CSS y JavaScript vanilla
- Datos: 100% mock, en archivos JS o JSON locales
- Navegación: multi-HTML, con CSS y JS compartidos

## Decisiones de arquitectura que el documento fijará

### Páginas

Tres páginas obligatorias, más una de ayuda para las ideas extra:

- [`index.html`](index.html): cookies, hero/slider automático, botón de contacto, productos y servicios, pasos para pedir gas, reseñas y contactos
- [`cobertura.html`](cobertura.html): búsqueda de cobertura por ciudad, distrito o código, listado de locales y números, y bloque “Por qué nosotros”
- [`productos.html`](productos.html): tipos de producto, carrito, formulario de pedido, confirmación mock y números de central
- [`ayuda.html`](ayuda.html): beneficios premium, métodos de pago mock y preguntas frecuentes

### Estructura de archivos

```
Pin-Gas/
  index.html
  cobertura.html
  productos.html
  ayuda.html
  ARQUITECTURA.md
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
    cookies.js
    slider.js
    cart.js
    coverage.js
    order.js
    nav.js
    main.js
  assets/img/
```

### Datos mock

El documento definirá esquemas y ejemplos para:

- Productos: cilindros 10 kg, 15 kg y 45 kg, recarga, instalación y servicios
- Cobertura: ciudades, distritos, locales, horarios y teléfonos peruanos
- Contactos de central por ciudad
- Reseñas, FAQ, métodos de pago y beneficios premium

El carrito persistirá en `localStorage`. El pedido no enviará datos a un servidor: validará el formulario, mostrará un número de pedido mock y los teléfonos de la central correspondiente.

### Diseño y comportamiento

- Paleta: azul primario, blanco de fondo y morado de acento, con tokens CSS
- Header y footer compartidos en todas las páginas
- Banner de cookies con aceptar/rechazar y persistencia
- Slider horizontal automático con controles manuales
- Búsqueda de cobertura en cliente, con estados vacío, encontrado y fuera de zona
- Carrito: agregar, quitar, cambiar cantidad y total en soles
- Formulario de pedido con validación básica y confirmación
- Accesibilidad básica: contraste, `alt`, labels, foco visible y `aria` en slider, carrito y cookies
- Responsive: móvil, tablet y escritorio

### Criterios de implementación

El documento incluirá convenciones de nombres, orden de carga de scripts, responsabilidades de cada archivo JS, flujo de usuario y una lista de verificación para que los programadores sepan cuándo la página está completa.

## Contenido del documento

1. Objetivo, alcance y restricciones
2. Mapa del sitio y navegación
3. Estructura de archivos
4. Sistema de diseño
5. Especificación página por página
6. Modelos de datos mock
7. Módulos JavaScript y estado
8. Flujos: cookies, cobertura, carrito y pedido
9. Accesibilidad, responsive y calidad
10. Checklist de entrega

## Fuera de alcance de esta fase

No se crearán las páginas ni los assets. Solo el documento de arquitectura.