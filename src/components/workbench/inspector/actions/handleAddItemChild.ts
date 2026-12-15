import type { XamlNode } from '../../../../utils/xamlEngine';
import { nextNodeId } from '../../../../utils/xamlEngine';

interface HandleAddItemChildContext {
  onAddChildToNode: (parentId: string, child: XamlNode) => void;
}

export function handleAddItemChild(context: HandleAddItemChildContext, node: XamlNode) {
  const { onAddChildToNode } = context;

  if (node.tag === 'NavigationView') {
    const menuGroup = node.children.find((c) => c.tag === 'NavigationView.MenuItems');
    const targetId = menuGroup ? menuGroup.id : node.id;
    const newKey = `page_${Date.now().toString(36).slice(-4)}`;
    const item: XamlNode = { id: nextNodeId(), tag: 'NavigationViewItem',
      attrs: { Content: '新页面', Icon: 'Document', Tag: newKey }, children: [] };
    onAddChildToNode(targetId, menuGroup ? item : {
      id: nextNodeId(), tag: 'NavigationView.MenuItems', attrs: {}, children: [item],
    });
  } else if (node.tag === 'TabView') {
    onAddChildToNode(node.id, {
      id: nextNodeId(),
      tag: 'TabViewItem',
      attrs: { Header: `新标签 ${node.children.length + 1}` },
      children: [],
    });
  } else if (node.tag === 'ComboBox') {
    onAddChildToNode(node.id, {
      id: nextNodeId(),
      tag: 'x:String',
      attrs: {},
      text: `选项 ${node.children.length + 1}`,
      children: [],
    });
  } else if (node.tag === 'ListView') {
    onAddChildToNode(node.id, {
      id: nextNodeId(),
      tag: 'ListViewItem',
      attrs: { Content: `列表项 ${node.children.length + 1}` },
      children: [],
    });
  } else if (node.tag === 'RadioButtons') {
    onAddChildToNode(node.id, {
      id: nextNodeId(),
      tag: 'RadioButton',
      attrs: { Content: `单选项 ${node.children.length + 1}` },
      children: [],
    });
  } else if (node.tag === 'SelectorBar') {
    onAddChildToNode(node.id, {
      id: nextNodeId(),
      tag: 'SelectorBarItem',
      attrs: { Text: `分页 ${node.children.length + 1}`, Icon: 'Document' },
      children: [],
    });
  } else if (node.tag === 'CommandBar') {
    onAddChildToNode(node.id, {
      id: nextNodeId(),
      tag: 'AppBarButton',
      attrs: { Icon: 'Add', Label: '操作' },
      children: [],
    });
  } else if (node.tag === 'Pivot') {
    onAddChildToNode(node.id, {
      id: nextNodeId(),
      tag: 'PivotItem',
      attrs: { Header: `标签 ${node.children.length + 1}` },
      children: [],
    });
  }
}
