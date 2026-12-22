import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { ApplicationFormModal } from './components/ApplicationFormModal';
import { ApplicationDetailModal } from './components/ApplicationDetailModal';
import { NotificationsPage } from './components/NotificationsPage';
import { SettingsPage } from './components/SettingsPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { ApplicationsListPage } from './pages/ApplicationsListPage';
import { KanbanPage } from './pages/KanbanPage';
import { FollowUpsPage } from './pages/FollowUpsPage';
import { StatsPage } from './pages/StatsPage';
import {
  daysAgoISO,
  getDaysSince,
  needsFollowUp,
  formatDateFR,
} from './utils/dates';
import {
  STATUS_ORDER,
  TYPE_ORDER,
  DEFAULT_PREFS,
} from './data/constants';
import { INITIAL_APPLICATIONS } from './data/mockData';

// --- APPLICATION PRINCIPALE ---
export default function App() {
  const [user, setUser] = useState(null);
  const [apps, setApps] = useState(INITIAL_APPLICATIONS);
  const [page, setPage] = useState('dashboard'); // dashboard | list | kanban | followups | stats | notifications | settings
  const [settingsTab, setSettingsTab] = useState('profile'); // profile | notifications | appearance | account
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [readIds, setReadIds] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all'); // all | stage | alternance | emploi
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState(() => ({
    entreprise: '',
    poste: '',
    type: 'stage',
    lien: '',
    date_envoi: daysAgoISO(0),
    statut: 'envoyee',
    notes: '',
  }));

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const counts = useMemo(
    () =>
      STATUS_ORDER.reduce((acc, s) => {
        acc[s] = apps.filter((a) => a.statut === s).length;
        return acc;
      }, {}),
    [apps]
  );

  const typeCounts = useMemo(
    () =>
      TYPE_ORDER.reduce((acc, t) => {
        acc[t] = apps.filter((a) => (a.type || 'stage') === t).length;
        return acc;
      }, {}),
    [apps]
  );

  const followUps = useMemo(
    () => apps.filter((a) => needsFollowUp(a, prefs.followUpDays)),
    [apps, prefs.followUpDays]
  );

  const notifications = useMemo(() => {
    const items = [];
    apps.forEach((app) => {
      const days = getDaysSince(app.date_envoi);
      if (prefs.alertFollowUp && needsFollowUp(app, prefs.followUpDays)) {
        items.push({
          id: `followup-${app.id}`,
          type: 'followup',
          group: 'today',
          priority: 0,
          days,
          app,
          title: `Relance recommandée : ${app.entreprise}`,
          badge: `${days} j`,
          description: `Candidature envoyée il y a ${days} jours sans réponse. Pensez à effectuer une relance.`,
        });
      } else if (prefs.alertInterview && app.statut === 'entretien') {
        items.push({
          id: `interview-${app.id}`,
          type: 'interview',
          group: days === 0 ? 'today' : 'week',
          priority: 1,
          days,
          app,
          title: `Entretien prévu : ${app.entreprise}`,
          badge: 'Entretien',
          description:
            app.notes ||
            'Préparez vos questions et passez en revue la fiche de poste avant votre échange.',
        });
      } else if (app.statut === 'acceptee') {
        items.push({
          id: `accepted-${app.id}`,
          type: 'accepted',
          group: days === 0 ? 'today' : 'week',
          priority: 2,
          days,
          app,
          title: `Offre acceptée : ${app.entreprise}`,
          badge: 'Sommet atteint',
          description:
            app.notes ||
            'Votre candidature a abouti positivement. Consultez les détails dans votre carnet de route.',
        });
      }
    });

    return items.sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      if (a.type === 'followup') return b.days - a.days;
      return (b.app.date_envoi || '').localeCompare(a.app.date_envoi || '');
    });
  }, [apps, prefs.followUpDays, prefs.alertFollowUp, prefs.alertInterview]);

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
    notify('Toutes les notifications ont été marquées comme lues.');
  };

  const openNotificationSettings = () => {
    setSettingsTab('notifications');
    setPage('settings');
  };

  const handleSaveSettings = ({ user: nextUser, prefs: nextPrefs }) => {
    setUser(nextUser);
    setPrefs(nextPrefs);
    notify('Paramètres enregistrés avec succès.');
  };

  const handleResetReadNotifications = () => {
    setReadIds([]);
    notify('Notifications réinitialisées comme non lues.');
  };

  const handleTypeSelect = (typeKey) => {
    setTypeFilter((prev) => (prev === typeKey ? 'all' : typeKey));
    setPage('list');
  };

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

  const openCreate = () => {
    setEditing(null);
    setForm({
      entreprise: '',
      poste: '',
      type: 'stage',
      lien: '',
      date_envoi: daysAgoISO(0),
      statut: 'envoyee',
      notes: '',
    });
    setModalOpen(true);
  };

  const openEdit = (app) => {
    setEditing(app);
    setForm({
      entreprise: app.entreprise,
      poste: app.poste,
      type: app.type || 'stage',
      lien: app.lien || '',
      date_envoi: app.date_envoi,
      statut: app.statut,
      notes: app.notes || '',
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.entreprise.trim() || !form.poste.trim() || !form.date_envoi) return;
    const payload = {
      ...form,
      type: TYPE_ORDER.includes(form.type) ? form.type : 'stage',
    };
    if (editing) {
      const updated = { ...editing, ...payload };
      setApps((prev) => prev.map((a) => (a.id === editing.id ? updated : a)));
      setSelected(updated);
      notify('Expédition mise à jour.');
    } else {
      const created = { ...payload, id: String(Date.now()) };
      setApps((prev) => [created, ...prev]);
      notify('Nouvelle expédition ajoutée !');
    }
    setModalOpen(false);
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
    if (statut === 'acceptee') notify('Sommet atteint ! Félicitations !');
  };

  const removeApp = (id) => {
    setApps((prev) => prev.filter((a) => a.id !== id));
    if (selected?.id === id) setSelected(null);
    notify('Candidature supprimée.');
  };

  if (!user) return <AuthPage onSuccess={setUser} />;

  const responseRate = apps.length
    ? Math.round(((apps.length - counts.envoyee) / apps.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-[#E9EBF0] p-3 sm:p-5 flex justify-center items-start">
      <Toast message={toast} />

      {/* Grand cadre blanc arrondi flottant */}
      <div
        className={`relative w-full max-w-[1320px] min-h-[820px] rounded-[28px] bg-[#F7F8FC] border border-white shadow-[0_24px_70px_-20px_rgba(15,23,42,0.12)] flex flex-col md:flex-row overflow-hidden ${
          prefs.cardGlow ? '' : 'no-card-glow'
        }`}
      >
        {/* Halo lavande global */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-35 blur-3xl"
          style={{ background: '#C4B5FD' }}
        />

        {/* SIDEBAR GAUCHE */}
        <Sidebar
          page={page}
          onSelectPage={setPage}
          followUpsCount={followUps.length}
          typeFilter={typeFilter}
          typeCounts={typeCounts}
          onSelectType={handleTypeSelect}
          user={user}
          onLogout={() => setUser(null)}
        />

        {/* CONTENU PRINCIPAL */}
        <main
          className={`relative z-10 flex-1 overflow-y-auto ${
            prefs.density === 'compact' ? 'p-4 sm:p-6 space-y-4' : 'p-5 sm:p-8 space-y-6'
          }`}
        >
          {/* Header commun */}
          <Header
            page={page}
            userName={user.name}
            followUpDays={prefs.followUpDays}
            unreadCount={unreadCount}
            onMarkAllAsRead={markAllAsRead}
            onOpenCreate={openCreate}
            onSelectPage={setPage}
          />

          {/* PAGE 1 : TABLEAU DE BORD */}
          {page === 'dashboard' && (
            <DashboardPage
              apps={apps}
              counts={counts}
              followUpsCount={followUps.length}
              responseRate={responseRate}
              followUpDays={prefs.followUpDays}
              onSelectApp={setSelected}
              onOpenCreate={openCreate}
            />
          )}

          {/* PAGE 2 : LISTE (CANDIDATURES) */}
          {page === 'list' && (
            <ApplicationsListPage
              appsCount={apps.length}
              filteredApps={filteredApps}
              counts={counts}
              search={search}
              onSearchChange={setSearch}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              typeFilter={typeFilter}
              onResetTypeFilter={() => setTypeFilter('all')}
              followUpDays={prefs.followUpDays}
              onSelectApp={setSelected}
            />
          )}

          {/* PAGE 3 : COLONNES (KANBAN) */}
          {page === 'kanban' && (
            <KanbanPage
              apps={apps}
              followUpDays={prefs.followUpDays}
              onChangeStatus={changeStatus}
              onSelectApp={setSelected}
            />
          )}

          {/* PAGE 4 : RELANCES À FAIRE */}
          {page === 'followups' && (
            <FollowUpsPage followUps={followUps} onSelectApp={setSelected} />
          )}

          {/* PAGE 5 : STATISTIQUES */}
          {page === 'stats' && (
            <StatsPage
              totalApps={apps.length}
              responseRate={responseRate}
              followUpsCount={followUps.length}
              counts={counts}
            />
          )}

          {/* PAGE 6 : NOTIFICATIONS */}
          {page === 'notifications' && (
            <NotificationsPage
              notifications={notifications}
              readIds={readIds}
              onMarkAsRead={markAsRead}
              onOpenApp={setSelected}
              onOpenNotificationSettings={openNotificationSettings}
              formatDateFR={formatDateFR}
            />
          )}

          {/* PAGE 7 : PARAMÈTRES */}
          {page === 'settings' && (
            <SettingsPage
              activeTab={settingsTab}
              onTabChange={setSettingsTab}
              user={user}
              prefs={prefs}
              appsCount={apps.length}
              readCount={readIds.length}
              onSaveSettings={handleSaveSettings}
              onResetReadNotifications={handleResetReadNotifications}
              onLogout={() => setUser(null)}
            />
          )}
        </main>
      </div>

      {/* MODALE CENTRÉE DE DÉTAIL (CARNET DE ROUTE) */}
      <ApplicationDetailModal
        application={selected}
        open={Boolean(selected) && !modalOpen}
        onClose={() => setSelected(null)}
        onChangeStatus={changeStatus}
        onChangeNotes={(id, val) => {
          setSelected((prev) => (prev && prev.id === id ? { ...prev, notes: val } : prev));
          setApps((prev) => prev.map((a) => (a.id === id ? { ...a, notes: val } : a)));
        }}
        onEdit={openEdit}
        onDelete={removeApp}
      />

      {/* MODALE CENTRÉE AJOUT / MODIFICATION */}
      <ApplicationFormModal
        open={modalOpen}
        editing={editing}
        form={form}
        onChangeForm={setForm}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSave}
      />
    </div>
  );
}
