import type { Locale } from '../../../../context/I18nContext';
import { FLUENT_BRUSH_TOKENS } from '../../../../utils/winuiPropertySchema';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { FluentSelect } from '../../../fluent/FluentControls';

interface RenderBrushInputContext {
  selectedNode: XamlNode | null;
  locale: Locale;
  onRemoveNodeAttr: (id: string, key: string) => void;
  setOrRemove: (key: string, val: string) => void;
  onUpdateNodeAttrs: (id: string, patch: Record<string, string>) => void;
}

export function renderBrushInput(context: RenderBrushInputContext, key: string, label: string) {
  const { selectedNode, locale, onRemoveNodeAttr, setOrRemove, onUpdateNodeAttrs } = context;

  if (!selectedNode) return null;
  const val = selectedNode.attrs[key] || '';
  return (
    <div key={key} className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {locale === 'en-US' ? (
            <span className="text-[11.5px] font-mono text-[var(--text-secondary)]">{key}</span>
          ) : (
            <>
              <span className="text-[11.5px] text-[var(--text-secondary)]">{label}</span>
              <span className="text-[10px] font-mono text-[var(--text-tertiary)]">{key}</span>
            </>
          )}
        </div>
        {val && (
          <button
            type="button"
            onClick={() => onRemoveNodeAttr(selectedNode.id, key)}
            className="w-5 h-5 rounded flex items-center justify-center bg-transparent border-0 text-[var(--text-tertiary)] hover:text-[var(--error-fg)] cursor-pointer"
          >
            <span className="ficon text-[8px]">{'\uE711'}</span>
          </button>
        )}
      </div>
      <FluentSelect
        testId={`attr-token-${key}`}
        value={FLUENT_BRUSH_TOKENS.includes(val) ? val : ''}
        onChange={(v) => setOrRemove(key, v)}
        className="!h-7 !px-2 !text-[11.5px] font-mono"
        options={[
          {
            value: '',
            label: locale === 'en-US' ? 'Default / Fluent ThemeResource...' : '默认 / Fluent ThemeResource...',
          },
          ...FLUENT_BRUSH_TOKENS.filter(Boolean).map((tok) => ({
            value: tok,
            label: tok.replace(/^\{ThemeResource |\}/g, ''),
          })),
        ]}
      />
      <div className="flex items-center gap-1">
        <input
          type="text"
          data-testid={`attr-input-${key}`}
          value={val}
          placeholder="#0078D4 或 {ThemeResource ...}"
          onChange={(e) => setOrRemove(key, e.target.value)}
          className="win-input !h-7 !text-[11.5px] font-mono flex-1 min-w-0"
        />
        <input
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(val) ? val : '#0078d4'}
          onChange={(e) => onUpdateNodeAttrs(selectedNode.id, { [key]: e.target.value })}
          className="w-7 h-7 rounded-[4px] border border-[var(--stroke-control)] bg-transparent cursor-pointer p-0.5 shrink-0"
        />
      </div>
    </div>
  );
}
