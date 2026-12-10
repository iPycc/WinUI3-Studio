import React, { useId, useState } from 'react';

export const ToolTipDemo: React.FC = () => {
  const [show, setShow] = useState(false);
  const tooltip = useId();
  return (
    <div className="relative inline-flex flex-col items-center pt-10">
      {show && (
        <div
          id={tooltip}
          role="tooltip"
          className="absolute top-0 px-2.5 py-1 rounded-md fluent-acrylic text-[12px] whitespace-nowrap"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          Save changes (Ctrl+S)
        </div>
      )}
      <button
        type="button"
        className="win-btn"
        aria-describedby={show ? tooltip : undefined}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setShow(false);
        }}
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onClick={() => setShow((s) => !s)}
      >
        <span className="ficon text-[14px]">{'\uE74E'}</span>
        Hover or Click
      </button>
    </div>
  );
};
