import React, { useState } from 'react';
import { FluentDatePicker } from '../../../fluent/FluentControls';

export const DatePickerDemo: React.FC = () => {
  const [val, setVal] = useState('2026-12-10');
  return (
    <div className="w-60">
      <div className="text-[12px] text-[var(--text-secondary)] mb-1">Pick a date</div>
      <FluentDatePicker variant="segmented" value={val} onChange={setVal} />
    </div>
  );
};
