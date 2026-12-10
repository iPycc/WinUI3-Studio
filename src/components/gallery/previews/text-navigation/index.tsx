import React from 'react';
import { AutoSuggestBoxDemo } from './AutoSuggestBoxDemo';
import { BreadcrumbBarDemo } from './BreadcrumbBarDemo';
import { ContentDialogDemo } from './ContentDialogDemo';
import { FlyoutDemo } from './FlyoutDemo';
import { InfoBadgeDemo } from './InfoBadgeDemo';
import { InfoBarDemo } from './InfoBarDemo';
import { NavigationViewDemo } from './NavigationViewDemo';
import { NumberBoxDemo } from './NumberBoxDemo';
import { PasswordBoxDemo } from './PasswordBoxDemo';
import { PivotDemo } from './PivotDemo';
import { PopupDemo } from './PopupDemo';
import { ProgressBarDemo } from './ProgressBarDemo';
import { ProgressRingDemo } from './ProgressRingDemo';
import { RichEditBoxDemo } from './RichEditBoxDemo';
import { RichTextBlockDemo } from './RichTextBlockDemo';
import { SelectorBarDemo } from './SelectorBarDemo';
import { TabViewDemo } from './TabViewDemo';
import { TeachingTipDemo } from './TeachingTipDemo';
import { TextBlockDemo } from './TextBlockDemo';
import { TextBoxDemo } from './TextBoxDemo';
import { ToolTipDemo } from './ToolTipDemo';

export const renderTextNavStatusDialogPreview = (id: string): React.ReactNode | null => {
  switch (id) {
    // Text
    case 'AutoSuggestBox':
      return <AutoSuggestBoxDemo />;
    case 'NumberBox':
      return <NumberBoxDemo />;
    case 'PasswordBox':
      return <PasswordBoxDemo />;
    case 'RichEditBox':
      return <RichEditBoxDemo />;
    case 'RichTextBlock':
      return <RichTextBlockDemo />;
    case 'TextBlock':
      return <TextBlockDemo />;
    case 'TextBox':
      return <TextBoxDemo />;
    // Navigation
    case 'BreadcrumbBar':
      return <BreadcrumbBarDemo />;
    case 'NavigationView':
      return <NavigationViewDemo />;
    case 'Pivot':
      return <PivotDemo />;
    case 'SelectorBar':
      return <SelectorBarDemo />;
    case 'TabView':
      return <TabViewDemo />;
    // StatusAndInfo
    case 'InfoBadge':
      return <InfoBadgeDemo />;
    case 'InfoBar':
      return <InfoBarDemo />;
    case 'ProgressBar':
      return <ProgressBarDemo />;
    case 'ProgressRing':
      return <ProgressRingDemo />;
    case 'ToolTip':
      return <ToolTipDemo />;
    // DialogsAndFlyouts
    case 'ContentDialog':
      return <ContentDialogDemo />;
    case 'Flyout':
      return <FlyoutDemo />;
    case 'Popup':
      return <PopupDemo />;
    case 'TeachingTip':
      return <TeachingTipDemo />;
    default:
      return null;
  }
};
