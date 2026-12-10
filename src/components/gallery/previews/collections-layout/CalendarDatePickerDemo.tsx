import React, { useState } from 'react';
import { FluentDatePicker } from '../../../fluent/FluentControls';

export const CalendarDatePickerDemo: React.FC = () => {
  const [val, setVal] = useState('2026-12-10');
  return (
    <div className="w-56">
      <div className="text-[12px] text-[var(--text-secondary)] mb-1">Release Date</div>
      <FluentDatePicker variant="calendar" value={val} onChange={setVal} />
    </div>
  );
};
