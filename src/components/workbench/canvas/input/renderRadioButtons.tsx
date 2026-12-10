import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderRadioButtonsContext {
  a: Record<string, string>;
  node: XamlNode;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  onSelect: (id: string) => void;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
}

export function renderRadioButtons(context: RenderRadioButtonsContext) {
  const { a, node, wrapSelectable, baseStyle, onSelect, onUpdateAttrs } = context;

  const selIdx = Number(a.SelectedIndex ?? 0);
  const items = node.children.filter((c) => c.tag === 'RadioButton');
  return wrapSelectable(
    <div className="flex flex-col gap-1.5" style={baseStyle}>
      {a.Header && <span className="text-[12.5px] font-medium">{a.Header}</span>}
      {items.map((it, i) => {
        const act = i === selIdx;
        return (
          <button
            key={it.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(it.id);
              onUpdateAttrs(node.id, { SelectedIndex: String(i) });
            }}
            className="flex items-center gap-2 bg-transparent border-0 p-0 text-[13.5px] text-[var(--text-primary)] cursor-pointer w-fit"
          >
            <span
              className="w-4 h-4 rounded-full"
              style={{ border: act ? '4.5px solid var(--accent)' : '1.5px solid var(--stroke-strong)' }}
            />
            <span>{it.attrs.Content || `Option ${i + 1}`}</span>
          </button>
        );
      })}
    </div>
  );
}
