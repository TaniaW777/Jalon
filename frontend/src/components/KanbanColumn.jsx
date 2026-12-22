import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GlowCard } from './GlowCard';
import { STATUS_CONFIG, STATUS_ORDER } from '../data/constants';
import { formatDateFR, getDaysSince, needsFollowUp } from '../utils/dates';

export function KanbanColumn({
  status,
  applications,
  followUpDays,
  onDragStartApp,
  onDropStatus,
  onMoveStatus,
  onSelectApp,
}) {
  const statusIndex = STATUS_ORDER.indexOf(status);
  const prevStatus = statusIndex > 0 ? STATUS_ORDER[statusIndex - 1] : null;
  const nextStatus =
    statusIndex >= 0 && statusIndex < STATUS_ORDER.length - 1
      ? STATUS_ORDER[statusIndex + 1]
      : null;

  return (
    <section
      aria-label={`Colonne ${STATUS_CONFIG[status].label} (${applications.length})`}
      data-kanban-status={status}
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDropStatus(status)}
      className="rounded-[22px] bg-[#EEF0F6] p-3.5 min-h-[380px] space-y-3"
    >
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xs font-bold text-[#0F172A]">
          {STATUS_CONFIG[status].label}
        </h2>
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#475569] tabular-nums">
          {applications.length}
        </span>
      </div>
      {applications.map((app) => (
        <GlowCard
          key={app.id}
          draggable
          onDragStart={() => onDragStartApp(app.id)}
          onClick={() => onSelectApp(app)}
          ariaLabel={`Ouvrir la fiche ${app.entreprise} — ${app.poste}`}
          className="group cursor-grab active:cursor-grabbing rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-sm"
        >
          <p className="font-bold text-sm text-[#0F172A]">{app.entreprise}</p>
          <p className="text-xs text-[#64748B] mt-1">{app.poste}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
            <span className="tabular-nums whitespace-nowrap">{formatDateFR(app.date_envoi)}</span>
            <div className="flex items-center gap-1.5">
              {needsFollowUp(app, followUpDays) && (
                <span className="whitespace-nowrap rounded-full bg-[#FFF1EC] px-2 py-0.5 text-[10px] font-semibold text-[#C2410C]">
                  À relancer · {getDaysSince(app.date_envoi)} j
                </span>
              )}
              {onMoveStatus && (
                <div className="flex items-center gap-0.5 opacity-80 group-hover:opacity-100 focus-within:opacity-100">
                  {prevStatus && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onMoveStatus(app.id, prevStatus);
                      }}
                      aria-label={`Déplacer ${app.entreprise} vers ${STATUS_CONFIG[prevStatus].label}`}
                      title={`Déplacer vers ${STATUS_CONFIG[prevStatus].label}`}
                      className="rounded-md p-1 text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2]"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                  {nextStatus && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onMoveStatus(app.id, nextStatus);
                      }}
                      aria-label={`Déplacer ${app.entreprise} vers ${STATUS_CONFIG[nextStatus].label}`}
                      title={`Déplacer vers ${STATUS_CONFIG[nextStatus].label}`}
                      className="rounded-md p-1 text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2]"
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </GlowCard>
      ))}
    </section>
  );
}
