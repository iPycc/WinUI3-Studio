import React from 'react';
import { AnnotatedScrollBarDemo } from './AnnotatedScrollBarDemo';
import { AppBarButtonDemo } from './AppBarButtonDemo';
import { AppBarSeparatorDemo } from './AppBarSeparatorDemo';
import { AppBarToggleButtonDemo } from './AppBarToggleButtonDemo';
import { BorderDemo } from './BorderDemo';
import { CalendarDatePickerDemo } from './CalendarDatePickerDemo';
import { CalendarViewDemo } from './CalendarViewDemo';
import { CanvasDemo } from './CanvasDemo';
import { CommandBarDemo } from './CommandBarDemo';
import { CommandBarFlyoutDemo } from './CommandBarFlyoutDemo';
import { DatePickerDemo } from './DatePickerDemo';
import { ExpanderDemo } from './ExpanderDemo';
import { FlipViewDemo } from './FlipViewDemo';
import { GridDemo } from './GridDemo';
import { GridViewDemo } from './GridViewDemo';
import { ItemsRepeaterDemo } from './ItemsRepeaterDemo';
import { ItemsViewDemo } from './ItemsViewDemo';
import { LayoutPanelDemo } from './LayoutPanelDemo';
import { ListViewDemo } from './ListViewDemo';
import { MenuBarDemo } from './MenuBarDemo';
import { MenuFlyoutDemo } from './MenuFlyoutDemo';
import { PagerControlDemo } from './PagerControlDemo';
import { PipsPagerDemo } from './PipsPagerDemo';
import { PullToRefreshDemo } from './PullToRefreshDemo';
import { RelativePanelDemo } from './RelativePanelDemo';
import { ScrollViewDemo } from './ScrollViewDemo';
import { ScrollViewerDemo } from './ScrollViewerDemo';
import { SemanticZoomDemo } from './SemanticZoomDemo';
import { SplitViewDemo } from './SplitViewDemo';
import { StackPanelDemo } from './StackPanelDemo';
import { StandardUICommandDemo } from './StandardUICommandDemo';
import { SwipeControlDemo } from './SwipeControlDemo';
import { TableViewDemo } from './TableViewDemo';
import { TimePickerDemo } from './TimePickerDemo';
import { TreeViewDemo } from './TreeViewDemo';
import { VariableSizedWrapGridDemo } from './VariableSizedWrapGridDemo';
import { ViewboxDemo } from './ViewboxDemo';
import { WrapPanelDemo } from './WrapPanelDemo';
import { XamlUICommandDemo } from './XamlUICommandDemo';

export const renderCollectionsLayoutPreview = (id: string): React.ReactNode | null => {
  switch (id) {
    // Collections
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
    // Date & Time
    case 'CalendarDatePicker':
      return <CalendarDatePickerDemo />;
    case 'CalendarView':
      return <CalendarViewDemo />;
    case 'DatePicker':
      return <DatePickerDemo />;
    case 'TimePicker':
      return <TimePickerDemo />;
    // Layout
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
    // Menus & Toolbars
    case 'AppBarButton':
      return <AppBarButtonDemo />;
    case 'AppBarSeparator':
      return <AppBarSeparatorDemo />;
    case 'AppBarToggleButton':
      return <AppBarToggleButtonDemo />;
    case 'CommandBar':
      return <CommandBarDemo />;
    case 'CommandBarFlyout':
      return <CommandBarFlyoutDemo />;
    case 'MenuBar':
      return <MenuBarDemo />;
    case 'MenuFlyout':
      return <MenuFlyoutDemo />;
    case 'SwipeControl':
      return <SwipeControlDemo />;
    case 'StandardUICommand':
      return <StandardUICommandDemo />;
    case 'XamlUICommand':
      return <XamlUICommandDemo />;
    // Scrolling
    case 'AnnotatedScrollBar':
      return <AnnotatedScrollBarDemo />;
    case 'PipsPager':
      return <PipsPagerDemo />;
    case 'PagerControl':
      return <PagerControlDemo />;
    case 'ScrollView':
      return <ScrollViewDemo />;
    case 'ScrollViewer':
      return <ScrollViewerDemo />;
    case 'SemanticZoom':
      return <SemanticZoomDemo />;
    default:
      return null;
  }
};
