import React from 'react';
import type { TranslationKey } from '../../../context/I18nContext';
import type { WindowDoc, XamlNode } from '../../../utils/xamlEngine';
import { appendChildNode, deleteXamlNode, updateXamlNode } from '../../../utils/xamlEngine';
import { XML_NAME } from '../../../utils/xaml/xmlNames';
import { PropertyInspector } from '../PropertyInspector';
import type { PanelId } from './definitions';

interface RenderInspectorPanelContext {
  renderPanelHeader: (panel: PanelId, title: string, glyph: string, rightSlot?: React.ReactNode) => React.JSX.Element;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  activeWindow: WindowDoc;
  windows: WindowDoc[];
  xamlDrafts: Map<string, { text: string; base: string }>;
  readXamlFile: (file: File) => Promise<string | undefined>;
  cancelImport: () => void;
  showToast: (msg: string) => void;
  updateActiveWindow: (updater: (w: WindowDoc) => WindowDoc) => void;
  appResourcesXaml: string;
  setAppResourcesXaml: (code: string) => void;
  selectedNode: XamlNode | null;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
  selectedNodeId: string | null;
  handleLoadFromXaml: (xamlText: string) => { ok: true } | { ok: false; error: string };
  handleSwitchNavPage: (
    navViewId: string,
    pageKey: string,
    pageTitle: string,
    activeItemId: string | 'settings'
  ) => void;
}

export function renderInspectorPanel(context: RenderInspectorPanelContext) {
  const {
    renderPanelHeader,
    t,
    activeWindow,
    windows,
    xamlDrafts,
    readXamlFile,
    cancelImport,
    showToast,
    updateActiveWindow,
    appResourcesXaml,
    setAppResourcesXaml,
    selectedNode,
    setSelectedNodeId,
    selectedNodeId,
    handleLoadFromXaml,
    handleSwitchNavPage,
  } = context;

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {renderPanelHeader('inspector', t('wb.inspector'), '\uE943')}
      {activeWindow ? (
        <div className="flex-1 overflow-hidden">
          <PropertyInspector
            windows={windows}
            drafts={xamlDrafts}
            readXamlFile={readXamlFile}
            cancelImport={cancelImport}
            onFeedback={showToast}
            onUpdateNode={(id, update) =>
              updateActiveWindow((w) => ({ ...w, root: updateXamlNode(w.root, id, update) }))
            }
            onUpdateNavigation={(id, navigationTargetId) =>
              updateActiveWindow((w) => ({
                ...w,
                root: updateXamlNode(w.root, id, (node) => ({ ...node, navigationTargetId })),
              }))
            }
            activeWindow={activeWindow}
            appResourcesXaml={appResourcesXaml}
            onChangeAppResourcesXaml={setAppResourcesXaml}
            selectedNode={selectedNode}
            onSelectNode={(id) => setSelectedNodeId(id)}
            onUpdateNodeAttrs={(id, patch) => {
              if (Object.keys(patch).some(key => !XML_NAME.test(key))) {
                showToast('无效的 XAML 属性名'); return;
              }
              updateActiveWindow((w) => ({
                ...w,
                root: updateXamlNode(w.root, id, (n) => ({ ...n, attrs: { ...n.attrs, ...patch } })),
              }));
            }}
            onRemoveNodeAttr={(id, key) =>
              updateActiveWindow((w) => ({
                ...w,
                root: updateXamlNode(w.root, id, (n) => {
                  const nextAttrs = { ...n.attrs };
                  delete nextAttrs[key];
                  return { ...n, attrs: nextAttrs };
                }),
              }))
            }
            onUpdateNodeText={(id, text) =>
              updateActiveWindow((w) => ({
                ...w,
                root: updateXamlNode(w.root, id, (n) => ({ ...n, text })),
              }))
            }
            onAddChildToNode={(parentId, child) => {
              const root = appendChildNode(activeWindow.root, parentId, child);
              if (root === activeWindow.root) { showToast('目标控件不支持此内容'); return; }
              updateActiveWindow((w) => ({ ...w, root }));
              setSelectedNodeId(child.id);
            }}
            onDeleteNode={(id) => {
              const root = deleteXamlNode(activeWindow.root, id);
              if (root === activeWindow.root) { showToast('此内容无法安全删除，请使用 XAML 编辑器'); return; }
              updateActiveWindow((w) => ({ ...w, root }));
              if (selectedNodeId === id) setSelectedNodeId(activeWindow.root.id);
            }}
            onLoadFromXaml={handleLoadFromXaml}
            onUpdateWindowMeta={(patch) => updateActiveWindow((w) => ({ ...w, ...patch }))}
            onOpenNavSettings={(navId) => handleSwitchNavPage(navId, 'settings', '设置', 'settings')}
          />
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-4 text-[12.5px] text-[var(--text-tertiary)] text-center">
          创建 Windows 窗口后，可在此编辑 XAML 属性或从 XAML 加载
        </div>
      )}
    </div>
  );
}
