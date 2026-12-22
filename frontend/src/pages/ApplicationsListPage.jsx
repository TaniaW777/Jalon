import React from 'react';
import { ExternalLink } from 'lucide-react';
import { ApplicationsFilters } from '../components/ApplicationsFilters';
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
    <div className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-5 shadow-sm space-y-5">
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

      <div className="overflow-x-auto">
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
                <tr
                  key={app.id}
                  onClick={() => onSelectApp(app)}
                  className="cursor-pointer transition hover:bg-[#F8FAFC]"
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
                        className="inline-flex text-[#5A67F2] hover:underline"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
