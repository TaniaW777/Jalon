import React from 'react';
import { STATUS_CONFIG } from '../data/constants';

export function StatusBadge({ status, showFollowUp = false, days = 0 }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <div className="inline-flex flex-col items-start gap-0.5">
      <span
        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
        style={{ backgroundColor: cfg.bg, color: cfg.text }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: cfg.dot }} />
        {cfg.label}
      </span>
      {showFollowUp && (
        <span className="text-[10px] font-semibold text-[#C2410C] pl-1">
          À relancer · {days} j
        </span>
      )}
    </div>
  );
}
