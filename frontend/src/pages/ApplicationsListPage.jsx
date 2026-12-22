import React from 'react';
import { ExternalLink, Filter, Search, X } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { STATUS_CONFIG, STATUS_ORDER, TYPE_CONFIG } from '../data/constants';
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Rechercher une entreprise, un poste…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-full border border-[#E2E8F0] bg-[#F8FAFC] pl-10 pr-4 py-2 text-sm outline-none focus:border-[#5A67F2] focus:bg-white"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Filter className="h-3.5 w-3.5 text-[#94A3B8] mr-1" />
          <button
            type="button"
            onClick={() => onStatusFilterChange('all')}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              statusFilter === 'all' ? 'bg-[#1B1D4E] text-white' : 'bg-[#F1F5F9] text-[#475569]'
            }`}
          >
            Toutes ({appsCount})
          </button>
          {STATUS_ORDER.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onStatusFilterChange(s)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                statusFilter === s ? 'bg-[#5A67F2] text-white' : 'bg-[#F1F5F9] text-[#475569]'
              }`}
            >
              {STATUS_CONFIG[s].label} ({counts[s]})
            </button>
          ))}
        </div>
      </div>

      {typeFilter !== 'all' && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-[#64748B]">Filtre actif :</span>
          <button
            type="button"
            onClick={onResetTypeFilter}
            aria-label={`Réinitialiser le filtre ${TYPE_CONFIG[typeFilter].label}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3442D9]/25 bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#3442D9] transition hover:bg-[#E0E7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-2"
          >
            <span>{TYPE_CONFIG[typeFilter].label}</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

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
