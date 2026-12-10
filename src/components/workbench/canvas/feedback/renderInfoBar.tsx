import React from 'react';

interface RenderInfoBarContext {
  a: Record<string, string>;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
}

export function renderInfoBar(context: RenderInfoBarContext) {
  const { a, wrapSelectable, baseStyle } = context;

  const sevMap: Record<string, { bg: string; fg: string; g: string }> = {
    Informational: { bg: 'var(--info-bg)', fg: 'var(--accent)', g: '\uE946' },
    Success: { bg: 'var(--success-bg)', fg: 'var(--success-fg)', g: '\uE73E' },
    Warning: { bg: 'var(--warning-bg)', fg: 'var(--warning-fg)', g: '\uE7BA' },
    Error: { bg: 'var(--error-bg)', fg: 'var(--error-fg)', g: '\uEA39' },
  };
  const cur = sevMap[a.Severity || 'Informational'] || sevMap.Informational;
  return wrapSelectable(
    <div
      className="w-full px-3.5 py-2.5 rounded-[6px] border border-[var(--stroke-card)] flex items-center justify-between gap-2.5"
      style={{ background: cur.bg, ...baseStyle }}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="ficon text-[15px] shrink-0" style={{ color: cur.fg }}>
          {cur.g}
        </span>
        <span className="text-[13px] font-semibold shrink-0">{a.Title || 'InfoBar'}</span>
        <span className="text-[13px] text-[var(--text-secondary)] truncate">{a.Message || ''}</span>
      </div>
    </div>,
    'w-full'
  );
}
