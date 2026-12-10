import React from 'react';
import { ButtonDemo } from './ButtonDemo';
import { CheckBoxDemo } from './CheckBoxDemo';
import { ColorPickerDemo } from './ColorPickerDemo';
import { ComboBoxDemo } from './ComboBoxDemo';
import { DropDownButtonDemo } from './DropDownButtonDemo';
import { HyperlinkButtonDemo } from './HyperlinkButtonDemo';
import { RadioButtonDemo } from './RadioButtonDemo';
import { RatingControlDemo } from './RatingControlDemo';
import { RepeatButtonDemo } from './RepeatButtonDemo';
import { SliderDemo } from './SliderDemo';
import { SplitButtonDemo } from './SplitButtonDemo';
import { ToggleButtonDemo } from './ToggleButtonDemo';
import { ToggleSplitButtonDemo } from './ToggleSplitButtonDemo';
import { ToggleSwitchDemo } from './ToggleSwitchDemo';

export const renderBasicInputPreview = (id: string): React.ReactNode | null => {
  switch (id) {
    case 'Button':
      return <ButtonDemo />;
    case 'DropDownButton':
      return <DropDownButtonDemo />;
    case 'HyperlinkButton':
      return <HyperlinkButtonDemo />;
    case 'RepeatButton':
      return <RepeatButtonDemo />;
    case 'ToggleButton':
      return <ToggleButtonDemo />;
    case 'SplitButton':
      return <SplitButtonDemo />;
    case 'ToggleSplitButton':
      return <ToggleSplitButtonDemo />;
    case 'CheckBox':
      return <CheckBoxDemo />;
    case 'ColorPicker':
      return <ColorPickerDemo />;
    case 'ComboBox':
      return <ComboBoxDemo />;
    case 'RadioButton':
      return <RadioButtonDemo />;
    case 'RatingControl':
      return <RatingControlDemo />;
    case 'Slider':
      return <SliderDemo />;
    case 'ToggleSwitch':
      return <ToggleSwitchDemo />;
    default:
      return null;
  }
};
