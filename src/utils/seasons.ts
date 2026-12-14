import { Temporal } from '@js-temporal/polyfill';
import { formatDayOfSeason, formatMonthRange } from './dates';

export interface SeasonSummaryInput {
  dateStart?: string; // YYYY-MM-DD
  dateEnd?: string; // YYYY-MM-DD
  socialDays: { played: boolean }[];
}

/**
 * A one-line summary of a season, based on how many of its social days have
 * been played: when it starts (none yet), progress (some), or a recap (all).
 */
export function seasonSummary(season: SeasonSummaryInput): string {
  if (!season.dateStart) return '';
  const start = Temporal.PlainDate.from(season.dateStart);
  const total = season.socialDays.length;
  const played = season.socialDays.filter((d) => d.played).length;
  if (played === 0) return `Starts ${formatDayOfSeason(start, 'short')}`;

  const end = season.dateEnd ? Temporal.PlainDate.from(season.dateEnd) : undefined;
  const range = formatMonthRange(start, end);
  if (played === total) return `${range} · ${played} social days played`;
  return `${range} · ${played} of ${total} social days played`;
}
