import type { CSSProperties } from 'react';
import type { XamlNode } from './xamlEngine';
import { thicknessToCss } from './winuiPropertySchema.ts';

export type ParentLayout = 'grid' | 'stack-horizontal' | 'stack-vertical' | 'canvas';

const CONTENT_SIZED = new Set([
  'Button', 'HyperlinkButton', 'RepeatButton', 'ToggleButton', 'DropDownButton',
  'SplitButton', 'ToggleSplitButton', 'CheckBox', 'RadioButton', 'AppBarButton',
  'InfoBadge', 'FontIcon', 'ProgressRing', 'PersonPicture',
]);

function size(value?: string): number | undefined {
  if (!value?.trim()) return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

const horizontal = (value: string) => value === 'Left' ? 'start' : value === 'Right' ? 'end' : value === 'Center' ? 'center' : 'stretch';
const vertical = (value: string) => value === 'Top' ? 'start' : value === 'Bottom' ? 'end' : value === 'Center' ? 'center' : 'stretch';

// The selection wrapper is the XAML element's layout box. Its child only draws
// the control, so fixed sizes, margins and alignment must be applied here once.
export function nodeLayoutStyle(node: XamlNode, parent: ParentLayout = 'grid'): CSSProperties {
  const a = node.attrs;
  const width = size(a.Width);
  const height = size(a.Height);
  const h = a.HorizontalAlignment || (CONTENT_SIZED.has(node.tag) ? 'Left' : 'Stretch');
  const v = a.VerticalAlignment || 'Stretch';
  const hx = h === 'Stretch' && width !== undefined ? 'center' : horizontal(h);
  const vy = v === 'Stretch' && height !== undefined ? 'center' : vertical(v);
  const style: CSSProperties = {
    display: 'grid',
    boxSizing: 'border-box',
    width: width ?? (h === 'Stretch' ? 'auto' : 'max-content'),
    height: height ?? 'auto',
    minWidth: size(a.MinWidth) ?? 0,
    minHeight: size(a.MinHeight) ?? 0,
    maxWidth: size(a.MaxWidth),
    maxHeight: size(a.MaxHeight),
    margin: thicknessToCss(a.Margin),
    justifySelf: hx,
    alignSelf: vy,
  };

  if (parent === 'stack-vertical') {
    style.alignSelf = hx;
    style.flexShrink = 0;
  } else if (parent === 'stack-horizontal') {
    // StackPanel measures its stacking axis with infinite available space.
    // HorizontalAlignment cannot center a child in that axis's content slot.
    style.width = width ?? 'max-content';
    style.alignSelf = vy;
    style.flexShrink = 0;
  } else if (parent === 'canvas') {
    style.position = 'absolute';
    style.width = width ?? 'max-content';
    const coordinate = (value?: string) => value?.trim() && Number.isFinite(Number(value)) ? Number(value) : undefined;
    style.left = coordinate(a['Canvas.Left']);
    style.top = coordinate(a['Canvas.Top']);
    if (style.left === undefined) style.right = coordinate(a['Canvas.Right']);
    if (style.top === undefined) style.bottom = coordinate(a['Canvas.Bottom']);
    style.zIndex = coordinate(a['Canvas.ZIndex']);
    if (style.left === undefined && style.right === undefined) style.left = 0;
    if (style.top === undefined && style.bottom === undefined) style.top = 0;
    style.justifySelf = 'start';
    style.alignSelf = 'start';
  }
  return style;
}

export function gridTracks(node: XamlNode, axis: 'Column' | 'Row'): string[] {
  const property = node.children.find(c => c.tag === `Grid.${axis}Definitions`);
  const definitions = property?.children.filter(c => c.tag === `${axis}Definition`);
  if (definitions?.length) return definitions.map(c => c.attrs[axis === 'Column' ? 'Width' : 'Height'] || '*');
  const shorthand = node.attrs[`${axis}Definitions`]?.split(',').map(t => t.trim()).filter(Boolean);
  return shorthand?.length ? shorthand : ['*'];
}

export function cssGridTrack(track: string): string {
  if (track.toLowerCase() === 'auto') return 'auto';
  if (track === '*') return 'minmax(0, 1fr)';
  if (/^(?:\d+(?:\.\d+)?|\.\d+)\*$/.test(track)) return `minmax(0, ${Number(track.slice(0, -1))}fr)`;
  return size(track) !== undefined ? `${Number(track)}px` : 'minmax(0, 1fr)';
}

export function gridPlacement(a: Record<string, string>, limits?: { rows: number; columns: number }): CSSProperties {
  const bounded = (value: string | undefined, fallback: number, min: number, max: number) => {
    const n = Number(value ?? fallback);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.floor(n))) : fallback;
  };
  const placement = (axis: 'Row' | 'Column', count: number) => {
    const index = bounded(a[`Grid.${axis}`], 0, 0, count - 1);
    const span = bounded(a[`Grid.${axis}Span`], 1, 1, count - index);
    return `${index + 1} / span ${span}`;
  };
  return {
    gridRow: placement('Row', limits?.rows ?? 2147483647),
    gridColumn: placement('Column', limits?.columns ?? 2147483647),
  };
}

export function finiteNumber(value: string | undefined, fallback: number): number {
  return value?.trim() && Number.isFinite(Number(value)) ? Number(value) : fallback;
}

export function rangeValue(attrs: Record<string, string>, fallback: number, minDefault = 0, maxDefault = 100) {
  const min = finiteNumber(attrs.Minimum, minDefault);
  const max = Math.max(min, finiteNumber(attrs.Maximum, maxDefault));
  const clamp = (value: number) => Math.max(min, Math.min(max, value));
  return { min, max, value: clamp(finiteNumber(attrs.Value, fallback)), clamp };
}
