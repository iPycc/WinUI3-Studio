import React from 'react';
import type { Locale } from '../../../context/I18nContext';
import type { XamlNode } from '../../../utils/xamlEngine';
import type { DropHint } from './definitions';
import { renderFallback } from './display/renderFallback';
import { renderFontIcon } from './display/renderFontIcon';
import { renderGridView } from './display/renderGridView';
import { renderListView } from './display/renderListView';
import { renderPersonPicture } from './display/renderPersonPicture';
import { renderTitleBar } from './display/renderTitleBar';
import { renderContentDialog } from './feedback/renderContentDialog';
import { renderInfoBadge } from './feedback/renderInfoBadge';
import { renderInfoBar } from './feedback/renderInfoBar';
import { renderProgressBar } from './feedback/renderProgressBar';
import { renderProgressRing } from './feedback/renderProgressRing';
import { renderTeachingTip } from './feedback/renderTeachingTip';
import { renderButton } from './input/renderButton';
import { renderCalendarDatePicker } from './input/renderCalendarDatePicker';
import { renderCheckBox } from './input/renderCheckBox';
import { renderComboBox } from './input/renderComboBox';
import { renderDropDownButton } from './input/renderDropDownButton';
import { renderHyperlinkButton } from './input/renderHyperlinkButton';
import { renderRadioButtons } from './input/renderRadioButtons';
import { renderRatingControl } from './input/renderRatingControl';
import { renderRepeatButton } from './input/renderRepeatButton';
import { renderSlider } from './input/renderSlider';
import { renderTimePicker } from './input/renderTimePicker';
import { renderToggleButton } from './input/renderToggleButton';
import { renderToggleSplitButton } from './input/renderToggleSplitButton';
import { renderToggleSwitch } from './input/renderToggleSwitch';
import { renderBorder } from './layout/renderBorder';
import { renderCanvas } from './layout/renderCanvas';
import { renderExpander } from './layout/renderExpander';
import { renderGrid } from './layout/renderGrid';
import { renderSplitView } from './layout/renderSplitView';
import { renderStackPanel } from './layout/renderStackPanel';
import { renderViewbox } from './layout/renderViewbox';
import { renderWrapPanel } from './layout/renderWrapPanel';
import { renderAppBarButton } from './navigation/renderAppBarButton';
import { renderBreadcrumbBar } from './navigation/renderBreadcrumbBar';
import { renderCommandBar } from './navigation/renderCommandBar';
import { renderMenuBar } from './navigation/renderMenuBar';
import { renderNavigationView } from './navigation/renderNavigationView';
import { renderPivot } from './navigation/renderPivot';
import { renderSelectorBar } from './navigation/renderSelectorBar';
import { renderTabView } from './navigation/renderTabView';
import { renderAutoSuggestBox } from './text/renderAutoSuggestBox';
import { renderNumberBox } from './text/renderNumberBox';
import { renderPasswordBox } from './text/renderPasswordBox';
import { renderRichEditBox } from './text/renderRichEditBox';
import { renderTextBlock } from './text/renderTextBlock';
import { renderTextBox } from './text/renderTextBox';

interface RenderNodeContentContext {
  node: XamlNode;
  context: {
    a: Record<string, string>;
    wrapSelectable: (
      content: React.ReactNode,
      extraClass?: string,
      extraStyle?: React.CSSProperties
    ) => React.JSX.Element;
    baseStyle: React.CSSProperties;
    isDropInside: boolean;
    node: XamlNode;
    renderChild: (child: XamlNode) => React.JSX.Element | null;
    designMode: boolean;
    locale: Locale;
    isRoot: boolean;
    contentChildren: XamlNode[];
    onSelect: (id: string) => void;
    onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
    windowWidth: number | null | undefined;
    navPaneOpen: boolean;
    disabled: boolean;
    onNavigateToWindow: (windowId: string) => void;
    onSwitchNavPage: (navViewId: string, pageKey: string, pageTitle: string, activeItemId: string | 'settings') => void;
    setNavPaneOpen: React.Dispatch<React.SetStateAction<boolean>>;
    selectedId: string | null;
    iconOf: (item: XamlNode) => string;
    localTabIdx: number;
    setLocalTabIdx: React.Dispatch<React.SetStateAction<number>>;
    onSetDropHint: (hint: DropHint | null) => void;
    onDropAtTarget: (e: React.DragEvent, targetId: string, position: 'before' | 'after' | 'inside') => void;
    dropHint: DropHint | null;
    onSwitchSelectorPage: (selectorBarId: string, activeItemId: string) => void;
    navTargetId: string | undefined;
    setDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
    dropdownOpen: boolean;
    setNumberDraft: React.Dispatch<React.SetStateAction<string | null>>;
    numberDraft: string | null;
    richText: string;
    setRichText: React.Dispatch<React.SetStateAction<string>>;
    handleSelect: (e: React.MouseEvent) => void;
  };
}

export function renderNodeContent(inputs: RenderNodeContentContext) {
  const { node, context } = inputs;

  switch (node.tag) {
    /* -------------------- LAYOUT CONTAINERS -------------------- */
    case 'StackPanel': {
      return renderStackPanel(context);
    }

    case 'Grid': {
      return renderGrid(context);
    }

    case 'Border':
      return renderBorder(context);

    case 'Expander': {
      return renderExpander(context);
    }

    case 'controls:WrapPanel':
    case 'WrapPanel':
      return renderWrapPanel(context);

    case 'Canvas':
      return renderCanvas(context);

    case 'ScrollViewer':
    case 'ScrollView':
    case 'RelativePanel':
    case 'Viewbox':
      return renderViewbox(context);

    case 'SplitView': {
      return renderSplitView(context);
    }

    /* -------------------- NAVIGATION (Authentic Windows 11 WinUI 3 Style) -------------------- */
    case 'NavigationView': {
      return renderNavigationView(context);
    }

    case 'TabView': {
      return renderTabView(context);
    }

    case 'Pivot': {
      return renderPivot(context);
    }

    case 'SelectorBar': {
      return renderSelectorBar(context);
    }

    case 'BreadcrumbBar': {
      return renderBreadcrumbBar(context);
    }

    /* -------------------- BASIC INPUT -------------------- */
    case 'Button': {
      return renderButton(context);
    }

    case 'HyperlinkButton':
      return renderHyperlinkButton(context);

    case 'RepeatButton':
      return renderRepeatButton(context);

    case 'ToggleButton': {
      return renderToggleButton(context);
    }

    case 'DropDownButton': {
      return renderDropDownButton(context);
    }

    case 'SplitButton':
    case 'ToggleSplitButton':
      return renderToggleSplitButton(context);

    case 'CheckBox': {
      return renderCheckBox(context);
    }

    case 'ToggleSwitch': {
      return renderToggleSwitch(context);
    }

    case 'Slider': {
      return renderSlider(context);
    }

    case 'ComboBox': {
      return renderComboBox(context);
    }

    case 'RadioButtons': {
      return renderRadioButtons(context);
    }

    case 'RatingControl': {
      return renderRatingControl(context);
    }

    /* -------------------- TEXT CONTROLS -------------------- */
    case 'RichTextBlock':
    case 'TextBlock': {
      return renderTextBlock(context);
    }

    case 'TextBox':
      return renderTextBox(context);

    case 'PasswordBox':
      return renderPasswordBox(context);

    case 'NumberBox': {
      return renderNumberBox(context);
    }

    case 'AutoSuggestBox':
      return renderAutoSuggestBox(context);

    case 'RichEditBox':
      return renderRichEditBox(context);

    /* -------------------- STATUS, MENUS, DATE & MEDIA -------------------- */
    case 'InfoBar': {
      return renderInfoBar(context);
    }

    case 'ProgressBar': {
      return renderProgressBar(context);
    }

    case 'ProgressRing':
      return renderProgressRing(context);

    case 'InfoBadge':
      return renderInfoBadge(context);

    case 'CommandBar':
      return renderCommandBar(context);

    case 'MenuBar':
      return renderMenuBar(context);

    case 'AppBarButton':
      return renderAppBarButton(context);

    case 'ListView':
      return renderListView(context);

    case 'GridView':
      return renderGridView(context);

    case 'DatePicker':
    case 'CalendarDatePicker':
      return renderCalendarDatePicker(context);

    case 'TimePicker':
      return renderTimePicker(context);

    case 'PersonPicture':
      return renderPersonPicture(context);

    case 'FontIcon':
      return renderFontIcon(context);

    case 'TitleBar':
      return renderTitleBar(context);

    case 'ContentDialog':
      return renderContentDialog(context);

    case 'TeachingTip':
      return renderTeachingTip(context);

    default:
      return renderFallback(context);
  }
}
