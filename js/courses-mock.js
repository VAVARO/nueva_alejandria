/**
 * Nueva Alejandría · Mock de inscripción a cursos y talleres
 *
 * Contratos asíncronos preparados para reemplazar su interior más adelante
 * por Supabase (cupos, inscripciones, postulaciones y lista de espera),
 * Flow (pago) y Resend (correos transaccionales) sin reescribir la interfaz.
 */
(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    courses: 'na_courses_state_v1',
    enrollments: 'na_courses_enrollments_v1',
    applications: 'na_courses_applications_v1',
    waitlist: 'na_courses_waitlist_v1'
  };

  const DEFAULT_COURSES = [
    {
      id: 'simbolos',
      baseMode: 'direct',
      title: 'El Lenguaje de los Símbolos: Mitología, Tarot y Alquimia',
      description: 'Un curso de lectura guiada por relatos clásicos, arcanos mayores e iconografía renacentista. Revisamos cómo ciertas imágenes antiguas siguen describiendo con nitidez experiencias actuales.',
      syllabusTitle: 'Contenidos principales del programa:',
      syllabus: [
        'Qué es un símbolo: diferencia entre signo, metáfora y arquetipo.',
        'Lectura de relatos clásicos y motivos míticos recurrentes.',
        'Los 22 Arcanos Mayores del Tarot como secuencia de aprendizaje vital.',
        'Principios básicos del imaginario alquímico aplicados a la lectura biográfica.'
      ],
      priceLabel: '$XX.XXX CLP',
      priceSub: 'Pago único · o $XX.XXX USD fuera de Chile',
      schedule: 'Martes 14 de abril, 2026 · 19:30 a 21:30 hrs (Chile)',
      duration: '6 semanas',
      modality: 'Online en vivo (Zoom) + grabaciones',
      material: 'Lecturas en PDF y registro de sesiones',
      prerequisite: '',
      maxSeats: 15,
      enrolledCount: 12
    },
    {
      id: 'astrologia',
      baseMode: 'application',
      title: 'Astrología Humanista: Lectura de la Carta Natal',
      description: 'Formación progresiva para aprender a leer una carta natal desde sus bases. Partimos por signos, planetas y casas, y avanzamos hacia aspectos, tránsitos y conversación con casos reales.',
      syllabusTitle: 'Contenidos principales del programa:',
      syllabus: [
        'Los 12 signos del zodíaco: elementos, modalidades y polaridades.',
        'Planetas personales, sociales y transpersonales como funciones psíquicas.',
        'Las 12 casas astrológicas y la lectura básica de aspectos.',
        'Taller práctico: interpretación guiada de cartas natales reales.'
      ],
      priceLabel: '$XX.XXX CLP / mes',
      priceSub: '4 mensualidades · o equivalente en USD fuera de Chile',
      schedule: 'Jueves 7 de mayo, 2026 · 19:00 a 21:30 hrs (Chile)',
      duration: '4 meses (16 sesiones)',
      modality: 'Online en vivo (Zoom) + laboratorios prácticos',
      material: 'Guías en PDF y certificado de participación',
      prerequisite: 'Conocimientos introductorios de signos y casas, o revisión previa de antecedentes y lectura personal con Alejandra.',
      maxSeats: 12,
      enrolledCount: 7
    },
    {
      id: 'escritura',
      baseMode: 'direct',
      title: 'Escritura y Biografía: Taller presencial de lectura de ciclos',
      description: 'Una mañana de escritura a mano, lectura compartida y revisión de etapas personales en Providencia. Pensado para ordenar un momento de cambio sin depender de pantallas ni respuestas rápidas.',
      syllabusTitle: 'Dinámicas de la jornada:',
      syllabus: [
        'Introducción breve: cómo mirar una etapa vital como capítulo con contexto.',
        'Ejercicios guiados de escritura biográfica en silencio.',
        'Mapa de cierres, permanencias y decisiones en curso.',
        'Conversación grupal de cierre en círculo reducido.'
      ],
      priceLabel: '$XX.XXX CLP',
      priceSub: 'Pago único · incluye cuaderno de trabajo y materiales',
      schedule: 'Sábado 23 de mayo, 2026 · 10:00 a 14:00 hrs',
      duration: 'Jornada intensiva (4 horas)',
      modality: 'Presencial · Espacio Providencia, Santiago',
      material: 'Cuaderno de trabajo, café y conversación',
      prerequisite: '',
      maxSeats: 12,
      enrolledCount: 12
    }
  ];

  const DEFAULT_APPLICATIONS = [
    {
      id: 'POS-DEMO1',
      courseId: 'astrologia',
      courseTitle: 'Astrología Humanista: Lectura de la Carta Natal',
      fullName: 'Matías Rojas',
      email: 'matias@ejemplo.cl',
      phone: '+56 9 5555 0101',
      background: 'Leí el taller de símbolos el año pasado y estudio signos y casas por mi cuenta.',
      motivation: 'Quiero ordenar lo aprendido y practicar con casos reales en grupo.',
      createdAt: '2026-12-18T14:20:00.000Z',
      status: 'pending',
      enrollmentLink: ''
    }
  ];

  const DEFAULT_WAITLIST = [
    {
      id: 'ESP-DEMO1',
      courseId: 'escritura',
      courseTitle: 'Escritura y Biografía: Taller presencial de lectura de ciclos',
      fullName: 'Elena Fuentes',
      email: 'elena@ejemplo.cl',
      createdAt: '2026-12-19T11:10:00.000Z',
      status: 'waiting',
      notifiedAt: ''
    }
  ];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function readStorage(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return clone(fallback);
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : clone(fallback);
    } catch (_err) {
      return clone(fallback);
    }
  }

  function writeStorage(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Silencio intencional si localStorage no está disponible
    }
  }

  function ensureSeeded() {
    try {
      if (!global.localStorage.getItem(STORAGE_KEYS.courses)) {
        writeStorage(STORAGE_KEYS.courses, DEFAULT_COURSES);
      }
      if (!global.localStorage.getItem(STORAGE_KEYS.enrollments)) {
        writeStorage(STORAGE_KEYS.enrollments, []);
      }
      if (!global.localStorage.getItem(STORAGE_KEYS.applications)) {
        writeStorage(STORAGE_KEYS.applications, DEFAULT_APPLICATIONS);
      }
      if (!global.localStorage.getItem(STORAGE_KEYS.waitlist)) {
        writeStorage(STORAGE_KEYS.waitlist, DEFAULT_WAITLIST);
      }
    } catch (_err) {
      // Sin persistencia
    }
  }

  function computeCourseView(rawCourse, applications, waitlist) {
    const seatsLeft = Math.max(0, rawCourse.maxSeats - rawCourse.enrolledCount);
    const effectiveMode = rawCourse.baseMode === 'application'
      ? (seatsLeft > 0 ? 'application' : 'waitlist')
      : (seatsLeft > 0 ? 'direct' : 'waitlist');

    const waitlistCount = waitlist.filter((w) => w.courseId === rawCourse.id && w.status === 'waiting').length;
    const applicationsCount = applications.filter((a) => a.courseId === rawCourse.id && a.status === 'pending').length;

    return Object.assign({}, rawCourse, {
      seatsLeft,
      effectiveMode,
      waitlistCount,
      applicationsCount
    });
  }

  function readCoursesRaw() {
    ensureSeeded();
    return readStorage(STORAGE_KEYS.courses, DEFAULT_COURSES);
  }

  function getEnrollments() {
    ensureSeeded();
    return readStorage(STORAGE_KEYS.enrollments, []);
  }

  function getApplications() {
    ensureSeeded();
    return readStorage(STORAGE_KEYS.applications, DEFAULT_APPLICATIONS);
  }

  function getWaitlist() {
    ensureSeeded();
    return readStorage(STORAGE_KEYS.waitlist, DEFAULT_WAITLIST);
  }

  /**
   * Obtiene el catálogo con cupos y modo efectivo actualizados.
   * Futuro reemplazo: consulta a Supabase (`courses` + conteos).
   */
  async function getCourses() {
    await delay(140);
    const courses = readCoursesRaw();
    const applications = getApplications();
    const waitlist = getWaitlist();
    return courses.map((course) => computeCourseView(course, applications, waitlist));
  }

  /**
   * Descuenta 1 cupo en Modalidad A y registra la inscripción pagada simulada.
   * Futuro reemplazo: transacción en Supabase (reserva 15 min) + orden Flow + Resend.
   */
  async function reserveSeatAndPay(courseId, payload) {
    await delay(240);
    const courses = readCoursesRaw();
    const idx = courses.findIndex((c) => c.id === courseId);
    if (idx === -1) {
      return { ok: false, error: 'not_found' };
    }

    const raw = courses[idx];
    const currentLeft = Math.max(0, raw.maxSeats - raw.enrolledCount);
    if (currentLeft <= 0) {
      return {
        ok: false,
        error: 'sold_out',
        course: computeCourseView(raw, getApplications(), getWaitlist())
      };
    }

    courses[idx] = Object.assign({}, raw, {
      enrolledCount: raw.enrolledCount + 1
    });
    writeStorage(STORAGE_KEYS.courses, courses);

    const bookingCode = `CUR-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const enrollment = {
      bookingCode,
      courseId: raw.id,
      courseTitle: raw.title,
      fullName: String(payload.fullName || '').trim(),
      email: normalizeEmail(payload.email),
      phone: String(payload.phone || '').trim(),
      marketingConsent: Boolean(payload.marketingConsent),
      paymentOrigin: String(payload.paymentOrigin || 'Chile: Webpay / Transferencia'),
      dteType: 'Boleta Electrónica Exenta (DTE 41)',
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };

    const enrollments = getEnrollments();
    enrollments.unshift(enrollment);
    writeStorage(STORAGE_KEYS.enrollments, enrollments);

    const updatedCourse = computeCourseView(courses[idx], getApplications(), getWaitlist());
    return {
      ok: true,
      bookingCode,
      seatsLeft: updatedCourse.seatsLeft,
      course: updatedCourse,
      enrollment
    };
  }

  /**
   * Guarda una postulación de Modalidad B sin cobrar ni descontar cupos.
   * Futuro reemplazo: inserción en `course_applications` en Supabase + correo Resend.
   */
  async function submitApplication(courseId, payload) {
    await delay(200);
    const courses = readCoursesRaw();
    const raw = courses.find((c) => c.id === courseId);
    if (!raw) {
      return { ok: false, error: 'not_found' };
    }

    const application = {
      id: `POS-${Date.now().toString(36).toUpperCase()}`,
      courseId: raw.id,
      courseTitle: raw.title,
      fullName: String(payload.fullName || '').trim(),
      email: normalizeEmail(payload.email),
      phone: String(payload.phone || '').trim(),
      background: String(payload.background || '').trim(),
      motivation: String(payload.motivation || '').trim(),
      createdAt: new Date().toISOString(),
      status: 'pending',
      enrollmentLink: ''
    };

    const applications = getApplications();
    applications.unshift(application);
    writeStorage(STORAGE_KEYS.applications, applications);

    return {
      ok: true,
      id: application.id,
      status: application.status,
      application
    };
  }

  /**
   * Registra a un interesado en la lista de espera de un curso sin cupos.
   * Futuro reemplazo: inserción en `course_waitlist` en Supabase.
   */
  async function joinWaitlist(courseId, payload) {
    await delay(180);
    const courses = readCoursesRaw();
    const raw = courses.find((c) => c.id === courseId);
    if (!raw) {
      return { ok: false, error: 'not_found' };
    }

    const entry = {
      id: `ESP-${Date.now().toString(36).toUpperCase()}`,
      courseId: raw.id,
      courseTitle: raw.title,
      fullName: String(payload.fullName || '').trim(),
      email: normalizeEmail(payload.email),
      createdAt: new Date().toISOString(),
      status: 'waiting',
      notifiedAt: ''
    };

    const waitlist = getWaitlist();
    waitlist.push(entry);
    writeStorage(STORAGE_KEYS.waitlist, waitlist);

    const position = waitlist.filter((w) => w.courseId === raw.id && w.status === 'waiting').length;
    return {
      ok: true,
      id: entry.id,
      position,
      entry
    };
  }

  /**
   * Aprueba una postulación de Modalidad B y genera un enlace simulado de matrícula.
   * Futuro reemplazo: actualización en Supabase + envío de enlace de pago vía Resend.
   */
  async function approveApplicant(applicationId) {
    await delay(160);
    const applications = getApplications();
    const idx = applications.findIndex((a) => a.id === applicationId);
    if (idx === -1) {
      return { ok: false, error: 'not_found' };
    }

    const token = Math.random().toString(36).slice(2, 8);
    applications[idx] = Object.assign({}, applications[idx], {
      status: 'approved',
      enrollmentLink: `./cursos.html?matricula=${encodeURIComponent(applications[idx].courseId)}&ref=${token}`
    });
    writeStorage(STORAGE_KEYS.applications, applications);

    return {
      ok: true,
      application: applications[idx]
    };
  }

  /**
   * Libera 1 cupo de un curso y marca al siguiente en lista de espera como avisado.
   * Futuro reemplazo: transacción en Supabase + correo prioritario vía Resend.
   */
  async function releaseSeatToWaitlist(courseId) {
    await delay(180);
    const courses = readCoursesRaw();
    const idx = courses.findIndex((c) => c.id === courseId);
    if (idx === -1) {
      return { ok: false, error: 'not_found' };
    }

    if (courses[idx].enrolledCount > 0) {
      courses[idx] = Object.assign({}, courses[idx], {
        enrolledCount: courses[idx].enrolledCount - 1
      });
      writeStorage(STORAGE_KEYS.courses, courses);
    }

    const waitlist = getWaitlist();
    const nextIdx = waitlist.findIndex((w) => w.courseId === courseId && w.status === 'waiting');
    let notifiedEntry = null;
    if (nextIdx !== -1) {
      waitlist[nextIdx] = Object.assign({}, waitlist[nextIdx], {
        status: 'notified',
        notifiedAt: new Date().toISOString()
      });
      notifiedEntry = waitlist[nextIdx];
      writeStorage(STORAGE_KEYS.waitlist, waitlist);
    }

    const updatedCourse = computeCourseView(courses[idx], getApplications(), waitlist);
    return {
      ok: true,
      course: updatedCourse,
      notifiedEntry
    };
  }

  function resetDemoData() {
    writeStorage(STORAGE_KEYS.courses, DEFAULT_COURSES);
    writeStorage(STORAGE_KEYS.enrollments, []);
    writeStorage(STORAGE_KEYS.applications, DEFAULT_APPLICATIONS);
    writeStorage(STORAGE_KEYS.waitlist, DEFAULT_WAITLIST);
  }

  ensureSeeded();

  global.CoursesMock = {
    getCourses,
    reserveSeatAndPay,
    submitApplication,
    joinWaitlist,
    approveApplicant,
    releaseSeatToWaitlist,
    getEnrollments,
    getApplications,
    getWaitlist,
    resetDemoData
  };
})(window);
