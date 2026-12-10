export const layoutTemplates: Record<string, string> = {
  // Layout
  Border: `<Border Background="{ThemeResource CardBackgroundFillColorDefaultBrush}"
        BorderBrush="{ThemeResource CardStrokeColorDefaultBrush}"
        BorderThickness="1"
        CornerRadius="8"
        Padding="16">
    <TextBlock Text="Card Content" />
</Border>`,

  Canvas: `<Canvas Width="320" Height="160" Background="{ThemeResource LayerFillColorDefaultBrush}">
    <Rectangle Canvas.Left="24" Canvas.Top="24" Width="80" Height="56" Fill="{ThemeResource AccentFillColorDefaultBrush}" RadiusX="6" RadiusY="6" />
    <Ellipse Canvas.Left="130" Canvas.Top="44" Width="64" Height="64" Fill="#00B7C3" />
</Canvas>`,

  Expander: `<Expander Header="Advanced Graphics" IsExpanded="True" HorizontalAlignment="Stretch">
    <StackPanel Spacing="8">
        <ToggleSwitch Header="Hardware Acceleration" IsOn="True" />
        <CheckBox Content="Enable Mica Backdrop" IsChecked="True" />
    </StackPanel>
</Expander>`,

  Grid: `<Grid ColumnSpacing="10" RowSpacing="10">
    <Grid.ColumnDefinitions>
        <ColumnDefinition Width="*" />
        <ColumnDefinition Width="*" />
    </Grid.ColumnDefinitions>
    <Grid.RowDefinitions>
        <RowDefinition Height="Auto" />
        <RowDefinition Height="Auto" />
    </Grid.RowDefinitions>
    <Border Grid.Row="0" Grid.Column="0" Padding="12" CornerRadius="6" Background="{ThemeResource CardBackgroundFillColorDefaultBrush}" />
    <Border Grid.Row="0" Grid.Column="1" Padding="12" CornerRadius="6" Background="{ThemeResource CardBackgroundFillColorDefaultBrush}" />
    <Border Grid.Row="1" Grid.ColumnSpan="2" Padding="12" CornerRadius="6" Background="{ThemeResource CardBackgroundFillColorDefaultBrush}" />
</Grid>`,

  LayoutPanel: `<controls:WrapPanel HorizontalSpacing="8" VerticalSpacing="8">
    <Button Content="Item 1" />
    <Button Content="Item 2" />
    <Button Content="Item 3" />
</controls:WrapPanel>`,

  RelativePanel: `<RelativePanel BorderBrush="{ThemeResource CardStrokeColorDefaultBrush}" BorderThickness="1" Padding="12">
    <Border x:Name="Hero" Width="72" Height="72" Background="{ThemeResource AccentFillColorDefaultBrush}" CornerRadius="6" />
    <TextBlock RelativePanel.RightOf="Hero" Margin="12,0,0,0" Text="Aligned right of Hero" />
</RelativePanel>`,

  SplitView: `<SplitView IsPaneOpen="True" DisplayMode="Inline" OpenPaneLength="180">
    <SplitView.Pane>
        <StackPanel Padding="12" Spacing="8">
            <TextBlock Text="Pane Menu" FontWeight="SemiBold" />
            <Button Content="Overview" HorizontalAlignment="Stretch" />
        </StackPanel>
    </SplitView.Pane>
    <Grid Padding="16"><TextBlock Text="Main Content" /></Grid>
</SplitView>`,

  StackPanel: `<StackPanel Orientation="Horizontal" Spacing="10">
    <Button Content="First" />
    <Button Content="Second" />
    <Button Content="Third" Style="{StaticResource AccentButtonStyle}" />
</StackPanel>`,

  VariableSizedWrapGrid: `<VariableSizedWrapGrid MaximumRowsOrColumns="3" ItemHeight="64" ItemWidth="84">
    <Border VariableSizedWrapGrid.ColumnSpan="2" Background="{ThemeResource AccentFillColorDefaultBrush}" CornerRadius="6" Margin="4" />
    <Border Background="{ThemeResource CardBackgroundFillColorDefaultBrush}" CornerRadius="6" Margin="4" />
</VariableSizedWrapGrid>`,

  WrapPanel: `<controls:WrapPanel HorizontalSpacing="8" VerticalSpacing="8">
    <Button Content="Tag 1" />
    <Button Content="Tag 2" />
    <Button Content="Tag 3" />
</controls:WrapPanel>`,

  Viewbox: `<Viewbox MaxWidth="200" Stretch="Uniform">
    <TextBlock Text="Scalable Vector Text" FontSize="28" FontWeight="SemiBold" />
</Viewbox>`,

  // Collections
  FlipView: `<FlipView MaxWidth="420" Height="220">
    <TextBlock Text="Slide 1" Style="{StaticResource TitleTextBlockStyle}" />
    <TextBlock Text="Slide 2" Style="{StaticResource TitleTextBlockStyle}" />
</FlipView>`,

  GridView: `<GridView SelectionMode="Single">
    <GridView.ItemTemplate>
        <DataTemplate>
            <Border Width="110" Height="90" CornerRadius="6" Padding="10"
                    Background="{ThemeResource CardBackgroundFillColorDefaultBrush}">
                <TextBlock Text="{Binding Title}" />
            </Border>
        </DataTemplate>
    </GridView.ItemTemplate>
</GridView>`,

  ItemsRepeater: `<ScrollViewer>
    <ItemsRepeater ItemsSource="{Binding Items}">
        <ItemsRepeater.Layout>
            <UniformGridLayout MinItemWidth="120" MinRowSpacing="8" MinColumnSpacing="8" />
        </ItemsRepeater.Layout>
    </ItemsRepeater>
</ScrollViewer>`,

  ItemsView: `<ItemsView SelectionMode="Single" ItemsSource="{Binding Items}">
    <ItemsView.Layout>
        <LinedFlowLayout ItemsStretch="Fill" LineHeight="120" />
    </ItemsView.Layout>
</ItemsView>`,

  ListView: `<ListView SelectionMode="Single" Width="320">
    <ListViewItem Content="Fluent Design System" />
    <ListViewItem Content="Windows App SDK" />
    <ListViewItem Content="Segoe UI Variable" />
</ListView>`,

  PullToRefresh: `<RefreshContainer>
    <ListView ItemsSource="{Binding FeedItems}" />
</RefreshContainer>`,

  TableView: `<ListView SelectionMode="Single">
    <Grid Padding="8" ColumnSpacing="16">
        <Grid.ColumnDefinitions>
            <ColumnDefinition Width="*" />
            <ColumnDefinition Width="Auto" />
        </Grid.ColumnDefinitions>
        <TextBlock Text="MainWindow.xaml" />
        <TextBlock Grid.Column="1" Text="Ready" />
    </Grid>
</ListView>`,

  TreeView: `<TreeView SelectionMode="Single">
    <TreeView.RootNodes>
        <TreeViewNode Content="WinUIApp" IsExpanded="True">
            <TreeViewNode.Children>
                <TreeViewNode Content="MainWindow.xaml" />
                <TreeViewNode Content="App.xaml" />
            </TreeViewNode.Children>
        </TreeViewNode>
    </TreeView.RootNodes>
</TreeView>`,
};
