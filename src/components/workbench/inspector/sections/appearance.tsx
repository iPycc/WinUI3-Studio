import React from 'react';
import type { Locale } from '../../../../context/I18nContext';
import { SUPPORTS_BACKGROUND, SUPPORTS_BORDER, SUPPORTS_FOREGROUND } from '../../../../utils/winuiPropertySchema';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { FluentSelect } from '../../../fluent/FluentControls';
import { FourSideEditor } from '../../LayoutControls';

interface RenderAppearanceSectionContext {
  selectedNode: XamlNode;
  schemaKeys: Set<string>;
  renderBrushInput: (key: string, label: string) => React.JSX.Element | null;
  onUpdateNodeAttrs: (id: string, patch: Record<string, string>) => void;
  onRemoveNodeAttr: (id: string, key: string) => void;
  setOrRemove: (key: string, val: string) => void;
  locale: Locale;
}

export function renderAppearanceSection(context: RenderAppearanceSectionContext) {
  const { selectedNode, schemaKeys, renderBrushInput, onUpdateNodeAttrs, onRemoveNodeAttr, setOrRemove, locale } =
    context;

  return (
    <>
      {SUPPORTS_BACKGROUND.has(selectedNode.tag) &&
        !schemaKeys.has('Background') &&
        renderBrushInput('Background', '背景色')}
      {SUPPORTS_FOREGROUND.has(selectedNode.tag) &&
        !schemaKeys.has('Foreground') &&
        renderBrushInput('Foreground', '前景色')}
      {SUPPORTS_BORDER.has(selectedNode.tag) &&
        !schemaKeys.has('BorderBrush') &&
        renderBrushInput('BorderBrush', '边框色')}

      {SUPPORTS_BORDER.has(selectedNode.tag) && (
        <>
          <FourSideEditor
            label="圆角"
            attrKey="CornerRadius"
            value={selectedNode.attrs.CornerRadius}
            mode="corner"
            onChange={(v) => onUpdateNodeAttrs(selectedNode.id, { CornerRadius: v })}
            onClear={() => onRemoveNodeAttr(selectedNode.id, 'CornerRadius')}
          />
          <FourSideEditor
            label="边框线宽"
            attrKey="BorderThickness"
            value={selectedNode.attrs.BorderThickness}
            mode="thickness"
            onChange={(v) => onUpdateNodeAttrs(selectedNode.id, { BorderThickness: v })}
            onClear={() => onRemoveNodeAttr(selectedNode.id, 'BorderThickness')}
          />
        </>
      )}

      <div className="grid grid-cols-2 gap-2 items-end">
        <label className="flex flex-col gap-1">
          <span className="text-[11px] text-[var(--text-secondary)]">
            不透明度 ({selectedNode.attrs.Opacity || '1'})
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={Number(selectedNode.attrs.Opacity ?? 1)}
            onChange={(e) => setOrRemove('Opacity', e.target.value === '1' ? '' : e.target.value)}
            className="w-full accent-[var(--accent)]"
          />
        </label>
        <div className="flex flex-col gap-1">
          <span className="text-[11px] text-[var(--text-secondary)]">
            {locale === 'en-US' ? 'Visibility' : '可见性'}
          </span>
          <FluentSelect
            value={selectedNode.attrs.Visibility || ''}
            onChange={(v) => setOrRemove('Visibility', v)}
            className="!h-7 !px-2 !text-[12px]"
            options={[
              { value: '', label: 'Visible' },
              { value: 'Visible', label: locale === 'en-US' ? 'Visible (Explicit)' : 'Visible (显式)' },
              { value: 'Collapsed', label: locale === 'en-US' ? 'Collapsed' : 'Collapsed (隐藏)' },
            ]}
          />
        </div>
      </div>
    </>
  );
}
