import React from 'react';
import { GlowCard } from './GlowCard';
import { STATUS_CONFIG } from '../data/constants';
import { formatDateFR, getDaysSince, needsFollowUp } from '../utils/dates';

export function KanbanColumn({
  status,
  applications,
  followUpDays,
  onDragStartApp,
  onDropStatus,
  onSelectApp,
}) {
  return (
    <div
      data-kanban-status={status}
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDropStatus(status)}
      className="rounded-[22px] bg-[#EEF0F6] p-3.5 min-h-[380px] space-y-3"
    >
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold text-[#0F172A]">
          {STATUS_CONFIG[status].label}
        </span>
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#475569]">
          {applications.length}
        </span>
      </div>
      {applications.map((app) => (
        <GlowCard
          key={app.id}
          draggable
          onDragStart={() => onDragStartApp(app.id)}
          onClick={() => onSelectApp(app)}
          className="cursor-grab active:cursor-grabbing rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-sm"
        >
          <p className="font-bold text-sm text-[#0F172A]">{app.entreprise}</p>
          <p className="text-xs text-[#64748B] mt-1">{app.poste}</p>
          <div className="mt-3 flex items-center justify-between text-[11px] text-[#64748B]">
            <span className="tabular-nums">{formatDateFR(app.date_envoi)}</span>
            {needsFollowUp(app, followUpDays) && (
              <span className="rounded-full bg-[#FFF1EC] px-2 py-0.5 font-semibold text-[#C2410C]">
                À relancer · {getDaysSince(app.date_envoi)} j
              </span>
            )}
          </div>
        </GlowCard>
      ))}
    </div>
  );
}
