import React from 'react';

interface RenderHyperlinkButtonContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  designMode: boolean;
  navTargetId: string | undefined;
  onNavigateToWindow: (windowId: string) => void;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
}

export function renderHyperlinkButton(context: RenderHyperlinkButtonContext) {
  const { wrapSelectable, designMode, navTargetId, onNavigateToWindow, baseStyle, a } = context;

  return wrapSelectable(
    <button
      type="button"
      onClick={(e) => {
        if (!designMode && navTargetId) {
          e.stopPropagation();
          onNavigateToWindow(navTargetId);
        }
      }}
      className="win-btn win-btn-subtle !text-[var(--accent-text)] hover:underline"
      style={baseStyle}
    >
      {a.Content || 'Hyperlink'}
    </button>
  );
}
