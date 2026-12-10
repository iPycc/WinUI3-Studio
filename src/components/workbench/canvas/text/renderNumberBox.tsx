import React from 'react';
import type { Locale } from '../../../../context/I18nContext';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { finiteNumber, rangeValue } from '../../../../utils/xamlLayout';

interface RenderNumberBoxContext {
  a: Record<string, string>;
  setNumberDraft: React.Dispatch<React.SetStateAction<string | null>>;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
  node: XamlNode;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  numberDraft: string | null;
  onSelect: (id: string) => void;
  locale: Locale;
}

export function renderNumberBox(context: RenderNumberBoxContext) {
  const { a, setNumberDraft, onUpdateAttrs, node, wrapSelectable, baseStyle, numberDraft, onSelect, locale } = context;

  const { min, max, value: val, clamp } = rangeValue(a, 0, -Number.MAX_VALUE, Number.MAX_VALUE);
  const step = Math.max(Number.EPSILON, finiteNumber(a.SmallChange, 1));
  const commitNumber = (value: string) => {
    setNumberDraft(null);
    if (!value.trim()) onUpdateAttrs(node.id, { Value: 'NaN' });
    else if (Number.isFinite(Number(value))) onUpdateAttrs(node.id, { Value: String(clamp(Number(value))) });
  };
  return wrapSelectable(
    <div className="flex flex-col gap-1" style={{ width: Number(a.Width || 180), maxWidth: '100%', ...baseStyle }}>
      {a.Header && <span className="text-[12.5px]">{a.Header}</span>}
      <div className="flex items-center">
        <input
          type="number"
          aria-label={a.Header || 'Number'}
          min={min}
          max={max}
          step={step}
          value={numberDraft ?? (a.Value === '' || a.Value === 'NaN' ? '' : val)}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(node.id);
          }}
          onChange={(e) => setNumberDraft(e.target.value)}
          onBlur={(e) => {
            if (numberDraft !== null) commitNumber(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.currentTarget.blur();
          }}
          className="win-input win-number-input w-full !rounded-r-none"
        />
        <button
          type="button"
          aria-label={locale === 'en-US' ? 'Decrease' : '减小'}
          disabled={val <= min}
          onClick={(e) => {
            e.stopPropagation();
            onUpdateAttrs(node.id, { Value: String(clamp(val - step)) });
          }}
          className="win-btn !rounded-none !px-2"
        >
          <span className="ficon text-[10px]">{'\uE738'}</span>
        </button>
        <button
          type="button"
          aria-label={locale === 'en-US' ? 'Increase' : '增大'}
          disabled={val >= max}
          onClick={(e) => {
            e.stopPropagation();
            onUpdateAttrs(node.id, { Value: String(clamp(val + step)) });
          }}
          className="win-btn !rounded-l-none !px-2"
        >
          <span className="ficon text-[10px]">{'\uE710'}</span>
        </button>
      </div>
    </div>
  );
}
