export const feedbackTemplates: Record<string, string> = {
  // StatusAndInfo
  InfoBadge: `<StackPanel Orientation="Horizontal" Spacing="16">
    <InfoBadge Value="12" />
    <InfoBadge Style="{StaticResource SuccessIconInfoBadgeStyle}" />
    <InfoBadge Style="{StaticResource CriticalValueInfoBadgeStyle}" Value="3" />
</StackPanel>`,

  InfoBar: `<InfoBar IsOpen="True"
         Severity="Informational"
         Title="Update Available"
         Message="A Windows App SDK update is ready to install.">
    <InfoBar.ActionButton>
        <Button Content="Update" />
    </InfoBar.ActionButton>
</InfoBar>`,

  ProgressBar: `<StackPanel Spacing="12" Width="280">
    <ProgressBar Value="68" Maximum="100" />
    <ProgressBar IsIndeterminate="True" />
</StackPanel>`,

  ProgressRing: `<StackPanel Orientation="Horizontal" Spacing="20">
    <ProgressRing IsActive="True" />
    <ProgressRing IsIndeterminate="False" Value="72" />
</StackPanel>`,

  ToolTip: `<Button Content="Hover for ToolTip">
    <ToolTipService.ToolTip>
        <ToolTip Content="Save changes (Ctrl+S)" Placement="Top" />
    </ToolTipService.ToolTip>
</Button>`,

  // DialogsAndFlyouts
  ContentDialog: `<ContentDialog Title="Save changes?"
               PrimaryButtonText="Save"
               SecondaryButtonText="Don't Save"
               CloseButtonText="Cancel"
               DefaultButton="Primary">
    <TextBlock Text="Unsaved changes will be lost if you close." />
</ContentDialog>`,

  Flyout: `<Button Content="Delete File">
    <Button.Flyout>
        <Flyout Placement="Bottom">
            <StackPanel Spacing="12">
                <TextBlock Text="Permanently delete this item?" />
                <Button Content="Confirm Delete" Style="{StaticResource AccentButtonStyle}" />
            </StackPanel>
        </Flyout>
    </Button.Flyout>
</Button>`,

  Popup: `<Popup IsOpen="True" IsLightDismissEnabled="True">
    <Border Background="{ThemeResource AcrylicBackgroundFillColorDefaultBrush}"
            BorderBrush="{ThemeResource SurfaceStrokeColorFlyoutBrush}"
            BorderThickness="1" CornerRadius="8" Padding="16">
        <TextBlock Text="Lightweight Popup Surface" />
    </Border>
</Popup>`,

  TeachingTip: `<TeachingTip x:Name="ToggleThemeTip"
             Title="Fluent Accent Sync"
             Subtitle="Matches your Windows 11 personalization accent automatically."
             ActionButtonContent="Got it"
             CloseButtonContent="Dismiss"
             IsOpen="True" />`,
};
