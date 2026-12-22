import React, { useState } from 'react';
import {
  LayoutDashboard,
  List,
  Columns3,
  Clock,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { JalonLogo } from './JalonLogo';
import { TYPE_CONFIG, TYPE_ORDER } from '../data/constants';

export function Sidebar({
  page,
  onSelectPage,
  followUpsCount,
  typeFilter,
  typeCounts,
  onSelectType,
  user,
  onLogout,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'list', label: 'Candidatures', icon: List },
    { id: 'kanban', label: 'Colonnes (Kanban)', icon: Columns3 },
    { id: 'followups', label: 'Relances à faire', icon: Clock, badge: followUpsCount },
    { id: 'stats', label: 'Statistiques', icon: BarChart3 },
  ];

  const handleSelectPage = (pageId) => {
    onSelectPage(pageId);
    setMobileMenuOpen(false);
  };

  const handleSelectType = (typeKey) => {
    onSelectType(typeKey);
    setMobileMenuOpen(false);
  };

  return (
    <aside className="w-full md:w-[235px] shrink-0 bg-white border-b md:border-b-0 md:border-r border-[#E2E8F0]/80 p-4 sm:p-5 flex flex-col justify-between">
      <div className="space-y-4 md:space-y-6">
        <div className="flex items-center justify-between px-1 sm:px-2 pt-0.5">
          <JalonLogo className="h-9 md:h-10 w-auto" />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="sidebar-mobile-drawer"
            aria-label={mobileMenuOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div
          id="sidebar-mobile-drawer"
          className={`${mobileMenuOpen ? 'block' : 'hidden'} md:block space-y-5`}
        >
          <nav aria-label="Navigation principale" className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleSelectPage(item.id)}
                  className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
                    active
                      ? 'bg-[#5A67F2] text-white shadow-[0_6px_16px_rgba(90,103,242,0.3)]'
                      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.label}
                  </span>
                  {item.badge > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active ? 'bg-white text-[#5A67F2]' : 'bg-[#FF7B54] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pt-2 space-y-2">
            <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
              Types
            </p>
            <div className="flex flex-wrap gap-1.5 md:flex-col md:gap-1 text-xs">
              {TYPE_ORDER.map((typeKey) => {
                const cfg = TYPE_CONFIG[typeKey];
                const Icon = cfg.icon;
                const active = typeFilter === typeKey;
                return (
                  <button
                    key={typeKey}
                    type="button"
                    onClick={() => handleSelectType(typeKey)}
                    aria-pressed={active}
                    className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 md:w-full font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-2 ${
                      active
                        ? 'bg-[#EEF2FF] text-[#3442D9] font-semibold'
                        : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{cfg.sidebarLabel}</span>
                    </span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                        active
                          ? 'bg-[#3442D9]/15 text-[#3442D9]'
                          : 'bg-[#F1F5F9] text-[#64748B]'
                      }`}
                    >
                      {typeCounts[typeKey]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${
          mobileMenuOpen ? 'block mt-4' : 'hidden'
        } md:block pt-3 md:pt-5 border-t border-[#F1F5F9] space-y-3`}
      >
        <button
          type="button"
          aria-current={page === 'settings' ? 'page' : undefined}
          onClick={() => handleSelectPage('settings')}
          className={`w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
            page === 'settings'
              ? 'bg-[#5A67F2] text-white shadow-[0_6px_16px_rgba(90,103,242,0.3)]'
              : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
          }`}
        >
          <Settings className="h-4 w-4" aria-hidden="true" />
          Paramètres
        </button>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1B1D4E] text-xs font-bold text-white">
              {(user.name[0] || 'J').toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#0F172A] truncate">{user.name}</p>
              <p className="text-[11px] text-[#64748B] truncate max-w-[160px] md:max-w-[115px]">
                {user.email}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Déconnexion"
            aria-label="Déconnexion"
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2]"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
