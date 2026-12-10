import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { finiteNumber, rangeValue } from '../../../../utils/xamlLayout';
import { FluentSlider } from '../../../fluent/FluentControls';

interface RenderSliderContext {
  a: Record<string, string>;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
  node: XamlNode;
}

export function renderSlider(context: RenderSliderContext) {
  const { a, wrapSelectable, baseStyle, onUpdateAttrs, node } = context;

  const { value: val, min, max } = rangeValue(a, 50);
  return wrapSelectable(
    <div className="flex flex-col gap-1" style={{ width: Number(a.Width || 260), maxWidth: '100%', ...baseStyle }}>
      {a.Header && (
        <div className="flex justify-between text-[12.5px]">
          <span>{a.Header}</span>
          <span className="tabular-nums text-[var(--text-secondary)]">{val}</span>
        </div>
      )}
      <FluentSlider
        min={min}
        max={max}
        step={Math.max(Number.EPSILON, finiteNumber(a.StepFrequency, 1))}
        value={val}
        ariaLabel={a.Header || 'Slider'}
        onChange={(v) => onUpdateAttrs(node.id, { Value: String(v) })}
      />
    </div>
  );
}
