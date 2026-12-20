---
name: Arquitectura Web Oido y Ley
overview: Diseñar y documentar en ARQUITECTURA.md los planos completos de la web del bufete Oído & Ley como un único archivo index.html autocontenido tipo SPA, con mapa SVG interactivo del Perú, paleta azul noche/blanco/oro antiguo y datos 100% mockeables.
todos:
  - id: arch-foundation-design
    content: Definir en ARQUITECTURA.md la vision tecnica, sistema de diseno (azul noche, blanco y oro antiguo) y anatomia interna del archivo unico index.html
    status: pending
  - id: arch-views-flows
    content: Documentar los planos funcionales, wireframes y flujos interactivos de las 4 vistas (Inicio con mapa SVG de Peru, Expedientes y Abogados, Especialidades y Guias/Articulos)
    status: pending
  - id: arch-mock-data-model
    content: Especificar el modelo de datos 100% mockeables para Peru (JSON de sedes, especialidades, abogados, expedientes, guias y articulos), relaciones y persistencia en localStorage
    status: pending
  - id: arch-a11y-checklist
    content: Incluir directrices de accesibilidad, responsividad y checklist de implementacion en ARQUITECTURA.md y verificar coherencia integral del documento
    status: pending
isProject: false
---

# Arquitectura Web: Oído & Ley (Single-File SPA — Perú)

## Decisiones de arquitectura definidas

- **Formato técnico**: Un único archivo `index.html` 100% autocontenido (HTML5 semántico + CSS3 + JavaScript vanilla embebidos), ejecutable offline con doble clic y sin dependencias externas.
- **Navegación SPA**: Enrutamiento interno por hash/estado (`#inicio`, `#expedientes`, `#especialidades`, `#guias`) con barra de navegación persistente, indicador de vista activa y enlaces profundos (por ejemplo, saltar desde una especialidad o un abogado al formulario de expediente prellenado).
- **Identidad visual y paleta**:
  - Primario: Azul noche (`#0B192C` y variante `#13294B` para superficies elevadas).
  - Fondo y contraste: Blanco puro (`#FFFFFF`) y blanco marfil (`#F7F8FA`) para descanso visual.
  - Tercer color (acento elegido): **Oro antiguo / Dorado champán** (`#C5A059` y hover `#A8843F`), que refuerza la sobriedad institucional del sector legal y ofrece contraste limpio tanto sobre azul noche como sobre blanco.
- **Contexto geográfico y datos mock**: 100% mockeados en memoria y `localStorage`, ambientados en **Perú** (sedes en Lima, Arequipa, Trujillo, Cusco y Piura; especialidades y guías basadas en el marco jurídico peruano).

## Diagrama de arquitectura del Single-File HTML

```mermaid
flowchart TD
    Shell["index.html (Archivo Unico Autocontenido)"]
    Shell --> CSS["Capa CSS (Tokens, Layout, Responsive)"]
    Shell --> Header["Header Persistente (Logo + Nav SPA)"]
    Shell --> Main["Contenedor de Vistas (Main)"]
    Shell --> Modal["Modal Reutilizable (Lectura y Confirmaciones)"]
    Shell --> JS["Capa JS Inline"]

    JS --> MockData["MOCK_DATA (Sedes, Especialidades, Abogados, Guias, Articulos)"]
    JS --> Store["Estado + localStorage (Expedientes creados, Filtros activos)"]
    JS --> Router["Hash Router (#inicio, #expedientes, #especialidades, #guias)"]

    Router --> V1["Vista Inicio (Hero, Mapa SVG Peru, Especialidades, Contacto)"]
    Router --> V2["Vista Expedientes (Pasos + Formulario + Historial Mock)"]
    Router --> V3["Vista Especialidades (Cuadros + Lista de Abogados y Contacto)"]
    Router --> V4["Vista Guias y Articulos (Guias Legales + Articulos + Lector)"]

    V3 -->|"Preseleccionar abogado/especialidad"| V2
    V1 -->|"Filtrar ciudad por servicio"| MockData
    V2 -->|"Guardar expediente mock"| Store
    V4 -->|"Abrir contenido completo"| Modal
```

## Estructura del entregable `[ARQUITECTURA.md](ARQUITECTURA.md)`

El documento de arquitectura se creará en `[ARQUITECTURA.md](ARQUITECTURA.md)` con las siguientes secciones detalladas y listas para servir como plano directo de implementación:

- **1. Visión general y restricciones técnicas**: alcance del bufete Oído & Ley, estrategia de archivo único autocontenido, soporte de navegadores y cero dependencias obligatorias.
- **2. Sistema de diseño y tokens CSS**:
  - Definición completa de variables `:root` (azul noche, blanco, oro antiguo, grises neutros y estados semánticos).
  - Sistema tipográfico con pilas de fuentes editoriales nativas (serif clásica para titulares jurídicos + sans-serif legible para formularios y listados, con respaldo offline).
  - Rejilla, espaciado, radios, elevaciones y breakpoints responsivos (móvil, tablet y escritorio).
- **3. Anatomía interna de `index.html`**:
  - Mapa exacto de bloques dentro del archivo (`<head>`, `<style>`, `<header>`, `<main>` con las 4 secciones/vistas, `<dialog>` modal, `<footer>` y `<script>`).
  - Arquitectura JavaScript modularizada mediante patrones IIFE/namespaces internos: `MOCK_DATA`, `State`, `Router`, `Renderers` y `Events`.
- **4. Planos funcionales de las 4 vistas**:
  - **Página de inicio (`#inicio`)**:
    - Presentación corta (Hero institucional con propuesta de valor y CTA doble).
    - Mapa vectorial SVG del Perú interactivo: silueta estilizada del Perú con pines clicables para Lima, Arequipa, Trujillo, Cusco y Piura, selector de tipo de servicio que resalta solo las sedes que brindan esa especialidad y panel lateral dinámico con dirección, teléfono, horario y abogados disponibles en esa sede.
    - Bloque de especialidades destacadas (muestra de 4 áreas clave con salto directo a `#especialidades`).
    - Bloque de contactos institucionales (central telefónica, correo, sede principal en San Isidro - Lima, horarios y accesos rápidos).
  - **Expedientes y abogados (`#expedientes`)**:
    - Sección "Cómo funciona": línea de 4 pasos claros para encontrar al abogado ideal (registro del caso, emparejamiento por especialidad/ciudad, primera evaluación y seguimiento del expediente).
    - Formulario interactivo para abrir expedientes: campos de cliente, ciudad/sede, especialidad, abogado preferido (opcional o autoasignado), urgencia y resumen del caso; validación en cliente, generación de código correlativo (`OL-2026-XXXX`), guardado mock en `localStorage` y listado visible de "Mis expedientes registrados" para probar el flujo en vivo.
  - **Especialidades (`#especialidades`)**:
    - Filtro rápido por materia o ciudad.
    - Cuadros (tarjetas estructuradas) por especialidad legal (Corporativo y Societario, Laboral, Penal Económico, Civil y Familia, Tributario, Propiedad Intelectual y Protección al Consumidor).
    - Dentro de cada cuadro: descripción breve del área, lista integrada de abogados asignados (iniciales/avatar, nombre, colegiatura mock CAL/CAA/etc., sede) con su contacto directo (correo, teléfono) y botón para abrir un expediente preseleccionando especialidad y abogado.
  - **Guías y artículos (`#guias`)**:
    - Separación clara entre **Guías legales publicadas** (documentos prácticos paso a paso con descarga simulada o lectura completa en modal) y **Artículos legales de interés** (publicaciones editoriales con fecha, autor del bufete, categoría y tiempo de lectura).
    - Filtros por categoría legal y visor modal integrado para leer cualquier guía o artículo sin salir del único HTML.
- **5. Esquema de datos 100% mockeables (Perú)**:
  - Estructuras JSON exactas y relaciones entre entidades: `sedes`, `especialidades`, `abogados`, `guias`, `articulos` y `expedientes`.
  - Tabla de relaciones lógicas (descrita como lista de claves foráneas) para asegurar coherencia entre el mapa SVG, los cuadros de especialidades y el emparejamiento de abogados en el formulario.
- **6. Wireframes textuales, flujos de interacción y accesibilidad**:
  - Diagramas de bloques de pantalla (desktop y móvil) para cada vista.
  - Estándares de accesibilidad (contraste WCAG AA en azul noche/blanco/oro antiguo, navegación por teclado, roles ARIA para navegación SPA y modales) y lista de verificación para la futura fase de codificación del `index.html`.
