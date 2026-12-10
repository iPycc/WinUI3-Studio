import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { ControlPreview } from '../../../gallery/ControlPreview';

interface RenderFallbackContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  node: XamlNode;
  a: Record<string, string>;
}

export function renderFallback(context: RenderFallbackContext) {
  const { wrapSelectable, baseStyle, node, a } = context;

  return wrapSelectable(
    <div style={baseStyle}>
      <ControlPreview controlId={node.tag} title={a.Header || a.Title || node.tag} />
    </div>
  );
}
