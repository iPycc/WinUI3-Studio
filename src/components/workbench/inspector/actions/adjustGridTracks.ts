import type { XamlNode } from '../../../../utils/xamlEngine';
import { nextNodeId } from '../../../../utils/xamlEngine';
import { gridTracks } from '../../../../utils/xamlLayout';

interface AdjustGridTracksContext {
  selectedNode: XamlNode | null;
  onUpdateNode: (id: string, update: (node: XamlNode) => XamlNode) => void;
}

export function adjustGridTracks(
  context: AdjustGridTracksContext,
  axis: 'Row' | 'Column',
  delta: 1 | -1,
  defaultUnit: string
) {
  const { selectedNode, onUpdateNode } = context;

  if (!selectedNode) return;
  onUpdateNode(selectedNode.id, (node) => {
    const attr = `${axis}Definitions`;
    const propertyTag = `Grid.${attr}`;
    const definitionTag = `${axis}Definition`;
    const dimension = axis === 'Row' ? 'Height' : 'Width';
    const definition = (size: string): XamlNode => ({
      id: nextNodeId(),
      tag: definitionTag,
      attrs: { [dimension]: size },
      children: [],
    });
    const current = node.children.find((child) => child.tag === propertyTag);
    const definitions = current?.children.length ? [...current.children] : gridTracks(node, axis).map(definition);
    if (delta > 0) definitions.push(definition(defaultUnit));
    else if (definitions.length > 1) definitions.pop();
    else return node;
    const property = { ...(current ?? { id: nextNodeId(), tag: propertyTag, attrs: {} }), children: definitions };
    const attrs = { ...node.attrs };
    delete attrs[attr];
    const children = current
      ? node.children.map((child) => (child === current ? property : child))
      : [property, ...node.children];
    return { ...node, attrs, children };
  });
}
