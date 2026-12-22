import React from 'react';
import { GlowCard } from '../components/GlowCard';
import { STATUS_CONFIG, STATUS_ORDER } from '../data/constants';

export function StatsPage({ totalApps, responseRate, followUpsCount, counts }) {
  const kpis = [
    { label: 'Taux de réponse', value: `${responseRate}%` },
    { label: 'Total expéditions', value: totalApps },
    { label: 'Relances en attente', value: followUpsCount },
    { label: 'Offres acceptées', value: counts.acceptee },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <GlowCard
            key={kpi.label}
            className="rounded-[22px] bg-white border border-[#E2E8F0] p-5 shadow-sm"
          >
            <p className="text-xs font-medium text-[#64748B]">{kpi.label}</p>
            <p className="mt-2 text-3xl font-bold text-[#0F172A] tabular-nums">{kpi.value}</p>
          </GlowCard>
        ))}
      </div>

      <GlowCard className="rounded-[24px] bg-white border border-[#E2E8F0] p-6 shadow-sm">
        <h2 className="text-sm font-bold text-[#0F172A] mb-4">Répartition par statut</h2>
        <div className="space-y-3">
          {STATUS_ORDER.map((s) => {
            const pct = totalApps ? Math.round((counts[s] / totalApps) * 100) : 0;
            return (
              <div key={s} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-[#334155]">{STATUS_CONFIG[s].label}</span>
                  <span className="tabular-nums text-[#64748B]">
                    {counts[s]} ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: STATUS_CONFIG[s].color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </GlowCard>
    </div>
  );
}
