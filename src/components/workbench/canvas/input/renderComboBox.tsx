import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { FluentComboBox } from '../../../fluent/FluentControls';

interface RenderComboBoxContext {
  a: Record<string, string>;
  node: XamlNode;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  disabled: boolean;
  onSelect: (id: string) => void;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
}

export function renderComboBox(context: RenderComboBoxContext) {
  const { a, node, wrapSelectable, baseStyle, disabled, onSelect, onUpdateAttrs } = context;

  const selIdx = Number(a.SelectedIndex ?? -1);
  const items = node.children.find((child) => child.tag === 'ComboBox.Items')?.children ?? node.children;
  const opts = items
    .filter((child) => !child.tag.includes('.'))
    .map((child) => child.attrs.Content ?? (child.text?.trim() || child.tag));
  return wrapSelectable(
    <div className="flex flex-col gap-1" style={{ width: Number(a.Width || 220), maxWidth: '100%', ...baseStyle }}>
      {a.Header && <span className="text-[12.5px]">{a.Header}</span>}
      <FluentComboBox
        options={opts}
        disabled={disabled}
        selectedIndex={selIdx}
        placeholder={a.PlaceholderText ?? ''}
        ariaLabel={a.Header || 'ComboBox'}
        testId={`canvas-combobox-${node.id}`}
        onSelect={(idx) => {
          onSelect(node.id);
          onUpdateAttrs(node.id, { SelectedIndex: String(idx) });
        }}
      />
    </div>
  );
}
