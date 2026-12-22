import React from 'react';
import { Bell, Clock, CalendarClock, CheckCircle2 } from 'lucide-react';

const TYPE_ICONS = {
  followup: Clock,
  interview: CalendarClock,
  accepted: CheckCircle2,
};

export function NotificationItem({
  item,
  isRead,
  onMarkAsRead,
  onOpenApp,
  formatDateFR,
}) {
  const Icon = TYPE_ICONS[item.type] || Bell;

  const handleKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onMarkAsRead(item.id);
    }
  };

  return (
    <li>
      <div
        role="button"
        tabIndex={0}
        onClick={() => onMarkAsRead(item.id)}
        onKeyDown={handleKeyDown}
        className="group flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-5 sm:px-6 py-4 transition cursor-pointer bg-white hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:bg-[#EEF2FF]/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3442D9]"
      >
        <div className="flex items-start gap-3.5 min-w-0">
          {/* Point bleu roi uniquement sur les non lues */}
          <div className="flex h-9 items-center shrink-0">
            <span
              className={`h-2 w-2 rounded-full transition-opacity ${
                isRead ? 'opacity-0' : 'bg-[#3442D9] opacity-100'
              }`}
              aria-label={isRead ? undefined : 'Non lue'}
            />
          </div>

          {/* Icône filaire monochrome dans carré arrondi #F8FAFC */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]">
            <Icon className="h-4 w-4" strokeWidth={1.75} />
          </div>

          {/* Texte & badge texte simple */}
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className={`text-sm tracking-tight ${
                  isRead ? 'font-medium text-[#334155]' : 'font-semibold text-[#0F172A]'
                }`}
              >
                {item.title}
              </h3>
              {item.badge && (
                <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569] tabular-nums">
                  {item.badge}
                </span>
              )}
            </div>

            <p className="text-xs text-[#64748B] leading-relaxed">{item.description}</p>

            <p className="text-[11px] text-[#64748B]">
              {item.app.poste} · Envoyée le {formatDateFR(item.app.date_envoi)}
            </p>
          </div>
        </div>

        {/* Bouton discret Voir la fiche */}
        <div className="flex items-center justify-end sm:shrink-0 pl-14 sm:pl-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMarkAsRead(item.id);
              onOpenApp(item.app);
            }}
            className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] transition hover:border-[#CBD5E1] hover:bg-[#F8FAFC] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-2"
          >
            Voir la fiche
          </button>
        </div>
      </div>
    </li>
  );
}
