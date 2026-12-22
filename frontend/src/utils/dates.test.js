import { describe, it, expect } from 'vitest';
import { daysAgoISO, getDaysSince, needsFollowUp, formatDateFR } from './dates';

describe('utils/dates', () => {
  it('computes daysAgoISO and getDaysSince accurately', () => {
    const today = daysAgoISO(0);
    const fiveDaysAgo = daysAgoISO(5);

    expect(today).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(getDaysSince(today)).toBe(0);
    expect(getDaysSince(fiveDaysAgo)).toBe(5);
    expect(getDaysSince('')).toBe(0);
    expect(getDaysSince(null)).toBe(0);
  });

  it('clamps future dates to 0 days since', () => {
    const tomorrow = daysAgoISO(-2);
    expect(getDaysSince(tomorrow)).toBe(0);
  });

  it('detects follow-up eligibility strictly for envoyee status at or above threshold', () => {
    const oldSent = { statut: 'envoyee', date_envoi: daysAgoISO(7) };
    const recentSent = { statut: 'envoyee', date_envoi: daysAgoISO(6) };
    const oldInterview = { statut: 'entretien', date_envoi: daysAgoISO(14) };

    expect(needsFollowUp(oldSent, 7)).toBe(true);
    expect(needsFollowUp(oldSent, 10)).toBe(false);
    expect(needsFollowUp(recentSent, 7)).toBe(false);
    expect(needsFollowUp(recentSent, 5)).toBe(true);
    expect(needsFollowUp(oldInterview, 7)).toBe(false);
  });

  it('formats dates in French and returns em-dash when empty', () => {
    expect(formatDateFR('')).toBe('—');
    expect(formatDateFR('2026-12-22')).toContain('2026');
  });
});
