import React, { useMemo } from 'react';
import { Plus } from 'lucide-react';
import { GlowCard } from '../components/GlowCard';
import { StatusBadge } from '../components/StatusBadge';
import { OverviewCard } from '../components/OverviewCard';
import { WeeklyProgressCard } from '../components/WeeklyProgressCard';
import { SuccessRateCard } from '../components/SuccessRateCard';
import { MonthlyGoalsCard } from '../components/MonthlyGoalsCard';
import { STATUS_CONFIG } from '../data/constants';
import { formatDateFR, getDaysSince, needsFollowUp } from '../utils/dates';

export function DashboardPage({
  apps,
  counts,
  followUpsCount,
  responseRate,
  followUpDays,
  onSelectApp,
  onOpenCreate,
}) {
  const activeApps = useMemo(
    () =>
      apps
        .filter((a) => a.statut === 'entretien' || needsFollowUp(a, followUpDays))
        .sort((a, b) => (b.date_envoi || '').localeCompare(a.date_envoi || '')),
    [apps, followUpDays]
  );

  const recentApps = useMemo(
    () =>
      [...apps]
        .sort((a, b) => (b.date_envoi || '').localeCompare(a.date_envoi || ''))
        .slice(0, 3),
    [apps]
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-3">
        <OverviewCard totalApps={apps.length} counts={counts} />
        <WeeklyProgressCard apps={apps} />
        <SuccessRateCard counts={counts} responseRate={responseRate} />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <MonthlyGoalsCard
          apps={apps}
          counts={counts}
          followUpsCount={followUpsCount}
        />

        {/* Candidatures actives */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-sm font-bold text-[#0F172A]">
            Candidatures actives ({activeApps.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {activeApps.length === 0 ? (
              <div className="sm:col-span-2 rounded-[20px] bg-white border border-[#E2E8F0]/80 p-5 flex items-center text-xs text-[#64748B]">
                Aucune candidature en entretien ou à relancer pour le moment.
              </div>
            ) : (
              activeApps.slice(0, 2).map((app) => (
                <GlowCard
                  key={app.id}
                  onClick={() => onSelectApp(app)}
                  className="cursor-pointer rounded-[20px] bg-white border border-[#E2E8F0]/80 p-4 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <p className="font-bold text-sm text-[#0F172A]">{app.entreprise}</p>
                    <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{app.poste}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <StatusBadge
                      status={app.statut}
                      showFollowUp={needsFollowUp(app, followUpDays)}
                      days={getDaysSince(app.date_envoi)}
                    />
                  </div>
                </GlowCard>
              ))
            )}
            <button
              type="button"
              onClick={onOpenCreate}
              className="rounded-[20px] border-2 border-dashed border-[#CBD5E1] bg-white/50 p-4 flex flex-col items-center justify-center gap-2 text-xs font-semibold text-[#475569] transition hover:border-[#5A67F2] hover:text-[#5A67F2]"
            >
              <Plus className="h-5 w-5" />
              Ajouter une expédition
            </button>
          </div>
        </div>
      </div>

      {/* Dernières expéditions */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-[#0F172A]">Dernières expéditions</h2>
        {recentApps.length === 0 ? (
          <div className="rounded-[22px] bg-white border border-[#E2E8F0]/80 p-6 text-center text-xs text-[#64748B]">
            Aucune expédition enregistrée pour le moment. Cliquez sur « Nouvelle expédition » pour
            commencer.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {recentApps.map((app, idx) => (
              <GlowCard
                key={app.id}
                onClick={() => onSelectApp(app)}
                className={`cursor-pointer rounded-[22px] p-5 shadow-sm ${
                  idx === 0
                    ? 'bg-[#1B1D4E] text-white'
                    : 'bg-white border border-[#E2E8F0]/80 text-[#0F172A]'
                }`}
              >
                <p className="font-bold text-sm">{app.entreprise}</p>
                <p className={`text-xs mt-1 ${idx === 0 ? 'text-white/75' : 'text-[#64748B]'}`}>
                  {app.poste}
                </p>
                <p
                  className={`text-[11px] mt-4 font-semibold ${
                    idx === 0 ? 'text-[#C7F464]' : 'text-[#5A67F2]'
                  }`}
                >
                  Statut : {STATUS_CONFIG[app.statut].label} · {formatDateFR(app.date_envoi)}
                </p>
              </GlowCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
