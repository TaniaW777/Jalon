import React from 'react';
import { Bell, CheckCheck, Plus, Settings } from 'lucide-react';

export function Header({
  page,
  userName,
  followUpDays,
  unreadCount,
  onMarkAllAsRead,
  onOpenCreate,
  onSelectPage,
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
          {page === 'dashboard' && `Bonjour, ${userName}!`}
          {page === 'list' && 'Candidatures'}
          {page === 'kanban' && 'Vos Expéditions (Colonnes)'}
          {page === 'followups' && 'Relances à faire'}
          {page === 'stats' && 'Statistiques & Bilan'}
          {page === 'notifications' && 'Notifications'}
          {page === 'settings' && 'Paramètres'}
        </h1>
        <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
          {page === 'dashboard' && 'Suivi de vos expéditions vers le sommet tech'}
          {page === 'list' && 'Recherchez, filtrez et gérez toutes vos candidatures'}
          {page === 'kanban' && "Glissez-déposez vos cartes d'une étape à l'autre"}
          {page === 'followups' &&
            `Candidatures restées envoyées depuis ${followUpDays} jours ou plus`}
          {page === 'stats' && 'Analyse visuelle de votre parcours vers le sommet'}
          {page === 'notifications' &&
            'Suivez les alertes, relances et étapes clés de vos candidatures'}
          {page === 'settings' && 'Gérez votre profil, vos préférences et vos rappels'}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full sm:w-auto justify-start sm:justify-end">
        {page === 'notifications' && (
          <button
            type="button"
            onClick={onMarkAllAsRead}
            disabled={unreadCount === 0}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#334155] shadow-sm transition hover:border-[#5A67F2] hover:text-[#5A67F2] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2"
          >
            <CheckCheck className="h-4 w-4" />
            Tout marquer comme lu
          </button>
        )}
        <button
          type="button"
          onClick={onOpenCreate}
          className="flex items-center gap-1.5 rounded-full bg-[#5A67F2] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_18px_rgba(90,103,242,0.3)] transition hover:bg-[#4F5CE6] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" /> Nouvelle expédition
        </button>
        <button
          type="button"
          onClick={() => onSelectPage('notifications')}
          aria-current={page === 'notifications' ? 'page' : undefined}
          aria-label={
            unreadCount > 0 ? `Notifications (${unreadCount} non lues)` : 'Notifications'
          }
          title="Notifications"
          className={`relative flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
            page === 'notifications'
              ? 'bg-[#5A67F2] border-[#5A67F2] text-white shadow-[0_6px_16px_rgba(90,103,242,0.3)]'
              : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
          }`}
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#3442D9] px-1 text-[9px] font-bold text-white ring-2 ring-white tabular-nums">
              {unreadCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => onSelectPage('settings')}
          aria-current={page === 'settings' ? 'page' : undefined}
          aria-label="Paramètres"
          title="Paramètres"
          className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
            page === 'settings'
              ? 'bg-[#5A67F2] border-[#5A67F2] text-white shadow-[0_6px_16px_rgba(90,103,242,0.3)]'
              : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
          }`}
        >
          <Settings className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
