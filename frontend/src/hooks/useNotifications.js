import { useState, useMemo } from 'react';
import { deriveNotifications } from '../utils/notifications';

export function useNotifications(apps, prefs, onNotify) {
  const [readIds, setReadIds] = useState([]);

  const notifications = useMemo(
    () => deriveNotifications(apps, prefs),
    [apps, prefs]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => !readIds.includes(n.id)).length,
    [notifications, readIds]
  );

  const markAsRead = (id) => {
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const markAllAsRead = () => {
    if (unreadCount === 0) return;
    setReadIds((prev) => {
      const next = new Set(prev);
      notifications.forEach((n) => next.add(n.id));
      return Array.from(next);
    });
    if (onNotify) onNotify('Toutes les notifications ont été marquées comme lues.');
  };

  const resetReadNotifications = () => {
    setReadIds([]);
    if (onNotify) onNotify('Notifications réinitialisées comme non lues.');
  };

  return {
    notifications,
    readIds,
    unreadCount,
    markAsRead,
    markAllAsRead,
    resetReadNotifications,
  };
}
