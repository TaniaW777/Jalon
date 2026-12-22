import React, { useState } from 'react';
import {
  User,
  Bell,
  Palette,
  Shield,
  LogOut,
  RotateCcw,
  Check,
} from 'lucide-react';
import { FloatingInput } from '../components/FloatingInput';

function ToggleSwitch({ id, label, description, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-[#E2E8F0]/80 bg-[#F8FAFC]/70 p-4">
      <div className="space-y-0.5">
        <label htmlFor={id} className="block text-sm font-semibold text-[#0F172A] cursor-pointer">
          {label}
        </label>
        <p className="text-xs text-[#64748B]">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
          checked ? 'bg-[#5A67F2]' : 'bg-[#CBD5E1]'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

const SETTINGS_TABS = [
  { id: 'profile', label: 'Profil', icon: User },
  { id: 'notifications', label: 'Notifications & Relances', icon: Bell },
  { id: 'appearance', label: 'Apparence', icon: Palette },
  { id: 'account', label: 'Compte', icon: Shield },
];

const FOLLOW_UP_OPTIONS = [
  { value: 5, label: '5 jours' },
  { value: 7, label: '7 jours (par défaut)' },
  { value: 10, label: '10 jours' },
  { value: 14, label: '14 jours' },
];

export function SettingsPage({
  activeTab,
  onTabChange,
  user,
  prefs,
  appsCount,
  readCount,
  onSaveSettings,
  onResetReadNotifications,
  onLogout,
}) {
  const [draftName, setDraftName] = useState(user.name);
  const [draftEmail, setDraftEmail] = useState(user.email);
  const [draftPrefs, setDraftPrefs] = useState(prefs);
  const [error, setError] = useState('');

  const hasChanges =
    draftName.trim() !== user.name ||
    draftEmail.trim() !== user.email ||
    draftPrefs.followUpDays !== prefs.followUpDays ||
    draftPrefs.alertFollowUp !== prefs.alertFollowUp ||
    draftPrefs.alertInterview !== prefs.alertInterview ||
    draftPrefs.weeklySummary !== prefs.weeklySummary ||
    draftPrefs.density !== prefs.density ||
    draftPrefs.cardGlow !== prefs.cardGlow;

  const handleCancel = () => {
    setDraftName(user.name);
    setDraftEmail(user.email);
    setDraftPrefs(prefs);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!draftName.trim()) {
      setError('Veuillez renseigner votre nom complet.');
      onTabChange('profile');
      return;
    }
    if (!draftEmail.trim() || !draftEmail.includes('@')) {
      setError('Veuillez renseigner une adresse email valide.');
      onTabChange('profile');
      return;
    }
    onSaveSettings({
      user: { name: draftName.trim(), email: draftEmail.trim() },
      prefs: draftPrefs,
    });
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[240px_1fr] items-start">
      {/* Colonne gauche : menu secondaire */}
      <nav
        aria-label="Sections des paramètres"
        className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-3 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.08)] flex flex-row lg:flex-col gap-1 overflow-x-auto"
      >
        {SETTINGS_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
                active
                  ? 'bg-[#5A67F2] text-white shadow-[0_6px_16px_rgba(90,103,242,0.28)]'
                  : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Colonne droite : contenu de l'onglet actif */}
      <form
        onSubmit={handleSubmit}
        className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-5 sm:p-7 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.08)] space-y-6"
      >
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {/* ONGLET 1 : PROFIL */}
        {activeTab === 'profile' && (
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
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="ex. Tania"
              />
              <FloatingInput
                id="settings-email"
                label="Adresse email"
                type="email"
                value={draftEmail}
                onChange={(e) => setDraftEmail(e.target.value)}
                placeholder="tania@jalon.fr"
              />
            </div>
          </div>
        )}

        {/* ONGLET 2 : NOTIFICATIONS & RELANCES */}
        {activeTab === 'notifications' && (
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
                    setDraftPrefs((prev) => ({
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
                <strong className="text-[#0F172A]">{draftPrefs.followUpDays} jours</strong> sera
                signalée « À relancer » dans toute l&apos;application.
              </p>
            </div>

            <div className="space-y-3">
              <ToggleSwitch
                id="toggle-alert-followup"
                label="Alerte de relance"
                description="Signaler lorsqu’une candidature envoyée dépasse le délai de relance choisi."
                checked={draftPrefs.alertFollowUp}
                onChange={(val) =>
                  setDraftPrefs((prev) => ({ ...prev, alertFollowUp: val }))
                }
              />
              <ToggleSwitch
                id="toggle-alert-interview"
                label="Rappel d'entretien"
                description="Afficher une notification pour suivre vos candidatures en phase d’entretien."
                checked={draftPrefs.alertInterview}
                onChange={(val) =>
                  setDraftPrefs((prev) => ({ ...prev, alertInterview: val }))
                }
              />
              <ToggleSwitch
                id="toggle-weekly-summary"
                label="Résumé hebdomadaire"
                description="Recevoir chaque lundi matin le bilan de vos candidatures et relances prioritaires."
                checked={draftPrefs.weeklySummary}
                onChange={(val) =>
                  setDraftPrefs((prev) => ({ ...prev, weeklySummary: val }))
                }
              />
            </div>
          </div>
        )}

        {/* ONGLET 3 : APPARENCE */}
        {activeTab === 'appearance' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">Apparence</h2>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Ajustez le confort visuel de votre espace Jalon.
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#1E293B]">Densité d&apos;affichage</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    id: 'comfortable',
                    title: 'Confortable',
                    desc: 'Espacement aéré recommandé pour le suivi quotidien.',
                  },
                  {
                    id: 'compact',
                    title: 'Compacte',
                    desc: 'Affiche davantage d’informations à l’écran.',
                  },
                ].map((opt) => {
                  const selected = draftPrefs.density === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setDraftPrefs((prev) => ({ ...prev, density: opt.id }))
                      }
                      className={`rounded-2xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
                        selected
                          ? 'border-[#5A67F2] bg-[#F8FAFF] shadow-[0_4px_14px_rgba(90,103,242,0.12)]'
                          : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#0F172A]">{opt.title}</span>
                        {selected && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#5A67F2] text-white">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#64748B]">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <ToggleSwitch
              id="toggle-card-glow"
              label="Halo interactif sur les cartes"
              description="Active l’effet lumineux discret qui suit le curseur sur les cartes du tableau de bord."
              checked={draftPrefs.cardGlow}
              onChange={(val) => setDraftPrefs((prev) => ({ ...prev, cardGlow: val }))}
            />
          </div>
        )}

        {/* ONGLET 4 : COMPTE */}
        {activeTab === 'account' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">Compte</h2>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Informations de session et gestion rapide de votre espace personnel.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">Identifiant connecté</span>
                <span className="font-semibold text-[#0F172A]">{user.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">Candidatures suivies</span>
                <span className="font-semibold text-[#0F172A] tabular-nums">{appsCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">Délai de relance actif</span>
                <span className="font-semibold text-[#0F172A] tabular-nums">
                  {prefs.followUpDays} jours
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onResetReadNotifications}
                disabled={readCount === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#334155] transition hover:border-[#5A67F2] hover:text-[#5A67F2] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Réinitialiser les notifications lues
              </button>

              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEE2E2] px-4 py-2.5 text-xs font-semibold text-[#B91C1C] transition hover:bg-[#FECACA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2"
              >
                <LogOut className="h-3.5 w-3.5" />
                Se déconnecter
              </button>
            </div>
          </div>
        )}

        {/* Actions en bas de carte (affichées pour les onglets éditables) */}
        {activeTab !== 'account' && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-5">
            <p className="text-xs text-[#64748B]">
              {hasChanges
                ? 'Modifications non enregistrées'
                : 'Toutes vos préférences sont à jour.'}
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCancel}
                disabled={!hasChanges}
                className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#0F172A] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#5A67F2] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_18px_rgba(90,103,242,0.32)] transition hover:bg-[#4F5CE6] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2"
              >
                Enregistrer
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
