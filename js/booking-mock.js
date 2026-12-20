/**
 * Nueva Alejandría · Mock de agendamiento individual
 *
 * Contratos asíncronos pensados para reemplazar su interior más adelante
 * por Supabase (clientes/admisiones), Cal.com (disponibilidad) y Flow (pago)
 * sin modificar el HTML ni el CSS de consultas.html.
 */
(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    approved: 'na_booking_approved_v1',
    admissions: 'na_booking_admissions_v1',
    reservations: 'na_booking_reservations_v1'
  };

  const SEED_AUTHORIZED_EMAILS = [
    'camila@ejemplo.cl',
    'antiguo@ejemplo.cl'
  ];

  const SERVICES = {
    biografico: {
      id: 'biografico',
      num: 'I.',
      name: 'Acompañamiento Biográfico',
      duration: '60 min',
      modalityLabel: 'Online (Zoom) o presencial',
      priceLabel: '$XX.XXX CLP',
      description: 'Proceso de escucha y acompañamiento personal para ordenar un momento vital o una decisión en curso. No solicita datos astrológicos.',
      requiresNatalData: false,
      modalities: ['Online (Zoom)', 'Presencial (Providencia, Santiago)']
    },
    'carta-natal': {
      id: 'carta-natal',
      num: 'II.',
      name: 'Lectura de Carta Natal',
      duration: '75 min',
      modalityLabel: 'Online (Zoom)',
      priceLabel: '$XX.XXX CLP / USD',
      description: 'Análisis de la carta natal y sus tránsitos actuales. Requiere fecha, hora exacta de certificado y ciudad de nacimiento.',
      requiresNatalData: true,
      modalities: ['Online (Zoom)']
    }
  };

  const MONTH_NAMES_ES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const WEEKDAY_SHORT_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function readStorage(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Silencio intencional si localStorage está bloqueado en modo privado estricto
    }
  }

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function formatDateKey(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function formatMonthKey(year, monthIndex) {
    return `${year}-${pad(monthIndex + 1)}`;
  }

  function parseMonthKey(monthKey) {
    const now = new Date();
    if (!monthKey || !/^\d{4}-\d{2}$/.test(monthKey)) {
      return { year: now.getFullYear(), monthIndex: now.getMonth() };
    }
    const [y, m] = monthKey.split('-').map(Number);
    return { year: y, monthIndex: Math.max(0, Math.min(11, m - 1)) };
  }

  function getApprovedList() {
    return readStorage(STORAGE_KEYS.approved, []).map(normalizeEmail);
  }

  function getAdmissionsList() {
    return readStorage(STORAGE_KEYS.admissions, []);
  }

  function getReservationsList() {
    return readStorage(STORAGE_KEYS.reservations, []);
  }

  function isSlotBooked(serviceId, dateKey, time) {
    return getReservationsList().some(
      (item) => item.date === dateKey && item.time === time && item.serviceId === serviceId
    );
  }

  /**
   * Verifica si un correo tiene acceso directo a la agenda.
   * Futuro reemplazo: consulta a tabla `clients` en Supabase.
   */
  async function checkClientStatus(email) {
    await delay(180);
    const normalized = normalizeEmail(email);
    if (!normalized) {
      return { authorized: false, email: normalized, source: 'unknown' };
    }
    if (SEED_AUTHORIZED_EMAILS.includes(normalized)) {
      return { authorized: true, email: normalized, source: 'seed' };
    }
    if (getApprovedList().includes(normalized)) {
      return { authorized: true, email: normalized, source: 'approved' };
    }
    return { authorized: false, email: normalized, source: 'unknown' };
  }

  /**
   * Devuelve la disponibilidad mensual para un servicio dado.
   * Futuro reemplazo: endpoint de disponibilidad de Cal.com.
   */
  async function getAvailableSlots(serviceId, month) {
    await delay(160);
    const service = SERVICES[serviceId] || SERVICES.biografico;
    const { year, monthIndex } = parseMonthKey(month);
    const firstDay = new Date(year, monthIndex, 1);
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    // Lunes = 0 ... Domingo = 6
    const jsWeekday = firstDay.getDay();
    const firstWeekdayOffset = jsWeekday === 0 ? 6 : jsWeekday - 1;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const baseSlots = service.id === 'carta-natal'
      ? ['10:00', '11:30', '16:00']
      : ['10:00', '11:30', '16:00', '17:30'];

    const days = [];
    for (let dayNum = 1; dayNum <= daysInMonth; dayNum += 1) {
      const current = new Date(year, monthIndex, dayNum);
      current.setHours(0, 0, 0, 0);
      const dayOfWeek = current.getDay(); // 0=Dom, 1=Lun, 2=Mar, 3=Mié, 4=Jue, 5=Vie, 6=Sáb
      const dateKey = formatDateKey(current);

      const isFuture = current.getTime() > today.getTime();
      const isBusinessDay = dayOfWeek >= 2 && dayOfWeek <= 5; // Martes a viernes

      let slots = [];
      if (isFuture && isBusinessDay) {
        // Variación realista para no mostrar todos los bloques idénticos en cada día
        const daySlots = (dayNum + (service.id === 'carta-natal' ? 1 : 0)) % 3 === 0
          ? baseSlots.filter((t) => t !== '11:30')
          : baseSlots;

        slots = daySlots.filter((time) => !isSlotBooked(service.id, dateKey, time));
      }

      days.push({
        date: dateKey,
        day: dayNum,
        weekdayShort: WEEKDAY_SHORT_ES[dayOfWeek],
        label: `${dayNum} de ${MONTH_NAMES_ES[monthIndex].toLowerCase()}`,
        available: slots.length > 0,
        slots
      });
    }

    return {
      serviceId: service.id,
      year,
      month: monthIndex + 1,
      monthKey: formatMonthKey(year, monthIndex),
      monthLabel: `${MONTH_NAMES_ES[monthIndex]} ${year}`,
      timezone: 'America/Santiago',
      firstWeekdayOffset,
      days
    };
  }

  /**
   * Registra una nueva solicitud de admisión (Camino B).
   * Futuro reemplazo: inserción en `admissions` en Supabase con motivo cifrado/privado.
   */
  async function submitAdmission(payload) {
    await delay(220);
    const service = SERVICES[payload.serviceId] || SERVICES.biografico;
    const now = new Date();
    const record = {
      id: `ADM-${now.getTime().toString(36).toUpperCase()}`,
      serviceId: service.id,
      serviceName: service.name,
      fullName: String(payload.fullName || '').trim(),
      email: normalizeEmail(payload.email),
      phone: String(payload.phone || '').trim(),
      referral: String(payload.referral || '').trim(),
      reason: String(payload.reason || '').trim(),
      createdAt: now.toISOString(),
      status: 'pending'
    };

    const current = getAdmissionsList();
    current.unshift(record);
    writeStorage(STORAGE_KEYS.admissions, current);

    return {
      id: record.id,
      status: record.status,
      record
    };
  }

  /**
   * Autoriza a un correo para acceder directamente al calendario (Camino A).
   * Futuro reemplazo: actualización de estado en Supabase + invitación privada.
   */
  async function approveClient(email) {
    await delay(140);
    const normalized = normalizeEmail(email);
    if (!normalized) return { ok: false, email: '' };

    const approved = getApprovedList();
    if (!approved.includes(normalized)) {
      approved.push(normalized);
      writeStorage(STORAGE_KEYS.approved, approved);
    }

    const admissions = getAdmissionsList().map((item) => (
      normalizeEmail(item.email) === normalized
        ? Object.assign({}, item, { status: 'approved' })
        : item
    ));
    writeStorage(STORAGE_KEYS.admissions, admissions);

    return {
      ok: true,
      email: normalized
    };
  }

  /**
   * Simula el pago y confirma la reserva bloqueando el bloque horario.
   * Futuro reemplazo: creación de orden Flow + confirmación de reserva en Cal.com/Supabase.
   */
  async function simulatePaymentAndBook(payload) {
    await delay(260);
    const service = SERVICES[payload.serviceId] || SERVICES.biografico;
    const bookingCode = `NA-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    const record = {
      bookingCode,
      serviceId: service.id,
      serviceName: service.name,
      email: normalizeEmail(payload.email),
      date: payload.date,
      dateLabel: payload.dateLabel,
      time: payload.time,
      timezone: payload.timezone || 'America/Santiago',
      modality: payload.modality,
      paymentOrigin: payload.paymentOrigin,
      policyAccepted: Boolean(payload.policyAccepted),
      natalData: payload.natalData || null,
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };

    const reservations = getReservationsList();
    reservations.push(record);
    writeStorage(STORAGE_KEYS.reservations, reservations);

    return record;
  }

  function getAdmissions() {
    return getAdmissionsList();
  }

  function getAuthorizedEmails() {
    const merged = new Set(SEED_AUTHORIZED_EMAILS.concat(getApprovedList()));
    return Array.from(merged);
  }

  global.BookingMock = {
    SERVICES,
    SEED_AUTHORIZED_EMAILS,
    checkClientStatus,
    getAvailableSlots,
    submitAdmission,
    approveClient,
    simulatePaymentAndBook,
    getAdmissions,
    getAuthorizedEmails
  };
})(window);
