import React from 'react';
import { Sparkles } from 'lucide-react';

export function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-[#1B1D4E] px-4 py-3 text-xs font-semibold text-white shadow-xl"
    >
      <Sparkles className="h-4 w-4 text-[#C7F464]" />
      {message}
    </div>
  );
}
