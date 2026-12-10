import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { FluentSelect } from '../../../fluent/FluentControls';
import { QUICK_CUSTOM_ATTRS } from '../definitions';

interface RenderExtraSectionContext {
  extraAttrs: [string, string][];
  onUpdateNodeAttrs: (id: string, patch: Record<string, string>) => void;
  selectedNode: XamlNode;
  onRemoveNodeAttr: (id: string, key: string) => void;
  quickAttrKey: string;
  setNewAttrKey: React.Dispatch<React.SetStateAction<string>>;
  setNewAttrVal: React.Dispatch<React.SetStateAction<string>>;
  quickAttrs: { key: string; def: string }[];
  newAttrVal: string;
  newAttrKey: string;
}

export function renderExtraSection(context: RenderExtraSectionContext) {
  const {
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
  } = context;

  return (
    <>
      {extraAttrs.map(([k, v]) => (
        <div key={k} className="flex items-center gap-1.5">
          <span className="text-[11px] font-mono text-[var(--text-secondary)] truncate w-24 shrink-0" title={k}>
            {k}
          </span>
          <input
            type="text"
            value={v}
            onChange={(e) => onUpdateNodeAttrs(selectedNode.id, { [k]: e.target.value })}
            className="win-input !h-7 !text-[11.5px] flex-1 min-w-0"
          />
          <button
            type="button"
            aria-label={`移除 ${k}`}
            onClick={() => onRemoveNodeAttr(selectedNode.id, k)}
            className="w-5 h-5 rounded flex items-center justify-center bg-transparent border-0 text-[var(--text-tertiary)] hover:text-[var(--error-fg)] cursor-pointer shrink-0"
          >
            <span className="ficon text-[8px]">{'\uE711'}</span>
          </button>
        </div>
      ))}
      <div className="flex gap-1">
        <div className="flex-1 min-w-0">
          <FluentSelect
            ariaLabel="XAML attribute"
            value={quickAttrKey}
            onChange={(k) => {
              setNewAttrKey(k);
              const found = QUICK_CUSTOM_ATTRS.find((x) => x.key === k);
              if (found) setNewAttrVal(found.def);
            }}
            className="!h-7 !px-2 !text-[11px] font-mono"
            options={quickAttrs.map((a) => ({ value: a.key, label: a.key }))}
          />
        </div>
        <input
          type="text"
          value={newAttrVal}
          onChange={(e) => setNewAttrVal(e.target.value)}
          placeholder="值"
          className="win-input !h-7 !text-[11px] w-20"
        />
        <button
          type="button"
          data-testid="add-attr-submit"
          onClick={() => {
            if (!newAttrKey.trim()) return;
            onUpdateNodeAttrs(selectedNode.id, { [newAttrKey.trim()]: newAttrVal });
          }}
          className="win-btn !h-7 !px-2 !text-[11px] shrink-0"
        >
          +
        </button>
      </div>
    </>
  );
}
