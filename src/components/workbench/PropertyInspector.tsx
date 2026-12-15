import React from 'react';
import type { WinUIPropDef } from '../../utils/winuiPropertySchema';
import type { XamlNode } from '../../utils/xamlEngine';
import { adjustGridTracks as adjustGridTracksImpl } from './inspector/actions/adjustGridTracks';
import { handleAddItemChild as handleAddItemChildImpl } from './inspector/actions/handleAddItemChild';
import { handleApplyXaml as handleApplyXamlImpl } from './inspector/actions/handleApplyXaml';
import { handleBeautifyXaml as handleBeautifyXamlImpl } from './inspector/actions/handleBeautifyXaml';
import { handleExportProjectZip as handleExportProjectZipImpl } from './inspector/actions/handleExportProjectZip';
import { handleImportFile as handleImportFileImpl } from './inspector/actions/handleImportFile';
import { pickIcon as pickIconImpl } from './inspector/actions/pickIcon';
import { PropertyInspectorProps } from './inspector/definitions';
import { renderBrushInput as renderBrushInputImpl } from './inspector/fields/renderBrushInput';
import { renderSchemaField as renderSchemaFieldImpl } from './inspector/fields/renderSchemaField';
import { renderSection as renderSectionImpl } from './inspector/fields/renderSection';
import { renderTree as renderTreeImpl } from './inspector/fields/renderTree';
import { useInspectorState } from './inspector/hooks/useInspectorState';
import { renderCodeEditor } from './inspector/renderCodeEditor';
import { renderInspectorHeader } from './inspector/renderInspectorHeader';
import { renderProperties } from './inspector/renderProperties';

export const PropertyInspector: React.FC<PropertyInspectorProps> = ({
  windows,
  drafts,
  readXamlFile,
  cancelImport,
  onFeedback,
  onUpdateNavigation,
  activeWindow,
  appResourcesXaml,
  onChangeAppResourcesXaml,
  selectedNode,
  onSelectNode,
  onUpdateNodeAttrs,
  onUpdateNode,
  onRemoveNodeAttr,
  onUpdateNodeText,
  onAddChildToNode,
  onDeleteNode,
  onLoadFromXaml,
  onUpdateWindowMeta,
  onOpenNavSettings,
}) => {
  const {
    xamlDirty,
    xamlDraft,
    setXamlError,
    clearDraft,
    wrapWindow,
    setWrapWindow,
    setDraft,
    t,
    setTab,
    setCodeLang,
    codeLang,
    generatedCode,
    copy,
    locale,
    setIconPickerAttr,
    iconPickerAttr,
    openSec,
    setOpenSec,
    fileInputRef,
    tab,
    validationIssues,
    schemaProps,
    editsVisualProperties,
    extraAttrs,
    parentNode,
    schemaKeys,
    quickAttrKey,
    setNewAttrKey,
    setNewAttrVal,
    quickAttrs,
    newAttrVal,
    newAttrKey,
    copied,
    copyResult,
    draft,
    generatedXaml,
    xamlError,
  } = useInspectorState({
    windows,
    drafts,
    readXamlFile,
    cancelImport,
    onFeedback,
    onUpdateNavigation,
    activeWindow,
    appResourcesXaml,
    onChangeAppResourcesXaml,
    selectedNode,
    onSelectNode,
    onUpdateNodeAttrs,
    onUpdateNode,
    onRemoveNodeAttr,
    onUpdateNodeText,
    onAddChildToNode,
    onDeleteNode,
    onLoadFromXaml,
    onUpdateWindowMeta,
    onOpenNavSettings,
  });

  const setOrRemove = (key: string, val: string) => {
    if (!selectedNode) return;
    if (val === '') onRemoveNodeAttr(selectedNode.id, key);
    else onUpdateNodeAttrs(selectedNode.id, { [key]: val });
  };

  const handleApplyXaml = () => {
    if (draft && draft.base !== generatedXaml && !window.confirm(locale === 'en-US'
      ? 'The canvas changed after this draft was created. Replace it with the draft?'
      : '草稿创建后画布已修改。确定使用草稿覆盖当前画布吗？')) return;
    handleApplyXamlImpl({ cancelImport, xamlDirty, onLoadFromXaml, xamlDraft, setXamlError, clearDraft });
  };

  const handleBeautifyXaml = () =>
    handleBeautifyXamlImpl({
      xamlDraft,
      setXamlError,
      cancelImport,
      activeWindow,
      wrapWindow,
      setWrapWindow,
      setDraft,
    });

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) =>
    handleImportFileImpl(
      {
        xamlDirty,
        onFeedback,
        t,
        readXamlFile,
        drafts,
        activeWindow,
        setDraft,
        setXamlError,
        setWrapWindow,
        setTab,
        setCodeLang,
      },
      e
    );

  const handleCopy = () => {
    const text = codeLang === 'xaml' ? xamlDraft : codeLang === 'cs' ? generatedCode.code : appResourcesXaml;
    void copy(text);
  };

  const handleExportProjectZip = () =>
    handleExportProjectZipImpl({ windows, drafts, onFeedback, t, appResourcesXaml, activeWindow });

  const handleAddItemChild = (node: XamlNode) => handleAddItemChildImpl({ onAddChildToNode }, node);

  const canAddSubItem = selectedNode
    ? [
        'NavigationView',
        'TabView',
        'ComboBox',
        'ListView',
        'RadioButtons',
        'SelectorBar',
        'CommandBar',
        'Pivot',
      ].includes(selectedNode.tag)
    : false;

  const adjustGridTracks = (axis: 'Row' | 'Column', delta: 1 | -1, defaultUnit: string) =>
    adjustGridTracksImpl({ selectedNode, onUpdateNode }, axis, delta, defaultUnit);

  const pickIcon = (definition: WinUIPropDef, picked: string) =>
    pickIconImpl({ selectedNode, onUpdateNodeAttrs, onUpdateNode }, definition, picked);

  const renderBrushInput = (key: string, label: string) =>
    renderBrushInputImpl({ selectedNode, locale, onRemoveNodeAttr, setOrRemove, onUpdateNodeAttrs }, key, label);

  const renderSchemaField = (def: WinUIPropDef) =>
    renderSchemaFieldImpl(
      {
        selectedNode,
        renderBrushInput,
        locale,
        onRemoveNodeAttr,
        onUpdateNodeAttrs,
        setOrRemove,
        setIconPickerAttr,
        iconPickerAttr,
        pickIcon,
      },
      def
    );

  const renderSection = (key: keyof typeof openSec, title: string, children: React.ReactNode) =>
    renderSectionImpl({ openSec, setOpenSec }, key, title, children);

  const renderTree = (node: XamlNode, depth = 0): React.ReactNode =>
    renderTreeImpl({ selectedNode, onSelectNode }, node, depth);

  const currentNavTarget = selectedNode?.navigationTargetId ?? '';

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <input ref={fileInputRef} type="file" accept=".xaml,.xml" onChange={handleImportFile} className="hidden" />

      {/* Mode Switcher */}
      {renderInspectorHeader({ setTab, tab, t, setCodeLang, codeLang })}

      {/* Tab Body */}
      {tab === 'props'
        ? renderProperties({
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
          })
        : renderCodeEditor({
            codeLang,
            handleApplyXaml,
            xamlDirty,
            t,
            handleBeautifyXaml,
            fileInputRef,
            wrapWindow,
            setWrapWindow,
            activeWindow,
            locale,
            cancelImport,
            clearDraft,
            setXamlError,
            handleExportProjectZip,
            handleCopy,
            generatedCode,
            copied,
            copyResult,
            draft,
            generatedXaml,
            xamlError,
            xamlDraft,
            setDraft,
            appResourcesXaml,
            onChangeAppResourcesXaml,
          })}
    </div>
  );
};
