import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface FluentTimePickerProps {
  value: string; // HH:MM
  onChange: (next: string) => void;
  disabled?: boolean;
  className?: string;
}

export const FluentTimePicker: React.FC<FluentTimePickerProps> = ({
  value,
  onChange,
  disabled = false,
  className = '',
}) => {
  const parts = /^(\d{1,2}):(\d{1,2})$/.exec(value || '');
  const curH = parts ? Math.max(0, Math.min(23, Number(parts[1]))) : 9;
  const curM = parts ? Math.max(0, Math.min(59, Number(parts[2]))) : 30;

  const [open, setOpen] = useState(false);
  const [draftH, setDraftH] = useState(curH);
  const [draftM, setDraftM] = useState(curM);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; openUp: boolean } | null>(null);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const openUp = window.innerHeight - rect.bottom < 250 && rect.top > 250;
    setPos({
      top: openUp ? rect.top - 4 : rect.bottom + 4,
      left: rect.left,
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

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 12 }, (_, i) => i * 5);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={e => {
          e.stopPropagation();
          setDraftH(curH);
          setDraftM(curM);
          setOpen(o => !o);
        }}
        className={`win-btn w-full !px-0 overflow-hidden ${className}`}
      >
        <div className="w-full h-full grid grid-cols-2 divide-x divide-[var(--stroke-divider)] text-[13px] tabular-nums">
          <span className="flex items-center justify-center">{String(curH).padStart(2, '0')}</span>
          <span className="flex items-center justify-center">{String(curM).padStart(2, '0')}</span>
        </div>
      </button>

      {open &&
        pos &&
        createPortal(
          <div
            ref={popRef}
            onClick={e => e.stopPropagation()}
            className="fixed z-[9999] w-[184px] fluent-acrylic rounded-[8px] overflow-hidden flex flex-col"
            style={{
              top: pos.top,
              left: pos.left,
              transform: pos.openUp ? 'translateY(-100%)' : undefined,
              boxShadow: 'var(--shadow-flyout)',
            }}
          >
            <div className="grid grid-cols-2 divide-x divide-[var(--stroke-divider)] h-[180px]">
              <div className="overflow-y-auto p-1 flex flex-col gap-0.5">
                {hours.map(h => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setDraftH(h)}
                    className="h-7 rounded-[4px] border-0 text-[12.5px] tabular-nums cursor-pointer"
                    style={{
                      background: draftH === h ? 'var(--accent)' : 'transparent',
                      color: draftH === h ? 'var(--accent-on)' : 'var(--text-primary)',
                    }}
                  >
                    {String(h).padStart(2, '0')}
                  </button>
                ))}
              </div>
              <div className="overflow-y-auto p-1 flex flex-col gap-0.5">
                {minutes.map(m => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setDraftM(m)}
                    className="h-7 rounded-[4px] border-0 text-[12.5px] tabular-nums cursor-pointer"
                    style={{
                      background: draftM === m ? 'var(--accent)' : 'transparent',
                      color: draftM === m ? 'var(--accent-on)' : 'var(--text-primary)',
                    }}
                  >
                    {String(m).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 border-t border-[var(--stroke-divider)]">
              <button
                type="button"
                onClick={() => {
                  onChange(`${String(draftH).padStart(2, '0')}:${String(draftM).padStart(2, '0')}`);
                  setOpen(false);
                }}
                className="h-9 border-0 bg-transparent hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                title="OK"
              >
                <span className="ficon text-[12px]">{'\uE73E'}</span>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-9 border-0 border-l border-[var(--stroke-divider)] bg-transparent hover:bg-[var(--bg-subtle-hover)] text-[var(--text-secondary)] flex items-center justify-center cursor-pointer"
                title="Cancel"
              >
                <span className="ficon text-[11px]">{'\uE711'}</span>
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
