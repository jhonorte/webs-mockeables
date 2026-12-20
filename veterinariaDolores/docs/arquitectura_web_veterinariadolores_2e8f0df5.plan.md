---
name: Arquitectura Web VeterinariaDolores
overview: Arquitectura SPA en HTML, CSS y JavaScript puro para VeterinariaDolores con paleta blanco, amarillo cálido y gris carbón, simulación completa en localStorage e inventario detallado de imágenes con placeholders automáticos.
todos:
  - id: shell-and-styles
    content: Crear shell SPA en index.html y sistema de estilos blanco/amarillo/carbón en css/styles.css (incluyendo cuadros flotantes, modales y placeholders de imagen)
    status: pending
  - id: data-and-state
    content: Implementar js/mockData.js, js/state.js (localStorage) y js/components.js (renderImage con fallback, modales y toasts)
    status: pending
  - id: views-inicio-galeria
    content: Construir vistas SPA js/views/inicio.js y js/views/galeria.js con lightbox, filtros y creación de testimonios
    status: pending
  - id: views-servicios-historia
    content: Construir vistas SPA js/views/servicios.js (cuadros flotantes + agendamiento) y js/views/historia.js (nosotros extenso + blog e inscripciones)
    status: pending
  - id: router-and-verify
    content: Conectar router SPA y gestor global de Mis Citas en js/app.js y verificar flujos interactivos y responsive
    status: pending
isProject: false
---

# Arquitectura Web SPA - VeterinariaDolores

## 1. Decisiones Arquitectónicas y Sistema Visual

- **Arquitectura**: Single-Page Application (SPA) en un único `index.html` con enrutamiento por hash (`#inicio`, `#galeria`, `#servicios`, `#historia`), permitiendo navegar sin recargar y usar el historial del navegador.
- **Compatibilidad local sin servidor**: Scripts modulares clásicos bajo un namespace global (`window.VetApp`) cargados en orden desde `index.html`, evitando bloqueos CORS al abrir `index.html` directamente desde el sistema de archivos (`file://`).
- **Paleta de colores (Blanco + Amarillo cálido + Gris carbón)**:
  - Fondo principal: Blanco puro (`#FFFFFF`) y superficie cálida secundaria (`#FFFDF6`).
  - Acento principal: Amarillo cálido (`#F5C400`), amarillo hover (`#E0B000`) y amarillo suave para fondos/badges (`#FFF4C2`).
  - Tipografía y contraste: Gris carbón oscuro (`#1F2421`) para títulos/texto principal y gris medio (`#5A625D`) para descripciones; bordes sutiles (`#EAE6D9`).
- **Persistencia mockeable**: Estado gestionado en `localStorage` con datos iniciales realistas y botón discreto para restablecer la demo en cualquier momento.

```mermaid
flowchart TD
    IndexShell["index.html (Header, Main, Modales, Footer)"] --> Router["js/app.js (Hash Router)"]
    MockData["js/mockData.js (Datos iniciales)"] --> State["js/state.js (localStorage)"]
    State --> Router
    Components["js/components.js (Placeholders, Modales, Toasts)"] --> ViewsGroup
    Router --> ViewsGroup
    subgraph ViewsGroup [Vistas SPA]
        VInicio["js/views/inicio.js"]
        VGaleria["js/views/galeria.js"]
        VServicios["js/views/servicios.js"]
        VHistoria["js/views/historia.js"]
    end
```

---

## 2. Estructura de Archivos del Proyecto

- `index.html`: Shell persistente (header fijo con logo, menú de 4 vistas, botón CTA "Agendar Cita" y acceso "Mis Citas" con contador), `<main id="app-view">`, contenedor de modales (detalle de servicio, lightbox de galería, lector de blog, gestor de citas) y footer.
- `css/styles.css`: Variables CSS, tipografía, grillas responsivas, tarjetas flotantes con elevación interactiva, sistema de placeholders de imagen, modales y animaciones de cambio de vista.
- `js/mockData.js`: Catálogo mock centralizado de locales, servicios, horarios, galería, testimonios, historia/equipo, investigaciones y eventos.
- `js/state.js`: Lectura/escritura en `localStorage` para citas agendadas, testimonios nuevos, inscripciones a eventos y mensajes de contacto.
- `js/components.js`: Renderizador inteligente de imágenes (`renderImage`) con fallback automático a placeholder informativo cuando la imagen aún no está colocada, además de estrellas, toasts y modales.
- `js/views/inicio.js`: Renderizado y eventos del módulo Inicio.
- `js/views/galeria.js`: Renderizado y eventos del módulo Galería y Testimonios.
- `js/views/servicios.js`: Renderizado y eventos del módulo Servicios y Agendamiento.
- `js/views/historia.js`: Renderizado y eventos del módulo Historia, Investigaciones y Eventos.
- `js/app.js`: Inicialización, navegación hash, menú móvil y modal global de "Mis Citas".
- `assets/img/`: Carpeta destinada a las imágenes que colocarás personalmente.

---

## 3. Detalle por Módulo y Estructura de Contenido

### Módulo 1: Inicio (`#inicio`)
- **Presentación corta (Hero)**: Titular de bienvenida de `VeterinariaDolores`, subtítulo breve de propuesta de valor (atención integral y cálida), dos botones CTA ("Agendar cita" hacia `#servicios` y "Conocer servicios"), imagen principal a la derecha y 3 indicadores rápidos (ej. años de experiencia, sedes disponibles, atención de urgencias).
- **Locales**: Grilla de 3 tarjetas de sedes simuladas (Sede Centro, Sede Norte, Sede Sur), cada una con foto, dirección, horario, teléfono, estado visual ("Abierto hoy") y botón "Agendar en esta sede" (preselecciona el local en `#servicios`).
- **Servicios disponibles (Resumen)**: Vista previa de 4 a 6 servicios principales con ícono/etiqueta, descripción corta y enlace directo "Ver todos los servicios" hacia `#servicios`.
- **Nosotros resumen**: Bloque en dos columnas con imagen de la clínica/equipo, reseña corta de filosofía y misión de `VeterinariaDolores`, y botón "Leer nuestra historia completa" hacia `#historia`.
- **Contactos**: Columna izquierda con datos directos (teléfono central, WhatsApp simulado, correo, horario general y redes); columna derecha con formulario mockeable (nombre, correo/teléfono, sede de interés, mensaje) que valida, guarda el envío en estado simulado y muestra confirmación visual.

### Módulo 2: Galería y Testimonios (`#galeria`)
- **Galería de mascotas en cuidado veterinario**:
  - Barra de filtros por categoría (`Todos`, `Consultas`, `Vacunación`, `Estética`, `Diagnóstico y Recuperación`).
  - Grilla responsiva de tarjetas fotográficas con título breve del cuidado, nombre de la mascota y etiqueta de categoría.
  - Al hacer clic en una foto se abre un **Lightbox modal** con la imagen ampliada, descripción del caso veterinario y navegación Anterior/Siguiente.
- **Experiencias de clientes (Testimonios)**:
  - Resumen superior de satisfacción (promedio de calificación en estrellas y total de reseñas).
  - Tarjetas de testimonios positivos con avatar de iniciales (o foto opcional), nombre del dueño, nombre/especie de la mascota, puntuación en estrellas, fecha y comentario.
  - Botón y formulario mockeable **"Compartir mi experiencia"** (nombre, mascota, puntuación de 1 a 5 estrellas, comentario) que añade el testimonio en tiempo real y lo persiste en `localStorage`.

### Módulo 3: Servicios (`#servicios`)
- **Cuadros flotantes con servicios de veterinaria**:
  - Filtro rápido por tipo de atención (`Todos`, `Medicina`, `Prevención`, `Diagnóstico`, `Bienestar`).
  - Tarjetas flotantes con fondo blanco, borde sutil, acento superior amarillo, sombra suave y efecto de elevación interactiva al hover. Cada tarjeta muestra nombre del servicio, resumen corto, duración estimada y rango de precio referencial.
  - Al hacer clic en un cuadro flotante se abre un **modal de detalle** con qué incluye el servicio, recomendaciones previas, sedes donde aplica y el botón **"Agendar este servicio"**, que cierra el modal, hace scroll suave al formulario y preselecciona ese servicio.
- **Agendar citas (Simulación completa)**:
  - Formulario estructurado por pasos visuales claros: selección de local, servicio veterinario, fecha, bloque horario disponible (deshabilitando automáticamente horas ya reservadas en ese local/fecha en el estado mock), datos de la mascota (nombre, especie, raza/edad) y datos del propietario (nombre, teléfono, notas).
  - Al confirmar se genera un código de reserva simulado (ej. `VD-4821`), se guarda en `localStorage`, se actualiza el badge de **"Mis Citas"** en el header y se muestra un comprobante modal.
  - Desde **"Mis Citas"** en el header el usuario puede consultar sus reservas mockeadas y cancelar citas (liberando el horario).

### Módulo 4: Historia (`#historia`)
- **Nosotros extenso**:
  - Portada institucional con historia completa de `VeterinariaDolores`, pilares (Misión, Visión y Valores en tarjetas blanco/amarillo).
  - Línea de tiempo interactiva o visual con hitos clave de la veterinaria (fundación, nuevas sedes, laboratorio propio, programas comunitarios).
  - Sección **Nuestro Equipo**: 4 tarjetas de médicos veterinarios (foto, nombre, especialidad y breve biografía).
- **Blog de investigaciones y eventos**:
  - Pestañas/filtros para alternar entre `Todos`, `Investigaciones` y `Eventos`.
  - **Investigaciones**: Tarjetas de artículos clínicos/divulgativos (imagen, fecha, autor del equipo, categoría y resumen) con botón "Leer artículo" que abre un modal de lectura completa.
  - **Eventos**: Tarjetas de jornadas de vacunación, charlas o campañas de adopción (imagen, fecha, sede, cupos simulados) con botón mockeable **"Inscribirme al evento"** que guarda la inscripción en `localStorage`, descuenta un cupo visualmente y permite cancelar la inscripción.

---

## 4. Inventario de Imágenes para `assets/img/`

El componente `renderImage` intentará cargar cada ruta automáticamente; mientras el archivo no exista en `assets/img/`, renderizará un placeholder estilizado con el nombre exacto del archivo y su proporción recomendada para que puedas ir colocándolas cuando desees sin romper el diseño.

- **Inicio e Identidad**:
  - `assets/img/logo-veterinaria.png` — Logo de VeterinariaDolores (fondo transparente, opcional; tiene respaldo con insignia tipográfica).
  - `assets/img/hero-inicio.jpg` — Veterinario atendiendo mascota en consulta luminosa (`16:10`, ej. 1200x750 px).
  - `assets/img/nosotros-resumen.jpg` — Equipo veterinario o interior moderno de la clínica (`4:3`, ej. 800x600 px).
- **Locales**:
  - `assets/img/local-centro.jpg` — Fachada o recepción Sede Centro (`16:10`, ej. 800x500 px).
  - `assets/img/local-norte.jpg` — Fachada o recepción Sede Norte (`16:10`, ej. 800x500 px).
  - `assets/img/local-sur.jpg` — Fachada o recepción Sede Sur (`16:10`, ej. 800x500 px).
- **Galería de Mascotas en Cuidado**:
  - `assets/img/galeria-01.jpg` — Perro en consulta general (`4:3`, ej. 800x600 px).
  - `assets/img/galeria-02.jpg` — Cachorro en control de vacunación (`4:3`).
  - `assets/img/galeria-03.jpg` — Gato en revisión clínica tranquila (`4:3`).
  - `assets/img/galeria-04.jpg` — Mascota en baño y estética veterinaria (`4:3`).
  - `assets/img/galeria-05.jpg` — Procedimiento de ecografía o diagnóstico (`4:3`).
  - `assets/img/galeria-06.jpg` — Mascota en recuperación / cuidados especiales (`4:3`).
- **Historia y Equipo**:
  - `assets/img/historia-principal.jpg` — Fotografía institucional del equipo/clínica (`16:9`, ej. 1280x720 px).
  - `assets/img/equipo-01.jpg` — Retrato Médico Veterinario 1 (`1:1`, ej. 500x500 px).
  - `assets/img/equipo-02.jpg` — Retrato Médico Veterinario 2 (`1:1`, ej. 500x500 px).
  - `assets/img/equipo-03.jpg` — Retrato Médico Veterinario 3 (`1:1`, ej. 500x500 px).
  - `assets/img/equipo-04.jpg` — Retrato Médico Veterinario 4 (`1:1`, ej. 500x500 px).
- **Blog de Investigaciones y Eventos**:
  - `assets/img/blog-01.jpg` — Portada investigación sobre nutrición preventiva (`16:10`).
  - `assets/img/blog-02.jpg` — Portada investigación sobre salud dental canina y felina (`16:10`).
  - `assets/img/blog-03.jpg` — Portada investigación sobre bienestar geriátrico en mascotas (`16:10`).
  - `assets/img/evento-01.jpg` — Portada campaña de vacunación comunitaria (`16:10`).
  - `assets/img/evento-02.jpg` — Portada taller de primeros auxilios para tutores (`16:10`).

---

## 5. Verificación Prevista

- Navegación SPA fluida entre `#inicio`, `#galeria`, `#servicios` y `#historia` en escritorio y móvil.
- Validación de acciones mockeadas y persistencia al recargar la página (`localStorage`): agendar y cancelar citas, agregar testimonios, inscribirse a eventos y enviar formulario de contacto.
- Comprobación visual de contraste blanco/amarillo/carbón, cuadros flotantes con modal de servicio y placeholders limpios para todas las imágenes pendientes en `assets/img/`.
