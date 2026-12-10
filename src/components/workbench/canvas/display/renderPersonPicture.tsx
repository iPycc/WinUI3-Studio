import React from 'react';

interface RenderPersonPictureContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
}

export function renderPersonPicture(context: RenderPersonPictureContext) {
  const { wrapSelectable, baseStyle, a } = context;

  return wrapSelectable(
    <div
      className="w-12 h-12 rounded-full flex items-center justify-center text-[15px] font-semibold"
      style={{ background: 'var(--accent)', color: 'var(--accent-on)', ...baseStyle }}
    >
      {a.Initials || 'WU'}
    </div>
  );
}
