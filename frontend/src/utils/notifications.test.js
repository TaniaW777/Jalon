import { describe, it, expect } from 'vitest';
import { deriveNotifications } from './notifications';
import { daysAgoISO } from './dates';

describe('utils/notifications', () => {
  const sampleApps = [
    {
      id: 1,
      entreprise: 'Atelier Kora',
      poste: 'React',
      statut: 'envoyee',
      date_envoi: daysAgoISO(12),
      notes: '',
    },
    {
      id: 2,
      entreprise: 'Fintech Sahel',
      poste: 'Mobile',
      statut: 'envoyee',
      date_envoi: daysAgoISO(8),
      notes: '',
    },
    {
      id: 3,
      entreprise: 'NovaTech Labs',
      poste: 'Laravel',
      statut: 'entretien',
      date_envoi: daysAgoISO(2),
      notes: 'Entretien jeudi',
    },
    {
      id: 4,
      entreprise: 'Solaria Systems',
      poste: 'Python',
      statut: 'acceptee',
      date_envoi: daysAgoISO(5),
      notes: 'Offre reçue',
    },
    {
      id: 5,
      entreprise: 'Borealis Cloud',
      poste: 'Node',
      statut: 'refusee',
      date_envoi: daysAgoISO(15),
      notes: '',
    },
  ];

  it('derives and sorts follow-ups, interviews, and accepted offers by priority and age', () => {
    const items = deriveNotifications(sampleApps, {
      followUpDays: 7,
      alertFollowUp: true,
      alertInterview: true,
    });

    expect(items.map((n) => n.id)).toEqual([
      'followup-1',
      'followup-2',
      'interview-3',
      'accepted-4',
    ]);
    expect(items[0].badge).toBe('12 j');
    expect(items[3].badge).toBe('Sommet atteint');
  });

  it('respects user alert preferences and custom followUpDays threshold', () => {
    const items = deriveNotifications(sampleApps, {
      followUpDays: 10,
      alertFollowUp: true,
      alertInterview: false,
    });

    expect(items.map((n) => n.id)).toEqual(['followup-1', 'accepted-4']);
  });
});
