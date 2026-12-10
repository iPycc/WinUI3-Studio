import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../../../context/I18nContext';
import {
  getControlSpecificSchema,
  SUPPORTS_CONTENT_ALIGNMENT,
  supportsVisualProperties,
  VISUAL_SECTION_KEYS,
} from '../../../../utils/winuiPropertySchema';
import { findParentNode, generateCodeBehindCs, serializeWindowToXaml } from '../../../../utils/xamlEngine';
import { validateWindowDoc } from '../../../../utils/xamlValidator';
import { useCopyFeedback } from '../../../XamlCodeBlock';
import { PropertyInspectorProps, QUICK_CUSTOM_ATTRS } from '../definitions';

export function useInspectorState({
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
}: PropertyInspectorProps) {
  const { locale, t } = useI18n();
  const [tab, setTab] = useState<'props' | 'code'>('props');
  const [codeLang, setCodeLang] = useState<'xaml' | 'cs' | 'app'>('xaml');
  const [wrapWindow, setWrapWindow] = useState(true);
  const [, renderDraft] = useState(0);
  const [xamlError, setXamlError] = useState<string | null>(null);
  const { result: copyResult, copy } = useCopyFeedback(activeWindow.id + '/' + codeLang);
  const copied = copyResult?.ok;
  const [newAttrKey, setNewAttrKey] = useState('x:Name');
  const [newAttrVal, setNewAttrVal] = useState('MyControl');
  const [iconPickerAttr, setIconPickerAttr] = useState<string | null>(null);
  const [openSec, setOpenSec] = useState({
    component: true,
    layout: true,
    events: false,
    appearance: false,
    typography: false,
    extra: false,
    outline: true,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const generatedXaml = serializeWindowToXaml(activeWindow, wrapWindow);
  const draft = drafts.get(activeWindow.id);
  const xamlDraft = draft?.text ?? generatedXaml;
  const xamlDirty = draft !== undefined;
  const generatedCode = useMemo(() => {
    try {
      return { code: generateCodeBehindCs(activeWindow), error: null };
    } catch (error) {
      return { code: '', error: String(error) };
    }
  }, [activeWindow]);
  const setDraft = (text: string) => {
    drafts.set(activeWindow.id, { text, base: draft?.base ?? generatedXaml });
    renderDraft((version) => version + 1);
  };
  const clearDraft = () => {
    drafts.delete(activeWindow.id);
    renderDraft((version) => version + 1);
  };
  const validationIssues = useMemo(() => validateWindowDoc(activeWindow, locale), [activeWindow, locale]);

  const parentNode = useMemo(
    () => (selectedNode ? findParentNode(activeWindow.root, selectedNode.id) : null),
    [activeWindow.root, selectedNode]
  );

  const schemaProps = selectedNode
    ? getControlSpecificSchema(selectedNode.tag).filter(
        (def) => !selectedNode.children.some((child) => child.tag === selectedNode.tag + '.' + def.key)
      )
    : [];
  const editsVisualProperties = selectedNode && supportsVisualProperties(selectedNode.tag);
  const quickAttrs = selectedNode
    ? QUICK_CUSTOM_ATTRS.filter(({ key }) => {
        if (['HorizontalContentAlignment', 'VerticalContentAlignment'].includes(key))
          return SUPPORTS_CONTENT_ALIGNMENT.has(selectedNode.tag);
        if (['CharacterSpacing', 'LineHeight'].includes(key))
          return ['TextBlock', 'RichTextBlock'].includes(selectedNode.tag);
        return editsVisualProperties || key === 'x:Name';
      })
    : [];
  const quickAttrKey = quickAttrs.some((attr) => attr.key === newAttrKey) ? newAttrKey : 'x:Name';

  const schemaKeys = useMemo(() => new Set(schemaProps.map((p) => p.key)), [schemaProps]);

  // Extra attributes on the node that are not in schemaProps or visual sections
  const extraAttrs = useMemo(() => {
    if (!selectedNode) return [];
    return Object.entries(selectedNode.attrs).filter(
      ([k]) => !schemaKeys.has(k) && (!editsVisualProperties || !VISUAL_SECTION_KEYS.has(k))
    );
  }, [selectedNode, schemaKeys, editsVisualProperties]);

  useEffect(() => {
    setXamlError(null);
  }, [activeWindow.id]);

  useEffect(() => {
    setIconPickerAttr(null);
  }, [selectedNode?.id]);
  return {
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
  };
}
