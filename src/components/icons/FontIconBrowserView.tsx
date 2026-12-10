import React, { useMemo, useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import type { FluentIconItem } from '../../types/winui';
import { ModalDialog } from '../ModalDialog';
import { useCopyFeedback } from '../XamlCodeBlock';

interface FontIconBrowserViewProps {
  icons: FluentIconItem[];
  onInsertIconToBuilder: (code: string, name: string) => void;
}

const QUICK_TAGS = ['arrow', 'edit', 'file', 'media', 'wifi', 'battery', 'search', 'settings'];

export const FontIconBrowserView: React.FC<FontIconBrowserViewProps> = ({
  icons,
  onInsertIconToBuilder,
}) => {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [onlySymbol, setOnlySymbol] = useState(false);
  const [iconSize, setIconSize] = useState(24);
  const [selection, setSelected] = useState<FluentIconItem | undefined>(icons[0]);
  const selected = icons.find(icon => icon.code === selection?.code) ?? icons[0];
  const { result, copy } = useCopyFeedback(selected?.code ?? '');
  const copiedKey = result?.ok ? result.key : null;
  const [mobileInspectorOpen, setMobileInspectorOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return icons.filter(ic => {
      if (onlySymbol && !ic.isSymbol) return false;
      if (!q) return true;
      return (
        ic.name.toLowerCase().includes(q) ||
        ic.code.toLowerCase().includes(q) ||
        ic.tags.some(t => t.toLowerCase().includes(q))
      );
    });
  }, [icons, query, onlySymbol]);

  const symbolCount = useMemo(() => icons.filter(i => i.isSymbol).length, [icons]);

  if (!selected) return <p className="pt-20 px-4">{t('wb.noItems')}</p>;

  const xamlFontIcon = `<FontIcon FontFamily="Segoe Fluent Icons" Glyph="&#x${selected.code};" />`;
  const xamlSymbolIcon = `<SymbolIcon Symbol="${selected.name}" />`;
  const csharpGlyph = `"\\u${selected.code}"`;

  const inspectorBody = (
    <div className="h-full p-4 flex flex-col gap-3.5 overflow-y-auto">
      <div className="flex flex-col items-center gap-2 py-5 rounded-lg bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)]">
        <span className="ficon text-[50px] text-[var(--text-primary)]">
          {String.fromCharCode(parseInt(selected.code, 16))}
        </span>
        <div className="text-[14.5px] font-semibold mt-1 text-center px-2 break-all">{selected.name}</div>
        <div className="flex items-center gap-1.5">
          <span className="text-[12px] font-mono px-2 py-0.5 rounded-[4px] bg-[var(--bg-solid)] border border-[var(--stroke-card)]">
            U+{selected.code}
          </span>
          {selected.isSymbol && (
            <span className="text-[11px] px-2 py-0.5 rounded-[4px] bg-[var(--accent-subtle)] text-[var(--accent-text)] font-medium">
              SymbolIcon
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onInsertIconToBuilder(selected.code, selected.name)}
        className="win-btn win-btn-accent w-full"
      >
        <span className="ficon text-[12px]">{'\uE710'}</span>
        <span>{t('icons.insertToWorkbench')}</span>
      </button>

      <div className="flex flex-col gap-2.5">
        {[
          { key: 'xaml', label: 'FontIcon XAML', value: xamlFontIcon },
          ...(selected.isSymbol ? [{ key: 'symbol', label: 'SymbolIcon XAML', value: xamlSymbolIcon }] : []),
          { key: 'cs', label: 'C# Glyph', value: csharpGlyph },
          { key: 'hex', label: 'Unicode Code', value: `&#x${selected.code};` },
        ].map(row => (
          <div key={row.key} className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] font-semibold text-[var(--text-secondary)]">{row.label}</span>
              <button
                type="button"
                data-testid={`copy-icon-${row.key}`}
                onClick={() => void copy(row.value, row.key)}
                className={`win-btn !h-6 !px-2 !text-[11px] ${copiedKey === row.key ? 'win-btn-accent' : ''}`}
              >
                <span className="ficon text-[10px]">{copiedKey === row.key ? '\uE73E' : '\uE8C8'}</span>
                <span aria-live="polite">{copiedKey === row.key ? t('wb.copied') : result?.key === row.key ? t('wb.copyFailed') : t('wb.copy')}</span>
              </button>
            </div>
            <code
              className="block px-2.5 py-1.5 rounded-[4px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] text-[11.5px] break-all select-all"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {row.value}
            </code>
          </div>
        ))}
      </div>

      {selected.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 pt-2 border-t border-[var(--stroke-divider)]">
          {selected.tags.slice(0, 12).map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => { setQuery(tag); setMobileInspectorOpen(false); }}
              className="px-2 py-0.5 rounded-[4px] text-[11px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              #{tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="h-full w-full flex pt-[72px] pb-3 px-3 gap-2.5 overflow-hidden relative">
      {/* Main All-Icons WinUI Layer */}
      <div className="flex-1 min-w-0 winui-layer flex flex-col overflow-hidden">
        {/* Compact Filter Bar */}
        <div className="px-3 py-2.5 border-b border-[var(--stroke-divider)] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <div className="relative flex-1 max-w-sm">
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={t('icons.searchPlaceholder', { count: icons.length })}
                data-testid="icon-search"
                className="win-input w-full !h-8 !text-[12.5px] !pr-8"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded bg-transparent border-0 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer flex items-center justify-center"
                >
                  <span className="ficon text-[9px]">{'\uE711'}</span>
                </button>
              ) : (
                <span className="ficon text-[11px] absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none">
                  {'\uE721'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-0.5 bg-[var(--bg-layer-alt)] p-0.5 rounded-[4px] border border-[var(--stroke-card)] shrink-0">
              <button
                type="button"
                onClick={() => setOnlySymbol(false)}
                className="h-7 px-2 rounded-[4px] text-[12px] border-0 cursor-pointer whitespace-nowrap"
                style={{
                  background: !onlySymbol ? 'var(--bg-solid)' : 'transparent',
                  color: !onlySymbol ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight: !onlySymbol ? 600 : 400,
                }}
              >
                {t('icons.all')} {icons.length}
              </button>
              <button
                type="button"
                onClick={() => setOnlySymbol(true)}
                className="h-7 px-2 rounded-[4px] text-[12px] border-0 cursor-pointer whitespace-nowrap"
                style={{
                  background: onlySymbol ? 'var(--bg-solid)' : 'transparent',
                  color: onlySymbol ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight: onlySymbol ? 600 : 400,
                }}
              >
                Symbol {symbolCount}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="hidden 2xl:flex items-center gap-1">
              {QUICK_TAGS.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setQuery(query === t ? '' : t)}
                  className="h-6 px-2 rounded-[4px] text-[11px] border border-[var(--stroke-card)] cursor-pointer transition-colors"
                  style={{
                    background: query === t ? 'var(--accent)' : 'var(--bg-control)',
                    color: query === t ? 'var(--accent-on)' : 'var(--text-secondary)',
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-[12px] text-[var(--text-secondary)]">
              <span className="tabular-nums w-8 text-right">{iconSize}px</span>
              <input
                type="range"
                min={16}
                max={40}
                value={iconSize}
                onChange={e => setIconSize(Number(e.target.value))}
                className="w-20 accent-[var(--accent)]"
              />
            </div>
            <span className="text-[12px] font-medium text-[var(--accent-text)] tabular-nums" data-testid="icon-count">
              {filtered.length} 项
            </span>
            <button
              type="button"
              onClick={() => setMobileInspectorOpen(true)}
              className="lg:hidden win-btn !h-7 !px-2 !text-[12px]"
            >
              <span className="ficon text-[12px]">{String.fromCharCode(parseInt(selected.code, 16))}</span>
              <span>代码</span>
            </button>
          </div>
        </div>

        {/* All Icons Grid */}
        <div className="flex-1 overflow-y-auto p-3" style={{ background: 'var(--bg-example-stage)' }}>
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))' }}
          >
            {filtered.map(ic => {
              const active = selected.code === ic.code && selected.name === ic.name;
              const char = String.fromCharCode(parseInt(ic.code, 16));
              return (
                <button
                  key={`${ic.code}-${ic.name}`}
                  type="button"
                  data-testid={`icon-tile-${ic.code}`}
                  onClick={() => {
                    setSelected(ic);
                    if (window.innerWidth < 1024) setMobileInspectorOpen(true);
                  }}
                  aria-pressed={selected.code === ic.code}
                  onDoubleClick={() => void copy(`<FontIcon Glyph="&#x${ic.code};" />`, `grid-${ic.code}`)}
                  className="h-24 px-1.5 py-2 rounded-[6px] flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)]"
                  style={{
                    contentVisibility: 'auto',
                    containIntrinsicSize: '96px 96px',
                    border: active ? '2px solid var(--accent)' : '1px solid var(--stroke-card)',
                    background: active ? 'var(--accent-subtle)' : undefined,
                  }}
                >
                  <span className="ficon" style={{ fontSize: iconSize }}>{char}</span>
                  <span className="text-[11px] truncate w-full text-center text-[var(--text-primary)]">{ic.name}</span>
                  <span className="text-[10px] font-mono text-[var(--text-tertiary)]">{ic.code}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {result?.key.startsWith('grid-') && <div role="status" className="absolute bottom-6 left-4 winui-layer p-2">
        {result.ok ? t('wb.copied') : t('wb.copyFailed')}
      </div>}

      {/* Desktop Right Icon Inspector */}
      <aside className="hidden lg:flex w-[304px] shrink-0 winui-layer flex-col overflow-hidden">
        {inspectorBody}
      </aside>

      {/* Tablet / Mobile Icon Inspector Drawer */}
      {mobileInspectorOpen && (
        <ModalDialog desktopWidth={1024} label={selected.name} onClose={() => setMobileInspectorOpen(false)}
          className="fixed inset-y-0 left-auto right-0 m-0 h-full max-h-full w-[310px] max-w-[88vw] bg-[var(--bg-solid)] p-0 border-0 backdrop:bg-black/30">
          <div className="h-full">
            <button type="button" data-initial-focus className="win-btn m-2" onClick={() => setMobileInspectorOpen(false)}>
              {t('wb.closeDialog')}
            </button>
            <div className="h-[calc(100%-3rem)]">{inspectorBody}</div>
          </div>
        </ModalDialog>
      )}
    </div>
  );
};
