import React, { useState } from 'react';

export const ColorPickerDemo: React.FC = () => {
  const [hue, setHue] = useState(208);
  const [sat, setSat] = useState(85);
  const [light, setLight] = useState(45);
  const [alpha, setAlpha] = useState(100);
  const cssColor = `hsla(${hue}, ${sat}%, ${light}%, ${alpha / 100})`;
  return (
    <div className="flex flex-wrap items-center gap-5">
      <div
        className="w-36 h-36 rounded-lg border border-[var(--stroke-card)] relative overflow-hidden cursor-crosshair shrink-0"
        style={{
          background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hue}, 100%, 50%))`,
        }}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setSat(Math.round(((e.clientX - rect.left) / rect.width) * 100));
          setLight(Math.round(80 - ((e.clientY - rect.top) / rect.height) * 65));
        }}
      >
        <div
          className="w-4 h-4 rounded-full border-2 border-white shadow-md absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: `${sat}%`, top: `${Math.max(5, Math.min(95, 100 - light))}%`, background: cssColor }}
        />
      </div>
      <div className="flex flex-col gap-2.5 w-52">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-md border border-[var(--stroke-card)]" style={{ background: cssColor }} />
          <span className="text-[12px] font-mono text-[var(--text-secondary)]">
            H:{hue}° S:{sat}% L:{light}%
          </span>
        </div>
        <label className="flex flex-col gap-1 text-[12px] text-[var(--text-secondary)]">
          <span>Hue</span>
          <input
            type="range"
            min={0}
            max={360}
            value={hue}
            onChange={(e) => setHue(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-[12px] text-[var(--text-secondary)]">
          <span>Saturation {sat}%</span>
          <input
            type="range"
            min={0}
            max={100}
            value={sat}
            onChange={(e) => setSat(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-[12px] text-[var(--text-secondary)]">
          <span>Lightness {light}%</span>
          <input
            type="range"
            min={0}
            max={100}
            value={light}
            onChange={(e) => setLight(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-[12px] text-[var(--text-secondary)]">
          <span>Opacity {alpha}%</span>
          <input
            type="range"
            min={10}
            max={100}
            value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
      </div>
    </div>
  );
};
