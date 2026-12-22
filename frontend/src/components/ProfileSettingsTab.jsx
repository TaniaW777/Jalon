import React from 'react';
import { FloatingInput } from './FloatingInput';

export function ProfileSettingsTab({
  user,
  draftName,
  draftEmail,
  onChangeName,
  onChangeEmail,
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#0F172A]">Profil & préférences</h2>
        <p className="mt-0.5 text-xs text-[#64748B]">
          Ces informations apparaissent dans votre tableau de bord et votre barre latérale.
        </p>
      </div>

      <div className="flex items-center gap-4 rounded-2xl border border-[#E2E8F0]/80 bg-[#F8FAFC] p-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1B1D4E] text-base font-bold text-white shadow-sm">
          {(draftName.trim()[0] || user.name[0] || 'J').toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#0F172A] truncate">
            {draftName.trim() || 'Utilisateur'}
          </p>
          <p className="text-xs text-[#64748B] truncate">
            {draftEmail.trim() || 'exemple@jalon.fr'}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FloatingInput
          id="settings-fullname"
          label="Nom complet"
          value={draftName}
          onChange={(e) => onChangeName(e.target.value)}
          placeholder="ex. Tania"
        />
        <FloatingInput
          id="settings-email"
          label="Adresse email"
          type="email"
          value={draftEmail}
          onChange={(e) => onChangeEmail(e.target.value)}
          placeholder="tania@jalon.fr"
        />
      </div>
    </div>
  );
}
