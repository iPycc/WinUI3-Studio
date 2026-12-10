import React from 'react';
import type { Locale, TranslationKey } from '../../../context/I18nContext';
import type { WinUIPropDef } from '../../../utils/winuiPropertySchema';
import { getWinUIEvents, SUPPORTS_TYPOGRAPHY } from '../../../utils/winuiPropertySchema';
import type { WindowDoc, XamlNode } from '../../../utils/xamlEngine';
import type { XamlValidationIssue } from '../../../utils/xamlValidator';
import { NAV_CAPABLE_TAGS } from './definitions';
import { renderAppearanceSection } from './sections/appearance';
import { renderComponentSection } from './sections/component';
import { renderEventsSection } from './sections/events';
import { renderExtraSection } from './sections/extra';
import { renderLayoutSection } from './sections/layout';
import { renderOutlineSection } from './sections/outline';
import { renderTypographySection } from './sections/typography';
import { renderWindowSettings } from './sections/windowSettings';

interface RenderPropertiesContext {
  adjustGridTracks: (axis: 'Row' | 'Column', delta: 1 | -1, defaultUnit: string) => void;
  currentNavTarget: string;
  onUpdateNavigation: (id: string, targetId?: string) => void;
  locale: Locale;
  onUpdateNodeText: (id: string, text: string) => void;
  renderSchemaField: (def: WinUIPropDef) => React.JSX.Element | null;
  onUpdateNodeAttrs: (id: string, patch: Record<string, string>) => void;
  onRemoveNodeAttr: (id: string, key: string) => void;
  setOrRemove: (key: string, val: string) => void;
  parentNode: XamlNode | null;
  schemaKeys: Set<string>;
  renderBrushInput: (key: string, label: string) => React.JSX.Element | null;
  quickAttrKey: string;
  setNewAttrKey: React.Dispatch<React.SetStateAction<string>>;
  setNewAttrVal: React.Dispatch<React.SetStateAction<string>>;
  quickAttrs: { key: string; def: string }[];
  newAttrVal: string;
  newAttrKey: string;
  renderTree: (node: XamlNode, depth?: number) => React.ReactNode;
  validationIssues: XamlValidationIssue[];
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  onSelectNode: (id: string) => void;
  selectedNode: XamlNode | null;
  onOpenNavSettings: (navViewId: string) => void;
  canAddSubItem: boolean;
  handleAddItemChild: (node: XamlNode) => void;
  activeWindow: WindowDoc;
  onDeleteNode: (id: string) => void;
  schemaProps: WinUIPropDef[];
  windows: WindowDoc[];
  renderSection: (
    key: 'component' | 'layout' | 'events' | 'appearance' | 'typography' | 'extra' | 'outline',
    title: string,
    children: React.ReactNode
  ) => React.JSX.Element;
  editsVisualProperties: boolean | null;
  extraAttrs: [string, string][];
  onUpdateWindowMeta: (
    patch: Partial<
      Pick<
        WindowDoc,
        'title' | 'className' | 'rootKind' | 'backdrop' | 'background' | 'width' | 'height' | 'fixedSize' | 'density'
      >
    >
  ) => void;
}

export function renderProperties(context: RenderPropertiesContext) {
  const {
    adjustGridTracks,
    currentNavTarget,
    onUpdateNavigation,
    locale,
    onUpdateNodeText,
    renderSchemaField,
    onUpdateNodeAttrs,
    onRemoveNodeAttr,
    setOrRemove,
    parentNode,
    schemaKeys,
    renderBrushInput,
    quickAttrKey,
    setNewAttrKey,
    setNewAttrVal,
    quickAttrs,
    newAttrVal,
    newAttrKey,
    renderTree,
    validationIssues,
    t,
    onSelectNode,
    selectedNode,
    onOpenNavSettings,
    canAddSubItem,
    handleAddItemChild,
    activeWindow,
    onDeleteNode,
    schemaProps,
    windows,
    renderSection,
    editsVisualProperties,
    extraAttrs,
    onUpdateWindowMeta,
  } = context;

  return (
    <div className="flex-1 overflow-y-auto p-2.5 flex flex-col gap-2.5">
      {/* Live WinUI 3 Pre-Export XAML Compliance Status */}
      <div
        data-testid="xaml-validation-banner"
        className="shrink-0 px-2.5 py-2 rounded-[6px] border text-[11.5px] flex flex-col gap-1"
        style={{
          background: validationIssues.length === 0 ? 'var(--success-bg)' : 'var(--warning-bg)',
          color: validationIssues.length === 0 ? 'var(--success-fg)' : 'var(--warning-fg)',
          borderColor: 'var(--stroke-card)',
        }}
      >
        <div className="flex items-center justify-between gap-2 font-semibold">
          <span className="flex items-center gap-1.5">
            <span className="ficon text-[12px]">{validationIssues.length === 0 ? '\uE73E' : '\uE7BA'}</span>
            <span>
              {validationIssues.length === 0
                ? t('wb.validationPass')
                : t('wb.validationWarn', { count: validationIssues.length })}
            </span>
          </span>
        </div>
        {validationIssues.map((iss, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onSelectNode(iss.nodeId)}
            className="text-left text-[11px] bg-transparent border-0 p-0 cursor-pointer underline-offset-2 hover:underline text-current"
          >
            • &lt;{iss.tag}&gt; {iss.message}
          </button>
        ))}
      </div>

      {selectedNode ? (
        <>
          {/* Selected Control Header */}
          <div className="shrink-0 flex items-center justify-between gap-2 px-1">
            <span className="text-[13.5px] font-semibold font-mono text-[var(--accent-text)] truncate">
              &lt;{selectedNode.tag}&gt;
            </span>
            <div className="flex items-center gap-1 shrink-0">
              {selectedNode.tag === 'NavigationView' && selectedNode.attrs.IsSettingsVisible !== 'False' && (
                <button
                  type="button"
                  data-testid="edit-settings-page-btn"
                  onClick={() => onOpenNavSettings(selectedNode.id)}
                  className="win-btn win-btn-accent !h-6 !px-2 !text-[11px]"
                >
                  {t('wb.editSettingsPage')}
                </button>
              )}
              {canAddSubItem && (
                <button
                  type="button"
                  data-testid="add-subitem-btn"
                  onClick={() => handleAddItemChild(selectedNode)}
                  className="win-btn !h-6 !px-2 !text-[11px]"
                >
                  {t('wb.addSubItem')}
                </button>
              )}
              {selectedNode.id !== activeWindow.root.id && (
                <button
                  type="button"
                  onClick={() => onDeleteNode(selectedNode.id)}
                  className="win-btn !h-6 !px-1.5 !text-[11px]"
                  title="删除此节点"
                >
                  <span className="ficon text-[10px]">{'\uE74D'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Section 1: Component-Specific Official WinUI 3 DependencyProperties */}
          {(schemaProps.length > 0 ||
            selectedNode.text !== undefined ||
            selectedNode.tag === 'Grid' ||
            (NAV_CAPABLE_TAGS.has(selectedNode.tag) && (windows.length > 1 || !!selectedNode.navigationTargetId))) &&
            renderSection(
              'component',
              t('wb.componentProps', { tag: selectedNode.tag }),
              renderComponentSection({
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
              })
            )}

          {/* Section 2: Layout, Alignment, Sizing & 4-Sided Margin / Padding (FrameworkElement) */}
          {editsVisualProperties &&
            renderSection(
              'layout',
              t('wb.layoutSection'),
              renderLayoutSection({
                selectedNode,
                onUpdateNodeAttrs,
                onRemoveNodeAttr,
                locale,
                setOrRemove,
                parentNode,
              })
            )}

          {/* Section 2.5: Events Wiring & Data Binding (x:Bind) */}
          {(editsVisualProperties || getWinUIEvents(selectedNode.tag).length > 0) &&
            renderSection('events', t('wb.eventsSection'), renderEventsSection({ selectedNode, setOrRemove }))}

          {/* Section 3: Appearance, Brushes, 4-Corner Radius & 4-Side BorderThickness */}
          {editsVisualProperties &&
            renderSection(
              'appearance',
              t('wb.appearanceSection'),
              renderAppearanceSection({
                selectedNode,
                schemaKeys,
                renderBrushInput,
                onUpdateNodeAttrs,
                onRemoveNodeAttr,
                setOrRemove,
                locale,
              })
            )}

          {/* Section 4: Typography */}
          {SUPPORTS_TYPOGRAPHY.has(selectedNode.tag) &&
            renderSection(
              'typography',
              t('wb.typographySection'),
              renderTypographySection({ selectedNode, setOrRemove, locale })
            )}

          {/* Section 5: Custom / Attached XAML Attributes */}
          {renderSection(
            'extra',
            `${t('wb.extraSection')}${extraAttrs.length ? ` (${extraAttrs.length})` : ''}`,
            renderExtraSection({
              extraAttrs,
              onUpdateNodeAttrs,
              selectedNode,
              onRemoveNodeAttr,
              quickAttrKey,
              setNewAttrKey,
              setNewAttrVal,
              quickAttrs,
              newAttrVal,
              newAttrKey,
            })
          )}
        </>
      ) : (
        /* Window Settings — Only visible when canvas/window background is selected (no child control selected) */
        renderWindowSettings({ t, activeWindow, onUpdateWindowMeta })
      )}

      {/* Section 6: XAML Document Outline Tree */}
      {renderSection('outline', t('wb.outlineSection'), renderOutlineSection({ renderTree, activeWindow }))}
    </div>
  );
}
