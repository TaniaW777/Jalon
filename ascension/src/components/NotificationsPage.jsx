import React, { useState, useMemo } from 'react';
import {
  Bell,
  Clock,
  CalendarClock,
  CheckCircle2,
  Settings,
} from 'lucide-react';

const TYPE_ICONS = {
  followup: Clock,
  interview: CalendarClock,
  accepted: CheckCircle2,
};

export function NotificationsPage({
  notifications,
  readIds,
  onMarkAsRead,
  onOpenApp,
  onOpenNotificationSettings,
  formatDateFR,
}) {
  const [filter, setFilter] = useState('all'); // all | unread | followup | interview

  const unreadCount = useMemo(
    () => notifications.filter((n) => !readIds.includes(n.id)).length,
    [notifications, readIds]
  );

  const followupCount = useMemo(
    () => notifications.filter((n) => n.type === 'followup').length,
    [notifications]
  );

  const interviewCount = useMemo(
    () => notifications.filter((n) => n.type === 'interview').length,
    [notifications]
  );

  const visibleNotifications = useMemo(() => {
    return notifications.filter((n) => {
      if (filter === 'unread') return !readIds.includes(n.id);
      if (filter === 'followup') return n.type === 'followup';
      if (filter === 'interview') return n.type === 'interview';
      return true;
    });
  }, [notifications, readIds, filter]);

  const groupedSections = useMemo(() => {
    const today = [];
    const thisWeek = [];

    visibleNotifications.forEach((item) => {
      if (item.group === 'today') {
        today.push(item);
      } else {
        thisWeek.push(item);
      }
    });

    const sections = [];
    if (today.length > 0) {
      sections.push({ key: 'today', label: "AUJOURD'HUI", items: today });
    }
    if (thisWeek.length > 0) {
      sections.push({ key: 'week', label: 'CETTE SEMAINE', items: thisWeek });
    }
    return sections;
  }, [visibleNotifications]);

  const tabs = [
    { id: 'all', label: 'Toutes', count: notifications.length },
    { id: 'unread', label: 'Non lues', count: unreadCount },
    { id: 'followup', label: 'Relances', count: followupCount },
    { id: 'interview', label: 'Entretiens', count: interviewCount },
  ];

  const emptyMessages = {
    all: {
      title: 'Aucune notification pour le moment',
      subtitle:
        'Vos prochaines relances, entretiens et réponses apparaîtront ici automatiquement.',
    },
    unread: {
      title: 'Aucune notification non lue',
      subtitle: 'Vous avez consulté l’ensemble de vos alertes.',
    },
    followup: {
      title: 'Aucune relance recommandée',
      subtitle: 'Aucune candidature envoyée ne dépasse actuellement votre délai de relance.',
    },
    interview: {
      title: 'Aucun entretien à suivre',
      subtitle: 'Les candidatures passées en entretien apparaîtront dans cette section.',
    },
  };

  return (
    <div className="rounded-[24px] bg-white border border-[#E2E8F0] shadow-[0_10px_30px_-18px_rgba(15,23,42,0.08)] overflow-hidden">
      {/* Barre d'onglets soulignés + lien Paramètres de notification */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E8F0] px-5 sm:px-6 pt-3">
        <div
          role="tablist"
          aria-label="Filtrer les notifications"
          className="flex items-center gap-5 overflow-x-auto -mb-px"
        >
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`relative inline-flex items-center gap-2 whitespace-nowrap pb-3 text-xs sm:text-sm font-medium transition border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-2 rounded-t-sm ${
                  active
                    ? 'border-[#3442D9] text-[#0F172A] font-semibold'
                    : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    active ? 'text-[#3442D9] font-semibold' : 'text-[#94A3B8]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenNotificationSettings}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto pb-3 text-xs font-medium text-[#64748B] transition hover:text-[#3442D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-2 rounded-md"
        >
          <Settings className="h-3.5 w-3.5" />
          Paramètres de notification
        </button>
      </div>

      {/* Contenu : regroupement chronologique ou état vide */}
      {groupedSections.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
            <Bell className="h-5 w-5" />
          </div>
          <p className="mt-4 text-sm font-semibold text-[#0F172A]">
            {emptyMessages[filter].title}
          </p>
          <p className="mx-auto mt-1 max-w-sm text-xs text-[#64748B]">
            {emptyMessages[filter].subtitle}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#E2E8F0]">
          {groupedSections.map((section) => (
            <section key={section.key} aria-label={section.label}>
              <div className="bg-[#FAFBFC] border-b border-[#E2E8F0] px-5 sm:px-6 py-2">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                  {section.label}
                </h2>
              </div>

              <ul className="divide-y divide-[#E2E8F0]">
                {section.items.map((item) => {
                  const isRead = readIds.includes(item.id);
                  const Icon = TYPE_ICONS[item.type] || Bell;

                  return (
                    <li key={item.id}>
                      <div
                        onClick={() => onMarkAsRead(item.id)}
                        className={`group flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-5 sm:px-6 py-4 transition cursor-pointer ${
                          isRead ? 'bg-white hover:bg-[#F8FAFC]' : 'bg-white hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          {/* Point bleu roi uniquement sur les non lues */}
                          <div className="flex h-9 items-center shrink-0">
                            <span
                              className={`h-2 w-2 rounded-full transition-opacity ${
                                isRead ? 'opacity-0' : 'bg-[#3442D9] opacity-100'
                              }`}
                              aria-label={isRead ? undefined : 'Non lue'}
                            />
                          </div>

                          {/* Icône filaire monochrome dans carré arrondi #F8FAFC */}
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]">
                            <Icon className="h-4 w-4" strokeWidth={1.75} />
                          </div>

                          {/* Texte & badge texte simple */}
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3
                                className={`text-sm tracking-tight ${
                                  isRead
                                    ? 'font-medium text-[#334155]'
                                    : 'font-semibold text-[#0F172A]'
                                }`}
                              >
                                {item.title}
                              </h3>
                              {item.badge && (
                                <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569] tabular-nums">
                                  {item.badge}
                                </span>
                              )}
                            </div>

                            <p className="text-xs text-[#64748B] leading-relaxed">
                              {item.description}
                            </p>

                            <p className="text-[11px] text-[#94A3B8]">
                              {item.app.poste} · Envoyée le {formatDateFR(item.app.date_envoi)}
                            </p>
                          </div>
                        </div>

                        {/* Bouton discret Voir la fiche */}
                        <div className="flex items-center justify-end sm:shrink-0 pl-14 sm:pl-4">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onMarkAsRead(item.id);
                              onOpenApp(item.app);
                            }}
                            className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] transition hover:border-[#CBD5E1] hover:bg-[#F8FAFC] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-2"
                          >
                            Voir la fiche
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
