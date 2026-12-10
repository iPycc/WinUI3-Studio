import React, { useState } from 'react';

export const StoragePickerDemo: React.FC = () => {
  const [name, setName] = useState('');
  return (
    <div className="flex items-center gap-3">
      <label className="win-btn">
        <span className="ficon text-[13px]">{'\uE8E5'}</span>
        <span>Pick File</span>
        <input type="file" className="hidden" onChange={(e) => setName(e.target.files?.[0]?.name || '')} />
      </label>
      {name && <span className="text-[12px] text-[var(--text-secondary)]">{name}</span>}
    </div>
  );
};
