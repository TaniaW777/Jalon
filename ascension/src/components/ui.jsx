import React, { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

// --- MODALE CENTRÉE RÉUTILISABLE AVEC FLOU BLEUTÉ PROFOND ---
export function CenteredModal({ open, onClose, ariaLabel, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/25 backdrop-blur-[6px] transition-all duration-300"
    >
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[28px] bg-white p-6 md:p-8 shadow-[0_16px_48px_rgba(0,0,0,0.12),0_4px_16px_rgba(0,0,0,0.05)] border border-slate-100/80">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-5 top-5 rounded-xl p-1.5 text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-2"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

// --- COMPOSANT CARTE AVEC EFFET DE HALO AU CURSEUR ---
export function GlowCard({ className = '', children, onClick, draggable, onDragStart }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onClick={onClick}
      draggable={draggable}
      onDragStart={onDragStart}
      className={`glow-card ${className}`}
    >
      {children}
    </div>
  );
}

// --- CHAMP À LIBELLÉ FLOTTANT ANIMÉ (AU SURVOL, AU FOCUS OU REMPLI) ---
export function FloatingInput({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  rightIcon,
  multiline = false,
  id,
  max,
  min,
  required,
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const hasValue = value !== undefined && value !== null && String(value).length > 0;
  const isFloated = isFocused || isHovered || hasValue || type === 'date';

  return (
    <div
      className="relative pt-2.5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        <label
          htmlFor={id}
          className={`pointer-events-none absolute z-10 origin-left transition-all duration-200 ease-out ${
            isFloated
              ? `left-3 top-0 -translate-y-1/2 bg-white px-1.5 text-[11px] font-semibold ${
                  isFocused ? 'text-[#5A67F2]' : 'text-[#1E293B]'
                }`
              : multiline
                ? 'left-4 top-3 translate-y-0 bg-transparent px-0 text-sm font-normal text-[#64748B]'
                : 'left-4 top-1/2 -translate-y-1/2 bg-transparent px-0 text-sm font-normal text-[#64748B]'
          }`}
        >
          {label}
        </label>
        {multiline ? (
          <textarea
            id={id}
            rows={3}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={isFloated ? placeholder : ''}
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] shadow-[0_2px_10px_rgba(15,23,42,0.03)] outline-none transition hover:border-[#CBD5E1] focus:border-[#5A67F2] focus:shadow-[0_4px_16px_rgba(90,103,242,0.12)]"
          />
        ) : (
          <input
            id={id}
            type={type}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={isFloated ? placeholder : ''}
            max={max}
            min={min}
            required={required}
            className={`w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 ${
              rightIcon ? 'pr-11' : 'pr-4'
            } text-sm text-[#0F172A] placeholder:text-[#94A3B8] shadow-[0_2px_10px_rgba(15,23,42,0.03)] outline-none transition hover:border-[#CBD5E1] focus:border-[#5A67F2] focus:shadow-[0_4px_16px_rgba(90,103,242,0.12)]`}
          />
        )}
        {rightIcon && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2">{rightIcon}</div>
        )}
      </div>
    </div>
  );
}
