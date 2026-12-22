import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { GlowCard } from '../components/GlowCard';
import { formatDateFR, getDaysSince } from '../utils/dates';

export function FollowUpsPage({ followUps, onSelectApp }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {followUps.length === 0 ? (
        <div className="col-span-full rounded-[24px] bg-white p-10 text-center border border-[#E2E8F0]">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#16A34A]" />
          <p className="mt-3 font-bold text-[#0F172A]">Aucune relance en attente</p>
          <p className="text-xs text-[#64748B] mt-1">Toutes vos candidatures sont à jour.</p>
        </div>
      ) : (
        followUps.map((app) => (
          <GlowCard
            key={app.id}
            onClick={() => onSelectApp(app)}
            className="cursor-pointer rounded-[22px] bg-white border border-[#FF7B54]/40 p-5 shadow-sm space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-bold text-[#0F172A]">{app.entreprise}</p>
                <p className="text-xs text-[#64748B]">{app.poste}</p>
              </div>
              <span className="rounded-full bg-[#FFF1EC] px-2.5 py-1 text-[11px] font-bold text-[#C2410C] tabular-nums">
                {getDaysSince(app.date_envoi)} j
              </span>
            </div>
            <p className="text-xs text-[#475569] line-clamp-2">
              {app.notes || 'Aucune note ajoutée.'}
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
              <span className="text-[11px] text-[#64748B]">
                Envoyée le {formatDateFR(app.date_envoi)}
              </span>
              <span className="text-xs font-semibold text-[#5A67F2]">Ouvrir la fiche →</span>
            </div>
          </GlowCard>
        ))
      )}
    </div>
  );
}
