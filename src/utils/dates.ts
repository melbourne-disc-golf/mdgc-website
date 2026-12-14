import { Temporal } from '@js-temporal/polyfill';

const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS_LONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const WEEKDAYS_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/**
 * Format a date with its weekday and no year, e.g. "Saturday 24 October"
 * (long) or "Sat 24 Oct" (short) — for dates within a season.
 */
export function formatDayOfSeason(date: Temporal.PlainDate, format: 'long' | 'short' = 'long'): string {
  const weekdays = format === 'long' ? WEEKDAYS_LONG : WEEKDAYS_SHORT;
  const months = format === 'long' ? MONTHS_LONG : MONTHS_SHORT;
  return `${weekdays[date.dayOfWeek - 1]} ${date.day} ${months[date.month - 1]}`;
}

/**
 * Format a single date for display, e.g. "14 December, 2025" (long) or
 * "14 Dec, 2025" (short).
 */
export function formatDate(
  date: Temporal.PlainDate,
  format: 'long' | 'short' = 'long',
): string {
  const months = format === 'long' ? MONTHS_LONG : MONTHS_SHORT;
  return `${date.day} ${months[date.month - 1]}, ${date.year}`;
}

/**
 * Format a date range for display.
 *
 * Examples (long format, default):
 * - Single day: "14 December, 2025"
 * - Same month: "14-18 December, 2025"
 * - Different months: "30 June - 2 July, 2025"
 * - Different years: "30 December, 2025 - 2 January, 2026"
 *
 * Examples (short format):
 * - Single day: "14 Dec, 2025"
 * - Same month: "14-18 Dec, 2025"
 * - Different months: "30 Jun - 2 Jul, 2025"
 * - Different years: "30 Dec, 2025 - 2 Jan, 2026"
 */
export function formatDateRange(
  startDate: Temporal.PlainDate,
  endDate?: Temporal.PlainDate,
  format: 'long' | 'short' = 'long',
): string {
  const months = format === 'long' ? MONTHS_LONG : MONTHS_SHORT;

  if (!endDate || Temporal.PlainDate.compare(startDate, endDate) === 0) {
    return formatDate(startDate, format);
  }

  const sameMonth = startDate.month === endDate.month && startDate.year === endDate.year;
  const sameYear = startDate.year === endDate.year;

  if (sameMonth) {
    return `${startDate.day}-${formatDate(endDate, format)}`;
  } else if (sameYear) {
    return `${startDate.day} ${months[startDate.month - 1]} - ${formatDate(endDate, format)}`;
  } else {
    return `${formatDate(startDate, format)} - ${formatDate(endDate, format)}`;
  }
}

/**
 * Format the months a date range spans, without days, e.g. "Jul - Nov, 2026",
 * "Jul, 2026" if it starts and ends in the same month, or
 * "Dec, 2026 - Jan, 2027" across years.
 */
export function formatMonthRange(startDate: Temporal.PlainDate, endDate?: Temporal.PlainDate): string {
  const month = (d: Temporal.PlainDate) => MONTHS_SHORT[d.month - 1];
  if (!endDate || (endDate.year === startDate.year && endDate.month === startDate.month)) {
    return `${month(startDate)}, ${startDate.year}`;
  }
  if (endDate.year === startDate.year) return `${month(startDate)} - ${month(endDate)}, ${endDate.year}`;
  return `${month(startDate)}, ${startDate.year} - ${month(endDate)}, ${endDate.year}`;
}
