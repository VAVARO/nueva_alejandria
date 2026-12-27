/**
 * Nueva Alejandría · Escuela para lo humano
 * Archivo central de contenidos editables (FE-1).
 *
 * Para editar textos del sitio, modifica los valores de este objeto
 * respetando las comillas y comas. Funciona tanto en servidor local/producción
 * como al abrir los archivos HTML directamente.
 */
window.NA_CONTENT = {
  site: {
    name: 'Nueva Alejandría',
    subtitle: 'Escuela para lo humano',
    email: 'contacto@lanuevaalejandria.com',
    location: 'Santiago de Chile',
    footerTagline: 'Escuela de estudio y conversación sobre mitología, símbolos, astrología y biografía. Clases, talleres y atención individual, online y presencial en Santiago.',
    copyright: '© 2026 Nueva Alejandría · Escuela para lo humano · Todos los derechos reservados.',
    footerNote: 'Santiago de Chile · Online y presencial'
  },

  home: {
    eyebrow: 'Arte · pensamiento · vida interior',
    headlineHtml: 'Una puerta<br>al conocimiento.<br><em>Un camino<br>hacia lo humano.</em>',
    intro: 'Un espacio de estudio y conversación en torno a los mitos, la astrología y los lenguajes simbólicos, para leer la propia historia con herramientas antiguas y criterio actual.',
    primaryCta: { label: 'Ver cursos y talleres', href: './cursos.html' },
    secondaryCta: { label: 'Conocer la escuela', href: './escuela.html' },
    plateCaption: 'H. KHUNRATH · ORATORIO–LABORATORIO · 1609',
    portalEyebrow: '§ I — Recorridos',
    portalTitle: 'Cuatro salas para leer, estudiar y conversar.',
    portalLead: 'Cada área de Nueva Alejandría tiene su propia página. Desde aquí puedes entrar al manifiesto, al programa de clases, a las consultas individuales o a los textos publicados.',
    portalCards: [
      {
        num: 'I.',
        title: 'La Escuela',
        description: 'Quiénes somos, de dónde viene el nombre Nueva Alejandría y qué tradiciones confluyen en el estudio de la mitología, los símbolos y la astrología.',
        linkLabel: 'Entrar a La Escuela →',
        href: './escuela.html'
      },
      {
        num: 'II.',
        title: 'Cursos y Talleres',
        description: 'Ciclos de estudio online en vivo y jornadas presenciales en Santiago, con lecturas comentadas y espacio para preguntar.',
        linkLabel: 'Ver catálogo de cursos →',
        href: './cursos.html'
      },
      {
        num: 'III.',
        title: 'Consultas Individuales',
        description: 'Lectura de Carta Natal y Acompañamiento Biográfico con Alejandra Silva Pérez. Sesiones confidenciales, presenciales en Santiago y online.',
        linkLabel: 'Ver consultas individuales →',
        href: './consultas.html'
      },
      {
        num: 'IV.',
        title: 'Escritos y Reflexiones',
        description: 'Notas, ensayos breves y lecturas comentadas sobre mitos, ciclos astrológicos y el oficio de leer despacio.',
        linkLabel: 'Leer escritos →',
        href: './escritos.html'
      }
    ],
    founderStrip: {
      eyebrow: '§ II — Fundadora y Dirección',
      name: 'Alejandra Silva Pérez',
      bio: 'Terapeuta y fundadora de Nueva Alejandría. Reúne clases, talleres y atención individual en torno a la astrología, la mitología, los símbolos y distintas tradiciones contemplativas.',
      linkLabel: 'Ver La Escuela y trayectoria →',
      linkHref: './escuela.html#fundadora',
      quote: '«Acompañar a una persona es abrir un tiempo de escucha para leer con honestidad su propia historia.»'
    }
  },

  escuela: {
    banner: {
      eyebrow: '§ I — La Escuela',
      title: 'Mitología, símbolos, astrología y biografía.',
      lead: 'Nueva Alejandría reúne clases, talleres y sesiones individuales en torno a distintas tradiciones simbólicas y espirituales.'
    },
    manifestoParagraphs: [
      'El nombre Nueva Alejandría recuerda a la antigua biblioteca del Mediterráneo, donde convivían el pensamiento griego, la tradición egipcia y las letras de Oriente. Aquí reunimos tradiciones distintas para leerlas con contexto y llevarlas a la experiencia cotidiana.',
      'En los cursos y sesiones trabajamos la astrología como mapa simbólico de tendencias y ciclos, junto a los mitos clásicos, el tarot, el hermetismo y las tradiciones contemplativas.',
      'Cada lectura apunta a ordenar preguntas reales: un cambio de etapa, un duelo o una decisión que requiere tiempo y contexto.'
    ],
    manifestoQuote: '«Estudiamos estos lenguajes antiguos para leer con mayor claridad lo que vivimos hoy.»',
    pillars: [
      {
        num: 'I.',
        title: 'El símbolo como lengua común',
        description: 'Los mitos, los arcanos y los símbolos planetarios ofrecen imágenes precisas para nombrar experiencias cotidianas que el lenguaje técnico suele dejar cortas.'
      },
      {
        num: 'II.',
        title: 'Lectura de la propia historia',
        description: 'Toda vida atraviesa ritmos, cierres y etapas de cambio. Mirar la biografía con perspectiva ayuda a ordenar decisiones y transiciones.'
      },
      {
        num: 'III.',
        title: 'Estudio y vida diaria',
        description: 'Alternamos lectura, conversación y trabajo personal. Lo que se revisa en clase o en sesión tiene sentido cuando dialoga con lo que ocurre fuera de la pantalla.'
      }
    ],
    archiveNote: {
      eyebrow: 'Archivo gráfico · 1609',
      title: 'Amphitheatrum Sapientiae Aeternae — edición en libro abierto',
      subtitle: 'Lámina de Heinrich Khunrath atribuida a Paullus van der Doort · Dominio público',
      ctaLabel: 'Ver lámina de archivo ↗'
    },
    afluentesSection: {
      eyebrow: '§ II — Afluentes y archivo visual',
      title: 'Referencias visuales de la escuela.',
      lead: 'Algunas de las tradiciones e imágenes de archivo que acompañan el trabajo en Nueva Alejandría.'
    },
    afluentes: [
      {
        num: 'I',
        stream: 'Mitología griega',
        title: 'Circe Invidiosa',
        artist: 'John William Waterhouse',
        year: '1892',
        source: 'Dominio público',
        image: './assets/afluentes/mitologia_circe.jpg',
        position: 'center 22%'
      },
      {
        num: 'II',
        stream: 'Alquimia y hermetismo',
        title: 'Splendor Solis · Sol naciente',
        artist: 'Splendor Solis (atrib. Salomon Trismosin)',
        year: '1582',
        source: 'Dominio público',
        image: './assets/afluentes/alquimia_splendor_solis.jpg',
        position: 'center center'
      },
      {
        num: 'III',
        stream: 'Tarot simbólico',
        title: 'La Estrella (Arcano XVII)',
        artist: 'Baraja Visconti-Sforza',
        year: 'c. 1450',
        source: 'Dominio público',
        image: './assets/afluentes/tarot_visconti_estrella.jpg',
        position: 'center 25%'
      },
      {
        num: 'IV',
        stream: 'Tradición medieval',
        title: 'El Hombre Zodiacal',
        artist: 'Hermanos Limbourg · Très Riches Heures',
        year: 's. XV',
        source: 'Dominio público',
        image: './assets/afluentes/medieval_hombre_zodiacal.jpg',
        position: 'center 20%'
      },
      {
        num: 'V',
        stream: 'Cristianismo',
        title: 'La Magdalena de la llama humeante',
        artist: 'Georges de La Tour',
        year: 'c. 1640',
        source: 'Dominio público',
        image: './assets/afluentes/cristianismo_magdalena.jpg',
        position: 'center 18%'
      },
      {
        num: 'VI',
        stream: 'Budismo',
        title: 'Descenso de Amida Buda',
        artist: 'Pintura japonesa (Raigō)',
        year: 'Período Kamakura',
        source: 'Dominio público',
        image: './assets/afluentes/budismo_amida.jpg',
        position: 'center 20%'
      },
      {
        num: 'VII',
        stream: 'Humanismo y estudio',
        title: 'Melencolia I',
        artist: 'Alberto Durero',
        year: '1514',
        source: 'Dominio público',
        image: './assets/afluentes/humanismo_melencolia.jpg',
        position: 'center 20%'
      },
      {
        num: 'VIII',
        stream: 'Astrología y cielos',
        title: 'Planisphaerium Ptolemaicum',
        artist: 'Andreas Cellarius · Harmonia Macrocosmica',
        year: '1660',
        source: 'Dominio público',
        image: './assets/afluentes/astrologia_cellarius.jpg',
        position: 'center center'
      }
    ],
    founder: {
      name: 'Alejandra Silva Pérez',
      role: 'Fundadora y Directora',
      monogram: 'A · S · P',
      caption: 'Alejandra Silva Pérez · Santiago de Chile',
      bioParagraphs: [
        'Fundadora de Nueva Alejandría. Dirige clases, talleres y sesiones individuales en modalidad online y presencial en Santiago.',
        'Su trabajo reúne astrología, terapia, mitología y estudio de distintas tradiciones espirituales y simbólicas. (Texto biográfico definitivo en preparación con Alejandra.)'
      ],
      credentials: [
        '— Clases y talleres',
        '— Atención individual (online y presencial en Santiago)',
        '— Terapia e investigación espiritual',
        '— Podcast y divulgación'
      ]
    },
    cta: {
      title: 'Clases, talleres y consultas.',
      lead: 'Revisa el catálogo de cursos o las opciones de sesión individual con Alejandra.'
    }
  },

  cursos: {
    banner: {
      eyebrow: '§ II — Programas de Estudio · 2027',
      title: 'Cursos y Talleres',
      lead: 'Clases en vivo y jornadas presenciales, con lecturas guiadas y tiempo para conversar.'
    },
    items: [
      {
        id: 'simbolos',
        badge: 'Online en Vivo · 6 Semanas',
        title: 'El Lenguaje de los Símbolos: Mitología, Tarot y Alquimia',
        description: 'Un curso de lectura guiada por relatos clásicos, arcanos mayores e iconografía renacentista. Leemos cada imagen junto a su fuente y la contrastamos con situaciones de hoy.',
        syllabusTitle: 'Contenidos principales del programa:',
        syllabus: [
          'Qué es un símbolo: diferencia entre signo, metáfora y arquetipo.',
          'Lectura de relatos clásicos y motivos míticos recurrentes.',
          'Los 22 Arcanos Mayores del Tarot como secuencia de aprendizaje vital.',
          'Principios básicos del imaginario alquímico aplicados a la lectura biográfica.'
        ],
        priceClp: '$XX.XXX CLP',
        priceSub: 'o $XX.XXX USD (estudiantes fuera de Chile)',
        priceModal: '$XX.XXX CLP / $XX.XXX USD',
        specs: [
          { label: 'Inicio', value: 'Martes 13 de Abril, 2027' },
          { label: 'Horario', value: '19:30 a 21:30 hrs (Chile)' },
          { label: 'Plataforma', value: 'Zoom en directo' },
          { label: 'Material', value: 'Grabaciones y lecturas en PDF' },
          { label: 'Cupos', value: '15 vacantes por cohorte' }
        ],
        ctaLabel: 'Reservar cupo en taller ↗',
        modalCourseName: 'El Lenguaje de los Símbolos'
      },
      {
        id: 'astrologia',
        badge: 'Programa Cuatrimestral · 16 Sesiones',
        title: 'Astrología Humanista: Lectura de la Carta Natal',
        description: 'Formación progresiva para aprender a leer una carta natal desde sus bases. Partimos por signos, planetas y casas, y avanzamos hacia aspectos, tránsitos y conversación con casos reales.',
        syllabusTitle: 'Contenidos principales del programa:',
        syllabus: [
          'Los 12 signos del zodíaco: elementos, modalidades y polaridades.',
          'Planetas personales, sociales y transpersonales como funciones psíquicas.',
          'Las 12 casas astrológicas y la lectura básica de aspectos.',
          'Taller práctico: interpretación guiada de cartas natales reales.'
        ],
        priceClp: '$XX.XXX CLP',
        priceSub: 'Facilidades en 3 cuotas o $XX.XXX USD',
        priceModal: '$XX.XXX CLP / $XX.XXX USD',
        specs: [
          { label: 'Inicio', value: 'Jueves 6 de Mayo, 2027' },
          { label: 'Horario', value: '19:00 a 21:30 hrs (Chile)' },
          { label: 'Duración', value: '4 meses completos' },
          { label: 'Práctica', value: 'Ejercicios guiados con casos' },
          { label: 'Certificado', value: 'Participación Nueva Alejandría' }
        ],
        ctaLabel: 'Reservar cupo en programa ↗',
        modalCourseName: 'Astrología Humanista: Carta Natal'
      },
      {
        id: 'escritura',
        badge: 'Jornada Presencial · Santiago de Chile',
        title: 'Escritura y Biografía: Taller presencial de lectura de ciclos',
        description: 'Una mañana de escritura a mano, lectura compartida y revisión de etapas personales en Santiago. Escritura a mano, lectura en voz alta y conversación en círculo para ordenar un momento de cambio.',
        syllabusTitle: 'Dinámicas de la jornada:',
        syllabus: [
          'Introducción breve: cómo leer una etapa vital con su antes y su después.',
          'Ejercicios guiados de escritura biográfica en silencio.',
          'Mapa de cierres, permanencias y decisiones en curso.',
          'Conversación grupal de cierre en círculo reducido.'
        ],
        priceClp: '$XX.XXX CLP',
        priceSub: 'Incluye cuaderno de trabajo y materiales',
        priceModal: '$XX.XXX CLP',
        specs: [
          { label: 'Fecha', value: 'Sábado 22 de Mayo, 2027' },
          { label: 'Horario', value: '10:00 a 14:00 hrs' },
          { label: 'Lugar', value: 'Santiago' },
          { label: 'Pausa', value: 'Café y conversación' },
          { label: 'Cupos', value: '12 participantes presenciales' }
        ],
        ctaLabel: 'Reservar cupo presencial ↗',
        modalCourseName: 'Taller: Escritura y Biografía'
      }
    ]
  },

  consultas: {
    banner: {
      eyebrow: '§ III — Consultas Individuales',
      title: 'Lectura de Carta Natal y Acompañamiento Biográfico',
      lead: 'Dos formas de trabajo individual y confidencial con Alejandra Silva Pérez, en modalidad online o presencial en Santiago.'
    },
    introTitle: 'Dos servicios para mirar tu momento vital con perspectiva',
    introParagraphs: [
      'En Nueva Alejandría el trabajo individual se organiza en dos modalidades complementarias: la Lectura de Carta Natal y Tránsitos, y el Acompañamiento Biográfico. En ambos casos partimos de una conversación pausada y concreta sobre lo que hoy te toca decidir o atravesar.',
      'Cada sesión dura entre 75 y 90 minutos. El propósito es que termines el encuentro con más contexto sobre tus ciclos, un mapa claro de tus preguntas principales y material de consulta para volver a revisar con tranquilidad.'
    ],
    services: [
      {
        num: 'I.',
        title: 'Lectura de Carta Natal y Tránsitos',
        description: 'Análisis del mapa astral de nacimiento junto con los tránsitos y progresiones del período actual. Permite reconocer recursos, tensiones recurrentes y el clima de los próximos meses.'
      },
      {
        num: 'II.',
        title: 'Acompañamiento Biográfico',
        description: 'Espacio de conversación e indagación sobre etapas de cambio, duelos, giros laborales o decisiones personales, articulando relato biográfico y mirada simbólica.'
      }
    ],
    steps: [
      {
        title: 'I. Preparación Previa',
        description: 'Antes del encuentro, Alejandra calcula las posiciones exactas según tu fecha, hora y lugar de nacimiento (en el caso de Carta Natal) y revisa las preguntas que quieras traer.'
      },
      {
        title: 'II. Sesión en Profundidad',
        description: 'Encuentro de 75 a 90 minutos por Zoom (Chile y el extranjero) o presencial en Santiago.'
      },
      {
        title: 'III. Registro de Audio',
        description: 'Recibes la grabación completa en MP3 para volver a escuchar la conversación meses después, cuando los temas decantan.'
      },
      {
        title: 'IV. Material de Referencia',
        description: 'Cuando corresponde a lectura astrológica, enviamos tu mandala en PDF con tabla de aspectos, casas y tránsitos.'
      }
    ],
    differentiatorsTitle: 'Cómo trabajamos',
    differentiators: [
      {
        label: 'Criterio y autonomía:',
        text: 'Las cartas y los relatos señalan un clima y un momento; las decisiones siempre pertenecen a quien consulta.'
      },
      {
        label: 'Mirada integradora:',
        text: 'Cruzamos el estudio simbólico con la psicología analítica y la lectura honesta de la historia personal.'
      },
      {
        label: 'Confidencialidad:',
        text: 'Un espacio reservado y directo para conversar asuntos que rara vez tienen cabida en la rutina diaria.'
      }
    ]
  },

  escritos: {
    banner: {
      eyebrow: '§ IV — Bitácora',
      title: 'Escritos y Reflexiones',
      lead: 'El Cuaderno de Alejandría: ensayos breves, apuntes de clase y lecturas sobre mitología, astrología y el oficio de leer despacio.'
    },
    essays: [
      {
        id: 'biblioteca',
        category: 'Lectura y Tradición',
        date: '18 Mar 2026',
        readingTime: 'Tiempo estimado de lectura: ~4 min',
        title: 'La biblioteca como casa: leer despacio en tiempos de ruido',
        meta: 'Lectura y Tradición · Por Alejandra Silva Pérez',
        snippet: 'Antes de ser un archivo de títulos, Alejandría fue una apuesta por reunir voces distintas bajo un mismo techo. ¿Qué queda hoy de ese gesto cuando leemos casi siempre de paso?',
        bodyHtml: `
          <p>Cuando imaginamos la biblioteca de Alejandría solemos pensar en anaqueles interminables y en un incendio legendario. Pero lo más vigente de aquel proyecto no es su tamaño ni su pérdida, sino la decisión de poner textos de tradiciones distintas a conversar en la misma sala.</p>
          <blockquote>«Leer despacio no es un lujo académico: es una forma de volver a escuchar lo que pensamos antes de repetir lo último que vimos en pantalla.»</blockquote>
          <p>Hoy accedemos en segundos a más libros y artículos de los que podremos leer en una vida entera. Paradójicamente, ese exceso nos empuja a picotear ideas en diagonal, buscando resúmenes rápidos en lugar de detenernos en un párrafo que nos obligue a cambiar de ángulo.</p>
          <p>En Nueva Alejandría entendemos la lectura como una práctica cotidiana: elegir pocos textos buenos, subrayar con lápiz, anotar al margen y volver a comentarlos en voz alta con otras personas. Una biblioteca pequeña y leída a conciencia pesa más que una lista infinita de pendientes.</p>
        `
      },
      {
        id: 'saturno',
        category: 'Astrología',
        date: '02 Feb 2026',
        readingTime: 'Tiempo estimado de lectura: ~5 min',
        title: 'Saturno y el retorno de los 29 años: el peso del tiempo como oficio',
        meta: 'Astrología · Por Alejandra Silva Pérez',
        snippet: 'La tradición antigua describió a Saturno con dureza. Mirado desde la biografía, su primer retorno marca el paso de las expectativas heredadas a las decisiones propias.',
        bodyHtml: `
          <p>Entre los veintiocho y los treinta años, Saturno completa su primera vuelta alrededor del Sol y regresa al grado zodiacal que ocupaba al momento de nacer. En los textos antiguos solía llamárselo el planeta del límite, del invierno o de la demora.</p>
          <p>Visto en la experiencia concreta de una consulta, ese tránsito suele coincidir con una pregunta incómoda pero saludable: qué partes de mi vida armé por mandato familiar o costumbre, y qué partes elijo sostener de verdad.</p>
          <blockquote>«El límite no busca frenar un proyecto; muestra qué cimientos resisten y cuáles estaban armados solo de apuro.»</blockquote>
          <p>Atravesar el retorno de Saturno con atención es aprender el valor del tiempo real: aceptar renuncias, ordenar prioridades y construir con materiales que duren más que una temporada.</p>
        `
      },
      {
        id: 'mitos',
        category: 'Mitología',
        date: '14 Ene 2026',
        readingTime: 'Tiempo estimado de lectura: ~5 min',
        title: 'El laberinto de Creta: por qué el hilo de Ariadna sigue siendo actual',
        meta: 'Mitología Clásica · Por Alejandra Silva Pérez',
        snippet: 'En el relato griego, la fuerza de Teseo no basta para salir del laberinto. Sin una referencia externa y la paciencia del hilo, cualquier victoria se vuelve encierro.',
        bodyHtml: `
          <p>El mito del laberinto de Creta suele recordarse por el duelo con el Minotauro. Sin embargo, el nudo del relato aparece después de la pelea: el verdadero problema de Teseo no es solo enfrentar a la bestia, sino encontrar la salida en medio de pasillos idénticos.</p>
          <p>La espada representa la decisión y la fuerza de voluntad, herramientas indispensables en momentos difíciles. Pero en una crisis larga, la voluntad sola se agota. Lo que permite volver a la luz del día es el ovillo que le entrega Ariadna antes de entrar.</p>
          <blockquote>«La fuerza sirve para enfrentar el conflicto; la memoria de lo que importa es lo que muestra el camino de regreso.»</blockquote>
          <p>Cuando conversamos en talleres sobre cambios de etapa, la imagen del hilo aparece una y otra vez: vínculos de confianza, cuadernos de registro, hábitos sencillos que nos ayudan a no perder el norte mientras dura la incertidumbre.</p>
        `
      }
    ]
  },

  conversaciones: {
    banner: {
      eyebrow: '§ V — Divulgación y Diálogo',
      title: 'Conversaciones y Medios',
      lead: 'Participaciones en podcast, encuentros en video y publicaciones recientes de Alejandra Silva Pérez en Spotify, YouTube e Instagram.'
    },
    featured: {
      spotify: {
        badge: 'Spotify · Episodio de Podcast',
        title: 'El camino del medio: una experiencia terrenal',
        description: 'Conversación junto a Caro Ulloa Osses en su podcast de terapia familiar y de pareja. Hablamos sobre la tentación de escapar hacia discursos abstractos y la importancia de bajar las ideas al cuerpo, a los vínculos y a la vida diaria.',
        ctaLabel: 'Escuchar en Spotify',
        href: 'https://open.spotify.com/episode/7EirnCvvLCarYNSZN8FS6R'
      },
      youtube: {
        badge: 'YouTube · Encuentro en Video',
        title: 'Vivir en la realidad: los cuentos que nos contamos',
        description: 'Encuentro en video con Caro Ulloa sobre los relatos cómodos que armamos para esquivar conflictos. Una conversación directa sobre sobriedad, autocrítica amable y ganas de mirar las cosas tal como son.',
        ctaLabel: 'Ver conversación en YouTube',
        href: 'https://www.youtube.com/watch?v=FjXZBH9Mf_I'
      }
    },
    instagram: {
      eyebrow: 'Comunidad y Apuntes',
      title: 'Alejandra en Instagram · @aledealejandria'
    }
  }
};
