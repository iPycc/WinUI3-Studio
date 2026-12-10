import React from 'react';
import { rangeValue } from '../../../../utils/xamlLayout';

interface RenderProgressBarContext {
  a: Record<string, string>;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
}

export function renderProgressBar(context: RenderProgressBarContext) {
  const { a, wrapSelectable, baseStyle } = context;

  const ind = a.IsIndeterminate === 'True';
  const { min, max, value } = rangeValue(a, 60);
  const scale = Math.max(1, Math.abs(max), Math.abs(min));
  const percent = max > min ? ((value / scale - min / scale) / (max / scale - min / scale)) * 100 : 0;
  return wrapSelectable(
    <div
      role="progressbar"
      aria-label={a['AutomationProperties.Name'] || 'Progress'}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={ind ? undefined : value}
      className="h-1.5 rounded-full bg-[var(--stroke-divider)] overflow-hidden relative"
      style={{ width: Number(a.Width || 260), maxWidth: '100%', ...baseStyle }}
    >
      {ind ? (
        <div
          className="absolute top-0 bottom-0 rounded-full win-progress-indeterminate"
          style={{ background: 'var(--accent)' }}
        />
      ) : (
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${percent}%`, background: 'var(--accent)' }}
        />
      )}
    </div>
  );
}
