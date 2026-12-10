import React from 'react';
import { AcrylicDemo } from './AcrylicDemo';
import { AnimatedIconDemo } from './AnimatedIconDemo';
import { AnimatedVisualPlayerDemo } from './AnimatedVisualPlayerDemo';
import { AppNotificationDemo } from './AppNotificationDemo';
import { BadgeNotificationDemo } from './BadgeNotificationDemo';
import { CaptureElementDemo } from './CaptureElementDemo';
import { ChartDemo } from './ChartDemo';
import { ClipboardDemo } from './ClipboardDemo';
import { ColorTokensDemo } from './ColorTokensDemo';
import { CompactSizingDemo } from './CompactSizingDemo';
import { ContrastDemo } from './ContrastDemo';
import { FundamentalsDemo } from './FundamentalsDemo';
import { GeometryDemo } from './GeometryDemo';
import { IconElementDemo } from './IconElementDemo';
import { IconographyDemo } from './IconographyDemo';
import { ImageDemo } from './ImageDemo';
import { InkCanvasDemo } from './InkCanvasDemo';
import { JumpListDemo } from './JumpListDemo';
import { KeyboardAccelDemo } from './KeyboardAccelDemo';
import { LineDemo } from './LineDemo';
import { MapControlDemo } from './MapControlDemo';
import { MediaPlayerDemo } from './MediaPlayerDemo';
import { MotionDemo } from './MotionDemo';
import { NativeSurfaceBadge } from './NativeSurfaceBadge';
import { PersonPictureDemo } from './PersonPictureDemo';
import { RadialGradientDemo } from './RadialGradientDemo';
import { ShapeDemo } from './ShapeDemo';
import { SoundDemo } from './SoundDemo';
import { SpacingDemo } from './SpacingDemo';
import { StoragePickerDemo } from './StoragePickerDemo';
import { SystemBackdropsDemo } from './SystemBackdropsDemo';
import { ThemeShadowDemo } from './ThemeShadowDemo';
import { TitleBarWindowDemo } from './TitleBarWindowDemo';
import { TypographyDemo } from './TypographyDemo';
import { WebView2Demo } from './WebView2Demo';

export const renderSystemMediaDesignPreview = (id: string): React.ReactNode | null => {
  switch (id) {
    // Media
    case 'AnimatedVisualPlayer':
      return <AnimatedVisualPlayerDemo />;
    case 'CaptureElementPreview':
      return <CaptureElementDemo />;
    case 'Chart':
      return <ChartDemo />;
    case 'Image':
      return <ImageDemo />;
    case 'InkCanvas':
      return <InkCanvasDemo />;
    case 'MapControl':
      return <MapControlDemo />;
    case 'MediaPlayerElement':
      return <MediaPlayerDemo />;
    case 'PersonPicture':
      return <PersonPictureDemo />;
    case 'Sound':
      return <SoundDemo />;
    case 'WebView2':
      return <WebView2Demo />;
    // Styles
    case 'Acrylic':
      return <AcrylicDemo />;
    case 'AnimatedIcon':
      return <AnimatedIconDemo />;
    case 'CompactSizing':
      return <CompactSizingDemo />;
    case 'IconElement':
      return <IconElementDemo />;
    case 'Line':
      return <LineDemo />;
    case 'Shape':
      return <ShapeDemo />;
    case 'RadialGradientBrush':
      return <RadialGradientDemo />;
    case 'SystemBackdrops':
    case 'SystemBackdropElement':
      return <SystemBackdropsDemo />;
    case 'ThemeShadow':
      return <ThemeShadowDemo />;
    // Motion
    case 'XamlCompInterop':
    case 'Composition':
    case 'ConnectedAnimation':
    case 'EasingFunction':
    case 'ImplicitTransition':
    case 'PageTransition':
    case 'ThemeTransition':
    case 'ParallaxView':
      return <MotionDemo id={id} />;
    // Windowing
    case 'AppWindow':
    case 'AppWindowTitleBar':
    case 'TitleBar':
    case 'Windowing':
      return <TitleBarWindowDemo />;
    // Design
    case 'Color':
      return <ColorTokensDemo />;
    case 'Geometry':
      return <GeometryDemo />;
    case 'Iconography':
      return <IconographyDemo />;
    case 'Spacing':
      return <SpacingDemo />;
    case 'Typography':
      return <TypographyDemo />;
    // Fundamentals
    case 'XamlResources':
    case 'XamlStyles':
    case 'Binding':
    case 'Templates':
    case 'CustomUserControls':
    case 'CustomXamlConditionals':
    case 'ScratchPad':
      return <FundamentalsDemo id={id} />;
    // System
    case 'Clipboard':
      return <ClipboardDemo />;
    case 'ContentIsland':
      return <NativeSurfaceBadge title="ContentIsland" subtitle="WinRT Composition Interop Host" glyph={'\uE770'} />;
    case 'StoragePickers':
      return <StoragePickerDemo />;
    // Shell
    case 'AppNotification':
      return <AppNotificationDemo />;
    case 'BadgeNotificationManager':
      return <BadgeNotificationDemo />;
    case 'JumpList':
      return <JumpListDemo />;
    // Accessibility
    case 'AccessibilityColorContrast':
      return <ContrastDemo />;
    case 'AccessibilityKeyboard':
      return <KeyboardAccelDemo />;
    case 'AccessibilityScreenReader':
      return (
        <NativeSurfaceBadge
          title="UIA AutomationProperties"
          subtitle="Narrator / Screen Reader Tree"
          glyph={'\uE776'}
        />
      );
    default:
      return null;
  }
};
