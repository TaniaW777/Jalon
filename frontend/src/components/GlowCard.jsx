import React, { useRef } from 'react';

export function GlowCard({
  className = '',
  children,
  onClick,
  draggable,
  onDragStart,
  ariaLabel,
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleKeyDown = (e) => {
    if (!onClick || e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(e);
    }
  };

  const interactiveProps = onClick
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-label': ariaLabel,
        onKeyDown: handleKeyDown,
      }
    : {};

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onClick={onClick}
      draggable={draggable}
      onDragStart={onDragStart}
      {...interactiveProps}
      className={`glow-card ${
        onClick
          ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
