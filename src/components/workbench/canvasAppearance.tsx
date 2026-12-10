import type { CSSProperties, ReactNode } from 'react';
import { cornerRadiusToCss, thicknessToCss } from '../../utils/winuiPropertySchema';
import type { XamlNode } from '../../utils/xamlEngine';

const THEME_BRUSH_MAP: Record<string, string> = {
  '{ThemeResource AccentFillColorDefaultBrush}': 'var(--accent)',
  '{ThemeResource AccentTextFillColorPrimaryBrush}': 'var(--accent-text)',
  '{ThemeResource CardBackgroundFillColorDefaultBrush}': 'var(--bg-card)',
  '{ThemeResource CardBackgroundFillColorSecondaryBrush}': 'var(--bg-card-secondary)',
  '{ThemeResource LayerFillColorDefaultBrush}': 'var(--bg-layer)',
  '{ThemeResource SolidBackgroundFillColorBaseBrush}': 'var(--bg-solid)',
  '{ThemeResource ControlFillColorDefaultBrush}': 'var(--bg-control)',
  '{ThemeResource SubtleFillColorSecondaryBrush}': 'var(--bg-subtle-hover)',
  '{ThemeResource CardStrokeColorDefaultBrush}': 'var(--stroke-card)',
  '{ThemeResource DividerStrokeColorDefaultBrush}': 'var(--stroke-divider)',
  '{ThemeResource TextFillColorPrimaryBrush}': 'var(--text-primary)',
  '{ThemeResource TextFillColorSecondaryBrush}': 'var(--text-secondary)',
  '{ThemeResource TextFillColorTertiaryBrush}': 'var(--text-tertiary)',
  '{ThemeResource SystemFillColorSuccessBrush}': 'var(--success-fg)',
  '{ThemeResource SystemFillColorCautionBrush}': 'var(--warning-fg)',
  '{ThemeResource SystemFillColorCriticalBrush}': 'var(--error-fg)',
};

const FONT_WEIGHT_MAP: Record<string, number> = {
  Thin: 100,
  ExtraLight: 200,
  Light: 300,
  Normal: 400,
  Medium: 500,
  SemiBold: 600,
  Bold: 700,
  ExtraBold: 800,
  Black: 900,
};

export function resolveBrush(val?: string): string | undefined {
  if (!val) return undefined;
  return THEME_BRUSH_MAP[val] || val;
}

export function parseSpacing(val?: string): number | undefined {
  if (!val) return undefined;
  const n = Number(val);
  return Number.isNaN(n) ? undefined : n;
}

// Inner element box/visual/typography properties
export function baseStyleFromAttrs(a: Record<string, string>): CSSProperties {
  const s: CSSProperties = {};
  if (a.Padding) s.padding = thicknessToCss(a.Padding);
  if (a.CornerRadius) s.borderRadius = cornerRadiusToCss(a.CornerRadius);
  if (a.BorderThickness) {
    s.borderStyle = 'solid';
    s.borderWidth = thicknessToCss(a.BorderThickness);
    if (!a.BorderBrush) s.borderColor = 'var(--stroke-card)';
  }
  if (a.Background) s.background = resolveBrush(a.Background);
  if (a.Foreground) s.color = resolveBrush(a.Foreground);
  if (a.BorderBrush) s.borderColor = resolveBrush(a.BorderBrush);
  if (a.Opacity && !Number.isNaN(Number(a.Opacity))) s.opacity = Number(a.Opacity);
  if (a.FontSize && !Number.isNaN(Number(a.FontSize))) s.fontSize = Number(a.FontSize);
  if (a.FontWeight && FONT_WEIGHT_MAP[a.FontWeight]) s.fontWeight = FONT_WEIGHT_MAP[a.FontWeight];
  if (a.TextAlignment) {
    const map: Record<string, CSSProperties['textAlign']> = {
      Left: 'left',
      Center: 'center',
      Right: 'right',
      Justify: 'justify',
    };
    s.textAlign = map[a.TextAlignment];
  }
  if (a.TextWrapping === 'NoWrap') s.whiteSpace = 'nowrap';
  else if (a.TextWrapping === 'Wrap' || a.TextWrapping === 'WrapWholeWords') s.whiteSpace = 'normal';
  if (a.TextTrimming === 'CharacterEllipsis' || a.TextTrimming === 'WordEllipsis') {
    s.overflow = 'hidden';
    s.textOverflow = 'ellipsis';
    s.whiteSpace = 'nowrap';
  }
  return s;
}

export function inlineContent(node: XamlNode): ReactNode {
  return [
    node.text,
    ...node.children.flatMap((child) => {
      if (child.tag.endsWith('.Inlines') || child.tag.endsWith('.Blocks')) return [inlineContent(child)];
      if (child.tag.includes('.')) return [];
      const text = child.attrs.Text ?? inlineContent(child);
      const style = baseStyleFromAttrs(child.attrs);
      const content =
        child.tag === 'LineBreak' ? (
          <br key={child.id} />
        ) : child.tag === 'Paragraph' ? (
          <p key={child.id} className="m-0" style={style}>
            {text}
          </p>
        ) : (
          <span
            key={child.id}
            style={{
              ...style,
              fontWeight: child.tag === 'Bold' ? 'bold' : style.fontWeight,
              fontStyle: child.tag === 'Italic' ? 'italic' : style.fontStyle,
              textDecoration: ['Underline', 'Hyperlink'].includes(child.tag) ? 'underline' : undefined,
            }}
          >
            {text}
          </span>
        );
      return [content, node.textAfter?.[child.id]];
    }),
  ];
}
