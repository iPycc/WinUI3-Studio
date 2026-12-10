export const fundamentalsTemplates: Record<string, string> = {
  // Fundamentals
  XamlResources: `<StackPanel>
    <StackPanel.Resources>
        <SolidColorBrush x:Key="BrandBrush" Color="{ThemeResource SystemAccentColor}" />
        <CornerRadius x:Key="CardRadius">8</CornerRadius>
    </StackPanel.Resources>
    <Border Background="{StaticResource BrandBrush}" CornerRadius="{StaticResource CardRadius}" Height="40" />
</StackPanel>`,

  XamlStyles: `<StackPanel>
    <StackPanel.Resources>
        <Style x:Key="PillButtonStyle" TargetType="Button">
            <Setter Property="CornerRadius" Value="16" />
            <Setter Property="Padding" Value="16,6" />
        </Style>
    </StackPanel.Resources>
    <Button Style="{StaticResource PillButtonStyle}" Content="Pill button" />
</StackPanel>`,

  Binding: `<StackPanel Spacing="8">
    <Slider x:Name="SizeSlider" Minimum="12" Maximum="36" Value="20" />
    <TextBlock Text="Live Bound Text" FontSize="{Binding Value, ElementName=SizeSlider, Mode=OneWay}" />
</StackPanel>`,

  Templates: `<Button Content="Custom Template">
    <Button.Template>
        <ControlTemplate TargetType="Button">
            <Border Background="{TemplateBinding Background}" CornerRadius="999" Padding="18,8">
                <ContentPresenter Content="{TemplateBinding Content}" ContentTemplate="{TemplateBinding ContentTemplate}" HorizontalAlignment="Center" VerticalAlignment="Center" />
            </Border>
        </ControlTemplate>
    </Button.Template>
</Button>`,

  CustomUserControls: `<UserControl
    xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
    xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
    <StackPanel Spacing="4">
        <TextBlock Text="Active Users" />
        <TextBlock Text="12,480" Style="{StaticResource TitleTextBlockStyle}" />
    </StackPanel>
</UserControl>`,

  CustomXamlConditionals: `<Grid xmlns:contract13="http://schemas.microsoft.com/winfx/2006/xaml/presentation?IsApiContractPresent(Windows.Foundation.UniversalApiContract,13)">
    <Button contract13:CornerRadius="8" Content="Conditional API" />
</Grid>`,

  ScratchPad: `<StackPanel Spacing="12" Padding="16">
    <TextBlock Text="XAML Scratch Pad" Style="{StaticResource SubtitleTextBlockStyle}" />
    <Button Content="Run Snippet" Style="{StaticResource AccentButtonStyle}" />
</StackPanel>`,

  // Accessibility
  AccessibilityColorContrast: `<!-- Target WCAG AA >= 4.5:1 for normal text -->
<TextBlock Foreground="{ThemeResource TextFillColorPrimaryBrush}" Text="High-contrast Fluent Text" />`,

  AccessibilityKeyboard: `<Button Content="Save" AccessKey="S">
    <Button.KeyboardAccelerators>
        <KeyboardAccelerator Key="S" Modifiers="Control" />
    </Button.KeyboardAccelerators>
</Button>`,

  AccessibilityScreenReader: `<Button AutomationProperties.Name="Close settings"
        AutomationProperties.HelpText="Closes the current panel">
    <FontIcon Glyph="&#xE711;" />
</Button>`,
};
