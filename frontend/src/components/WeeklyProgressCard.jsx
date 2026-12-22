import React, { useMemo } from 'react';
import { GlowCard } from './GlowCard';
import { daysAgoISO } from '../utils/dates';

const DAY_INITIALS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

const buildPolylinePath = (points) => {
  if (points.length === 0) return '';
  return points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
};

export function WeeklyProgressCard({ apps }) {
  const { days, sentPoints, responsePoints, totalSent, totalResponses } = useMemo(() => {
    const windowDays = Array.from({ length: 7 }, (_, idx) => {
      const iso = daysAgoISO(6 - idx);
      const dayOfWeek = new Date(iso + 'T00:00:00').getDay();
      const sent = apps.filter((a) => a.date_envoi === iso).length;
      const responses = apps.filter(
        (a) => a.date_envoi === iso && a.statut !== 'envoyee'
      ).length;
      return {
        iso,
        label: DAY_INITIALS[dayOfWeek],
        sent,
        responses,
      };
    });

    const maxVal = Math.max(
      1,
      ...windowDays.map((d) => Math.max(d.sent, d.responses))
    );

    const xStart = 12;
    const xEnd = 248;
    const yBottom = 94;
    const yTop = 18;
    const stepX = (xEnd - xStart) / 6;

    const toY = (val) => yBottom - (val / maxVal) * (yBottom - yTop);

    const sPoints = windowDays.map((d, i) => ({
      x: xStart + i * stepX,
      y: toY(d.sent),
      value: d.sent,
    }));

    const rPoints = windowDays.map((d, i) => ({
      x: xStart + i * stepX,
      y: toY(d.responses),
      value: d.responses,
    }));

    return {
      days: windowDays,
      sentPoints: sPoints,
      responsePoints: rPoints,
      totalSent: windowDays.reduce((sum, d) => sum + d.sent, 0),
      totalResponses: windowDays.reduce((sum, d) => sum + d.responses, 0),
    };
  }, [apps]);

  const sentPath = buildPolylinePath(sentPoints);
  const responsePath = buildPolylinePath(responsePoints);

  return (
    <GlowCard className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-6 shadow-sm flex flex-col justify-between">
      <div>
        <h2 className="text-sm font-bold text-[#0F172A]">Progression hebdomadaire</h2>
        <p className="text-xs text-[#64748B]">
          {totalSent === 0
            ? 'Aucune candidature sur les 7 derniers jours'
            : `${totalSent} envoyée${totalSent > 1 ? 's' : ''} · ${totalResponses} réponse${totalResponses > 1 ? 's' : ''} (7 j)`}
        </p>
      </div>

      <svg
        viewBox="0 0 260 110"
        className="w-full h-28 mt-3"
        role="img"
        aria-label="Courbe des candidatures et réponses sur les 7 derniers jours"
      >
        <line
          x1="12"
          y1="94"
          x2="248"
          y2="94"
          stroke="#E2E8F0"
          strokeWidth="1"
        />
        <path
          d={sentPath}
          fill="none"
          stroke="#1B1D4E"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={responsePath}
          fill="none"
          stroke="#5A67F2"
          strokeWidth="2.25"
          strokeDasharray="4 4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {sentPoints.map(
          (p, i) =>
            p.value > 0 && (
              <circle key={`s-${i}`} cx={p.x} cy={p.y} r="4" fill="#1B1D4E" />
            )
        )}
        {responsePoints.map(
          (p, i) =>
            p.value > 0 && (
              <circle key={`r-${i}`} cx={p.x} cy={p.y} r="3.5" fill="#5A67F2" />
            )
        )}
      </svg>

      <div className="flex justify-between text-[10px] font-semibold text-[#94A3B8] px-1">
        {days.map((d) => (
          <span key={d.iso} title={`${d.iso} : ${d.sent} envoyée(s), ${d.responses} réponse(s)`}>
            {d.label}
          </span>
        ))}
      </div>
    </GlowCard>
  );
}
