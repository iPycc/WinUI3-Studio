import React from 'react';
import type { Locale } from '../../../../context/I18nContext';
import type { WinUIPropDef } from '../../../../utils/winuiPropertySchema';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { resolveGlyph } from '../../../../utils/xamlEngine';
import { FluentSelect } from '../../../fluent/FluentControls';
import { IconPickerPopover } from '../../IconPickerPopover';

interface RenderSchemaFieldContext {
  selectedNode: XamlNode | null;
  renderBrushInput: (key: string, label: string) => React.JSX.Element | null;
  locale: Locale;
  onRemoveNodeAttr: (id: string, key: string) => void;
  onUpdateNodeAttrs: (id: string, patch: Record<string, string>) => void;
  setOrRemove: (key: string, val: string) => void;
  setIconPickerAttr: React.Dispatch<React.SetStateAction<string | null>>;
  iconPickerAttr: string | null;
  pickIcon: (definition: WinUIPropDef, picked: string) => void;
}

export function renderSchemaField(context: RenderSchemaFieldContext, def: WinUIPropDef) {
  const {
    selectedNode,
    renderBrushInput,
    locale,
    onRemoveNodeAttr,
    onUpdateNodeAttrs,
    setOrRemove,
    setIconPickerAttr,
    iconPickerAttr,
    pickIcon,
  } = context;

  if (!selectedNode) return null;
  const val = selectedNode.attrs[def.key] ?? '';

  if (def.kind === 'brush') return renderBrushInput(def.key, def.label);

  return (
    <div key={def.key} className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 min-w-0">
          {locale === 'en-US' ? (
            <span className="text-[11.5px] font-mono text-[var(--text-secondary)] truncate">{def.key}</span>
          ) : (
            <>
              <span className="text-[11.5px] text-[var(--text-secondary)] truncate">{def.label}</span>
              <span className="text-[10px] font-mono text-[var(--text-tertiary)] truncate">{def.key}</span>
            </>
          )}
        </div>
        {val !== '' && (
          <button
            type="button"
            onClick={() => onRemoveNodeAttr(selectedNode.id, def.key)}
            className="w-4 h-4 rounded flex items-center justify-center bg-transparent border-0 text-[var(--text-tertiary)] hover:text-[var(--error-fg)] cursor-pointer shrink-0"
            title={`重置 ${def.key}`}
          >
            <span className="ficon text-[8px]">{'\uE711'}</span>
          </button>
        )}
      </div>

      {def.kind === 'bool' ? (
        <button
          type="button"
          data-testid={`attr-input-${def.key}`}
          onClick={() => onUpdateNodeAttrs(selectedNode.id, { [def.key]: val === 'True' ? 'False' : 'True' })}
          className={`win-btn !h-7 w-fit !text-[12px] ${val === 'True' ? 'win-btn-accent' : ''}`}
        >
          {val === 'True' ? 'True' : 'False'}
        </button>
      ) : def.kind === 'enum' || def.kind === 'style' ? (
        <FluentSelect
          testId={`attr-input-${def.key}`}
          value={val}
          onChange={(v) => setOrRemove(def.key, v)}
          className="!h-7 !px-2 !text-[12px]"
          options={[
            ...(val && !(def.options || []).includes(val) ? [{ value: val, label: val }] : []),
            ...(def.options || ['']).map((opt) => ({
              value: opt,
              label: opt ? opt.replace(/^\{StaticResource |\}/g, '') : locale === 'en-US' ? '(Default)' : '(默认)',
            })),
          ]}
        />
      ) : def.kind === 'icon' || def.kind === 'glyph' ? (
        <div>
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              data-testid={`attr-input-${def.key}`}
              value={val}
              placeholder={def.kind === 'glyph' ? '&#xE713;' : 'Home'}
              onChange={(e) => setOrRemove(def.key, e.target.value)}
              className="win-input !h-7 !text-[12px] flex-1 min-w-0 font-mono"
            />
            <button
              type="button"
              data-testid={`open-icon-picker-${def.key}`}
              onClick={() => setIconPickerAttr(iconPickerAttr === def.key ? null : def.key)}
              className={`win-btn !h-7 !px-2 shrink-0 ${iconPickerAttr === def.key ? 'win-btn-accent' : ''}`}
              title="选择微软图标"
              aria-expanded={iconPickerAttr === def.key}
            >
              <span className="ficon text-[13px]">{resolveGlyph(val)}</span>
            </button>
          </div>
          {iconPickerAttr === def.key && (
            <IconPickerPopover
              mode={def.kind === 'glyph' ? 'glyph' : 'symbol'}
              onPick={(picked) => pickIcon(def, picked)}
              onClose={() => setIconPickerAttr(null)}
            />
          )}
        </div>
      ) : def.kind === 'number' ? (
        <input
          type="number"
          data-testid={`attr-input-${def.key}`}
          value={val}
          placeholder={def.placeholder || ''}
          onChange={(e) => setOrRemove(def.key, e.target.value)}
          className="win-input !h-7 !text-[12px]"
        />
      ) : (
        <input
          type="text"
          data-testid={`attr-input-${def.key}`}
          value={val}
          placeholder={def.placeholder || ''}
          onChange={(e) => setOrRemove(def.key, e.target.value)}
          className="win-input !h-7 !text-[12px]"
        />
      )}
    </div>
  );
}
