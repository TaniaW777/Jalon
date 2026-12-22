import { describe, it, expect } from 'vitest';
import {
  computeStatusCounts,
  computeTypeCounts,
  computeResponseRate,
} from './stats';

describe('utils/stats', () => {
  it('handles zero applications without NaN or division by zero', () => {
    expect(computeStatusCounts([])).toEqual({
      envoyee: 0,
      entretien: 0,
      acceptee: 0,
      refusee: 0,
    });
    expect(computeTypeCounts([])).toEqual({
      stage: 0,
      alternance: 0,
      emploi: 0,
    });
    expect(computeResponseRate(0, 0)).toBe(0);
    expect(Number.isNaN(computeResponseRate(0, 0))).toBe(false);
  });

  it('computes status counts, type counts, and response rate accurately', () => {
    const apps = [
      { id: 1, statut: 'envoyee', type: 'stage' },
      { id: 2, statut: 'entretien', type: 'emploi' },
      { id: 3, statut: 'acceptee', type: 'alternance' },
      { id: 4, statut: 'refusee' }, // defaults to stage
    ];

    expect(computeStatusCounts(apps)).toEqual({
      envoyee: 1,
      entretien: 1,
      acceptee: 1,
      refusee: 1,
    });
    expect(computeTypeCounts(apps)).toEqual({
      stage: 2,
      alternance: 1,
      emploi: 1,
    });
    expect(computeResponseRate(4, 1)).toBe(75);
    expect(computeResponseRate(4, 4)).toBe(0);
    expect(computeResponseRate(4, 0)).toBe(100);
  });
});
