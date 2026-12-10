import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderToggleSwitchContext {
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

export function renderToggleSwitch(context: RenderToggleSwitchContext) {
  const { a, wrapSelectable, baseStyle, onSelect, node, onUpdateAttrs } = context;

  const isOn = a.IsOn === 'True';
  return wrapSelectable(
    <div className="flex flex-col gap-1" style={baseStyle}>
      {a.Header && <span className="text-[12.5px] text-[var(--text-primary)]">{a.Header}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
          onUpdateAttrs(node.id, { IsOn: isOn ? 'False' : 'True' });
        }}
        className="flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer text-[var(--text-primary)] w-fit"
      >
        <span
          className="w-10 h-5 rounded-full flex items-center px-[3px] transition-colors"
          style={{
            background: isOn ? 'var(--accent)' : 'transparent',
            border: isOn ? '1px solid var(--accent)' : '1.5px solid var(--stroke-strong)',
          }}
        >
          <span
            className="w-3 h-3 rounded-full transition-transform"
            style={{
              background: isOn ? 'var(--accent-on)' : 'var(--text-secondary)',
              transform: isOn ? 'translateX(19px)' : 'translateX(0)',
            }}
          />
        </span>
        <span className="text-[13px]">{isOn ? a.OnContent || 'On' : a.OffContent || 'Off'}</span>
      </button>
    </div>
  );
}
