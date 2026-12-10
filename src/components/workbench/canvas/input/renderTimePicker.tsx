import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { FluentTimePicker } from '../../../fluent/FluentControls';

interface RenderTimePickerContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
  node: XamlNode;
}

export function renderTimePicker(context: RenderTimePickerContext) {
  const { wrapSelectable, baseStyle, a, onUpdateAttrs, node } = context;

  return wrapSelectable(
    <div className="flex flex-col gap-1 w-44" style={baseStyle}>
      {a.Header && <span className="text-[12.5px]">{a.Header}</span>}
      <FluentTimePicker value={a.Time || '10:30'} onChange={(v) => onUpdateAttrs(node.id, { Time: v })} />
    </div>
  );
}
