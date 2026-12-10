import React from 'react';
import { AnimatedIconDemo } from './AnimatedIconDemo';
import { AnimatedVisualPlayerDemo } from './AnimatedVisualPlayerDemo';
import { CaptureElementDemo } from './CaptureElementDemo';
import { ChartDemo } from './ChartDemo';
import { ColorTokensDemo } from './ColorTokensDemo';
import { GeometryDemo } from './GeometryDemo';
import { IconElementDemo } from './IconElementDemo';
import { IconographyDemo } from './IconographyDemo';
import { ImageDemo } from './ImageDemo';
import { InkCanvasDemo } from './InkCanvasDemo';
import { LineDemo } from './LineDemo';
import { MapControlDemo } from './MapControlDemo';
import { MediaPlayerDemo } from './MediaPlayerDemo';
import { PersonPictureDemo } from './PersonPictureDemo';
import { RadialGradientDemo } from './RadialGradientDemo';
import { ShapeDemo } from './ShapeDemo';
import { SoundDemo } from './SoundDemo';
import { SpacingDemo } from './SpacingDemo';
import { TypographyDemo } from './TypographyDemo';
import { WebView2Demo } from './WebView2Demo';
export const renderSystemMediaDesignPreview = (id: string): React.ReactNode | null => {
switch (id) {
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
case 'AnimatedIcon':
      return <AnimatedIconDemo />;
case 'IconElement':
      return <IconElementDemo />;
case 'Line':
      return <LineDemo />;
case 'Shape':
      return <ShapeDemo />;
case 'RadialGradientBrush':
      return <RadialGradientDemo />;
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
default:
      return null;
}
};
