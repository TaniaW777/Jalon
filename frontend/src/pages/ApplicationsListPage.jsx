import React from 'react';
import { ApplicationsFilters } from '../components/ApplicationsFilters';
import { ApplicationRow } from '../components/ApplicationRow';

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
