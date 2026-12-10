export const navigationTemplates: Record<string, string> = {
  // Navigation
  BreadcrumbBar: `<BreadcrumbBar x:Name="BreadcrumbBar1"
               ItemsSource="{Binding Folders}" />`,

  NavigationView: `<NavigationView PaneDisplayMode="Left" IsBackButtonVisible="Collapsed">
    <NavigationView.MenuItems>
        <NavigationViewItem Content="Home" Icon="Home" IsSelected="True" />
        <NavigationViewItem Content="Design" Icon="Edit" />
        <NavigationViewItem Content="Settings" Icon="Setting" />
    </NavigationView.MenuItems>
    <Frame x:Name="ContentFrame" />
</NavigationView>`,

  Pivot: `<Pivot Title="Inbox">
    <PivotItem Header="All"><TextBlock Text="All messages" /></PivotItem>
    <PivotItem Header="Unread"><TextBlock Text="Unread messages" /></PivotItem>
    <PivotItem Header="Flagged"><TextBlock Text="Flagged items" /></PivotItem>
</Pivot>`,

  SelectorBar: `<SelectorBar x:Name="SelectorBar1">
    <SelectorBarItem Text="Recent" Icon="Clock" IsSelected="True" />
    <SelectorBarItem Text="Shared" Icon="People" />
    <SelectorBarItem Text="Favorites" Icon="OutlineStar" />
</SelectorBar>`,

  TabView: `<TabView>
    <TabViewItem Header="MainWindow.xaml">
        <TabViewItem.IconSource>
            <SymbolIconSource Symbol="Document" />
        </TabViewItem.IconSource>
    </TabViewItem>
</TabView>`,

  // MenusAndToolbars
  AppBarButton: `<StackPanel Orientation="Horizontal" Spacing="4">
    <AppBarButton Icon="Like" Label="Like" />
    <AppBarButton Icon="Share" Label="Share" />
    <AppBarButton Icon="Save" Label="Save" />
</StackPanel>`,

  AppBarSeparator: `<StackPanel Orientation="Horizontal">
    <AppBarButton Icon="Cut" Label="Cut" />
    <AppBarSeparator />
    <AppBarButton Icon="Paste" Label="Paste" />
</StackPanel>`,

  AppBarToggleButton: `<AppBarToggleButton Icon="Shuffle" Label="Shuffle" IsChecked="True" />`,

  CommandBar: `<CommandBar DefaultLabelPosition="Right">
    <AppBarButton Icon="Add" Label="New" />
    <AppBarButton Icon="Edit" Label="Edit" />
    <AppBarSeparator />
    <AppBarButton Icon="Share" Label="Share" />
    <CommandBar.SecondaryCommands>
        <AppBarButton Icon="Setting" Label="Settings" />
    </CommandBar.SecondaryCommands>
</CommandBar>`,

  CommandBarFlyout: `<Button Content="Actions">
    <Button.Flyout>
        <CommandBarFlyout Placement="Top">
            <CommandBarFlyout.PrimaryCommands>
                <AppBarButton Icon="Share" Label="Share" />
                <AppBarButton Icon="Save" Label="Save" />
            </CommandBarFlyout.PrimaryCommands>
        </CommandBarFlyout>
    </Button.Flyout>
</Button>`,

  MenuBar: `<MenuBar>
    <MenuBarItem Title="File">
        <MenuFlyoutItem Text="New" />
        <MenuFlyoutItem Text="Open..." />
        <MenuFlyoutSeparator />
        <MenuFlyoutItem Text="Exit" />
    </MenuBarItem>
    <MenuBarItem Title="Edit">
        <MenuFlyoutItem Text="Undo" />
        <MenuFlyoutItem Text="Redo" />
    </MenuBarItem>
</MenuBar>`,

  MenuFlyout: `<Button Content="Options">
    <Button.Flyout>
        <MenuFlyout>
            <MenuFlyoutItem Text="Rename" Icon="Rename" />
            <MenuFlyoutItem Text="Duplicate" Icon="Copy" />
            <MenuFlyoutSeparator />
            <MenuFlyoutItem Text="Delete" Icon="Delete" />
        </MenuFlyout>
    </Button.Flyout>
</Button>`,

  SwipeControl: `<SwipeControl>
    <SwipeControl.RightItems>
        <SwipeItems Mode="Execute">
            <SwipeItem Text="Delete" Background="#C42B1C" Foreground="White" />
        </SwipeItems>
    </SwipeControl.RightItems>
    <Border Padding="16" Background="{ThemeResource CardBackgroundFillColorDefaultBrush}">
        <TextBlock Text="Swipe left or click action" />
    </Border>
</SwipeControl>`,

  StandardUICommand: `<Button Content="Delete">
    <Button.Command>
        <StandardUICommand Kind="Delete" />
    </Button.Command>
</Button>`,

  XamlUICommand: `<Button Content="Sync">
    <Button.Command>
        <XamlUICommand Label="Sync" Description="Sync workspace">
            <XamlUICommand.IconSource>
                <SymbolIconSource Symbol="Sync" />
            </XamlUICommand.IconSource>
        </XamlUICommand>
    </Button.Command>
</Button>`,

  // Scrolling
  AnnotatedScrollBar: `<Grid>
    <Grid.ColumnDefinitions>
        <ColumnDefinition Width="*" />
        <ColumnDefinition Width="Auto" />
    </Grid.ColumnDefinitions>
    <ScrollView x:Name="MainScrollView" />
    <AnnotatedScrollBar Grid.Column="1" />
</Grid>`,

  PipsPager: `<PipsPager NumberOfPages="5" SelectedPageIndex="0" PreviousButtonVisibility="Visible" NextButtonVisibility="Visible" />`,

  PagerControl: `<PipsPager NumberOfPages="10" PreviousButtonVisibility="Visible" NextButtonVisibility="Visible" />`,

  ScrollView: `<ScrollView Height="180" HorizontalScrollMode="Disabled" VerticalScrollBarVisibility="Auto">
    <StackPanel Spacing="8" Padding="12" />
</ScrollView>`,

  ScrollViewer: `<ScrollViewer Height="180" ZoomMode="Enabled" MinZoomFactor="0.5" MaxZoomFactor="2.0">
    <Border Width="260" Height="180" Background="{ThemeResource AccentFillColorDefaultBrush}" />
</ScrollViewer>`,

  SemanticZoom: `<SemanticZoom>
    <SemanticZoom.ZoomedInView>
        <ListView ItemsSource="{Binding GroupedItems}" />
    </SemanticZoom.ZoomedInView>
    <SemanticZoom.ZoomedOutView>
        <GridView ItemsSource="{Binding GroupHeaders}" />
    </SemanticZoom.ZoomedOutView>
</SemanticZoom>`,
};
