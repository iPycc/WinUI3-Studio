import React from 'react';
import type { Locale, TranslationKey } from '../../../../context/I18nContext';
import type { WinUIPropDef } from '../../../../utils/winuiPropertySchema';
import type { WindowDoc, XamlNode } from '../../../../utils/xamlEngine';
import { gridTracks } from '../../../../utils/xamlLayout';
import { FluentSelect } from '../../../fluent/FluentControls';
import { NAV_CAPABLE_TAGS } from '../definitions';

interface RenderComponentSectionContext {
  selectedNode: XamlNode;
  adjustGridTracks: (axis: 'Row' | 'Column', delta: 1 | -1, defaultUnit: string) => void;
  windows: WindowDoc[];
  currentNavTarget: string;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  onUpdateNavigation: (id: string, targetId?: string) => void;
  locale: Locale;
  activeWindow: WindowDoc;
  onUpdateNodeText: (id: string, text: string) => void;
  schemaProps: WinUIPropDef[];
  renderSchemaField: (def: WinUIPropDef) => React.JSX.Element | null;
}

export function renderComponentSection(context: RenderComponentSectionContext) {
  const {
    selectedNode,
    adjustGridTracks,
    windows,
    currentNavTarget,
    t,
    onUpdateNavigation,
    locale,
    activeWindow,
    onUpdateNodeText,
    schemaProps,
    renderSchemaField,
  } = context;

  return (
    <>
      {selectedNode.tag === 'Grid' && (
        <div data-testid="grid-visual-editor" className="grid grid-cols-2 gap-1.5">
          <div className="flex items-center justify-between gap-1 px-2 py-1 rounded bg-[var(--bg-card)] border border-[var(--stroke-card)]">
            <span className="text-[11.5px]">列: {gridTracks(selectedNode, 'Column').length}</span>
            <div className="flex gap-0.5">
              <button
                type="button"
                data-testid="grid-del-col"
                aria-label="删除列"
                onClick={() => adjustGridTracks('Column', -1, '*')}
                className="win-btn !h-5 !w-5 !p-0 !text-[11px]"
              >
                −
              </button>
              <button
                type="button"
                data-testid="grid-add-col"
                aria-label="添加列"
                onClick={() => adjustGridTracks('Column', 1, '*')}
                className="win-btn !h-5 !w-5 !p-0 !text-[11px]"
              >
                +
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between gap-1 px-2 py-1 rounded bg-[var(--bg-card)] border border-[var(--stroke-card)]">
            <span className="text-[11.5px]">行: {gridTracks(selectedNode, 'Row').length}</span>
            <div className="flex gap-0.5">
              <button
                type="button"
                data-testid="grid-del-row"
                aria-label="删除行"
                onClick={() => adjustGridTracks('Row', -1, 'Auto')}
                className="win-btn !h-5 !w-5 !p-0 !text-[11px]"
              >
                −
              </button>
              <button
                type="button"
                data-testid="grid-add-row"
                aria-label="添加行"
                onClick={() => adjustGridTracks('Row', 1, 'Auto')}
                className="win-btn !h-5 !w-5 !p-0 !text-[11px]"
              >
                +
              </button>
            </div>
          </div>
        </div>
      )}

      {NAV_CAPABLE_TAGS.has(selectedNode.tag) && (windows.length > 1 || !!selectedNode.navigationTargetId) && (
        <div className="flex flex-col gap-1">
          <span className="text-[11px] text-[var(--text-secondary)]">原型跳转目标 (预览点击生效)</span>
          <FluentSelect
            testId="prototype-nav-select"
            value={currentNavTarget}
            ariaLabel={t('wb.navigationTarget')}
            onChange={(v) => onUpdateNavigation(selectedNode.id, v || undefined)}
            className="!h-7 !px-2 !text-[12px]"
            options={[
              { value: '', label: locale === 'en-US' ? 'None' : '不跳转' },
              ...(currentNavTarget && !windows.some((w) => w.id === currentNavTarget)
                ? [{ value: currentNavTarget, label: locale === 'en-US' ? '(Closed)' : '目标已关闭' }]
                : []),
              ...windows
                .filter((w) => w.id !== activeWindow.id)
                .map((w) => ({ value: w.id, label: `${w.title} · ${w.className}` })),
            ]}
          />
        </div>
      )}

      {selectedNode.text !== undefined && (
        <label className="flex flex-col gap-1 text-[11.5px]">
          <span className="font-mono text-[var(--text-secondary)]">InnerText</span>
          <input
            type="text"
            value={selectedNode.text}
            onChange={(e) => onUpdateNodeText(selectedNode.id, e.target.value)}
            className="win-input !h-7 !text-[12px]"
          />
        </label>
      )}

      {schemaProps.map(renderSchemaField)}
    </>
  );
}
