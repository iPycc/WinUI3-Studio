import React from 'react';
import type { WindowDoc, XamlNode } from '../../../../utils/xamlEngine';

interface RenderOutlineSectionContext {
  renderTree: (node: XamlNode, depth?: number) => React.ReactNode;
  activeWindow: WindowDoc;
}

export function renderOutlineSection(context: RenderOutlineSectionContext) {
  const { renderTree, activeWindow } = context;

  return <div className="max-h-44 overflow-y-auto -m-1 p-1">{renderTree(activeWindow.root)}</div>;
}
