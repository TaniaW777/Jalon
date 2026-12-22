import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { ApplicationFormModal } from './components/ApplicationFormModal';
import { ApplicationDetailModal } from './components/ApplicationDetailModal';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { ApplicationsListPage } from './pages/ApplicationsListPage';
import { KanbanPage } from './pages/KanbanPage';
import { FollowUpsPage } from './pages/FollowUpsPage';
import { StatsPage } from './pages/StatsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { SettingsPage } from './pages/SettingsPage';
import { formatDateFR } from './utils/dates';
import { useAuth } from './hooks/useAuth';
import { useApplications } from './hooks/useApplications';
import { useApplicationForm } from './hooks/useApplicationForm';
import { useNotifications } from './hooks/useNotifications';
import { useToast } from './hooks/useToast';

// --- APPLICATION PRINCIPALE ---
export default function App() {
  const [page, setPage] = useState('dashboard');
  const [settingsTab, setSettingsTab] = useState('profile');
  const { toast, notify } = useToast();
  const { user, prefs, login, logout, saveSettings } = useAuth(notify);

  const {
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
  } = useApplications(prefs.followUpDays, notify);

  const {
    modalOpen,
    editing,
    form,
    setForm,
    openCreate,
    openEdit,
    closeModal,
    handleSubmit,
  } = useApplicationForm(saveApplication);

  const {
    notifications,
    readIds,
    unreadCount,
    markAsRead,
    markAllAsRead,
    resetReadNotifications,
  } = useNotifications(apps, prefs, notify);

  const openNotificationSettings = () => {
    setSettingsTab('notifications');
    setPage('settings');
  };

  const handleTypeSelect = (typeKey) => {
    toggleTypeFilter(typeKey);
    setPage('list');
  };

  if (!user) return <AuthPage onSuccess={login} />;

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
          onLogout={logout}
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
              key={`${user.name}:${user.email}`}
              activeTab={settingsTab}
              onTabChange={setSettingsTab}
              user={user}
              prefs={prefs}
              appsCount={apps.length}
              readCount={readIds.length}
              onSaveSettings={saveSettings}
              onResetReadNotifications={resetReadNotifications}
              onLogout={logout}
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
        onChangeNotes={updateNotes}
        onEdit={openEdit}
        onDelete={removeApp}
      />

      {/* MODALE CENTRÉE AJOUT / MODIFICATION */}
      <ApplicationFormModal
        open={modalOpen}
        editing={editing}
        form={form}
        onChangeForm={setForm}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
