import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { FluentDatePicker } from '../../../fluent/FluentControls';

interface RenderCalendarDatePickerContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
  node: XamlNode;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
}

export function renderCalendarDatePicker(context: RenderCalendarDatePickerContext) {
  const { wrapSelectable, baseStyle, a, node, onUpdateAttrs } = context;

  return wrapSelectable(
    <div className="flex flex-col gap-1 w-56" style={baseStyle}>
      {a.Header && <span className="text-[12.5px]">{a.Header}</span>}
      <FluentDatePicker
        variant={node.tag === 'DatePicker' ? 'segmented' : 'calendar'}
        value={a.Date || '2026-12-10'}
        onChange={(v) => onUpdateAttrs(node.id, { Date: v })}
      />
    </div>
  );
}
