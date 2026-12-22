import React from 'react';
import { Settings } from 'lucide-react';

export function NotificationTabs({
  tabs,
  activeFilter,
  onSelectFilter,
  onOpenNotificationSettings,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E8F0] px-5 sm:px-6 pt-3">
      <div
        role="tablist"
        aria-label="Filtrer les notifications"
        className="flex items-center gap-5 overflow-x-auto -mb-px"
      >
        {tabs.map((tab) => {
          const active = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectFilter(tab.id)}
              className={`relative inline-flex items-center gap-2 whitespace-nowrap pb-3 text-xs sm:text-sm font-medium transition border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-2 rounded-t-sm ${
                active
                  ? 'border-[#3442D9] text-[#0F172A] font-semibold'
                  : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[11px] tabular-nums ${
                  active ? 'text-[#3442D9] font-semibold' : 'text-[#64748B]'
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
  );
}
