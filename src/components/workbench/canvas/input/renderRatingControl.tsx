import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { finiteNumber } from '../../../../utils/xamlLayout';

interface RenderRatingControlContext {
  a: Record<string, string>;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  onSelect: (id: string) => void;
  node: XamlNode;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
}

export function renderRatingControl(context: RenderRatingControlContext) {
  const { a, wrapSelectable, baseStyle, onSelect, node, onUpdateAttrs } = context;

  const val = Number(a.Value ?? 4);
  const max = Math.min(100, Math.max(1, Math.floor(finiteNumber(a.MaxRating, 5))));
  return wrapSelectable(
    <div className="flex items-center gap-2" style={baseStyle}>
      <div className="flex gap-0.5 text-[18px]">
        {Array.from({ length: max }, (_, i) => i + 1).map((star) => (
          <button
            key={star}
            type="button"
            aria-label={`${star} / ${max}`}
            aria-pressed={star === val}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(node.id);
              onUpdateAttrs(node.id, { Value: String(star), Caption: `${star} / ${max}` });
            }}
            className="bg-transparent border-0 p-0.5 cursor-pointer"
            style={{ color: star <= val ? 'var(--accent)' : 'var(--text-tertiary)' }}
          >
            <span className="ficon">{star <= val ? '\uE735' : '\uE734'}</span>
          </button>
        ))}
      </div>
      {a.Caption && <span className="text-[12px] text-[var(--text-secondary)]">{a.Caption}</span>}
    </div>
  );
}
