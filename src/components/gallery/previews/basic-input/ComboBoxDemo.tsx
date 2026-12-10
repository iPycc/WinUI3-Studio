import React, { useState } from 'react';
import { FluentComboBox } from '../../../fluent/FluentControls';
import { BACKDROP_OPTIONS } from './BACKDROP_OPTIONS';

export const ComboBoxDemo: React.FC = () => {
  const [selected, setSelected] = useState(-1);
  return (
    <div className="w-56 flex flex-col gap-1">
      <span className="win-control-header">System Backdrop</span>
      <FluentComboBox
        options={BACKDROP_OPTIONS}
        selectedIndex={selected}
        onSelect={setSelected}
        ariaLabel="System Backdrop"
        placeholder="Select a backdrop"
        testId="gallery-combobox"
      />
    </div>
  );
};
