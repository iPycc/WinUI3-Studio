import React from 'react';

export const IconographyDemo: React.FC = () => (
  <div className="flex items-center gap-4">
    {['\uE700', '\uE713', '\uE721', '\uE734', '\uE74E', '\uE80F'].map((g) => (
      <span key={g} className="w-10 h-10 rounded-lg fluent-card flex items-center justify-center ficon text-[18px]">
        {g}
      </span>
    ))}
  </div>
);
