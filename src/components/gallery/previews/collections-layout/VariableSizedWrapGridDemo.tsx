import React from 'react';

export const VariableSizedWrapGridDemo: React.FC = () => (
  <div className="grid grid-cols-3 gap-2 w-72">
    <div className="col-span-2 h-14 rounded-md" style={{ background: 'var(--accent)' }} />
    <div className="h-14 rounded-md fluent-card" />
    <div className="h-14 rounded-md fluent-card" />
    <div className="col-span-2 h-14 rounded-md fluent-card" />
  </div>
);
