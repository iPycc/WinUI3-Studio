import React, { useMemo, useState } from 'react';
import iconsData from '../../data/icons.json';
import type { FluentIconItem } from '../../types/winui';

const ALL_ICONS = iconsData as FluentIconItem[];

interface IconPickerPopoverProps {
  mode: 'glyph' | 'symbol';
  onPick: (value: string) => void;
  onClose: () => void;
}

export const IconPickerPopover: React.FC<IconPickerPopoverProps> = ({ mode, onPick, onClose }) => {
  const [query, setQuery] = useState('');
  const [onlySymbol, setOnlySymbol] = useState(false);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ALL_ICONS.filter((ic) => {
      if (onlySymbol && !ic.isSymbol) return false;
      if (!q) return true;
      return (
        ic.name.toLowerCase().includes(q) ||
        ic.code.toLowerCase().includes(q) ||
        ic.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
    return list.slice(0, 120);
  }, [query, onlySymbol]);

  return (
    <div
      data-testid="icon-picker-popover"
      className="mt-1.5 p-2.5 rounded-lg fluent-acrylic border border-[var(--stroke-card)] flex flex-col gap-2 z-40"
      style={{ boxShadow: 'var(--shadow-flyout)' }}
    >
      <div className="flex items-center gap-1.5">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`搜索 ${ALL_ICONS.length.toLocaleString()} 个微软图标…`}
          data-testid="icon-picker-search"
          autoFocus
          className="win-input !h-7 !text-[12px] flex-1 min-w-0"
        />
        <button
          type="button"
          aria-pressed={onlySymbol}
          onClick={() => setOnlySymbol((s) => !s)}
          className={`win-btn !h-7 !px-2 !text-[11px] shrink-0 ${onlySymbol ? 'win-btn-accent' : ''}`}
          title="筛选 SymbolIcon"
        >
          Symbol
        </button>
        <button
          type="button"
          aria-label="关闭图标选择器"
          onClick={onClose}
          className="win-btn win-btn-subtle !h-7 !w-7 !p-0 shrink-0"
        >
          <span className="ficon text-[9px]">{'\uE711'}</span>
        </button>
      </div>

      <div className="grid grid-cols-6 gap-1 max-h-44 overflow-y-auto">
        {matches.map((ic) => {
          const char = String.fromCharCode(parseInt(ic.code, 16));
          const val = mode === 'glyph' ? `&#x${ic.code};` : ic.isSymbol ? ic.name : `&#x${ic.code};`;
          return (
            <button
              key={`${ic.code}-${ic.name}`}
              type="button"
              aria-label={`${ic.name} (U+${ic.code})`}
              title={`${ic.name} (U+${ic.code})`}
              data-testid={`pick-icon-${ic.code}`}
              onClick={() => {
                onPick(val);
                onClose();
              }}
              className="h-9 rounded-[4px] flex flex-col items-center justify-center bg-[var(--bg-card)] border border-[var(--stroke-card)] hover:border-[var(--accent)] hover:bg-[var(--accent-subtle)] text-[var(--text-primary)] cursor-pointer transition-colors"
            >
              <span className="ficon text-[16px]">{char}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
