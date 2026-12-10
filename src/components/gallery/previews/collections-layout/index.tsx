import React from 'react';
import { CalendarDatePickerDemo } from './CalendarDatePickerDemo';
import { CalendarViewDemo } from './CalendarViewDemo';
import { DatePickerDemo } from './DatePickerDemo';
import { FlipViewDemo } from './FlipViewDemo';
import { GridViewDemo } from './GridViewDemo';
import { ItemsRepeaterDemo } from './ItemsRepeaterDemo';
import { ItemsViewDemo } from './ItemsViewDemo';
import { ListViewDemo } from './ListViewDemo';
import { PullToRefreshDemo } from './PullToRefreshDemo';
import { TableViewDemo } from './TableViewDemo';
import { TimePickerDemo } from './TimePickerDemo';
import { TreeViewDemo } from './TreeViewDemo';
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
default:
      return null;
}
};
