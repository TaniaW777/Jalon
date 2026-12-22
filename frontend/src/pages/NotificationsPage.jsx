import React, { useState, useMemo } from 'react';
import { Bell } from 'lucide-react';
import { NotificationTabs } from '../components/NotificationTabs';
import { NotificationItem } from '../components/NotificationItem';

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
      <NotificationTabs
        tabs={tabs}
        activeFilter={filter}
        onSelectFilter={setFilter}
        onOpenNotificationSettings={onOpenNotificationSettings}
      />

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
                {section.items.map((item) => (
                  <NotificationItem
                    key={item.id}
                    item={item}
                    isRead={readIds.includes(item.id)}
                    onMarkAsRead={onMarkAsRead}
                    onOpenApp={onOpenApp}
                    formatDateFR={formatDateFR}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
