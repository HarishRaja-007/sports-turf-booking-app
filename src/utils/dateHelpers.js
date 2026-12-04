import {
  addDays,
  addHours,
  format,
  isBefore,
  isToday,
  parseISO,
  setHours,
  setMinutes,
  setSeconds,
  startOfDay,
} from 'date-fns';

/**
 * Generates an array of the next 7 days starting from today.
 *
 * Why use `date-fns` instead of manual `Date` math?
 * Adding days manually with milliseconds breaks across Daylight Saving Time
 * or month boundaries. `addDays` and `startOfDay` handle calendar math safely.
 *
 * @returns {Array<{
 *   dateStr: string,
 *   dayName: string,
 *   dayNumber: string,
 *   monthLabel: string,
 *   fullLabel: string,
 *   isToday: boolean
 * }>}
 */
export function getNext7Days() {
  const today = startOfDay(new Date());

  return Array.from({ length: 7 }, (_, index) => {
    const currentDate = addDays(today, index);

    return {
      // ISO date key used in URLs, state, and localStorage lookups (e.g., "2026-12-04")
      dateStr: format(currentDate, 'yyyy-MM-dd'),
      // Short weekday name for compact date pills (e.g., "Fri")
      dayName: format(currentDate, 'EEE'),
      // Two-digit day of the month (e.g., "04")
      dayNumber: format(currentDate, 'dd'),
      // Short month label (e.g., "Dec")
      monthLabel: format(currentDate, 'MMM'),
      // Friendly combined label for summaries (e.g., "Fri, 04 Dec")
      fullLabel: format(currentDate, 'EEE, dd MMM'),
      isToday: index === 0,
    };
  });
}

/**
 * Generates hourly booking slots from 06:00 (06:00 AM) through 22:00 (10:00 PM).
 *
 * Each slot represents a 60-minute session:
 * - `id`: 24-hour key like "06:00" (easy to sort, store, and compare)
 * - `hour24`: numeric hour (6..22) useful for time comparisons
 * - `label`: user-friendly 12-hour range like "06:00 AM - 07:00 AM"
 *
 * @returns {Array<{ id: string, hour24: number, label: string }>}
 */
export function generateHourlySlots() {
  const START_HOUR = 6;
  const END_HOUR = 22;

  // Use any normalized base date (today at midnight) just for formatting hours cleanly
  const baseDay = startOfDay(new Date());
  const slots = [];

  for (let hour = START_HOUR; hour <= END_HOUR; hour += 1) {
    const slotStart = setSeconds(setMinutes(setHours(baseDay, hour), 0), 0);
    const slotEnd = addHours(slotStart, 1);

    slots.push({
      id: format(slotStart, 'HH:mm'),
      hour24: hour,
      label: `${format(slotStart, 'hh:mm a')} - ${format(slotEnd, 'hh:mm a')}`,
    });
  }

  return slots;
}

/**
 * Checks whether a given booking slot is already in the past.
 *
 * Accepts `slotHour24` as either a number (e.g. `14`) or a 24-hour string
 * (e.g. `"14:00"`), so callers can pass either `slot.hour24` or `slot.id`.
 *
 * Rule:
 * - If `dateStr` is a calendar day before today -> returns `true`.
 * - If `dateStr` is today and that slot's start hour has already arrived/passed
 *   (e.g., at 14:15, the 14:00 slot is already underway) -> returns `true`.
 * - Future dates always return `false`.
 *
 * @param {string} dateStr - ISO date string in "YYYY-MM-DD" format.
 * @param {number | string} slotHour24 - Hour in 24h format (e.g. 6 or "06:00").
 * @returns {boolean}
 */
export function isSlotInPast(dateStr, slotHour24) {
  if (!dateStr) return false;

  const now = new Date();
  const parsedDate = startOfDay(parseISO(dateStr));

  // Guard against malformed date strings
  if (Number.isNaN(parsedDate.getTime())) {
    return false;
  }

  // Any date strictly before today is in the past
  if (isBefore(parsedDate, startOfDay(now))) {
    return true;
  }

  // Only compare hours when the selected date is today
  if (!isToday(parsedDate)) {
    return false;
  }

  const numericHour =
    typeof slotHour24 === 'number'
      ? slotHour24
      : Number.parseInt(String(slotHour24).split(':')[0], 10);

  if (Number.isNaN(numericHour)) {
    return false;
  }

  // Once an hour has started (e.g., it's 10:05 AM), the 10:00 AM slot can no longer be booked
  return numericHour <= now.getHours();
}
