/**
 * Nueva Alejandría · Datos y lógica local de agendamiento individual
 *
 * Implementación autocontenida con persistencia en localStorage.
 * Soporta verificación por correo o WhatsApp, sesión recordada en el dispositivo,
 * bloqueo transversal de horarios entre servicios y regla de 24 horas para
 * reagendar o cancelar.
 */
(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    approved: 'na_booking_approved_v2',
    admissions: 'na_booking_admissions_v2',
    reservations: 'na_booking_reservations_v2',
    session: 'na_booking_session_v1'
  };

  const SEED_AUTHORIZED_CLIENTS = [
    {
      name: 'Camila Rojas',
      email: 'camila@ejemplo.cl',
      phone: '+56 9 8765 4321'
    },
    {
      name: 'Consultante habitual',
      email: 'antiguo@ejemplo.cl',
      phone: '+56 9 1122 3344'
    }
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

  function normalizeEmail(value) {
    return String(value || '').trim().toLowerCase();
  }

  /**
   * Normaliza teléfonos chilenos e internacionales ignorando espacios, guiones y prefijo +56.
   */
  function normalizePhone(value) {
    let digits = String(value || '').replace(/\D+/g, '');
    if (!digits) return '';
    if (digits.startsWith('0056') && digits.length >= 12) {
      digits = digits.slice(4);
    } else if (digits.startsWith('56') && digits.length >= 11) {
      digits = digits.slice(2);
    }
    return digits;
  }

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function formatDateKey(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function formatDateLabelEs(date) {
    return `${date.getDate()} de ${MONTH_NAMES_ES[date.getMonth()].toLowerCase()}`;
  }

  function formatTimeKey(date) {
    return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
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

  function buildScheduledIso(dateKey, time) {
    if (!dateKey || !time) return new Date().toISOString();
    const [y, m, d] = dateKey.split('-').map(Number);
    const [hh, mm] = time.split(':').map(Number);
    const localDate = new Date(y, m - 1, d, hh, mm, 0, 0);
    return localDate.toISOString();
  }

  function computeHoursUntil(scheduledIso) {
    const targetMs = new Date(scheduledIso).getTime();
    if (Number.isNaN(targetMs)) return 0;
    return (targetMs - Date.now()) / (1000 * 60 * 60);
  }

  function readStorage(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null ? parsed : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function readArray(key, fallback) {
    const val = readStorage(key, fallback);
    return Array.isArray(val) ? val : fallback;
  }

  function writeStorage(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Silencio intencional si localStorage no está disponible
    }
  }

  function removeStorage(key) {
    try {
      global.localStorage.removeItem(key);
    } catch (_err) {
      // Silencio intencional
    }
  }

  /**
   * Genera 2 citas ficticias para camila@ejemplo.cl:
   * - Una a más de 48 horas (editable / cancelable).
   * - Una a ~12 horas (bloqueada por regla de 24 horas).
   */
  function buildSeedReservations() {
    const now = Date.now();

    const soon = new Date(now + 12 * 60 * 60 * 1000);
    soon.setMinutes(0, 0, 0);

    const later = new Date(now + 72 * 60 * 60 * 1000);
    later.setHours(11, 30, 0, 0);

    return [
      {
        bookingCode: 'NA-C24H1',
        serviceId: 'biografico',
        serviceName: SERVICES.biografico.name,
        email: 'camila@ejemplo.cl',
        phone: normalizePhone('+56 9 8765 4321'),
        date: formatDateKey(later),
        dateLabel: formatDateLabelEs(later),
        time: formatTimeKey(later),
        scheduledAt: later.toISOString(),
        timezone: 'America/Santiago',
        modality: 'Online (Zoom)',
        paymentOrigin: 'Chile: Webpay / Transferencia',
        policyAccepted: true,
        natalData: null,
        exceptionApproved: false,
        createdAt: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'confirmed'
      },
      {
        bookingCode: 'NA-C12H2',
        serviceId: 'carta-natal',
        serviceName: SERVICES['carta-natal'].name,
        email: 'camila@ejemplo.cl',
        phone: normalizePhone('+56 9 8765 4321'),
        date: formatDateKey(soon),
        dateLabel: formatDateLabelEs(soon),
        time: formatTimeKey(soon),
        scheduledAt: soon.toISOString(),
        timezone: 'America/Santiago',
        modality: 'Online (Zoom)',
        paymentOrigin: 'Chile: Webpay / Transferencia',
        policyAccepted: true,
        natalData: { alreadyProvided: true },
        exceptionApproved: false,
        createdAt: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'confirmed'
      }
    ];
  }

  function ensureReservationsSeeded() {
    try {
      if (!global.localStorage.getItem(STORAGE_KEYS.reservations)) {
        writeStorage(STORAGE_KEYS.reservations, buildSeedReservations());
      }
    } catch (_err) {
      // Sin persistencia
    }
  }

  function getApprovedList() {
    return readArray(STORAGE_KEYS.approved, []).map((entry) => {
      if (typeof entry === 'string') {
        return { email: normalizeEmail(entry), phone: '', phoneDisplay: '' };
      }
      return {
        email: normalizeEmail(entry.email),
        phone: normalizePhone(entry.phone),
        phoneDisplay: String(entry.phoneDisplay || entry.phone || '').trim()
      };
    });
  }

  function getAdmissionsList() {
    return readArray(STORAGE_KEYS.admissions, []);
  }

  function getReservationsList() {
    ensureReservationsSeeded();
    return readArray(STORAGE_KEYS.reservations, []);
  }

  /**
   * Bloquea un horario de forma transversal para TODOS los servicios.
   * Si una hora está confirmada en Acompañamiento Biográfico, también queda
   * bloqueada en Lectura de Carta Natal.
   */
  function isSlotBooked(dateKey, time, excludeBookingCode) {
    return getReservationsList().some((item) => (
      item.status === 'confirmed'
      && item.date === dateKey
      && item.time === time
      && (!excludeBookingCode || item.bookingCode !== excludeBookingCode)
    ));
  }

  function getAllAuthorizedRecords() {
    const seeded = SEED_AUTHORIZED_CLIENTS.map((c) => ({
      name: c.name,
      email: normalizeEmail(c.email),
      phone: normalizePhone(c.phone),
      phoneDisplay: c.phone,
      source: 'seed'
    }));
    const approved = getApprovedList().map((c) => ({
      name: '',
      email: c.email,
      phone: c.phone,
      phoneDisplay: c.phoneDisplay,
      source: 'approved'
    }));
    return seeded.concat(approved);
  }

  function findAuthorizedRecord(identifier) {
    const raw = String(identifier || '').trim();
    if (!raw) return null;

    const all = getAllAuthorizedRecords();
    if (raw.includes('@')) {
      const email = normalizeEmail(raw);
      return all.find((c) => c.email && c.email === email) || null;
    }

    const phone = normalizePhone(raw);
    if (phone.length < 8) return null;
    return all.find((c) => c.phone && c.phone === phone) || null;
  }

  /**
   * Verifica si un correo electrónico o teléfono de WhatsApp tiene acceso directo a la agenda.
   */
  async function checkClientStatus(identifier) {
    await delay(160);
    const raw = String(identifier || '').trim();
    const record = findAuthorizedRecord(raw);
    if (!record) {
      return {
        authorized: false,
        identifier: raw,
        email: raw.includes('@') ? normalizeEmail(raw) : '',
        phone: raw.includes('@') ? '' : normalizePhone(raw),
        displayLabel: raw,
        source: 'unknown'
      };
    }
    return {
      authorized: true,
      identifier: raw,
      email: record.email,
      phone: record.phone,
      phoneDisplay: record.phoneDisplay || '',
      displayLabel: record.email || record.phoneDisplay || raw,
      source: record.source
    };
  }

  /**
   * Sesión recordada del consultante antiguo en el dispositivo.
   */
  function getRememberedClient() {
    const saved = readStorage(STORAGE_KEYS.session, null);
    if (!saved || typeof saved !== 'object') return null;
    const label = saved.email || saved.phoneDisplay || saved.displayLabel;
    if (!label) return null;
    // Validar que siga autorizado
    const record = findAuthorizedRecord(saved.email || saved.phone || label);
    if (!record) return null;
    return {
      authorized: true,
      email: record.email,
      phone: record.phone,
      phoneDisplay: record.phoneDisplay || '',
      displayLabel: saved.displayLabel || record.email || record.phoneDisplay || label,
      source: record.source
    };
  }

  function saveRememberedClient(client) {
    if (!client || !client.authorized) return;
    writeStorage(STORAGE_KEYS.session, {
      email: normalizeEmail(client.email),
      phone: normalizePhone(client.phone),
      phoneDisplay: client.phoneDisplay || '',
      displayLabel: client.displayLabel || client.email || client.phoneDisplay || ''
    });
  }

  function clearRememberedClient() {
    removeStorage(STORAGE_KEYS.session);
  }

  /**
   * Devuelve la disponibilidad mensual para un servicio dado.
   * Los bloqueos aplican transversalmente a todos los servicios.
   */
  async function getAvailableSlots(serviceId, month, excludeBookingCode) {
    await delay(140);
    const service = SERVICES[serviceId] || SERVICES.biografico;
    const { year, monthIndex } = parseMonthKey(month);
    const firstDay = new Date(year, monthIndex, 1);
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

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
      const dayOfWeek = current.getDay();
      const dateKey = formatDateKey(current);

      const isFuture = current.getTime() > today.getTime();
      const isBusinessDay = dayOfWeek >= 2 && dayOfWeek <= 5; // Martes a viernes

      let slots = [];
      if (isFuture && isBusinessDay) {
        const daySlots = (dayNum + (service.id === 'carta-natal' ? 1 : 0)) % 3 === 0
          ? baseSlots.filter((t) => t !== '11:30')
          : baseSlots;

        slots = daySlots.filter((time) => !isSlotBooked(dateKey, time, excludeBookingCode));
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
   */
  async function submitAdmission(payload) {
    await delay(200);
    const service = SERVICES[payload.serviceId] || SERVICES.biografico;
    const now = new Date();
    const record = {
      id: `ADM-${now.getTime().toString(36).toUpperCase()}`,
      serviceId: service.id,
      serviceName: service.name,
      fullName: String(payload.fullName || '').trim(),
      email: normalizeEmail(payload.email),
      phone: String(payload.phone || '').trim(),
      phoneNormalized: normalizePhone(payload.phone),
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
   * Autoriza correo y teléfono (si se proporcionó) para acceder al Camino A.
   */
  async function approveClient(email, phone) {
    await delay(130);
    const normEmail = normalizeEmail(email);
    const normPhone = normalizePhone(phone);
    const phoneDisplay = String(phone || '').trim();
    if (!normEmail && !normPhone) return { ok: false };

    const approved = getApprovedList();
    const existingIdx = approved.findIndex(
      (item) => (normEmail && item.email === normEmail) || (normPhone && item.phone === normPhone)
    );

    if (existingIdx !== -1) {
      approved[existingIdx] = {
        email: normEmail || approved[existingIdx].email,
        phone: normPhone || approved[existingIdx].phone,
        phoneDisplay: phoneDisplay || approved[existingIdx].phoneDisplay
      };
    } else {
      approved.push({
        email: normEmail,
        phone: normPhone,
        phoneDisplay
      });
    }
    writeStorage(STORAGE_KEYS.approved, approved);

    const admissions = getAdmissionsList().map((item) => {
      const sameEmail = normEmail && normalizeEmail(item.email) === normEmail;
      const samePhone = normPhone && normalizePhone(item.phone) === normPhone;
      return (sameEmail || samePhone)
        ? Object.assign({}, item, { status: 'approved' })
        : item;
    });
    writeStorage(STORAGE_KEYS.admissions, admissions);

    return {
      ok: true,
      email: normEmail,
      phone: normPhone
    };
  }

  /**
   * Confirma el pago simulado y bloquea el horario de forma transversal.
   */
  async function simulatePaymentAndBook(payload) {
    await delay(220);
    const service = SERVICES[payload.serviceId] || SERVICES.biografico;
    if (isSlotBooked(payload.date, payload.time)) {
      return { ok: false, error: 'slot_taken' };
    }

    const bookingCode = `NA-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const scheduledAt = buildScheduledIso(payload.date, payload.time);

    const record = {
      bookingCode,
      serviceId: service.id,
      serviceName: service.name,
      email: normalizeEmail(payload.email),
      phone: normalizePhone(payload.phone),
      date: payload.date,
      dateLabel: payload.dateLabel,
      time: payload.time,
      scheduledAt,
      timezone: payload.timezone || 'America/Santiago',
      modality: payload.modality,
      paymentOrigin: payload.paymentOrigin,
      policyAccepted: Boolean(payload.policyAccepted),
      natalData: payload.natalData || null,
      exceptionApproved: false,
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };

    const reservations = getReservationsList();
    reservations.push(record);
    writeStorage(STORAGE_KEYS.reservations, reservations);

    return Object.assign({ ok: true }, record);
  }

  function decorateBooking(item) {
    const hoursUntil = computeHoursUntil(item.scheduledAt || buildScheduledIso(item.date, item.time));
    const canModify = item.status === 'confirmed' && (hoursUntil >= 24 || Boolean(item.exceptionApproved));
    return Object.assign({}, item, {
      hoursUntil,
      canModify
    });
  }

  /**
   * Devuelve las citas futuras confirmadas de un consultante verificado.
   */
  async function getClientBookings(client) {
    await delay(80);
    if (!client) return [];
    const normEmail = normalizeEmail(client.email);
    const normPhone = normalizePhone(client.phone);

    return getReservationsList()
      .filter((item) => {
        if (item.status !== 'confirmed') return false;
        const matchEmail = normEmail && normalizeEmail(item.email) === normEmail;
        const matchPhone = normPhone && normalizePhone(item.phone) === normPhone;
        return matchEmail || matchPhone;
      })
      .map(decorateBooking)
      .filter((item) => item.hoursUntil > -2)
      .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
  }

  /**
   * Devuelve todas las citas registradas para la pestaña de prueba de Alejandra.
   */
  function getAllBookings() {
    return getReservationsList()
      .map(decorateBooking)
      .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
  }

  /**
   * Cancela una cita si cumple la regla de 24 horas o tiene excepción autorizada.
   */
  async function cancelBooking(bookingCode) {
    await delay(160);
    const reservations = getReservationsList();
    const idx = reservations.findIndex((item) => item.bookingCode === bookingCode);
    if (idx === -1) return { ok: false, error: 'not_found' };

    const decorated = decorateBooking(reservations[idx]);
    if (!decorated.canModify) {
      return { ok: false, error: 'policy_locked' };
    }

    reservations[idx] = Object.assign({}, reservations[idx], {
      status: 'cancelled',
      cancelledAt: new Date().toISOString()
    });
    writeStorage(STORAGE_KEYS.reservations, reservations);

    return { ok: true, booking: decorateBooking(reservations[idx]) };
  }

  /**
   * Reagenda una cita a un nuevo día y bloque horario sin volver a pasar por pago.
   */
  async function rescheduleBooking(bookingCode, newSlot) {
    await delay(180);
    const reservations = getReservationsList();
    const idx = reservations.findIndex((item) => item.bookingCode === bookingCode);
    if (idx === -1) return { ok: false, error: 'not_found' };

    const decorated = decorateBooking(reservations[idx]);
    if (!decorated.canModify) {
      return { ok: false, error: 'policy_locked' };
    }

    if (isSlotBooked(newSlot.date, newSlot.time, bookingCode)) {
      return { ok: false, error: 'slot_taken' };
    }

    reservations[idx] = Object.assign({}, reservations[idx], {
      date: newSlot.date,
      dateLabel: newSlot.dateLabel,
      time: newSlot.time,
      scheduledAt: buildScheduledIso(newSlot.date, newSlot.time),
      exceptionApproved: false,
      rescheduledAt: new Date().toISOString()
    });
    writeStorage(STORAGE_KEYS.reservations, reservations);

    return { ok: true, booking: decorateBooking(reservations[idx]) };
  }

  /**
   * Autoriza una excepción (<24h) sobre una cita desde el modo de prueba de Alejandra.
   */
  async function grantBookingException(bookingCode) {
    await delay(140);
    const reservations = getReservationsList();
    const idx = reservations.findIndex((item) => item.bookingCode === bookingCode);
    if (idx === -1) return { ok: false, error: 'not_found' };

    reservations[idx] = Object.assign({}, reservations[idx], {
      exceptionApproved: true
    });
    writeStorage(STORAGE_KEYS.reservations, reservations);

    return { ok: true, booking: decorateBooking(reservations[idx]) };
  }

  function getAdmissions() {
    return getAdmissionsList();
  }

  function getAuthorizedSummary() {
    return getAllAuthorizedRecords().map((c) => {
      if (c.email && c.phoneDisplay) return `${c.email} / ${c.phoneDisplay}`;
      return c.email || c.phoneDisplay;
    });
  }

  ensureReservationsSeeded();

  global.BookingMock = {
    SERVICES,
    SEED_AUTHORIZED_CLIENTS,
    normalizePhone,
    checkClientStatus,
    getRememberedClient,
    saveRememberedClient,
    clearRememberedClient,
    getAvailableSlots,
    submitAdmission,
    approveClient,
    simulatePaymentAndBook,
    getClientBookings,
    getAllBookings,
    cancelBooking,
    rescheduleBooking,
    grantBookingException,
    getAdmissions,
    getAuthorizedSummary
  };
})(window);
