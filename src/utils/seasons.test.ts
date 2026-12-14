import { describe, it, expect } from 'vitest';
import { seasonSummary } from './seasons';

const days = (played: number, total: number) =>
  Array.from({ length: total }, (_, i) => ({ played: i < played }));

const dates = { dateStart: '2026-07-04', dateEnd: '2026-11-15' };

describe('seasonSummary', () => {
  it('says when the season starts, before any social days are played', () => {
    expect(seasonSummary({ ...dates, socialDays: days(0, 15) })).toBe('Starts Sat 4 Jul');
  });

  it('shows progress while the season is under way', () => {
    expect(seasonSummary({ ...dates, socialDays: days(6, 15) })).toBe(
      'Jul - Nov, 2026 · 6 of 15 social days played'
    );
  });

  it('recaps the season once every social day is played', () => {
    expect(seasonSummary({ ...dates, socialDays: days(15, 15) })).toBe(
      'Jul - Nov, 2026 · 15 social days played'
    );
  });

  it('is empty for a season without a start date', () => {
    expect(seasonSummary({ socialDays: days(0, 15) })).toBe('');
  });
});
