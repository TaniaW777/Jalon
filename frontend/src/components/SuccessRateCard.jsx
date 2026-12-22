import React from 'react';
import { GlowCard } from './GlowCard';

const RADIUS = 38;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function SuccessRateCard({ counts, responseRate }) {
  const safeRate = Number.isFinite(responseRate)
    ? Math.min(100, Math.max(0, responseRate))
    : 0;
  const strokeDashoffset = CIRCUMFERENCE * (1 - safeRate / 100);

  return (
    <GlowCard className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-6 shadow-sm flex flex-col justify-between">
      <div>
        <h2 className="text-sm font-bold text-[#0F172A]">Objectif & Succès</h2>
        <p className="text-xs text-[#64748B]">Taux de réponse actuel</p>
      </div>
      <div className="flex items-center justify-between gap-4 my-2">
        <ul className="space-y-1.5 text-xs text-[#475569]">
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF7B54]" /> Envoyées ({counts.envoyee || 0})
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#EAB308]" /> Entretiens ({counts.entretien || 0})
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" /> Acceptées ({counts.acceptee || 0})
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#94A3B8]" /> Refusées ({counts.refusee || 0})
          </li>
        </ul>
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
          <svg
            viewBox="0 0 96 96"
            className="h-24 w-24 -rotate-90"
            role="img"
            aria-label={`Taux de réponse : ${safeRate}%`}
          >
            <circle
              cx="48"
              cy="48"
              r={RADIUS}
              fill="none"
              stroke="#EEF2FF"
              strokeWidth="8"
            />
            <circle
              cx="48"
              cy="48"
              r={RADIUS}
              fill="none"
              stroke="#5A67F2"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="text-lg font-bold text-[#0F172A] tabular-nums">{safeRate}%</p>
            <p className="text-[9px] text-[#64748B]">Réponses</p>
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
