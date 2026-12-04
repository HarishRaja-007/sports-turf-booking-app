import { mockCourts } from '../data/mockCourts.js';

/**
 * Key under which all bookings are persisted in browser localStorage.
 * Using a versioned key prevents collisions with other local projects.
 */
const BOOKINGS_STORAGE_KEY = 'turfbook_bookings_v1';

/**
 * Simulates real network latency (default 500ms) so our React components
 * can properly handle loading spinners, disabled buttons, and async states
 * just like they will with a real backend API.
 *
 * @param {number} [ms=500]
 * @returns {Promise<void>}
 */
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Safely reads and parses the bookings array from localStorage.
 * Wraps JSON.parse in try/catch so corrupted browser storage never crashes the app.
 *
 * @returns {Array<Object>}
 */
function readBookingsFromStorage() {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to read bookings from localStorage:', error);
    return [];
  }
}

/**
 * Persists the updated bookings array back to localStorage.
 *
 * @param {Array<Object>} bookings
 */
function writeBookingsToStorage(bookings) {
  window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
}

/**
 * Generates a unique human-friendly booking reference ID like "TRF-8K4P".
 * Checks against existing IDs so two bookings never receive the same reference.
 *
 * @param {Array<Object>} existingBookings
 * @returns {string}
 */
function generateReferenceId(existingBookings) {
  // Omit confusing characters like 0/O and 1/I so codes are easy to read aloud
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const existingIds = new Set(existingBookings.map((b) => b.id));

  let candidate = '';
  do {
    let suffix = '';
    for (let i = 0; i < 4; i += 1) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    candidate = `TRF-${suffix}`;
  } while (existingIds.has(candidate));

  return candidate;
}

/**
 * Fetches all available courts and turfs.
 * Returns shallow copies so callers cannot accidentally mutate the source catalog.
 *
 * @returns {Promise<Array<Object>>}
 */
export async function getCourts() {
  await delay(500);
  return mockCourts.map((court) => ({ ...court }));
}

/**
 * Fetches a single court by its unique ID.
 * Returns `null` if no court matches so the UI can show a clean "Not Found" state.
 *
 * @param {string} courtId
 * @returns {Promise<Object | null>}
 */
export async function getCourtById(courtId) {
  await delay(500);
  const match = mockCourts.find((court) => court.id === courtId);
  return match ? { ...match } : null;
}

/**
 * Returns the list of already-booked slot IDs (e.g., ["07:00", "19:00"])
 * for a specific court on a specific date.
 *
 * Only bookings with `status === 'CONFIRMED'` block a slot—cancelled bookings
 * immediately free up their slot for other players.
 *
 * @param {string} courtId
 * @param {string} dateStr - ISO date string ("YYYY-MM-DD")
 * @returns {Promise<Array<string>>}
 */
export async function getBookedSlots(courtId, dateStr) {
  await delay(500);
  const bookings = readBookingsFromStorage();

  return bookings
    .filter(
      (booking) =>
        booking.courtId === courtId &&
        booking.date === dateStr &&
        booking.status === 'CONFIRMED',
    )
    .map((booking) => booking.slotId);
}

/**
 * Creates and persists a new booking after re-checking slot availability.
 *
 * Why re-check availability *after* `await delay(500)`?
 * Imagine two users viewing the same open slot at the same time. Even if the UI
 * showed the slot as available when they opened the page, one user might submit
 * milliseconds earlier. Re-reading storage right before writing prevents
 * race-condition double bookings.
 *
 * @param {{
 *   courtId: string,
 *   date: string,
 *   slotId: string,
 *   slotLabel?: string,
 *   playerName: string,
 *   playerPhone?: string,
 *   notes?: string
 * }} bookingData
 * @returns {Promise<Object>} The newly saved booking with `id` and `status: 'CONFIRMED'`
 */
export async function createBooking(bookingData) {
  await delay(500);

  if (!bookingData?.courtId || !bookingData?.date || !bookingData?.slotId) {
    throw new Error('Missing required booking details (courtId, date, or slotId).');
  }

  const court = mockCourts.find((item) => item.id === bookingData.courtId);
  if (!court) {
    throw new Error(`Selected court "${bookingData.courtId}" does not exist.`);
  }

  // Re-read the latest bookings right before saving to prevent double-booking races
  const existingBookings = readBookingsFromStorage();
  const isAlreadyBooked = existingBookings.some(
    (booking) =>
      booking.courtId === bookingData.courtId &&
      booking.date === bookingData.date &&
      booking.slotId === bookingData.slotId &&
      booking.status === 'CONFIRMED',
  );

  if (isAlreadyBooked) {
    throw new Error(
      'This slot was just booked by someone else. Please select another time slot.',
    );
  }

  const referenceId = generateReferenceId(existingBookings);

  const newBooking = {
    ...bookingData,
    id: referenceId,
    referenceId,
    courtTitle: bookingData.courtTitle ?? court.title,
    sport: bookingData.sport ?? court.sport,
    location: bookingData.location ?? court.location,
    pricePaid: bookingData.pricePaid ?? court.pricePerHour,
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
  };

  writeBookingsToStorage([newBooking, ...existingBookings]);

  return { ...newBooking };
}

/**
 * Returns all saved bookings sorted from newest to oldest by creation timestamp.
 *
 * @returns {Promise<Array<Object>>}
 */
export async function getUserBookings() {
  await delay(500);
  const bookings = readBookingsFromStorage();

  return [...bookings].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/**
 * Marks an existing booking as `'CANCELLED'`, immediately freeing that slot
 * in `getBookedSlots` and `createBooking` checks.
 *
 * @param {string} bookingId
 * @returns {Promise<Object>} The updated booking record
 */
export async function cancelBooking(bookingId) {
  await delay(500);
  const bookings = readBookingsFromStorage();
  const targetIndex = bookings.findIndex((booking) => booking.id === bookingId);

  if (targetIndex === -1) {
    throw new Error(`Booking "${bookingId}" could not be found.`);
  }

  const updatedBooking = {
    ...bookings[targetIndex],
    status: 'CANCELLED',
    cancelledAt: new Date().toISOString(),
  };

  const nextBookings = bookings.map((booking, index) =>
    index === targetIndex ? updatedBooking : booking,
  );

  writeBookingsToStorage(nextBookings);

  return { ...updatedBooking };
}
