import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { TYPE_ORDER } from '../data/constants';
import { needsFollowUp } from '../utils/dates';
import {
  computeStatusCounts,
  computeTypeCounts,
  computeResponseRate,
} from '../utils/stats';
import { applicationsApi } from '../services/api';

const NOTES_DEBOUNCE_MS = 600;

export function useApplications(userId, followUpDays, onNotify, onUnauthorized) {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [notesStatus, setNotesStatus] = useState({ state: 'idle', message: '' });

  const notesTimerRef = useRef(null);
  const lastSavedNotesRef = useRef({ id: null, notes: '' });
  const pendingNotesRef = useRef(null);

  const clearNotesTimer = useCallback(() => {
    if (notesTimerRef.current) {
      clearTimeout(notesTimerRef.current);
      notesTimerRef.current = null;
    }
  }, []);

  const handleApiError = useCallback(
    (err) => {
      if (err?.status === 401 && onUnauthorized) {
        onUnauthorized();
        return true;
      }
      return false;
    },
    [onUnauthorized]
  );

  const loadApplications = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError('');
    try {
      const list = await applicationsApi.list();
      setApps(list);
    } catch (err) {
      if (!handleApiError(err)) {
        setError(err?.message || 'Impossible de charger vos candidatures.');
      }
    } finally {
      setLoading(false);
    }
  }, [userId, handleApiError]);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    Promise.resolve()
      .then(() => {
        if (!cancelled) {
          setLoading(true);
          setError('');
        }
        return applicationsApi.list();
      })
      .then((list) => {
        if (!cancelled) setApps(list);
      })
      .catch((err) => {
        if (cancelled) return;
        if (!handleApiError(err)) {
          setError(err?.message || 'Impossible de charger vos candidatures.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      clearNotesTimer();
    };
  }, [userId, handleApiError, clearNotesTimer]);

  const persistNotes = useCallback(
    async (id, notes) => {
      clearNotesTimer();
      if (pendingNotesRef.current?.id === id) {
        pendingNotesRef.current = null;
      }
      const normalized = notes ?? '';
      if (
        lastSavedNotesRef.current.id === id &&
        lastSavedNotesRef.current.notes === normalized
      ) {
        return;
      }

      setNotesStatus({ state: 'saving', message: 'Enregistrement…' });
      try {
        const updated = await applicationsApi.update(id, { notes: normalized });
        lastSavedNotesRef.current = { id, notes: updated.notes || '' };
        setApps((prev) => prev.map((a) => (a.id === id ? updated : a)));
        setSelected((prev) => (prev && prev.id === id ? { ...prev, notes: updated.notes || '' } : prev));
        setNotesStatus({ state: 'saved', message: 'Enregistré' });
      } catch (err) {
        if (!handleApiError(err)) {
          setNotesStatus({
            state: 'error',
            message: err?.message || "Erreur lors de l'enregistrement des notes.",
          });
        }
      }
    },
    [clearNotesTimer, handleApiError]
  );

  const resetApplications = useCallback(() => {
    clearNotesTimer();
    pendingNotesRef.current = null;
    setApps([]);
    setSelected(null);
    setSearch('');
    setStatusFilter('all');
    setTypeFilter('all');
    setError('');
    setNotesStatus({ state: 'idle', message: '' });
  }, [clearNotesTimer]);

  const selectApplication = useCallback(
    (app) => {
      if (pendingNotesRef.current && pendingNotesRef.current.id !== app?.id) {
        const { id: pendingId, notes: pendingNotes } = pendingNotesRef.current;
        persistNotes(pendingId, pendingNotes);
      } else {
        clearNotesTimer();
      }
      setSelected(app);
      setNotesStatus({ state: 'idle', message: '' });
      lastSavedNotesRef.current = {
        id: app ? app.id : null,
        notes: app ? app.notes || '' : '',
      };
    },
    [clearNotesTimer, persistNotes]
  );

  const counts = useMemo(() => computeStatusCounts(apps), [apps]);
  const typeCounts = useMemo(() => computeTypeCounts(apps), [apps]);

  const followUps = useMemo(
    () => apps.filter((a) => needsFollowUp(a, followUpDays)),
    [apps, followUpDays]
  );

  const filteredApps = useMemo(() => {
    return apps
      .filter((a) => {
        if (statusFilter !== 'all' && a.statut !== statusFilter) return false;
        if (typeFilter !== 'all' && (a.type || 'stage') !== typeFilter) return false;
        if (!search.trim()) return true;
        const q = search.toLowerCase();
        return (
          a.entreprise.toLowerCase().includes(q) ||
          a.poste.toLowerCase().includes(q) ||
          (a.notes || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (b.date_envoi || '').localeCompare(a.date_envoi || ''));
  }, [apps, search, statusFilter, typeFilter]);

  const responseRate = computeResponseRate(apps.length, counts.envoyee);

  const saveApplication = async (formValues, editing) => {
    const payload = {
      entreprise: formValues.entreprise.trim(),
      poste: formValues.poste.trim(),
      type: TYPE_ORDER.includes(formValues.type) ? formValues.type : 'stage',
      lien: formValues.lien?.trim() ? formValues.lien.trim() : null,
      date_envoi: formValues.date_envoi,
      statut: formValues.statut,
      notes: formValues.notes ?? '',
    };

    try {
      if (editing) {
        const updated = await applicationsApi.update(editing.id, payload);
        setApps((prev) => prev.map((a) => (a.id === editing.id ? updated : a)));
        selectApplication(updated);
        if (onNotify) onNotify('Expédition mise à jour.');
        return updated;
      }

      const created = await applicationsApi.create(payload);
      setApps((prev) => [created, ...prev]);
      if (onNotify) onNotify('Nouvelle expédition ajoutée !');
      return created;
    } catch (err) {
      handleApiError(err);
      throw err;
    }
  };

  const changeStatus = async (id, statut) => {
    const previous = apps.find((a) => a.id === id);
    if (!previous || previous.statut === statut) return;

    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, statut } : a)));
    setSelected((prev) => (prev && prev.id === id ? { ...prev, statut } : prev));

    try {
      const updated = await applicationsApi.update(id, { statut });
      setApps((prev) => prev.map((a) => (a.id === id ? updated : a)));
      setSelected((prev) => (prev && prev.id === id ? updated : prev));
      if (statut === 'acceptee' && onNotify) {
        onNotify('Sommet atteint ! Félicitations !');
      }
    } catch (err) {
      setApps((prev) => prev.map((a) => (a.id === id ? previous : a)));
      setSelected((prev) => (prev && prev.id === id ? previous : prev));
      if (!handleApiError(err) && onNotify) {
        onNotify(err?.message || 'Impossible de mettre à jour le statut.');
      }
    }
  };

  const updateNotes = useCallback(
    (id, notes) => {
      pendingNotesRef.current = { id, notes };
      setSelected((prev) => (prev && prev.id === id ? { ...prev, notes } : prev));
      setApps((prev) => prev.map((a) => (a.id === id ? { ...a, notes } : a)));
      setNotesStatus({ state: 'saving', message: 'Enregistrement…' });

      clearNotesTimer();
      notesTimerRef.current = setTimeout(() => {
        persistNotes(id, notes);
      }, NOTES_DEBOUNCE_MS);
    },
    [clearNotesTimer, persistNotes]
  );

  const flushNotes = useCallback(
    (id, notes) => {
      if (!id) return;
      persistNotes(id, notes);
    },
    [persistNotes]
  );

  const removeApp = async (id) => {
    clearNotesTimer();
    if (pendingNotesRef.current?.id === id) {
      pendingNotesRef.current = null;
    }
    try {
      await applicationsApi.remove(id);
      setApps((prev) => prev.filter((a) => a.id !== id));
      if (selected?.id === id) setSelected(null);
      if (onNotify) onNotify('Candidature supprimée.');
    } catch (err) {
      if (!handleApiError(err) && onNotify) {
        onNotify(err?.message || 'Impossible de supprimer cette candidature.');
      }
    }
  };

  const toggleTypeFilter = (typeKey) => {
    setTypeFilter((prev) => (prev === typeKey ? 'all' : typeKey));
  };

  return {
    apps,
    loading,
    error,
    reloadApplications: loadApplications,
    resetApplications,
    selected,
    setSelected: selectApplication,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    typeFilter,
    setTypeFilter,
    toggleTypeFilter,
    counts,
    typeCounts,
    followUps,
    filteredApps,
    responseRate,
    notesStatus,
    saveApplication,
    changeStatus,
    updateNotes,
    flushNotes,
    removeApp,
  };
}
