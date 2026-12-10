export const visualsTemplates: Record<string, string> = {
  // Media
  AnimatedVisualPlayer: `<AnimatedVisualPlayer AutoPlay="False" />`,

  CaptureElementPreview: `<MediaPlayerElement x:Name="CameraPreview" AreTransportControlsEnabled="False" />`,

  Chart: `<!-- Supply a WinUI-compatible chart library and its data source in the host application. -->`,

  Image: `<Image Stretch="UniformToFill" Width="280" Height="160" />`,

  InkCanvas: `<!-- Use a WinUI-compatible inking surface and initialize Windows Ink in the host application. -->`,

  MapControl: `<MapControl />`,

  MediaPlayerElement: `<MediaPlayerElement AreTransportControlsEnabled="True" AutoPlay="False" />`,

  PersonPicture: `<PersonPicture DisplayName="Satya Nadella" Initials="SN" BadgeNumber="3" />`,

  Sound: `<!-- Enable Fluent Spatial Sound in App.xaml.cs -->
<!-- ElementSoundPlayer.State = ElementSoundPlayerState.On; -->
<Button Content="Play Invoke Sound" ElementSoundMode="FocusOnly" />`,

  WebView2: `<WebView2 Source="https://learn.microsoft.com/windows/apps/winui/" Height="240" />`,

  // Styles
  Acrylic: `<Border CornerRadius="8" Padding="20">
    <Border.Background>
        <AcrylicBrush TintColor="{ThemeResource SystemAccentColor}" TintOpacity="0.6" />
    </Border.Background>
    <TextBlock Text="Acrylic Surface" />
</Border>`,

  AnimatedIcon: `<AnimatedIcon>
    <AnimatedIcon.FallbackIconSource>
        <SymbolIconSource Symbol="Setting" />
    </AnimatedIcon.FallbackIconSource>
</AnimatedIcon>`,

  CompactSizing: `<ResourceDictionary.MergedDictionaries>
    <ResourceDictionary Source="ms-appx:///Microsoft.UI.Xaml/DensityStyles/Compact.xaml" />
</ResourceDictionary.MergedDictionaries>`,

  IconElement: `<StackPanel Orientation="Horizontal" Spacing="16">
    <FontIcon Glyph="&#xE713;" />
    <SymbolIcon Symbol="Favorite" />
    <PathIcon Data="M 0,6 L 6,0 L 12,6 Z" />
</StackPanel>`,

  Line: `<Line X1="0" Y1="24" X2="240" Y2="24" Stroke="{ThemeResource AccentFillColorDefaultBrush}" StrokeThickness="3" StrokeDashArray="4,2" />`,

  Shape: `<StackPanel Orientation="Horizontal" Spacing="16">
    <Rectangle Width="56" Height="56" RadiusX="8" RadiusY="8" Fill="{ThemeResource AccentFillColorDefaultBrush}" />
    <Ellipse Width="56" Height="56" Fill="#00B7C3" />
    <Polygon Points="28,0 56,56 0,56" Fill="#6B69D6" />
</StackPanel>`,

  RadialGradientBrush: `<Border Width="220" Height="110" CornerRadius="10">
    <Border.Background>
        <RadialGradientBrush Center="0.5,0.5" RadiusX="0.65" RadiusY="0.65">
            <GradientStop Color="#60CDFF" Offset="0.0" />
            <GradientStop Color="#0067C0" Offset="1.0" />
        </RadialGradientBrush>
    </Border.Background>
</Border>`,

  SystemBackdrops: `<Window.SystemBackdrop>
    <MicaBackdrop Kind="Base" />
</Window.SystemBackdrop>`,

  SystemBackdropElement: `<SystemBackdropElement>
    <SystemBackdropElement.SystemBackdrop>
        <DesktopAcrylicBackdrop />
    </SystemBackdropElement.SystemBackdrop>
</SystemBackdropElement>`,

  ThemeShadow: `<Grid>
    <Grid.Resources>
        <ThemeShadow x:Key="SharedShadow" />
    </Grid.Resources>
    <Border Shadow="{StaticResource SharedShadow}" Translation="0,0,32" CornerRadius="8" Padding="16"
            Background="{ThemeResource CardBackgroundFillColorDefaultBrush}">
        <TextBlock Text="Elevated Z=32" />
    </Border>
</Grid>`,

  // Motion
  XamlCompInterop: `// Visual interop via ElementCompositionPreview
var visual = ElementCompositionPreview.GetElementVisual(TargetCard);
visual.Scale = new Vector3(1.04f, 1.04f, 1f);`,

  Composition: `var spring = compositor.CreateSpringVector3Animation();
spring.FinalValue = new Vector3(1f);
spring.DampingRatio = 0.6f;`,

  ConnectedAnimation: `ConnectedAnimationService.GetForCurrentView()
    .PrepareToAnimate("ForwardConnectedAnimation", SourceElement);`,

  EasingFunction: `<Storyboard>
    <DoubleAnimation Storyboard.TargetProperty="X" To="180" Duration="0:0:0.45">
        <DoubleAnimation.EasingFunction>
            <CircleEase EasingMode="EaseOut" />
        </DoubleAnimation.EasingFunction>
    </DoubleAnimation>
</Storyboard>`,

  ImplicitTransition: `<Border>
    <Border.TranslationTransition>
        <Vector3Transition Duration="0:0:0.25" />
    </Border.TranslationTransition>
</Border>`,

  PageTransition: `Frame.Navigate(typeof(DetailPage), null,
    new SlideNavigationTransitionInfo { Effect = SlideNavigationTransitionEffect.FromRight });`,

  ThemeTransition: `<StackPanel.ChildrenTransitions>
    <TransitionCollection>
        <EntranceThemeTransition FromVerticalOffset="24" />
    </TransitionCollection>
</StackPanel.ChildrenTransitions>`,

  ParallaxView: `<Grid>
    <ScrollViewer x:Name="ScrollHost" Height="180">
        <TextBlock Text="Scroll content" Height="360" />
    </ScrollViewer>
    <ParallaxView Source="{Binding ElementName=ScrollHost}" VerticalShift="60" IsHitTestVisible="False">
        <Border Background="{ThemeResource AccentFillColorDefaultBrush}" Width="40" Height="40" />
    </ParallaxView>
</Grid>`,

  // Design
  Color: `<Border Background="{ThemeResource CardBackgroundFillColorDefaultBrush}"
        BorderBrush="{ThemeResource CardStrokeColorDefaultBrush}" />`,

  Geometry: `<Path Fill="{ThemeResource AccentFillColorDefaultBrush}"
      Data="M 16,4 L 28,28 L 4,28 Z" />`,

  Iconography: `<FontIcon FontFamily="Segoe Fluent Icons" Glyph="&#xE713;" FontSize="20" />`,

  Spacing: `<StackPanel Spacing="12" Padding="16">
    <!-- Fluent 4px base spacing grid -->
</StackPanel>`,

  Typography: `<StackPanel Spacing="6">
    <TextBlock Text="Display 68px" Style="{StaticResource DisplayTextBlockStyle}" />
    <TextBlock Text="TitleLarge 40px" Style="{StaticResource TitleLargeTextBlockStyle}" />
    <TextBlock Text="Title 28px" Style="{StaticResource TitleTextBlockStyle}" />
    <TextBlock Text="Subtitle 20px" Style="{StaticResource SubtitleTextBlockStyle}" />
    <TextBlock Text="Body 14px" Style="{StaticResource BodyTextBlockStyle}" />
    <TextBlock Text="Caption 12px" Style="{StaticResource CaptionTextBlockStyle}" />
</StackPanel>`,
};
