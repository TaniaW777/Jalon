import React from 'react';

export function LoadingSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Chargement de vos candidatures"
      className="space-y-6 animate-pulse"
    >
      <span className="sr-only">Chargement de vos candidatures…</span>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="h-44 rounded-[24px] bg-[#1B1D4E]/15" />
        <div className="h-44 rounded-[24px] bg-white border border-[#E2E8F0]" />
        <div className="h-44 rounded-[24px] bg-white border border-[#E2E8F0]" />
      </div>
      <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-6 space-y-3">
        <div className="h-4 w-40 rounded-lg bg-[#E2E8F0]" />
        <div className="h-10 w-full rounded-xl bg-[#F1F5F9]" />
        <div className="h-10 w-full rounded-xl bg-[#F1F5F9]" />
        <div className="h-10 w-3/4 rounded-xl bg-[#F1F5F9]" />
      </div>
    </div>
  );
}
