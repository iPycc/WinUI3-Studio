import React from 'react';
import { BorderDemo } from './BorderDemo';
import { CalendarDatePickerDemo } from './CalendarDatePickerDemo';
import { CalendarViewDemo } from './CalendarViewDemo';
import { CanvasDemo } from './CanvasDemo';
import { DatePickerDemo } from './DatePickerDemo';
import { ExpanderDemo } from './ExpanderDemo';
import { FlipViewDemo } from './FlipViewDemo';
import { GridDemo } from './GridDemo';
import { GridViewDemo } from './GridViewDemo';
import { ItemsRepeaterDemo } from './ItemsRepeaterDemo';
import { ItemsViewDemo } from './ItemsViewDemo';
import { LayoutPanelDemo } from './LayoutPanelDemo';
import { ListViewDemo } from './ListViewDemo';
import { PullToRefreshDemo } from './PullToRefreshDemo';
import { RelativePanelDemo } from './RelativePanelDemo';
import { SplitViewDemo } from './SplitViewDemo';
import { StackPanelDemo } from './StackPanelDemo';
import { TableViewDemo } from './TableViewDemo';
import { TimePickerDemo } from './TimePickerDemo';
import { TreeViewDemo } from './TreeViewDemo';
import { VariableSizedWrapGridDemo } from './VariableSizedWrapGridDemo';
import { ViewboxDemo } from './ViewboxDemo';
import { WrapPanelDemo } from './WrapPanelDemo';
export const renderCollectionsLayoutPreview = (id: string): React.ReactNode | null => {
switch (id) {
case 'FlipView':
      return <FlipViewDemo />;
case 'GridView':
      return <GridViewDemo />;
case 'ItemsRepeater':
      return <ItemsRepeaterDemo />;
case 'ItemsView':
      return <ItemsViewDemo />;
case 'ListView':
      return <ListViewDemo />;
case 'PullToRefresh':
      return <PullToRefreshDemo />;
case 'TableView':
      return <TableViewDemo />;
case 'TreeView':
      return <TreeViewDemo />;
case 'CalendarDatePicker':
      return <CalendarDatePickerDemo />;
case 'CalendarView':
      return <CalendarViewDemo />;
case 'DatePicker':
      return <DatePickerDemo />;
case 'TimePicker':
      return <TimePickerDemo />;
case 'Border':
      return <BorderDemo />;
case 'Canvas':
      return <CanvasDemo />;
case 'Expander':
      return <ExpanderDemo />;
case 'Grid':
      return <GridDemo />;
case 'LayoutPanel':
      return <LayoutPanelDemo />;
case 'RelativePanel':
      return <RelativePanelDemo />;
case 'SplitView':
      return <SplitViewDemo />;
case 'StackPanel':
      return <StackPanelDemo />;
case 'VariableSizedWrapGrid':
      return <VariableSizedWrapGridDemo />;
case 'WrapPanel':
      return <WrapPanelDemo />;
case 'Viewbox':
      return <ViewboxDemo />;
default:
      return null;
}
};
