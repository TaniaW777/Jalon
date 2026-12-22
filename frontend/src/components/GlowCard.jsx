import React, { useRef } from 'react';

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
