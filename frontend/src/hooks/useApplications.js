import { useState, useMemo } from 'react';
import { INITIAL_APPLICATIONS } from '../data/mockData';
import { TYPE_ORDER } from '../data/constants';
import { needsFollowUp } from '../utils/dates';
import {
  computeStatusCounts,
  computeTypeCounts,
  computeResponseRate,
} from '../utils/stats';

export function useApplications(followUpDays, onNotify) {
  const [apps, setApps] = useState(INITIAL_APPLICATIONS);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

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

  const saveApplication = (formValues, editing) => {
    const payload = {
      ...formValues,
      type: TYPE_ORDER.includes(formValues.type) ? formValues.type : 'stage',
    };
    if (editing) {
      const updated = { ...editing, ...payload };
      setApps((prev) => prev.map((a) => (a.id === editing.id ? updated : a)));
      setSelected(updated);
      if (onNotify) onNotify('Expédition mise à jour.');
      return updated;
    }
    const created = { ...payload, id: String(Date.now()) };
    setApps((prev) => [created, ...prev]);
    if (onNotify) onNotify('Nouvelle expédition ajoutée !');
    return created;
  };

  const changeStatus = (id, statut) => {
    setApps((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const next = { ...a, statut };
        if (selected?.id === id) setSelected(next);
        return next;
      })
    );
    if (statut === 'acceptee' && onNotify) {
      onNotify('Sommet atteint ! Félicitations !');
    }
  };

  const updateNotes = (id, notes) => {
    setSelected((prev) => (prev && prev.id === id ? { ...prev, notes } : prev));
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, notes } : a)));
  };

  const removeApp = (id) => {
    setApps((prev) => prev.filter((a) => a.id !== id));
    if (selected?.id === id) setSelected(null);
    if (onNotify) onNotify('Candidature supprimée.');
  };

  const toggleTypeFilter = (typeKey) => {
    setTypeFilter((prev) => (prev === typeKey ? 'all' : typeKey));
  };

  return {
    apps,
    selected,
    setSelected,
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
    saveApplication,
    changeStatus,
    updateNotes,
    removeApp,
  };
}
