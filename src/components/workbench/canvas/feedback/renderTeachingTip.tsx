import React from 'react';

interface RenderTeachingTipContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
}

export function renderTeachingTip(context: RenderTeachingTipContext) {
  const { wrapSelectable, baseStyle, a } = context;

  return wrapSelectable(
    <div className="w-72 p-4 rounded-lg fluent-acrylic" style={{ boxShadow: 'var(--shadow-flyout)', ...baseStyle }}>
      <div className="text-[14px] font-semibold mb-1">{a.Title || 'Tip'}</div>
      <div className="text-[12px] text-[var(--text-secondary)] mb-3">{a.Subtitle || ''}</div>
      {a.ActionButtonContent && (
        <button type="button" className="win-btn win-btn-accent !h-7 !text-[12px]">
          {a.ActionButtonContent}
        </button>
      )}
    </div>
  );
}
