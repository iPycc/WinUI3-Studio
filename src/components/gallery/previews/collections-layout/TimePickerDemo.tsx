import React, { useState } from 'react';
import { FluentTimePicker } from '../../../fluent/FluentControls';

export const TimePickerDemo: React.FC = () => {
  const [val, setVal] = useState('10:30');
  return (
    <div className="w-44">
      <div className="text-[12px] text-[var(--text-secondary)] mb-1">Alarm Time</div>
      <FluentTimePicker value={val} onChange={setVal} />
    </div>
  );
};
