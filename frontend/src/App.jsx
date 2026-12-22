import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { JalonLogo } from './components/JalonLogo';
import { LoadingSkeleton } from './components/LoadingSkeleton';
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
  const {
    user,
    prefs,
    readIds,
    setReadIds,
    authLoading,
    sessionMessage,
    clearSessionMessage,
    login,
    register,
    logout,
    handleUnauthorized,
    saveSettings,
  } = useAuth(notify);

  const {
    apps,
    loading: appsLoading,
    error: appsError,
    reloadApplications,
    resetApplications,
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
    notesStatus,
    saveApplication,
    changeStatus,
    updateNotes,
    flushNotes,
    removeApp,
  } = useApplications(user?.id, prefs.followUpDays, notify, handleUnauthorized);

  const {
    modalOpen,
    editing,
    form,
    setForm,
    submitting: formSubmitting,
    formError,
    openCreate,
    openEdit,
    closeModal,
    handleSubmit,
  } = useApplicationForm(saveApplication);

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    resetReadNotifications,
  } = useNotifications(apps, prefs, readIds, setReadIds, notify, handleUnauthorized);

  const handleLogout = async () => {
    await logout();
    resetApplications();
    setPage('dashboard');
  };

  const openNotificationSettings = () => {
    setSettingsTab('notifications');
    setPage('settings');
  };

  const handleTypeSelect = (typeKey) => {
    toggleTypeFilter(typeKey);
    setPage('list');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex flex-col items-center justify-center gap-4 p-6">
        <JalonLogo className="h-12 w-auto" />
        <p className="text-sm font-medium text-[#64748B]">Chargement de votre espace…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <AuthPage
        onLogin={login}
        onRegister={register}
        sessionMessage={sessionMessage}
        onClearSessionMessage={clearSessionMessage}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#E9EBF0] p-3 sm:p-5 flex justify-center items-start">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-[#1B1D4E] focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#5A67F2]"
      >
        Aller au contenu principal
      </a>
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
          onLogout={handleLogout}
        />

        {/* CONTENU PRINCIPAL */}
        <main
          id="main-content"
          tabIndex={-1}
          className={`relative z-10 flex-1 overflow-y-auto focus:outline-none ${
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

          {appsError && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
            >
              <span>{appsError}</span>
              <button
                type="button"
                onClick={reloadApplications}
                className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-red-700 border border-red-200 hover:bg-red-100 transition"
              >
                Réessayer
              </button>
            </div>
          )}

          {appsLoading && apps.length === 0 ? (
            <LoadingSkeleton />
          ) : (
            <>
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
                  key={`${user.name}:${user.email}:${prefs.followUpDays}:${prefs.alertFollowUp}:${prefs.alertInterview}:${prefs.density}:${prefs.cardGlow}`}
                  activeTab={settingsTab}
                  onTabChange={setSettingsTab}
                  user={user}
                  prefs={prefs}
                  appsCount={apps.length}
                  readCount={readIds.length}
                  onSaveSettings={saveSettings}
                  onResetReadNotifications={resetReadNotifications}
                  onLogout={handleLogout}
                />
              )}
            </>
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
        onBlurNotes={flushNotes}
        notesStatus={notesStatus}
        onEdit={openEdit}
        onDelete={removeApp}
      />

      {/* MODALE CENTRÉE AJOUT / MODIFICATION */}
      <ApplicationFormModal
        open={modalOpen}
        editing={editing}
        form={form}
        onChangeForm={setForm}
        submitting={formSubmitting}
        error={formError}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
