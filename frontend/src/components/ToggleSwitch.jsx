import React from 'react';

export function ToggleSwitch({ id, label, description, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-[#E2E8F0]/80 bg-[#F8FAFC]/70 p-4">
      <div className="space-y-0.5">
        <label htmlFor={id} className="block text-sm font-semibold text-[#0F172A] cursor-pointer">
          {label}
        </label>
        <p className="text-xs text-[#64748B]">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
          checked ? 'bg-[#5A67F2]' : 'bg-[#CBD5E1]'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
