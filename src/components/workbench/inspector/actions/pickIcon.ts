import type { WinUIPropDef } from '../../../../utils/winuiPropertySchema';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { nextNodeId, resolveGlyph } from '../../../../utils/xamlEngine';

interface PickIconContext {
  selectedNode: XamlNode | null;
  onUpdateNodeAttrs: (id: string, patch: Record<string, string>) => void;
  onUpdateNode: (id: string, update: (node: XamlNode) => XamlNode) => void;
}

export function pickIcon(context: PickIconContext, definition: WinUIPropDef, picked: string) {
  const { selectedNode, onUpdateNodeAttrs, onUpdateNode } = context;

  if (!selectedNode) return;
  const glyph = /^&#x[0-9a-f]{4};$/i.test(picked) ? resolveGlyph(picked) : null;
  if (definition.kind === 'glyph') {
    onUpdateNodeAttrs(selectedNode.id, { [definition.key]: glyph ?? picked });
  } else if (!glyph) {
    onUpdateNodeAttrs(selectedNode.id, { [definition.key]: picked });
  } else {
    onUpdateNode(selectedNode.id, (node) => {
      const attrs = { ...node.attrs };
      delete attrs[definition.key];
      return {
        ...node,
        attrs,
        children: [
          {
            id: nextNodeId(),
            tag: `${node.tag}.${definition.key}`,
            attrs: {},
            children: [
              {
                id: nextNodeId(),
                tag: 'FontIcon',
                attrs: { Glyph: glyph, FontFamily: 'Segoe Fluent Icons' },
                children: [],
              },
            ],
          },
          ...node.children,
        ],
      };
    });
  }
}
