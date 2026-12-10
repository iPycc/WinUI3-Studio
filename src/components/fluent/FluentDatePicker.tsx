import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface FluentDatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (next: string) => void;
  variant?: 'calendar' | 'segmented';
  disabled?: boolean;
  className?: string;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parseIsoDate(raw: string): { y: number; m: number; d: number } {
  const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(raw || '');
  if (!match) return { y: 2026, m: 12, d: 10 };
  return {
    y: Number(match[1]) || 2026,
    m: Math.max(1, Math.min(12, Number(match[2]) || 1)),
    d: Math.max(1, Math.min(31, Number(match[3]) || 1)),
  };
}

export const FluentDatePicker: React.FC<FluentDatePickerProps> = ({
  value,
  onChange,
  variant = 'calendar',
  disabled = false,
  className = '',
}) => {
  const parsed = parseIsoDate(value);
  const [open, setOpen] = useState(false);
  const [viewY, setViewY] = useState(parsed.y);
  const [viewM, setViewM] = useState(parsed.m);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; openUp: boolean } | null>(null);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const openUp = window.innerHeight - rect.bottom < 300 && rect.top > 300;
    setPos({
      top: openUp ? rect.top - 4 : rect.bottom + 4,
      left: Math.min(rect.left, window.innerWidth - 276),
      openUp,
    });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (triggerRef.current?.contains(e.target as Node) || popRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const firstDay = new Date(viewY, viewM - 1, 1).getDay();
  const daysInMonth = new Date(viewY, viewM, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const selectDay = (day: number) => {
    const iso = `${viewY}-${String(viewM).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    onChange(iso);
    setOpen(false);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={e => {
          e.stopPropagation();
          setViewY(parsed.y);
          setViewM(parsed.m);
          setOpen(o => !o);
        }}
        className={`win-btn w-full !px-0 overflow-hidden ${className}`}
      >
        {variant === 'segmented' ? (
          <div className="w-full h-full grid grid-cols-[1.2fr_0.8fr_1fr] divide-x divide-[var(--stroke-divider)] text-[13px]">
            <span className="flex items-center justify-center px-2">{MONTH_NAMES[parsed.m - 1]}</span>
            <span className="flex items-center justify-center px-2 tabular-nums">{parsed.d}</span>
            <span className="flex items-center justify-center px-2 tabular-nums">{parsed.y}</span>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-between px-3 text-[13px]">
            <span className="tabular-nums">{`${parsed.y}/${String(parsed.m).padStart(2, '0')}/${String(parsed.d).padStart(2, '0')}`}</span>
            <span className="ficon text-[13px] text-[var(--text-secondary)]">{'\uE787'}</span>
          </div>
        )}
      </button>

      {open &&
        pos &&
        createPortal(
          <div
            ref={popRef}
            onClick={e => e.stopPropagation()}
            className="fixed z-[9999] w-[264px] fluent-acrylic rounded-[8px] p-3 flex flex-col gap-2"
            style={{
              top: pos.top,
              left: pos.left,
              transform: pos.openUp ? 'translateY(-100%)' : undefined,
              boxShadow: 'var(--shadow-flyout)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                {MONTH_NAMES[viewM - 1]} {viewY}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    if (viewM === 1) { setViewM(12); setViewY(y => y - 1); }
                    else setViewM(m => m - 1);
                  }}
                  className="w-7 h-7 rounded-[4px] border-0 bg-transparent hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                >
                  <span className="ficon text-[10px]">{'\uE70E'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (viewM === 12) { setViewM(1); setViewY(y => y + 1); }
                    else setViewM(m => m + 1);
                  }}
                  className="w-7 h-7 rounded-[4px] border-0 bg-transparent hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                >
                  <span className="ficon text-[10px]">{'\uE70D'}</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-0.5 text-center text-[11px] font-medium text-[var(--text-secondary)]">
              {WEEKDAYS.map(w => <span key={w} className="h-6 flex items-center justify-center">{w}</span>)}
            </div>
            <div className="grid grid-cols-7 gap-0.5 text-center text-[12px]">
              {cells.map((day, idx) => {
                if (!day) return <span key={idx} className="h-8" />;
                const active = day === parsed.d && viewM === parsed.m && viewY === parsed.y;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectDay(day)}
                    className="h-8 w-8 mx-auto rounded-full border-0 flex items-center justify-center cursor-pointer tabular-nums transition-colors"
                    style={{
                      background: active ? 'var(--accent)' : 'transparent',
                      color: active ? 'var(--accent-on)' : 'var(--text-primary)',
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
