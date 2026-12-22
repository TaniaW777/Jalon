import React, { useState } from 'react';
import { LogOut, RotateCcw } from 'lucide-react';

export function AccountSettingsTab({
  user,
  appsCount,
  followUpDays,
  readCount,
  onResetReadNotifications,
  onLogout,
}) {
  const [resetting, setResetting] = useState(false);

  const handleReset = async () => {
    if (resetting || readCount === 0) return;
    setResetting(true);
    try {
      await onResetReadNotifications();
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#0F172A]">Compte</h2>
        <p className="mt-0.5 text-xs text-[#64748B]">
          Informations de session et gestion rapide de votre espace personnel.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#64748B]">Identifiant connecté</span>
          <span className="font-semibold text-[#0F172A] truncate">{user.email}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#64748B]">Candidatures suivies</span>
          <span className="font-semibold text-[#0F172A] tabular-nums">{appsCount}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#64748B]">Délai de relance actif</span>
          <span className="font-semibold text-[#0F172A] tabular-nums">
            {followUpDays} jours
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleReset}
          disabled={readCount === 0 || resetting}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#334155] transition hover:border-[#5A67F2] hover:text-[#5A67F2] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {resetting ? 'Réinitialisation…' : 'Réinitialiser les notifications lues'}
        </button>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEE2E2] px-4 py-2.5 text-xs font-semibold text-[#B91C1C] transition hover:bg-[#FECACA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Se déconnecter
        </button>
      </div>
    </div>
  );
}
