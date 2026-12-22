import React, { useState } from 'react';
import { User, Bell, Palette, Shield } from 'lucide-react';
import { ProfileSettingsTab } from '../components/ProfileSettingsTab';
import { NotificationsSettingsTab } from '../components/NotificationsSettingsTab';
import { AppearanceSettingsTab } from '../components/AppearanceSettingsTab';
import { AccountSettingsTab } from '../components/AccountSettingsTab';

const SETTINGS_TABS = [
  { id: 'profile', label: 'Profil', icon: User },
  { id: 'notifications', label: 'Notifications & Relances', icon: Bell },
  { id: 'appearance', label: 'Apparence', icon: Palette },
  { id: 'account', label: 'Compte', icon: Shield },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  const [saving, setSaving] = useState(false);

  const handleNameChange = (value) => {
    setDraftName(value);
    if (error) setError('');
  };

  const handleEmailChange = (value) => {
    setDraftEmail(value);
    if (error) setError('');
  };

  const hasChanges =
    draftName.trim() !== user.name ||
    draftEmail.trim() !== user.email ||
    draftPrefs.followUpDays !== prefs.followUpDays ||
    draftPrefs.alertFollowUp !== prefs.alertFollowUp ||
    draftPrefs.alertInterview !== prefs.alertInterview ||
    draftPrefs.density !== prefs.density ||
    draftPrefs.cardGlow !== prefs.cardGlow;

  const handleCancel = () => {
    if (saving) return;
    setDraftName(user.name);
    setDraftEmail(user.email);
    setDraftPrefs(prefs);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
    setError('');
    const trimmedName = draftName.trim();
    const trimmedEmail = draftEmail.trim();

    if (!trimmedName) {
      setError('Veuillez renseigner votre nom complet.');
      onTabChange('profile');
      return;
    }
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setError('Veuillez renseigner une adresse email valide.');
      onTabChange('profile');
      return;
    }

    setSaving(true);
    try {
      await onSaveSettings({
        user: { name: trimmedName, email: trimmedEmail },
        prefs: draftPrefs,
      });
      setDraftName(trimmedName);
      setDraftEmail(trimmedEmail);
    } catch (err) {
      setError(err?.message || "Impossible d'enregistrer vos paramètres.");
    } finally {
      setSaving(false);
    }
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
        noValidate
        className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-5 sm:p-7 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.08)] space-y-6"
      >
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            {error}
          </div>
        )}

        {/* ONGLET 1 : PROFIL */}
        {activeTab === 'profile' && (
          <ProfileSettingsTab
            user={user}
            draftName={draftName}
            draftEmail={draftEmail}
            onChangeName={handleNameChange}
            onChangeEmail={handleEmailChange}
          />
        )}

        {/* ONGLET 2 : NOTIFICATIONS & RELANCES */}
        {activeTab === 'notifications' && (
          <NotificationsSettingsTab
            draftPrefs={draftPrefs}
            onChangePrefs={setDraftPrefs}
          />
        )}

        {/* ONGLET 3 : APPARENCE */}
        {activeTab === 'appearance' && (
          <AppearanceSettingsTab draftPrefs={draftPrefs} onChangePrefs={setDraftPrefs} />
        )}

        {/* ONGLET 4 : COMPTE */}
        {activeTab === 'account' && (
          <AccountSettingsTab
            user={user}
            appsCount={appsCount}
            followUpDays={prefs.followUpDays}
            readCount={readCount}
            onResetReadNotifications={onResetReadNotifications}
            onLogout={onLogout}
          />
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
                disabled={!hasChanges || saving}
                className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#0F172A] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#5A67F2] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_18px_rgba(90,103,242,0.32)] transition hover:bg-[#4F5CE6] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2"
              >
                {saving ? 'Enregistrement…' : 'Enregistrer'}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
