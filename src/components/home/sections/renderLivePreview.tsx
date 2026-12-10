import React from 'react';
import type { TranslationKey } from '../../../context/I18nContext';
import type { AppView } from '../../../types/winui';
import { FluentSlider } from '../../fluent/FluentControls';

interface RenderLivePreviewContext {
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  onNavigate: (view: AppView) => void;
  totalControls: number;
  setDemoClicks: React.Dispatch<React.SetStateAction<number>>;
  demoClicks: number;
  demoSwitch: boolean;
  setDemoSwitch: React.Dispatch<React.SetStateAction<boolean>>;
  demoSlider: number;
  setDemoSlider: React.Dispatch<React.SetStateAction<number>>;
}

export function renderLivePreview(context: RenderLivePreviewContext) {
  const {
    t,
    onNavigate,
    totalControls,
    setDemoClicks,
    demoClicks,
    demoSwitch,
    setDemoSwitch,
    demoSlider,
    setDemoSlider,
  } = context;

  return (
    <div className="lg:col-span-4 fluent-card p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="ficon text-[14px] text-[var(--text-secondary)]">{'\uE74C'}</span>
          <h2 className="m-0 text-[14px] font-semibold">{t('home.livePreview')}</h2>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('gallery')}
          className="win-btn win-btn-subtle !h-6 !px-2 !text-[11.5px]"
        >
          {t('home.allControls', { count: totalControls })}
          <span className="ficon text-[9px]">{'\uE76C'}</span>
        </button>
      </div>

      <div className="flex-1 p-3.5 rounded-[6px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] flex flex-col justify-center gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <button type="button" onClick={() => setDemoClicks((c) => c + 1)} className="win-btn win-btn-accent !h-8">
            Accent Button{demoClicks > 0 ? ` ×${demoClicks}` : ''}
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={demoSwitch}
            onClick={() => setDemoSwitch((v) => !v)}
            className="flex items-center gap-2 bg-transparent border-0 p-0 cursor-pointer text-[var(--text-primary)]"
          >
            <span
              className="w-10 h-5 rounded-full flex items-center px-[3px] transition-colors"
              style={{
                background: demoSwitch ? 'var(--accent)' : 'transparent',
                border: demoSwitch ? '1px solid var(--accent)' : '1.5px solid var(--stroke-strong)',
              }}
            >
              <span
                className="w-3 h-3 rounded-full transition-transform"
                style={{
                  background: demoSwitch ? 'var(--accent-on)' : 'var(--text-secondary)',
                  transform: demoSwitch ? 'translateX(19px)' : 'translateX(0)',
                }}
              />
            </span>
            <span className="text-[12.5px]">{demoSwitch ? t('home.switchOn') : t('home.switchOff')}</span>
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <FluentSlider
            min={0}
            max={100}
            value={demoSlider}
            onChange={setDemoSlider}
            ariaLabel="Slider"
            className="flex-1"
          />
          <span className="text-[12px] font-mono tabular-nums text-[var(--text-secondary)] w-7 text-right">
            {demoSlider}
          </span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-[var(--bg-subtle-hover)] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-150"
            style={{ width: `${demoSlider}%`, background: 'var(--accent)' }}
          />
        </div>
      </div>
    </div>
  );
}
