/* ==========================================================================
   mockData.js - Datos iniciales simulados (Módulo 1: Inicio)
   ========================================================================== */
(function (global) {
  'use strict';

  var VetApp = global.VetApp = global.VetApp || {};

  VetApp.MockData = {
    marca: {
      nombre: 'VeterinariaDolores',
      lema: 'Atención integral y cálida para quienes más quieres'
    },

    hero: {
      titulo: 'Bienvenido a VeterinariaDolores',
      subtitulo: 'Cuidamos la salud y el bienestar de tu mascota con atención integral, profesional y llena de cariño.',
      imagen: { src: 'assets/img/hero-inicio.jpg', ratio: '16:10', alt: 'Veterinario atendiendo a una mascota en consulta' },
      indicadores: [
        { valor: '15+', etiqueta: 'Años de experiencia' },
        { valor: '3', etiqueta: 'Sedes disponibles' },
        { valor: '24/7', etiqueta: 'Atención de urgencias' }
      ]
    },

    /* dias: 0 = domingo ... 6 = sábado */
    locales: [
      {
        id: 'centro',
        nombre: 'Sede Centro',
        direccion: 'Av. Principal 123, Centro',
        horarioTexto: 'Lun a Sáb: 8:00 - 19:00',
        dias: [1, 2, 3, 4, 5, 6],
        telefono: '(01) 555-0101',
        imagen: { src: 'assets/img/local-centro.jpg', ratio: '16:10', alt: 'Fachada de la Sede Centro' }
      },
      {
        id: 'norte',
        nombre: 'Sede Norte',
        direccion: 'Calle Los Olivos 456, Zona Norte',
        horarioTexto: 'Lun a Dom: 9:00 - 20:00',
        dias: [0, 1, 2, 3, 4, 5, 6],
        telefono: '(01) 555-0202',
        imagen: { src: 'assets/img/local-norte.jpg', ratio: '16:10', alt: 'Fachada de la Sede Norte' }
      },
      {
        id: 'sur',
        nombre: 'Sede Sur',
        direccion: 'Jr. Las Flores 789, Zona Sur',
        horarioTexto: 'Lun a Vie: 8:30 - 18:00',
        dias: [1, 2, 3, 4, 5],
        telefono: '(01) 555-0303',
        imagen: { src: 'assets/img/local-sur.jpg', ratio: '16:10', alt: 'Fachada de la Sede Sur' }
      }
    ],

    /* Resumen de servicios para el Inicio (el catálogo completo vive en #servicios) */
    serviciosResumen: [
      { id: 'consulta-general', icono: 'activity', categoria: 'Medicina', nombre: 'Consulta general', descripcion: 'Revisión completa de tu mascota con diagnóstico y plan de cuidado personalizado.' },
      { id: 'vacunacion', icono: 'shield', categoria: 'Prevención', nombre: 'Vacunación', descripcion: 'Esquemas de vacunas y desparasitación para proteger a cachorros y adultos.' },
      { id: 'diagnostico-imagen', icono: 'search', categoria: 'Diagnóstico', nombre: 'Ecografía y diagnóstico', descripcion: 'Estudios por imagen y exámenes de laboratorio con resultados confiables.' },
      { id: 'estetica', icono: 'scissors', categoria: 'Bienestar', nombre: 'Baño y estética', descripcion: 'Baño medicado, corte e higiene para que tu mascota luzca y se sienta bien.' },
      { id: 'cirugia', icono: 'heart', categoria: 'Medicina', nombre: 'Cirugía y recuperación', descripcion: 'Procedimientos seguros con seguimiento postoperatorio cercano.' },
      { id: 'nutricion', icono: 'paw', categoria: 'Bienestar', nombre: 'Nutrición y control de peso', descripcion: 'Planes alimenticios adaptados a la edad, raza y necesidades de cada mascota.' }
    ],

    nosotrosResumen: {
      titulo: 'Más que una veterinaria, una segunda familia para tu mascota',
      parrafos: [
        'En VeterinariaDolores creemos que cada mascota merece atención con respeto, paciencia y cariño. Nuestro equipo combina experiencia clínica con un trato cercano para que tú y tu compañero se sientan en confianza.',
        'Nuestra misión es promover la salud y el bienestar animal a través de la prevención, el diagnóstico oportuno y la educación responsable a las familias.'
      ],
      puntos: ['Atención personalizada', 'Equipo especializado', 'Tecnología de diagnóstico', 'Cuidado con empatía'],
      imagen: { src: 'assets/img/nosotros-resumen.jpg', ratio: '4:3', alt: 'Equipo veterinario en la clínica' }
    },

    contacto: {
      telefono: '(01) 555-0100',
      whatsapp: '+51 999 000 111',
      correo: 'hola@veterinariadolores.com',
      horario: 'Lun a Sáb: 8:00 - 20:00 · Urgencias 24/7',
      redes: ['Facebook', 'Instagram', 'TikTok']
    },

    /* ---------- Módulo 2: Galería y Testimonios ---------- */
    galeriaCategorias: ['Consultas', 'Vacunación', 'Estética', 'Diagnóstico y Recuperación'],

    galeria: [
      {
        id: 'galeria-01', categoria: 'Consultas', titulo: 'Consulta general de rutina', mascota: 'Max',
        descripcion: 'Max, un labrador de 4 años, llegó para su chequeo anual. Revisamos peso, articulaciones, dientes y piel, y ajustamos su plan de alimentación para mantenerlo activo y saludable.',
        imagen: { src: 'assets/img/galeria-01.jpg', ratio: '4:3', alt: 'Perro durante una consulta general' }
      },
      {
        id: 'galeria-02', categoria: 'Vacunación', titulo: 'Primer control de vacunación', mascota: 'Coco',
        descripcion: 'Coco, un cachorro de 2 meses, recibió su primera dosis del esquema de vacunación junto con la desparasitación. Se portó como un campeón y salió con su carnet al día.',
        imagen: { src: 'assets/img/galeria-02.jpg', ratio: '4:3', alt: 'Cachorro en control de vacunación' }
      },
      {
        id: 'galeria-03', categoria: 'Consultas', titulo: 'Revisión clínica tranquila', mascota: 'Misha',
        descripcion: 'Misha, una gata de 6 años, fue revisada en un ambiente silencioso y sin estrés. Evaluamos su estado general y conversamos con su tutora sobre hábitos y enriquecimiento del hogar.',
        imagen: { src: 'assets/img/galeria-03.jpg', ratio: '4:3', alt: 'Gato en revisión clínica' }
      },
      {
        id: 'galeria-04', categoria: 'Estética', titulo: 'Baño y estética veterinaria', mascota: 'Nala',
        descripcion: 'Nala disfrutó de un baño con productos hipoalergénicos, corte de pelo y limpieza de oídos. La estética también es salud: ayuda a detectar a tiempo problemas en piel y pelaje.',
        imagen: { src: 'assets/img/galeria-04.jpg', ratio: '4:3', alt: 'Mascota en baño y estética' }
      },
      {
        id: 'galeria-05', categoria: 'Diagnóstico y Recuperación', titulo: 'Ecografía diagnóstica', mascota: 'Rocky',
        descripcion: 'A Rocky se le realizó una ecografía abdominal como parte de su estudio de control. El procedimiento fue rápido, indoloro y nos permitió descartar complicaciones.',
        imagen: { src: 'assets/img/galeria-05.jpg', ratio: '4:3', alt: 'Procedimiento de ecografía en una mascota' }
      },
      {
        id: 'galeria-06', categoria: 'Diagnóstico y Recuperación', titulo: 'Cuidados especiales en recuperación', mascota: 'Pelusa',
        descripcion: 'Pelusa se recupera de una cirugía menor en nuestra sala de cuidados especiales, con monitoreo constante, analgesia y mucho cariño del equipo hasta su alta.',
        imagen: { src: 'assets/img/galeria-06.jpg', ratio: '4:3', alt: 'Mascota en recuperación' }
      }
    ],

    testimonios: [
      {
        id: 't-01', nombre: 'Carolina Mendoza', mascota: 'Luna', especie: 'Perra', rating: 5, fecha: '2025-11-18',
        comentario: 'Atendieron a Luna con una paciencia increíble. Me explicaron cada paso del tratamiento y nos llamaron al día siguiente para saber cómo seguía. ¡Totalmente recomendados!'
      },
      {
        id: 't-02', nombre: 'Jorge Ramírez', mascota: 'Simón', especie: 'Gato', rating: 5, fecha: '2025-10-02',
        comentario: 'Simón es muy nervioso y aquí lo trataron con mucha calma. La sala de espera para gatos es un acierto. Volveremos siempre.'
      },
      {
        id: 't-03', nombre: 'Patricia Salazar', mascota: 'Thor', especie: 'Perro', rating: 4, fecha: '2025-09-14',
        comentario: 'Excelente servicio de vacunación y muy buena orientación sobre la alimentación de Thor. Solo pediría un poco más de horarios por la tarde.'
      },
      {
        id: 't-04', nombre: 'Andrés Quispe', mascota: 'Bimba', especie: 'Gata', rating: 5, fecha: '2025-08-27',
        comentario: 'Operaron a Bimba y la recuperación fue perfecta gracias al seguimiento del equipo. Se nota que aman lo que hacen.'
      },
      {
        id: 't-05', nombre: 'Lucía Fernández', mascota: 'Kiara', especie: 'Perra', rating: 5, fecha: '2025-07-09',
        comentario: 'El baño y la estética dejaron a Kiara hermosa y feliz. Además, detectaron una irritación en la piel a tiempo. Un trato muy profesional y cálido.'
      }
    ],

    /* ---------- Módulo 3: Servicios y Agendamiento ---------- */
    serviciosCategorias: ['Medicina', 'Prevención', 'Diagnóstico', 'Bienestar'],

    /* precios referenciales en soles (S/) */
    servicios: [
      {
        id: 'consulta-general', categoria: 'Medicina', icono: 'activity', nombre: 'Consulta general',
        resumen: 'Revisión completa de tu mascota con diagnóstico y plan de cuidado personalizado.',
        duracion: '30 min', precioMin: 50, precioMax: 80,
        incluye: ['Examen físico completo', 'Control de peso y temperatura', 'Evaluación de piel, oídos y dientes', 'Plan de cuidado y recomendaciones'],
        recomendaciones: ['Lleva el carnet de vacunación si lo tienes', 'Anota síntomas, cambios de apetito o conducta', 'Trae a tu mascota con correa o transportadora'],
        sedes: ['centro', 'norte', 'sur']
      },
      {
        id: 'cirugia', categoria: 'Medicina', icono: 'heart', nombre: 'Cirugía y recuperación',
        resumen: 'Procedimientos quirúrgicos seguros con seguimiento postoperatorio cercano.',
        duracion: '60 - 120 min', precioMin: 250, precioMax: 900,
        incluye: ['Evaluación preoperatoria', 'Anestesia y monitoreo continuo', 'Procedimiento quirúrgico', 'Controles postoperatorios'],
        recomendaciones: ['Ayuno de 8 horas para sólidos y 4 para agua', 'Evita bañar a tu mascota 48 horas antes', 'Programa a alguien que pueda cuidarla en casa los primeros días'],
        sedes: ['centro', 'sur']
      },
      {
        id: 'urgencias', categoria: 'Medicina', icono: 'shield', nombre: 'Urgencias veterinarias',
        resumen: 'Atención inmediata ante accidentes, intoxicaciones o cuadros de dolor agudo.',
        duracion: '45 min', precioMin: 90, precioMax: 250,
        incluye: ['Valoración inmediata (triaje)', 'Estabilización del paciente', 'Medicación de emergencia', 'Indicaciones de seguimiento'],
        recomendaciones: ['Mantén la calma y evita dar medicamentos humanos', 'Si fue una intoxicación, trae el envase del producto', 'Llama antes de salir para que preparemos la atención'],
        sedes: ['centro', 'norte']
      },
      {
        id: 'vacunacion', categoria: 'Prevención', icono: 'shield', nombre: 'Vacunación',
        resumen: 'Esquemas de vacunas para proteger a cachorros, gatitos y adultos.',
        duracion: '20 min', precioMin: 40, precioMax: 90,
        incluye: ['Revisión previa a la vacuna', 'Aplicación de la vacuna', 'Carnet de vacunación actualizado', 'Recordatorio de la próxima dosis'],
        recomendaciones: ['Tu mascota debe estar sana el día de la vacuna', 'Evita el baño 3 días antes y después', 'Trae el carnet anterior si existe'],
        sedes: ['centro', 'norte', 'sur']
      },
      {
        id: 'desparasitacion', categoria: 'Prevención', icono: 'paw', nombre: 'Desparasitación',
        resumen: 'Control de parásitos internos y externos adaptado a la edad y peso.',
        duracion: '20 min', precioMin: 25, precioMax: 60,
        incluye: ['Pesaje y cálculo de dosis', 'Antiparasitario interno', 'Tratamiento contra pulgas y garrapatas', 'Calendario de repetición'],
        recomendaciones: ['Indícanos la última fecha de desparasitación', 'Informa si tu mascota está gestando o lactando'],
        sedes: ['centro', 'norte', 'sur']
      },
      {
        id: 'geriatrico', categoria: 'Prevención', icono: 'heart', nombre: 'Chequeo geriátrico',
        resumen: 'Control integral para mascotas mayores de 7 años y detección temprana de enfermedades.',
        duracion: '40 min', precioMin: 80, precioMax: 140,
        incluye: ['Examen físico y articular', 'Evaluación cardiaca y de movilidad', 'Recomendaciones de dieta y suplementos', 'Plan de controles periódicos'],
        recomendaciones: ['Cuéntanos cambios en movilidad, sueño o apetito', 'Trae sus medicamentos actuales'],
        sedes: ['centro', 'norte', 'sur']
      },
      {
        id: 'diagnostico-imagen', categoria: 'Diagnóstico', icono: 'search', nombre: 'Ecografía y diagnóstico',
        resumen: 'Estudios por imagen con equipos modernos y resultados claros para tu veterinario.',
        duracion: '40 min', precioMin: 120, precioMax: 220,
        incluye: ['Ecografía abdominal o cardiaca', 'Informe del especialista', 'Imágenes del estudio', 'Interpretación con el médico tratante'],
        recomendaciones: ['Ayuno de 8 horas antes del estudio', 'No permitas que orine justo antes (para ecografía abdominal)', 'Puede requerirse rasurar una pequeña zona'],
        sedes: ['centro', 'norte']
      },
      {
        id: 'laboratorio', categoria: 'Diagnóstico', icono: 'search', nombre: 'Análisis de laboratorio',
        resumen: 'Hemograma, bioquímica y pruebas rápidas con resultados confiables.',
        duracion: '25 min', precioMin: 60, precioMax: 180,
        incluye: ['Toma de muestra', 'Hemograma y perfil bioquímico', 'Pruebas rápidas según el caso', 'Entrega de resultados comentados'],
        recomendaciones: ['Ayuno de 6 a 8 horas si el médico lo indica', 'Avísanos si tu mascota recibe medicación'],
        sedes: ['centro', 'norte', 'sur']
      },
      {
        id: 'estetica', categoria: 'Bienestar', icono: 'scissors', nombre: 'Baño y estética',
        resumen: 'Baño medicado, corte e higiene para que tu mascota luzca y se sienta bien.',
        duracion: '90 min', precioMin: 45, precioMax: 120,
        incluye: ['Baño con productos hipoalergénicos', 'Corte de pelo y de uñas', 'Limpieza de oídos', 'Secado y cepillado'],
        recomendaciones: ['Cepilla el pelaje antes de venir si es largo', 'Avisa si tiene alergias o heridas en la piel', 'Evita darle de comer justo antes'],
        sedes: ['centro', 'norte', 'sur']
      },
      {
        id: 'nutricion', categoria: 'Bienestar', icono: 'paw', nombre: 'Nutrición y control de peso',
        resumen: 'Planes de alimentación adaptados a la edad, raza y necesidades de cada mascota.',
        duracion: '30 min', precioMin: 60, precioMax: 90,
        incluye: ['Evaluación de condición corporal', 'Plan alimenticio personalizado', 'Guía de porciones y snacks', 'Seguimiento de peso'],
        recomendaciones: ['Trae la etiqueta del alimento actual', 'Anota cuánto y cuántas veces come al día'],
        sedes: ['centro', 'norte', 'sur']
      }
    ],

    /* Bloques horarios por sede para el agendamiento */
    agenda: {
      diasVisibles: 14,
      bloques: {
        centro: ['08:30', '09:30', '10:30', '11:30', '14:00', '15:00', '16:00', '17:00', '18:00'],
        norte: ['09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
        sur: ['08:30', '09:30', '10:30', '11:30', '14:00', '15:00', '16:00', '17:00']
      }
    },

    especies: ['Perro', 'Gato', 'Ave', 'Conejo', 'Otro'],

    /* ---------- Módulo 4: Historia, Investigaciones y Eventos ---------- */
    historia: {
      titulo: 'Más de quince años cuidando a quienes más quieres',
      parrafos: [
        'VeterinariaDolores nació en 2010 como un pequeño consultorio de barrio fundado por la doctora Dolores Paredes, con una idea sencilla: que cada mascota fuera atendida con la misma dedicación con la que se cuida a un miembro de la familia.',
        'Lo que empezó con dos consultas al día fue creciendo gracias a la confianza de las familias. Incorporamos nuevos especialistas, ampliamos nuestras instalaciones y abrimos nuevas sedes para estar más cerca de cada vecindario, sin perder el trato cercano que nos define.',
        'Hoy contamos con tres sedes, laboratorio propio, atención de urgencias y programas comunitarios de vacunación y adopción responsable. Seguimos trabajando con el mismo propósito del primer día: prevenir, diagnosticar a tiempo y acompañar a las familias en cada etapa de la vida de sus mascotas.'
      ],
      imagen: { src: 'assets/img/historia-principal.jpg', ratio: '16:9', alt: 'Equipo e instalaciones de VeterinariaDolores' },
      cifras: [
        { valor: '2010', etiqueta: 'Año de fundación' },
        { valor: '3', etiqueta: 'Sedes en la ciudad' },
        { valor: '+20 mil', etiqueta: 'Mascotas atendidas' }
      ]
    },

    pilares: {
      mision: 'Promover la salud y el bienestar de las mascotas mediante atención veterinaria integral, prevención y educación, brindando un trato cálido y profesional a cada familia.',
      vision: 'Ser la clínica veterinaria de referencia de la región por la calidad de nuestra atención, la innovación en diagnóstico y nuestro compromiso con la comunidad.',
      valores: [
        { titulo: 'Empatía', texto: 'Entendemos lo que significa una mascota para su familia.' },
        { titulo: 'Excelencia', texto: 'Nos actualizamos para ofrecer la mejor medicina.' },
        { titulo: 'Honestidad', texto: 'Explicamos con claridad diagnósticos y costos.' },
        { titulo: 'Compromiso', texto: 'Acompañamos cada caso hasta la recuperación.' }
      ]
    },

    hitos: [
      { anio: '2010', titulo: 'Fundación de VeterinariaDolores', texto: 'La doctora Dolores Paredes abre el primer consultorio en el centro de la ciudad con un equipo de tres personas.' },
      { anio: '2014', titulo: 'Apertura de la Sede Norte', texto: 'Ampliamos la atención a la zona norte con sala de cirugía y horario extendido todos los días.' },
      { anio: '2017', titulo: 'Laboratorio propio', texto: 'Inauguramos nuestro laboratorio clínico y de imagen para entregar diagnósticos más rápidos y confiables.' },
      { anio: '2019', titulo: 'Programas comunitarios', texto: 'Nacen las jornadas de vacunación solidaria y las campañas de adopción responsable en alianza con refugios locales.' },
      { anio: '2021', titulo: 'Nueva Sede Sur', texto: 'Llegamos a la zona sur con una sede enfocada en medicina preventiva y bienestar.' },
      { anio: '2024', titulo: 'Atención de urgencias 24/7', texto: 'Implementamos un servicio de urgencias disponible todos los días del año para emergencias veterinarias.' }
    ],

    equipo: [
      {
        id: 'eq-01', nombre: 'Dra. Dolores Paredes', especialidad: 'Medicina interna',
        bio: 'Fundadora de la clínica. Más de 20 años de experiencia en medicina interna de perros y gatos, con especial dedicación a la atención preventiva.',
        imagen: { src: 'assets/img/equipo-01.jpg', ratio: '1:1', alt: 'Retrato de la Dra. Dolores Paredes' }
      },
      {
        id: 'eq-02', nombre: 'Dr. Marco Villanueva', especialidad: 'Cirugía y traumatología',
        bio: 'Cirujano veterinario con formación en traumatología. Lidera nuestro equipo quirúrgico y los programas de recuperación postoperatoria.',
        imagen: { src: 'assets/img/equipo-02.jpg', ratio: '1:1', alt: 'Retrato del Dr. Marco Villanueva' }
      },
      {
        id: 'eq-03', nombre: 'Dra. Andrea Castillo', especialidad: 'Medicina felina',
        bio: 'Especialista en comportamiento y salud felina. Impulsa nuestras salas tranquilas para gatos y el enfoque de consulta sin estrés.',
        imagen: { src: 'assets/img/equipo-03.jpg', ratio: '1:1', alt: 'Retrato de la Dra. Andrea Castillo' }
      },
      {
        id: 'eq-04', nombre: 'Dr. Luis Herrera', especialidad: 'Diagnóstico por imagen',
        bio: 'Responsable del laboratorio y del área de ecografía. Se enfoca en el diagnóstico oportuno y en la divulgación para tutores.',
        imagen: { src: 'assets/img/equipo-04.jpg', ratio: '1:1', alt: 'Retrato del Dr. Luis Herrera' }
      }
    ],

    blogTabs: ['Todos', 'Investigaciones', 'Eventos'],

    investigaciones: [
      {
        id: 'inv-01', tipo: 'Investigaciones', categoria: 'Nutrición', fecha: '2025-10-15', autor: 'Dra. Dolores Paredes', lectura: '5 min',
        titulo: 'Nutrición preventiva: la base de una vida larga y saludable',
        resumen: 'Qué muestran nuestras consultas sobre el vínculo entre la dieta, el peso y la aparición de enfermedades crónicas en perros y gatos.',
        imagen: { src: 'assets/img/blog-01.jpg', ratio: '16:10', alt: 'Portada del artículo sobre nutrición preventiva' },
        contenido: [
          'Durante los últimos tres años revisamos los controles de peso y las historias clínicas de cientos de pacientes de nuestras tres sedes. El resultado fue claro: las mascotas con sobrepeso presentaron con mayor frecuencia problemas articulares, diabetes y dificultades respiratorias.',
          'La buena noticia es que gran parte de estos cuadros se puede prevenir. Un plan de alimentación ajustado a la edad, la raza y el nivel de actividad, junto con porciones medidas, reduce de forma notable el riesgo de enfermedades crónicas.',
          'Recomendamos revisar la condición corporal de tu mascota al menos cada seis meses, evitar los premios en exceso y no cambiar de alimento de forma brusca. Ante cualquier duda, nuestro equipo puede diseñar un plan personalizado durante una consulta de nutrición.',
          'La prevención empieza en el plato: pequeños cambios sostenidos en el tiempo marcan una diferencia enorme en la calidad de vida de tu compañero.'
        ]
      },
      {
        id: 'inv-02', tipo: 'Investigaciones', categoria: 'Salud dental', fecha: '2025-08-04', autor: 'Dr. Marco Villanueva', lectura: '4 min',
        titulo: 'Salud dental en perros y gatos: un problema más común de lo que parece',
        resumen: 'Más de la mitad de las mascotas mayores de tres años presenta sarro o gingivitis. Te contamos cómo detectarlo y prevenirlo.',
        imagen: { src: 'assets/img/blog-02.jpg', ratio: '16:10', alt: 'Portada del artículo sobre salud dental' },
        contenido: [
          'La enfermedad periodontal es una de las patologías que más diagnosticamos en consulta. En muchos casos pasa desapercibida porque las mascotas disimulan el dolor: siguen comiendo, pero lo hacen con menos entusiasmo o masticando solo de un lado.',
          'Señales como el mal aliento persistente, las encías enrojecidas, el sarro visible o la salivación excesiva son motivo para una revisión. Si no se trata, la infección puede extenderse y afectar al corazón, los riñones y el hígado.',
          'El cepillado regular con pasta específica para mascotas, los juguetes dentales y las limpiezas profesionales periódicas bajo anestesia segura son las mejores herramientas de prevención.',
          'En nuestras sedes realizamos una evaluación dental gratuita dentro de cada consulta general. Pregunta por ella en tu próxima visita.'
        ]
      },
      {
        id: 'inv-03', tipo: 'Investigaciones', categoria: 'Geriatría', fecha: '2025-05-22', autor: 'Dra. Andrea Castillo', lectura: '6 min',
        titulo: 'Bienestar geriátrico: acompañar con cariño la vejez de tu mascota',
        resumen: 'Cambios en movilidad, sueño y apetito pueden indicar algo más que la edad. Aprende a reconocerlos y a mejorar su calidad de vida.',
        imagen: { src: 'assets/img/blog-03.jpg', ratio: '16:10', alt: 'Portada del artículo sobre bienestar geriátrico' },
        contenido: [
          'Gracias a los avances en medicina veterinaria, nuestras mascotas viven más años. Esto nos plantea un nuevo reto: acompañar una etapa en la que aparecen la artrosis, la pérdida de visión o audición y los cambios cognitivos.',
          'Observar con atención es la mejor herramienta. Si tu mascota duda al subir escaleras, duerme más de lo habitual, se desorienta o cambia sus hábitos de higiene, conviene consultar: muchas de estas condiciones tienen tratamiento.',
          'Pequeños ajustes en casa ayudan mucho: camas ortopédicas, rampas, superficies antideslizantes, alimentación adaptada y paseos cortos pero frecuentes. Los controles geriátricos cada seis meses permiten detectar a tiempo problemas renales, cardíacos o endocrinos.',
          'Envejecer con bienestar es posible. Con paciencia, adaptaciones y seguimiento veterinario, los años dorados pueden ser los más tranquilos y felices.'
        ]
      }
    ],

    /* diasDesdeHoy: las fechas se calculan siempre hacia adelante para mantener la demo vigente */
    eventos: [
      {
        id: 'evt-01', tipo: 'Eventos', categoria: 'Campaña comunitaria', diasDesdeHoy: 14, hora: '09:00', sedeId: 'centro',
        cuposTotal: 60, cuposOcupados: 54,
        titulo: 'Campaña de vacunación comunitaria',
        resumen: 'Jornada solidaria de vacunación antirrábica y desparasitación a precio social para perros y gatos de la comunidad.',
        imagen: { src: 'assets/img/evento-01.jpg', ratio: '16:10', alt: 'Portada de la campaña de vacunación comunitaria' }
      },
      {
        id: 'evt-02', tipo: 'Eventos', categoria: 'Taller', diasDesdeHoy: 28, hora: '16:00', sedeId: 'norte',
        cuposTotal: 30, cuposOcupados: 12,
        titulo: 'Taller de primeros auxilios para tutores',
        resumen: 'Aprende a actuar ante atragantamientos, golpes de calor, heridas e intoxicaciones mientras llegas a la clínica.',
        imagen: { src: 'assets/img/evento-02.jpg', ratio: '16:10', alt: 'Portada del taller de primeros auxilios' }
      }
    ]
  };
})(window);
