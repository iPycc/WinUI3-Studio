import React from 'react';
import { readPanelOrder } from './panelOrder';
import { SkeletonBlock } from './SkeletonBlock';

export const WorkbenchSkeleton: React.FC<{ hasWindows: boolean }> = ({ hasWindows }) => {
  const panelOrder = readPanelOrder();

  const renderToolbox = () => (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="h-9 px-3 border-b border-[var(--stroke-divider)] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <SkeletonBlock className="w-3.5 h-3.5 rounded-[3px]" />
          <SkeletonBlock className="w-20 h-3.5" />
        </div>
        <SkeletonBlock className="w-4 h-3 rounded-[3px]" />
      </div>
      <div className="p-2.5 flex flex-col gap-2.5 flex-1 overflow-hidden">
        <SkeletonBlock className="h-8 w-full rounded-[4px]" />
        {[0, 1, 2].map((groupIdx) => (
          <div key={groupIdx} className="flex flex-col gap-1.5">
            <div className="h-8 px-2.5 rounded-[6px] border border-[var(--stroke-card)] bg-[var(--bg-card-secondary)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SkeletonBlock className="w-3.5 h-3.5 rounded-[3px]" />
                <SkeletonBlock className="w-24 h-3" />
              </div>
              <SkeletonBlock className="w-3 h-3 rounded-[2px]" />
            </div>
            {groupIdx < 2 && (
              <div className="grid grid-cols-2 gap-1.5 px-0.5">
                {Array.from({ length: groupIdx === 0 ? 6 : 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-9 px-2 rounded-[4px] border border-[var(--stroke-card)] bg-[var(--bg-card)] flex items-center gap-2"
                  >
                    <SkeletonBlock className="w-3.5 h-3.5 rounded-[3px] shrink-0" />
                    <SkeletonBlock className="h-2.5 flex-1" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderCanvas = () => (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Canvas Header Toolbar */}
      <div className="h-9 px-3 border-b border-[var(--stroke-divider)] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <SkeletonBlock className="w-3.5 h-3.5 rounded-[3px]" />
          <SkeletonBlock className="w-28 h-3.5" />
        </div>
        <div className="flex items-center gap-1.5">
          <SkeletonBlock className="hidden sm:block w-14 h-6 rounded-[4px]" />
          <SkeletonBlock className="hidden md:block w-20 h-6 rounded-[4px]" />
          <SkeletonBlock className="w-20 h-6 rounded-[4px]" />
          <SkeletonBlock className="w-16 h-6 rounded-[4px]" />
        </div>
      </div>

      {/* Multi-Window Tab Strip */}
      {hasWindows && (
        <div className="px-2 pt-1.5 bg-[var(--bg-mica)] border-b border-[var(--stroke-divider)] flex items-end gap-1.5 shrink-0">
          <div className="px-3 py-1.5 rounded-t-[6px] bg-[var(--bg-layer)] border border-b-0 border-[var(--stroke-card)] flex items-center gap-2">
            <SkeletonBlock className="w-3 h-3 rounded-[2px]" />
            <SkeletonBlock className="w-24 h-3" />
          </div>
          <div className="px-3 py-1.5 flex items-center gap-2">
            <SkeletonBlock className="w-20 h-3" />
          </div>
        </div>
      )}

      {/* Simulated Window Stage */}
      <div className="flex-1 overflow-hidden p-3 sm:p-5 flex flex-col" style={{ background: 'var(--bg-layer-alt)' }}>
        <div className="w-full flex-1 min-h-[360px] rounded-[8px] border border-[var(--stroke-surface)] bg-[var(--bg-layer)] overflow-hidden flex flex-col">
          {/* Simulated TitleBar */}
          <div className="h-8 pl-3.5 pr-2 border-b border-[var(--stroke-divider)] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <SkeletonBlock className="w-4 h-4 rounded-[3px]" />
              <SkeletonBlock className="w-24 h-3" />
            </div>
            <div className="flex items-center gap-3 pr-2">
              <SkeletonBlock className="w-2.5 h-2.5 rounded-[2px]" />
              <SkeletonBlock className="w-2.5 h-2.5 rounded-[2px]" />
              <SkeletonBlock className="w-2.5 h-2.5 rounded-[2px]" />
            </div>
          </div>

          {/* Simulated Content Layout */}
          <div className="flex-1 p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-2">
                <SkeletonBlock className="w-44 h-5 rounded-[4px]" />
                <SkeletonBlock className="w-64 h-3 rounded-[4px]" />
              </div>
              <SkeletonBlock className="w-24 h-8 rounded-[4px]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-[8px] border border-[var(--stroke-card)] bg-[var(--bg-card)] flex flex-col gap-2.5"
                >
                  <SkeletonBlock className="w-28 h-3.5" />
                  <SkeletonBlock className="w-full h-3" />
                  <SkeletonBlock className="w-3/4 h-3" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInspector = () => (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="h-9 px-3 border-b border-[var(--stroke-divider)] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <SkeletonBlock className="w-3.5 h-3.5 rounded-[3px]" />
          <SkeletonBlock className="w-24 h-3.5" />
        </div>
        <SkeletonBlock className="w-4 h-3 rounded-[3px]" />
      </div>
      <div className="p-3 flex flex-col gap-3 flex-1 overflow-hidden">
        {/* Tabs */}
        <div className="grid grid-cols-2 gap-1 p-0.5 rounded-[6px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)]">
          <SkeletonBlock className="h-7 rounded-[4px]" />
          <div className="h-7 rounded-[4px]" />
        </div>
        {/* Property Groups */}
        {[0, 1, 2].map((section) => (
          <div
            key={section}
            className="p-3 rounded-[6px] border border-[var(--stroke-card)] bg-[var(--bg-card)] flex flex-col gap-2.5"
          >
            <SkeletonBlock className="w-28 h-3" />
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <SkeletonBlock className="w-16 h-3" />
                <SkeletonBlock className="flex-1 h-7 rounded-[4px]" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <SkeletonBlock className="w-14 h-3" />
                <SkeletonBlock className="flex-1 h-7 rounded-[4px]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-full w-full flex pt-[72px] pb-3 px-3 gap-0 overflow-hidden relative">
      {panelOrder.map((panelId, idx) => {
        const isCanvas = panelId === 'canvas';
        const visibilityClass =
          panelId === 'toolbox' ? 'hidden lg:flex' : panelId === 'inspector' ? 'hidden xl:flex' : 'flex';
        const widthStyle: React.CSSProperties = isCanvas
          ? { flex: '1 1 0%', minWidth: 0 }
          : { width: panelId === 'toolbox' ? 272 : 332, flexShrink: 0 };
        const showSplitter = idx < panelOrder.length - 1;

        return (
          <React.Fragment key={panelId}>
            <section className={`${visibilityClass} flex-col h-full winui-layer overflow-hidden`} style={widthStyle}>
              {panelId === 'toolbox' ? renderToolbox() : panelId === 'canvas' ? renderCanvas() : renderInspector()}
            </section>
            {showSplitter && (
              <>
                <div className="hidden xl:flex w-2 h-full shrink-0" />
                <div className="xl:hidden w-1.5 shrink-0" />
              </>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
