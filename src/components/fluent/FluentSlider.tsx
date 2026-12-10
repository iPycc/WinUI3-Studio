import React, { useRef, useState } from 'react';

export interface FluentSliderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  onChange: (val: number) => void;
  ariaLabel?: string;
  className?: string;
}

export const FluentSlider: React.FC<FluentSliderProps> = ({
  value,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  onChange,
  ariaLabel,
  className = '',
}) => {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const span = Math.max(max - min, 0.0001);
  const pct = Math.max(0, Math.min(100, ((value - min) / span) * 100));

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el || disabled) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(rect.width, 1)));
    const raw = min + ratio * span;
    const snapped = Math.round((raw - min) / step) * step + min;
    const clamped = Math.max(min, Math.min(max, Number(snapped.toFixed(6))));
    onChange(clamped);
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-disabled={disabled}
      onClick={e => e.stopPropagation()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerDown={e => {
        if (disabled) return;
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        setPressed(true);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={e => {
        if (!pressed) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={e => {
        if (!pressed) return;
        setPressed(false);
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }}
      onKeyDown={e => {
        if (disabled) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          onChange(Math.min(max, value + step));
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          onChange(Math.max(min, value - step));
        }
      }}
      className={`relative h-7 flex items-center select-none outline-none ${disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      {/* Background Rail */}
      <div className="w-full h-[4px] rounded-full bg-[var(--stroke-strong)] opacity-35" />
      {/* Active Accent Fill */}
      <div
        className="absolute left-0 h-[4px] rounded-full pointer-events-none"
        style={{ width: `${pct}%`, background: 'var(--accent)' }}
      />
      {/* Fluent 2 Dual-Ring Thumb */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[20px] h-[20px] rounded-full flex items-center justify-center pointer-events-none transition-shadow"
        style={{
          left: `${pct}%`,
          background: 'var(--bg-solid)',
          border: '1px solid var(--stroke-control)',
          boxShadow: '0 1px 4px rgba(0,0,0,0.22)',
        }}
      >
        <span
          className="rounded-full transition-all duration-100"
          style={{
            width: pressed ? 9 : hovered ? 13 : 11,
            height: pressed ? 9 : hovered ? 13 : 11,
            background: 'var(--accent)',
          }}
        />
      </div>
    </div>
  );
};
