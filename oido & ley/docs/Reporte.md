# Reporte de revisión — Oído & Ley

**Fecha:** 18 de diciembre de 2026  
**Archivos revisados:** `archivos/index.html` y `arquitectura_web_oido_y_ley_af4710a1.plan.md`  
**Veredicto:** **Cumple sustancialmente con la arquitectura acordada.**

## Alcance y excepciones aprobadas

Esta revisión considera como decisiones posteriores válidas:

1. **El mapa de la página de inicio fue descartado.** Su ausencia no se registra como incumplimiento. La implementación conserva la función de localizar sedes mediante filtro de servicio, botones por ciudad y un panel dinámico.
2. **Se retiraron los enlaces clicables de correo y teléfono.** No existen enlaces `mailto:` ni `tel:`. Los datos de contacto continúan mostrándose como texto, lo cual se considera correcto porque la instrucción recibida se refiere a quitar los enlaces, no el contenido.

## Cumplimientos comprobados

### Arquitectura técnica

- Existe un único `index.html` autocontenido, con HTML, CSS y JavaScript embebidos.
- No usa librerías, hojas de estilo, scripts, imágenes ni fuentes externas.
- La estructura incluye `header`, `main`, cuatro vistas, modal reutilizable, `footer` y script.
- El código JavaScript está organizado internamente en datos mock, estado, router, renderizadores, eventos y módulos funcionales.
- Por no tener dependencias de red, la página mantiene la condición prevista de funcionamiento offline.

### SPA y navegación

- Están implementadas las cuatro rutas previstas: `#inicio`, `#expedientes`, `#especialidades` y `#guias`.
- La barra de navegación es persistente y marca la vista activa con `aria-current`.
- Los títulos del documento cambian según la vista.
- Los enlaces profundos con parámetros funcionan. Se comprobó la precarga de sede, especialidad y abogado en el formulario.
- En una prueba funcional, cada ruta mostró una sola vista activa y el modal de lectura abrió correctamente.

### Diseño visual y adaptación

- Se respetan los colores principales definidos: azul noche `#0B192C`, azul elevado `#13294B`, blanco/marfil y oro antiguo `#C5A059`.
- Se implementaron tokens para color, tipografía, espaciado, radios y sombras.
- Se usan fuentes del sistema, por lo que no se depende de descargas externas.
- Hay diseños responsivos para escritorio, tableta y móvil, además de menú móvil.
- Se contempla `prefers-reduced-motion`.

### Inicio

- Incluye hero institucional, propuesta de valor y doble llamada a la acción.
- La función originalmente asociada al mapa se mantiene mediante filtros y selección de sedes.
- Están presentes las cinco sedes acordadas: Lima, Arequipa, Trujillo, Cusco y Piura.
- El panel de sede presenta dirección, horario, servicios y abogados disponibles.
- Se muestran cuatro especialidades destacadas y un bloque institucional de contacto.

### Expedientes y abogados

- Incluye el flujo explicativo de cuatro pasos.
- El formulario contempla cliente, documento, ciudad, especialidad, abogado opcional, urgencia y resumen.
- Hay validación del lado del cliente y mensajes de error asociados a los campos.
- La autoasignación de abogado prioriza sede y especialidad, con alternativa remota.
- Se generan códigos correlativos con formato `OL-2026-XXXX`.
- Los expedientes se guardan en `localStorage`, se listan y permiten consultar detalle o eliminarse.
- La precarga desde especialidades, sedes, abogados, guías y artículos funciona.

### Especialidades

- Están implementadas las seis áreas enumeradas en el documento de arquitectura.
- Se puede filtrar por materia y ciudad.
- Cada área muestra descripción, abogados, colegiatura, sede y acción para abrir un expediente preseleccionado.
- Los correos y teléfonos de abogados son texto plano, no enlaces.

### Guías y artículos

- Las guías y los artículos están claramente separados.
- Existen filtros por categoría.
- Las guías tienen lectura completa en modal y descarga simulada.
- Los artículos incluyen fecha, autor, categoría, tiempo de lectura y contenido completo.
- Los contenidos incluyen aviso de que son material orientativo de demostración.

### Datos y accesibilidad

- Los datos son ficticios, coherentes con Perú y relacionados por identificadores.
- Se usa una fuente central `MOCK_DATA` para sedes, especialidades, abogados, guías y artículos.
- Hay enlace para saltar al contenido, etiquetas de formulario, estados `aria-live`, foco visible, navegación por teclado y uso de `<dialog>`.
- El formulario informa que los datos se almacenan únicamente en el navegador e incluye consentimiento.

## Hallazgos pendientes

### Prioridad media — Contraste insuficiente del oro oscuro sobre fondos claros

El color `#A8843F` se usa en textos pequeños como encabezados auxiliares, enlaces de tarjetas y contadores. Su contraste calculado es:

- **3.48:1 sobre blanco `#FFFFFF`**
- **3.27:1 sobre marfil `#F7F8FA`**

Para texto normal, WCAG AA exige al menos **4.5:1**. Por tanto, la afirmación arquitectónica de contraste WCAG AA no se cumple en todos los textos. El oro `#C5A059` sobre azul noche sí alcanza aproximadamente **7.18:1**.

**Recomendación:** oscurecer el token usado para texto dorado sobre fondos claros o reservar el oro actual para elementos grandes, decorativos y fondos.

### Prioridad baja — Persistencia incompleta de filtros

El documento de arquitectura contempla persistir los filtros activos en `localStorage`. La implementación guarda el servicio y la sede de Inicio, pero los filtros de Especialidades y Guías permanecen solo en memoria y se reinician al recargar la página.

**Recomendación:** guardar también materia, ciudad y categoría activa, o documentar expresamente que solo se persiste el estado de Inicio.

### Prioridad baja — Texto de expedientes de ejemplo puede quedar desactualizado

La sección afirma que “los dos primeros son ejemplos”, pero esos expedientes se pueden eliminar y el mensaje permanece igual. Después de eliminarlos, el texto deja de describir el estado real.

**Recomendación:** generar ese mensaje según la cantidad de expedientes marcados como ejemplo.

## Observación para una eventual versión de producción

El almacenamiento de nombres, documentos, teléfonos, correos y resúmenes legales en `localStorage` es coherente con la maqueta acordada, pero no sería apropiado como almacenamiento definitivo de datos reales. Una versión productiva necesitaría backend seguro, autenticación, controles de acceso, cifrado y una política completa de conservación de datos.

## Conclusión

El HTML implementa correctamente la estructura, identidad visual, navegación y funciones centrales definidas en la arquitectura. Las dos variaciones indicadas por el cliente —eliminar el mapa y retirar enlaces clicables de correo/teléfono— están respetadas. No se encontraron bloqueos funcionales en las rutas principales ni en los enlaces profundos probados.

La página puede considerarse **aprobada con observaciones**. El único hallazgo que afecta directamente una exigencia de calidad declarada es el contraste de ciertos textos dorados; los demás son ajustes menores de persistencia y consistencia del contenido.
