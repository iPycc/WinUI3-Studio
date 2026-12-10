import type { Locale } from '../../../../context/I18nContext';
import { SUPPORTS_PADDING } from '../../../../utils/winuiPropertySchema';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { AlignmentBar, FourSideEditor } from '../../LayoutControls';

interface RenderLayoutSectionContext {
  selectedNode: XamlNode;
  onUpdateNodeAttrs: (id: string, patch: Record<string, string>) => void;
  onRemoveNodeAttr: (id: string, key: string) => void;
  locale: Locale;
  setOrRemove: (key: string, val: string) => void;
  parentNode: XamlNode | null;
}

export function renderLayoutSection(context: RenderLayoutSectionContext) {
  const { selectedNode, onUpdateNodeAttrs, onRemoveNodeAttr, locale, setOrRemove, parentNode } = context;

  return (
    <>
      {/* Alignment Bars */}
      <div className="grid grid-cols-2 gap-2">
        <AlignmentBar
          axis="horizontal"
          value={selectedNode.attrs.HorizontalAlignment}
          onChange={(v) => onUpdateNodeAttrs(selectedNode.id, { HorizontalAlignment: v })}
          onClear={() => onRemoveNodeAttr(selectedNode.id, 'HorizontalAlignment')}
        />
        <AlignmentBar
          axis="vertical"
          value={selectedNode.attrs.VerticalAlignment}
          onChange={(v) => onUpdateNodeAttrs(selectedNode.id, { VerticalAlignment: v })}
          onClear={() => onRemoveNodeAttr(selectedNode.id, 'VerticalAlignment')}
        />
      </div>

      {/* Width / Height / MinW / MaxW */}
      <div className="grid grid-cols-2 gap-1.5">
        {[
          { k: 'Width', l: locale === 'en-US' ? 'Width' : '宽 Width' },
          { k: 'Height', l: locale === 'en-US' ? 'Height' : '高 Height' },
          { k: 'MinWidth', l: locale === 'en-US' ? 'MinWidth' : '最小宽' },
          { k: 'MaxWidth', l: locale === 'en-US' ? 'MaxWidth' : '最大宽' },
        ].map((f) => (
          <label key={f.k} className="flex flex-col gap-0.5">
            <span className="text-[10.5px] text-[var(--text-secondary)]">{f.l}</span>
            <input
              type="number"
              data-testid={`attr-input-${f.k}`}
              value={selectedNode.attrs[f.k] || ''}
              placeholder="Auto"
              onChange={(e) => setOrRemove(f.k, e.target.value)}
              className="win-input !h-7 !px-2 !text-[12px]"
            />
          </label>
        ))}
      </div>

      {/* 4-Sided Margin */}
      <FourSideEditor
        label="外边距"
        attrKey="Margin"
        value={selectedNode.attrs.Margin}
        mode="thickness"
        onChange={(v) => onUpdateNodeAttrs(selectedNode.id, { Margin: v })}
        onClear={() => onRemoveNodeAttr(selectedNode.id, 'Margin')}
      />

      {/* 4-Sided Padding (for controls/containers supporting Padding) */}
      {SUPPORTS_PADDING.has(selectedNode.tag) && (
        <FourSideEditor
          label="内边距"
          attrKey="Padding"
          value={selectedNode.attrs.Padding}
          mode="thickness"
          onChange={(v) => onUpdateNodeAttrs(selectedNode.id, { Padding: v })}
          onClear={() => onRemoveNodeAttr(selectedNode.id, 'Padding')}
        />
      )}

      {/* Grid Attached Properties if parent is Grid */}
      {parentNode?.tag === 'Grid' && (
        <div className="pt-1.5 border-t border-[var(--stroke-divider)] flex flex-col gap-1">
          <span className="text-[10.5px] font-semibold text-[var(--text-secondary)]">Grid 单元格定位</span>
          <div className="grid grid-cols-4 gap-1">
            {[
              { k: 'Grid.Row', l: 'Row' },
              { k: 'Grid.Column', l: 'Col' },
              { k: 'Grid.RowSpan', l: 'RSpan' },
              { k: 'Grid.ColumnSpan', l: 'CSpan' },
            ].map((f) => (
              <label key={f.k} className="flex flex-col gap-0.5 text-[10px]">
                <span className="text-[var(--text-tertiary)] font-mono text-center">{f.l}</span>
                <input
                  type="number"
                  min={f.k.includes('Span') ? 1 : 0}
                  value={selectedNode.attrs[f.k] || ''}
                  placeholder={f.k.includes('Span') ? '1' : '0'}
                  onChange={(e) => setOrRemove(f.k, e.target.value)}
                  className="win-input !h-7 !px-1 !text-[11.5px] text-center"
                />
              </label>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
