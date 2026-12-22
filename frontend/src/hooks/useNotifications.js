import { useMemo } from 'react';
import { deriveNotifications } from '../utils/notifications';
import { notificationsApi } from '../services/api';

export function useNotifications(apps, prefs, readIds, setReadIds, onNotify, onUnauthorized) {
  const notifications = useMemo(
    () => deriveNotifications(apps, prefs),
    [apps, prefs]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => !readIds.includes(n.id)).length,
    [notifications, readIds]
  );

  const markAsRead = async (id) => {
    if (readIds.includes(id)) return;
    const previous = readIds;
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));

    try {
      const persisted = await notificationsApi.markRead([id]);
      setReadIds(persisted);
    } catch (err) {
      setReadIds(previous);
      if (err?.status === 401 && onUnauthorized) {
        onUnauthorized();
      } else if (onNotify) {
        onNotify(err?.message || 'Impossible de marquer cette notification comme lue.');
      }
    }
  };

  const markAllAsRead = async () => {
    const unreadIds = notifications.filter((n) => !readIds.includes(n.id)).map((n) => n.id);
    if (unreadIds.length === 0) return;

    const previous = readIds;
    setReadIds((prev) => Array.from(new Set([...prev, ...unreadIds])));

    try {
      const persisted = await notificationsApi.markRead(unreadIds);
      setReadIds(persisted);
      if (onNotify) onNotify('Toutes les notifications ont été marquées comme lues.');
    } catch (err) {
      setReadIds(previous);
      if (err?.status === 401 && onUnauthorized) {
        onUnauthorized();
      } else if (onNotify) {
        onNotify(err?.message || 'Impossible de mettre à jour les notifications.');
      }
    }
  };

  const resetReadNotifications = async () => {
    if (readIds.length === 0) return;
    const previous = readIds;
    setReadIds([]);

    try {
      await notificationsApi.resetRead();
      if (onNotify) onNotify('Notifications réinitialisées comme non lues.');
    } catch (err) {
      setReadIds(previous);
      if (err?.status === 401 && onUnauthorized) {
        onUnauthorized();
      } else if (onNotify) {
        onNotify(err?.message || 'Impossible de réinitialiser les notifications.');
      }
    }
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
