import React from 'react';
import { ToggleSwitch } from './ToggleSwitch';

const FOLLOW_UP_OPTIONS = [
  { value: 5, label: '5 jours' },
  { value: 7, label: '7 jours (par défaut)' },
  { value: 10, label: '10 jours' },
  { value: 14, label: '14 jours' },
];

export function NotificationsSettingsTab({ draftPrefs, onChangePrefs }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#0F172A]">Relances & Notifications</h2>
        <p className="mt-0.5 text-xs text-[#64748B]">
          Personnalisez le seuil de relance automatique et les alertes affichées dans Jalon.
        </p>
      </div>

      <div className="space-y-2">
        <div className="relative pt-2.5">
          <label
            htmlFor="settings-followup-days"
            className="absolute left-3 top-0 z-10 bg-white px-1.5 text-[11px] font-semibold text-[#1E293B]"
          >
            Délai de relance automatique
          </label>
          <select
            id="settings-followup-days"
            value={draftPrefs.followUpDays}
            onChange={(e) =>
              onChangePrefs((prev) => ({
                ...prev,
                followUpDays: Number(e.target.value),
              }))
            }
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3.5 text-sm text-[#0F172A] shadow-[0_4px_14px_rgba(15,23,42,0.05)] outline-none transition hover:border-[#94A3B8] focus:border-[#5A67F2] focus:shadow-[0_4px_18px_rgba(90,103,242,0.16)]"
          >
            {FOLLOW_UP_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <p className="text-[11px] text-[#64748B] pl-1">
          Toute candidature au statut « Envoyée » depuis au moins{' '}
          <strong className="text-[#0F172A]">{draftPrefs.followUpDays} jours</strong> sera signalée
          « À relancer » dans toute l&apos;application.
        </p>
      </div>

      <div className="space-y-3">
        <ToggleSwitch
          id="toggle-alert-followup"
          label="Alerte de relance"
          description="Signaler lorsqu’une candidature envoyée dépasse le délai de relance choisi."
          checked={draftPrefs.alertFollowUp}
          onChange={(val) => onChangePrefs((prev) => ({ ...prev, alertFollowUp: val }))}
        />
        <ToggleSwitch
          id="toggle-alert-interview"
          label="Rappel d'entretien"
          description="Afficher une notification pour suivre vos candidatures en phase d’entretien."
          checked={draftPrefs.alertInterview}
          onChange={(val) => onChangePrefs((prev) => ({ ...prev, alertInterview: val }))}
        />
      </div>
    </div>
  );
}
