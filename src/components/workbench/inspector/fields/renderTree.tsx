import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderTreeContext {
  selectedNode: XamlNode | null;
  onSelectNode: (id: string) => void;
}

export function renderTree(context: RenderTreeContext, node: XamlNode, depth = 0): React.ReactNode {
  const { selectedNode, onSelectNode } = context;

  const active = selectedNode?.id === node.id;
  const label = node.attrs.Content || node.attrs.Text || node.attrs.Header || node.attrs.Title || node.text || '';
  return (
    <div key={node.id}>
      <button
        type="button"
        onClick={() => onSelectNode(node.id)}
        className="w-full flex items-center justify-between gap-1.5 py-1 pr-2 rounded-[4px] bg-transparent border-0 text-left text-[11.5px] cursor-pointer hover:bg-[var(--bg-subtle-hover)]"
        style={{
          paddingLeft: 8 + depth * 12,
          background: active ? 'var(--accent-subtle)' : undefined,
          color: active ? 'var(--accent-text)' : 'var(--text-primary)',
          fontWeight: active ? 600 : 400,
        }}
      >
        <span className="font-mono truncate">&lt;{node.tag}&gt;</span>
        {label && <span className="text-[10.5px] text-[var(--text-tertiary)] truncate max-w-[100px]">{label}</span>}
      </button>
      {node.children.map((c) => renderTree(context, c, depth + 1))}
    </div>
  );
}
