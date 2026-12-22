import React from 'react';
import { GlowCard } from './GlowCard';
import { STATUS_CONFIG } from '../data/constants';

export function OverviewCard({ totalApps, counts }) {
  return (
    <GlowCard className="rounded-[24px] bg-[#1B1D4E] p-6 text-white shadow-lg">
      <h2 className="text-sm font-semibold text-white/90">Vue d&apos;ensemble</h2>
      <div className="mt-4 flex items-baseline gap-6">
        <div>
          <span className="text-4xl font-bold tabular-nums">{totalApps}</span>
          <p className="text-[11px] text-white/65">Candidatures lancées</p>
        </div>
        <div>
          <span className="text-4xl font-bold tabular-nums">{counts.acceptee || 0}</span>
          <p className="text-[11px] text-white/65">Sommet atteint</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2.5">
        {['envoyee', 'entretien', 'acceptee'].map((s) => (
          <div key={s} className="rounded-2xl bg-white p-3 text-center text-[#0F172A]">
            <p className="text-lg font-bold tabular-nums">{counts[s] || 0}</p>
            <p className="text-[10px] font-medium text-[#64748B]">
              {STATUS_CONFIG[s].label}
            </p>
          </div>
        ))}
      </div>
    </GlowCard>
  );
}
