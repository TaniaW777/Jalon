import React from 'react';
import { ExternalLink } from 'lucide-react';
import { ApplicationsFilters } from '../components/ApplicationsFilters';
import { ApplicationRow } from '../components/ApplicationRow';
import { GlowCard } from '../components/GlowCard';
import { StatusBadge } from '../components/StatusBadge';
import { TYPE_CONFIG } from '../data/constants';
import { formatDateFR, getDaysSince, needsFollowUp } from '../utils/dates';

export function ApplicationsListPage({
  appsCount,
  filteredApps,
  counts,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  typeFilter,
  onResetTypeFilter,
  followUpDays,
  onSelectApp,
}) {
  return (
    <div className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-4 sm:p-5 shadow-sm space-y-5">
      <ApplicationsFilters
        appsCount={appsCount}
        counts={counts}
        search={search}
        onSearchChange={onSearchChange}
        statusFilter={statusFilter}
        onStatusFilterChange={onStatusFilterChange}
        typeFilter={typeFilter}
        onResetTypeFilter={onResetTypeFilter}
      />

      {/* Vue cartes empilées pour petits écrans (< sm) */}
      <div className="space-y-3 sm:hidden">
        {filteredApps.length === 0 ? (
          <p className="py-8 text-center text-xs text-[#64748B]">
            Aucune candidature ne correspond aux filtres sélectionnés.
          </p>
        ) : (
          filteredApps.map((app) => (
            <GlowCard
              key={app.id}
              onClick={() => onSelectApp(app)}
              ariaLabel={`Ouvrir la fiche ${app.entreprise} — ${app.poste}`}
              className="cursor-pointer rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-bold text-sm text-[#0F172A] truncate">{app.entreprise}</p>
                  <p className="text-xs text-[#475569] mt-0.5 line-clamp-2">{app.poste}</p>
                </div>
                <span className="shrink-0 inline-flex items-center rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 text-[11px] font-medium text-[#475569]">
                  {TYPE_CONFIG[app.type || 'stage'].label}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <StatusBadge
                  status={app.statut}
                  showFollowUp={needsFollowUp(app, followUpDays)}
                  days={getDaysSince(app.date_envoi)}
                />
                <div className="flex items-center gap-2 text-[11px] text-[#64748B] tabular-nums">
                  <span>{formatDateFR(app.date_envoi)}</span>
                  {app.lien && (
                    <a
                      href={app.lien}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Ouvrir l'offre ${app.entreprise}`}
                      className="inline-flex text-[#5A67F2]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </GlowCard>
          ))
        )}
      </div>

      {/* Vue tableau complète (>= sm) */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E2E8F0] text-[11px] uppercase tracking-wider text-[#64748B]">
            <tr>
              <th className="py-3 pr-4">Entreprise</th>
              <th className="py-3 px-4">Poste</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">Date d&apos;envoi</th>
              <th className="py-3 px-4">Statut</th>
              <th className="py-3 pl-4 text-right">Lien</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {filteredApps.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-xs text-[#64748B]">
                  Aucune candidature ne correspond aux filtres sélectionnés.
                </td>
              </tr>
            ) : (
              filteredApps.map((app) => (
                <ApplicationRow
                  key={app.id}
                  app={app}
                  followUpDays={followUpDays}
                  onSelect={onSelectApp}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
