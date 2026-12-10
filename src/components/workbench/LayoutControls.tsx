import React, { useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import type { FourSides } from '../../utils/winuiPropertySchema';
import {
  formatCornerSides,
  formatThicknessSides,
  parseCornerSides,
  parseThicknessSides,
} from '../../utils/winuiPropertySchema';

interface FourSideEditorProps {
  label: string;
  attrKey: string;
  value?: string;
  mode: 'thickness' | 'corner';
  onChange: (nextVal: string) => void;
  onClear: () => void;
}

export const FourSideEditor: React.FC<FourSideEditorProps> = ({ label, attrKey, value, mode, onChange, onClear }) => {
  const { locale } = useI18n();
  const isEn = locale === 'en-US';
  const sides = mode === 'thickness' ? parseThicknessSides(value) : parseCornerSides(value);
  const allEqual = sides.a === sides.b && sides.b === sides.c && sides.c === sides.d;
  const [linked, setLinked] = useState<boolean>(allEqual && !value?.includes(','));

  const labels: [string, string, string, string] = isEn
    ? mode === 'thickness'
      ? ['L', 'T', 'R', 'B']
      : ['TL', 'TR', 'BR', 'BL']
    : mode === 'thickness'
      ? ['左', '上', '右', '下']
      : ['左上', '右上', '右下', '左下'];

  const format = mode === 'thickness' ? formatThicknessSides : formatCornerSides;

  const updateAll = (v: string) => {
    const clean = v.trim();
    if (!clean) {
      onClear();
      return;
    }
    onChange(format({ a: clean, b: clean, c: clean, d: clean }));
  };

  const updateOne = (key: keyof FourSides, v: string) => {
    const next: FourSides = { ...sides, [key]: v };
    const formatted = format(next);
    if (!formatted) onClear();
    else onChange(formatted);
  };

  return (
    <div className="flex flex-col gap-1" data-testid={`four-side-${attrKey}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {isEn ? (
            <span className="text-[11.5px] font-medium font-mono text-[var(--text-secondary)]">{attrKey}</span>
          ) : (
            <>
              <span className="text-[11.5px] font-medium text-[var(--text-secondary)]">{label}</span>
              <span className="text-[10px] font-mono text-[var(--text-tertiary)]">{attrKey}</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            data-testid={`four-side-toggle-${attrKey}`}
            onClick={() => setLinked((l) => !l)}
            title={
              isEn
                ? linked
                  ? 'Switch to 4-side'
                  : 'Switch to uniform'
                : linked
                  ? '切换为四边独立设置'
                  : '切换为四边统一设置'
            }
            className={`win-btn !h-5 !px-1.5 !text-[10px] ${!linked ? 'win-btn-accent' : 'win-btn-subtle'}`}
          >
            {isEn ? (linked ? 'Uniform' : '4-Side') : linked ? '统一' : '四边'}
          </button>
          {value && (
            <button
              type="button"
              onClick={onClear}
              title={`清除 ${attrKey}`}
              className="w-5 h-5 rounded flex items-center justify-center bg-transparent border-0 text-[var(--text-tertiary)] hover:text-[var(--error-fg)] cursor-pointer"
            >
              <span className="ficon text-[8px]">{'\uE711'}</span>
            </button>
          )}
        </div>
      </div>

      {linked ? (
        <input
          type="number"
          data-testid={`four-side-uniform-${attrKey}`}
          value={sides.a}
          placeholder="0"
          onChange={(e) => updateAll(e.target.value)}
          className="win-input !h-7 !px-2 !text-[12px] w-full"
        />
      ) : (
        <div className="grid grid-cols-4 gap-1">
          {(['a', 'b', 'c', 'd'] as const).map((k, idx) => (
            <label key={k} className="flex flex-col gap-0.5">
              <span className="text-[9.5px] text-[var(--text-tertiary)] text-center">{labels[idx]}</span>
              <input
                type="number"
                data-testid={`four-side-${attrKey}-${idx}`}
                value={sides[k]}
                placeholder="0"
                onChange={(e) => updateOne(k, e.target.value)}
                className="win-input !h-7 !px-1.5 !text-[11.5px] text-center w-full"
              />
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

interface AlignmentBarProps {
  axis: 'horizontal' | 'vertical';
  value?: string;
  onChange: (val: string) => void;
  onClear: () => void;
}

const H_OPTS = [
  { val: 'Left', label: '左', enLabel: 'L', glyph: '\uE8E4' },
  { val: 'Center', label: '中', enLabel: 'C', glyph: '\uE8E3' },
  { val: 'Right', label: '右', enLabel: 'R', glyph: '\uE8E2' },
  { val: 'Stretch', label: '满', enLabel: 'S', glyph: '\uE9A6' },
];

const V_OPTS = [
  { val: 'Top', label: '顶', enLabel: 'T', glyph: '\uE74A' },
  { val: 'Center', label: '中', enLabel: 'C', glyph: '\uE738' },
  { val: 'Bottom', label: '底', enLabel: 'B', glyph: '\uE74B' },
  { val: 'Stretch', label: '满', enLabel: 'S', glyph: '\uE9A6' },
];

export const AlignmentBar: React.FC<AlignmentBarProps> = ({ axis, value, onChange, onClear }) => {
  const { locale } = useI18n();
  const isEn = locale === 'en-US';
  const opts = axis === 'horizontal' ? H_OPTS : V_OPTS;
  const title = isEn
    ? axis === 'horizontal'
      ? 'Horizontal'
      : 'Vertical'
    : axis === 'horizontal'
      ? '水平对齐'
      : '垂直对齐';
  const attrKey = axis === 'horizontal' ? 'HorizontalAlignment' : 'VerticalAlignment';

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-[var(--text-secondary)]">{title}</span>
        {value && <span className="text-[10px] font-mono text-[var(--accent-text)]">{value}</span>}
      </div>
      <div className="grid grid-cols-4 gap-0.5 bg-[var(--bg-layer-alt)] p-0.5 rounded-[4px] border border-[var(--stroke-card)]">
        {opts.map((o) => {
          const active = value === o.val;
          return (
            <button
              key={o.val}
              type="button"
              data-testid={`align-${attrKey}-${o.val}`}
              title={`${attrKey}="${o.val}"`}
              aria-label={`${title}：${o.label}`}
              aria-pressed={active}
              onClick={() => (active ? onClear() : onChange(o.val))}
              className="h-6 rounded-[3px] text-[11px] border-0 cursor-pointer flex items-center justify-center gap-0.5 transition-colors"
              style={{
                background: active ? 'var(--accent)' : 'transparent',
                color: active ? 'var(--accent-on)' : 'var(--text-secondary)',
                fontWeight: active ? 600 : 400,
              }}
            >
              <span>{isEn ? o.enLabel : o.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
