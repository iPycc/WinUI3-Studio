import React, { useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import type { XamlNode } from '../../utils/xamlEngine';
import { getVisualContent, resolveGlyph, XAML_CONTAINER_TAGS } from '../../utils/xamlEngine';
import type { ParentLayout } from '../../utils/xamlLayout';
import { gridPlacement, gridTracks, nodeLayoutStyle } from '../../utils/xamlLayout';
import { XamlCanvasRendererProps } from './canvas/definitions';
import { renderNodeContent } from './canvas/renderNodeContent';
import { wrapSelectable as wrapSelectableImpl } from './canvas/wrapSelectable';
import { baseStyleFromAttrs } from './canvasAppearance';

export type { DropHint } from './canvas/definitions';

export const XamlCanvasRenderer: React.FC<XamlCanvasRendererProps> = (props) => {
  const { locale } = useI18n();
  const {
    node,
    isRoot = false,
    selectedId,
    designMode,
    dropHint,
    windowWidth,
    parentLayout = 'grid',
    gridLimits,
    disabledAncestor = false,
    onSelect,
    onUpdateAttrs,
    onMove,
    onDuplicate,
    onDelete,
    onSetDropHint,
    onDropAtTarget,
    onNavigateToWindow,
    onSwitchNavPage,
    onSwitchSelectorPage,
  } = props;

  const [localTabIdx, setLocalTabIdx] = useState(0);
  const [navPaneOpen, setNavPaneOpen] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [numberDraft, setNumberDraft] = useState<string | null>(null);
  const [richText, setRichText] = useState('');

  const a = node.attrs;
  const disabled = disabledAncestor || a.IsEnabled?.toLowerCase() === 'false';
  if (a.Visibility?.toLowerCase() === 'collapsed') {
    return null;
  }
  const isSelected = designMode && selectedId === node.id;
  const isContainer = XAML_CONTAINER_TAGS.has(node.tag);
  const isHintTarget = designMode && dropHint?.nodeId === node.id;
  const isDropInside = isHintTarget && dropHint?.position === 'inside';
  const isDropBefore = isHintTarget && dropHint?.position === 'before';
  const isDropAfter = isHintTarget && dropHint?.position === 'after';

  const navTargetId = node.navigationTargetId;
  const iconOf = (item: XamlNode) => {
    const icon = item.children.find((child) => child.tag === item.tag + '.Icon')?.children[0];
    return resolveGlyph(icon?.attrs.Glyph ?? icon?.attrs.Symbol ?? item.attrs.Icon);
  };
  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!designMode && disabled) return;
    if (!designMode && navTargetId) onNavigateToWindow(navTargetId);
    else onSelect(node.id);
  };

  const computeDropPos = (e: React.DragEvent): 'before' | 'after' | 'inside' => {
    if (isRoot) return 'inside';
    const rect = e.currentTarget.getBoundingClientRect();
    const relY = (e.clientY - rect.top) / Math.max(1, rect.height);
    if (relY < 0.28) return 'before';
    if (relY > 0.72) return 'after';
    return isContainer ? 'inside' : relY < 0.5 ? 'before' : 'after';
  };

  const handleDragOverNode = (e: React.DragEvent) => {
    if (e.dataTransfer.types.includes('application/x-winui-panel')) return;
    e.preventDefault();
    e.stopPropagation();
    const pos = computeDropPos(e);
    if (!dropHint || dropHint.nodeId !== node.id || dropHint.position !== pos) {
      onSetDropHint({ nodeId: node.id, position: pos });
    }
  };

  const handleDropNode = (e: React.DragEvent) => {
    if (e.dataTransfer.types.includes('application/x-winui-panel')) return;
    e.preventDefault();
    e.stopPropagation();
    const pos = computeDropPos(e);
    onDropAtTarget(e, node.id, pos);
  };

  const childLayout: ParentLayout =
    node.tag === 'Expander' || ['ListView'].includes(node.tag)
      ? 'stack-vertical'
      : node.tag === 'StackPanel'
        ? a.Orientation === 'Horizontal'
          ? 'stack-horizontal'
          : 'stack-vertical'
        : node.tag === 'Canvas'
          ? 'canvas'
          : ['controls:WrapPanel', 'WrapPanel'].includes(node.tag)
            ? a.Orientation === 'Vertical'
              ? 'stack-vertical'
              : 'stack-horizontal'
            : 'grid';
  const childGrid =
    node.tag === 'Grid'
      ? { rows: gridTracks(node, 'Row').length, columns: gridTracks(node, 'Column').length }
      : undefined;
  const renderChild = (child: XamlNode) =>
    child.tag.includes('.') ? null : (
      <XamlCanvasRenderer
        key={child.id}
        {...props}
        node={child}
        isRoot={false}
        parentLayout={childLayout}
        gridLimits={childGrid}
        disabledAncestor={disabled}
      />
    );

  const contentChildren = getVisualContent(node);

  const gridStyle = parentLayout === 'grid' ? gridPlacement(a, gridLimits) : {};
  const outerLayoutStyle = nodeLayoutStyle(node, parentLayout);

  const wrapSelectable = (content: React.ReactNode, extraClass = '', extraStyle?: React.CSSProperties) =>
    wrapSelectableImpl(
      {
        designMode,
        isRoot,
        node,
        disabled,
        a,
        handleDragOverNode,
        handleDropNode,
        handleSelect,
        onSelect,
        gridStyle,
        outerLayoutStyle,
        disabledAncestor,
        isSelected,
        isDropInside,
        isDropBefore,
        isDropAfter,
        navTargetId,
        onMove,
        onDuplicate,
        onDelete,
      },
      content,
      extraClass,
      extraStyle
    );

  const baseStyle = baseStyleFromAttrs(a);

  const context = {
    a,
    wrapSelectable,
    baseStyle,
    isDropInside,
    node,
    renderChild,
    designMode,
    locale,
    isRoot,
    contentChildren,
    onSelect,
    onUpdateAttrs,
    windowWidth,
    navPaneOpen,
    disabled,
    onNavigateToWindow,
    onSwitchNavPage,
    setNavPaneOpen,
    selectedId,
    iconOf,
    localTabIdx,
    setLocalTabIdx,
    onSetDropHint,
    onDropAtTarget,
    dropHint,
    onSwitchSelectorPage,
    navTargetId,
    setDropdownOpen,
    dropdownOpen,
    setNumberDraft,
    numberDraft,
    richText,
    setRichText,
    handleSelect,
  };
  return renderNodeContent({ node, context });
};
