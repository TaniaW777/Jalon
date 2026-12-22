import React, { useMemo } from 'react';
import { Check } from 'lucide-react';
import { GlowCard } from './GlowCard';
import { TODAY_ISO } from '../utils/dates';

export function MonthlyGoalsCard({ apps, counts, followUpsCount }) {
  const { monthLabel, items } = useMemo(() => {
    const currentMonthPrefix = TODAY_ISO.slice(0, 7);
    const label = new Date(TODAY_ISO + 'T00:00:00').toLocaleDateString('fr-FR', {
      month: 'long',
      year: 'numeric',
    });

    const monthlyApps = apps.filter(
      (a) => typeof a.date_envoi === 'string' && a.date_envoi.startsWith(currentMonthPrefix)
    );
    const monthlyResponses = monthlyApps.filter((a) => a.statut !== 'envoyee').length;
    const interviewsCount = counts.entretien || 0;

    return {
      monthLabel: label.charAt(0).toUpperCase() + label.slice(1),
      items: [
        {
          done: monthlyApps.length > 0,
          text: `${monthlyApps.length} candidature${monthlyApps.length > 1 ? 's' : ''} envoyée${monthlyApps.length > 1 ? 's' : ''} ce mois-ci`,
        },
        {
          done: monthlyResponses > 0,
          text: `${monthlyResponses} réponse${monthlyResponses > 1 ? 's' : ''} reçue${monthlyResponses > 1 ? 's' : ''} ce mois-ci`,
        },
        {
          done: interviewsCount > 0,
          text: `${interviewsCount} entretien${interviewsCount > 1 ? 's' : ''} en cours`,
        },
        {
          done: apps.length > 0 && followUpsCount === 0,
          text:
            followUpsCount === 0
              ? 'Toutes les relances sont à jour'
              : `${followUpsCount} relance${followUpsCount > 1 ? 's' : ''} en attente`,
        },
      ],
    };
  }, [apps, counts.entretien, followUpsCount]);

  return (
    <GlowCard className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-[#0F172A]">Ce mois-ci</h2>
        <p className="text-xs text-[#64748B]">{monthLabel}</p>
      </div>

      {apps.length === 0 ? (
        <p className="text-xs text-[#64748B] leading-relaxed">
          Aucune candidature enregistrée pour le moment. Ajoutez votre première expédition pour
          suivre votre avancée mensuelle.
        </p>
      ) : (
        <div className="space-y-3 text-xs text-[#334155]">
          {items.map((item) => (
            <div key={item.text} className="flex items-center gap-2.5">
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded ${
                  item.done ? 'bg-[#1B1D4E] text-white' : 'border border-[#CBD5E1]'
                }`}
              >
                {item.done && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
              <span className={item.done ? 'text-[#475569]' : 'font-medium text-[#0F172A]'}>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      )}
    </GlowCard>
  );
}
