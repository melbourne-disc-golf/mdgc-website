import { describe, it, expect } from 'vitest';
import { Temporal } from '@js-temporal/polyfill';
import { formatDayOfSeason, formatMonthRange } from './dates';

describe('formatDayOfSeason', () => {
  const date = Temporal.PlainDate.from('2026-10-24');

  it('gives the weekday, day and month', () => {
    expect(formatDayOfSeason(date)).toBe('Saturday 24 October');
  });

  it('can abbreviate', () => {
    expect(formatDayOfSeason(date, 'short')).toBe('Sat 24 Oct');
  });
});

describe('formatMonthRange', () => {
  it('shows the first and last months', () => {
    expect(formatMonthRange(Temporal.PlainDate.from('2026-07-04'), Temporal.PlainDate.from('2026-11-15'))).toBe('Jul - Nov, 2026');
  });

  it('shows one month when the range starts and ends in it', () => {
    expect(formatMonthRange(Temporal.PlainDate.from('2026-07-04'), Temporal.PlainDate.from('2026-07-25'))).toBe('Jul, 2026');
  });

  it('shows the start month when there is no end date', () => {
    expect(formatMonthRange(Temporal.PlainDate.from('2026-07-04'))).toBe('Jul, 2026');
  });

  it('shows both years when the range crosses into the next', () => {
    expect(formatMonthRange(Temporal.PlainDate.from('2026-12-05'), Temporal.PlainDate.from('2027-01-30'))).toBe('Dec, 2026 - Jan, 2027');
  });
});
