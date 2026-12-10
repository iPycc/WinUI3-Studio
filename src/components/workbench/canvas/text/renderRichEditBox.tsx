import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderRichEditBoxContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
  richText: string;
  onSelect: (id: string) => void;
  node: XamlNode;
  setRichText: React.Dispatch<React.SetStateAction<string>>;
}

export function renderRichEditBox(context: RenderRichEditBoxContext) {
  const { wrapSelectable, baseStyle, a, richText, onSelect, node, setRichText } = context;

  return wrapSelectable(
    <div className="flex flex-col gap-1 w-full max-w-md" style={baseStyle}>
      {a.Header && <span className="text-[12.5px]">{a.Header}</span>}
      <textarea
        rows={3}
        value={richText}
        placeholder={a.PlaceholderText || ''}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
        onChange={(e) => setRichText(e.target.value)}
        className="win-input !h-auto py-2 resize-y w-full"
      />
    </div>
  );
}
