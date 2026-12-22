import React from 'react';
import { Filter, Search, X } from 'lucide-react';
import { STATUS_CONFIG, STATUS_ORDER, TYPE_CONFIG } from '../data/constants';

export function ApplicationsFilters({
  appsCount,
  counts,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  typeFilter,
  onResetTypeFilter,
}) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Rechercher une candidature"
            placeholder="Rechercher une entreprise, un poste…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-full border border-[#E2E8F0] bg-[#F8FAFC] pl-10 pr-4 py-2 text-sm outline-none focus:border-[#5A67F2] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#5A67F2]/30"
          />
        </div>
        <div
          role="group"
          aria-label="Filtrer par statut"
          className="flex flex-wrap items-center gap-1.5"
        >
          <Filter className="h-3.5 w-3.5 text-[#64748B] mr-1" aria-hidden="true" />
          <button
            type="button"
            aria-pressed={statusFilter === 'all'}
            onClick={() => onStatusFilterChange('all')}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-1 ${
              statusFilter === 'all' ? 'bg-[#1B1D4E] text-white' : 'bg-[#F1F5F9] text-[#475569]'
            }`}
          >
            Toutes ({appsCount})
          </button>
          {STATUS_ORDER.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={statusFilter === s}
              onClick={() => onStatusFilterChange(s)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-1 ${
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
    </>
  );
}
