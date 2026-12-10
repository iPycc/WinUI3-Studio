import React from 'react';

interface RenderContentDialogContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
}

export function renderContentDialog(context: RenderContentDialogContext) {
  const { wrapSelectable, baseStyle, a } = context;

  return wrapSelectable(
    <div
      className="w-full max-w-sm rounded-lg bg-[var(--bg-solid)] border border-[var(--stroke-card)] overflow-hidden"
      style={{ boxShadow: 'var(--shadow-flyout)', ...baseStyle }}
    >
      <div className="p-4">
        <div className="text-[16px] font-semibold mb-1.5">{a.Title || 'Dialog'}</div>
        <div className="text-[13px] text-[var(--text-secondary)]">{a.Content || ''}</div>
      </div>
      <div className="flex justify-end gap-2 px-4 py-3 bg-[var(--bg-layer-alt)] border-t border-[var(--stroke-divider)]">
        {a.PrimaryButtonText && (
          <button type="button" className="win-btn win-btn-accent">
            {a.PrimaryButtonText}
          </button>
        )}
        {a.CloseButtonText && (
          <button type="button" className="win-btn">
            {a.CloseButtonText}
          </button>
        )}
      </div>
    </div>
  );
}
