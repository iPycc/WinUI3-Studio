import React, { useState } from 'react';

export const ItemsViewDemo: React.FC = () => {
  const [sel, setSel] = useState<number[]>([1]);
  const toggle = (i: number) => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  return (
    <div className="grid grid-cols-3 gap-2 w-80">
      {[1, 2, 3, 4, 5, 6].map((n) => {
        const active = sel.includes(n);
        return (
          <button
            key={n}
            type="button"
            onClick={() => toggle(n)}
            className="h-16 rounded-lg flex items-center justify-center relative cursor-pointer bg-[var(--bg-card)] text-[var(--text-primary)] text-[13px]"
            style={{ border: active ? '2px solid var(--accent)' : '1px solid var(--stroke-card)' }}
          >
            {active && (
              <span
                className="absolute top-1.5 right-1.5 w-4 h-4 rounded-sm flex items-center justify-center text-[9px]"
                style={{ background: 'var(--accent)', color: 'var(--accent-on)' }}
              >
                <span className="ficon">{'\uE73E'}</span>
              </span>
            )}
            Item #{n}
          </button>
        );
      })}
    </div>
  );
};
