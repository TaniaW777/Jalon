import React from 'react';
import { ExternalLink } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { TYPE_CONFIG } from '../data/constants';
import { formatDateFR, getDaysSince, needsFollowUp } from '../utils/dates';

export function ApplicationRow({ app, followUpDays, onSelect }) {
  const handleKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(app);
    }
  };

  return (
    <tr
      tabIndex={0}
      aria-label={`Ouvrir la fiche ${app.entreprise} — ${app.poste}`}
      onClick={() => onSelect(app)}
      onKeyDown={handleKeyDown}
      className="cursor-pointer transition hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:bg-[#EEF2FF]/60 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5A67F2]"
    >
      <td className="py-3.5 pr-4 font-bold text-[#0F172A]">{app.entreprise}</td>
      <td className="py-3.5 px-4 text-[#475569]">{app.poste}</td>
      <td className="py-3.5 px-4">
        <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569]">
          {TYPE_CONFIG[app.type || 'stage'].label}
        </span>
      </td>
      <td className="py-3.5 px-4 text-[#64748B] tabular-nums">
        {formatDateFR(app.date_envoi)}
      </td>
      <td className="py-3.5 px-4">
        <StatusBadge
          status={app.statut}
          showFollowUp={needsFollowUp(app, followUpDays)}
          days={getDaysSince(app.date_envoi)}
        />
      </td>
      <td className="py-3.5 pl-4 text-right">
        {app.lien && (
          <a
            href={app.lien}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Ouvrir l'offre ${app.entreprise}`}
            className="inline-flex text-[#5A67F2] hover:underline"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </td>
    </tr>
  );
}
