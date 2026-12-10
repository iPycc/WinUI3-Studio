import React from 'react';
import { SkeletonBlock } from './SkeletonBlock';

export const IconsSkeleton: React.FC = () => (
  <div className="h-full w-full flex pt-[72px] pb-3 px-3 gap-2.5 overflow-hidden relative">
    {/* Main All-Icons WinUI Layer */}
    <div className="flex-1 min-w-0 winui-layer flex flex-col overflow-hidden">
      {/* Compact Filter Bar */}
      <div className="px-3 py-2.5 border-b border-[var(--stroke-divider)] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <SkeletonBlock className="h-8 flex-1 max-w-sm rounded-[4px]" />
          <SkeletonBlock className="h-8 w-36 rounded-[4px] shrink-0" />
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden 2xl:flex items-center gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonBlock key={i} className="h-6 w-12 rounded-[4px]" />
            ))}
          </div>
          <SkeletonBlock className="hidden sm:block h-5 w-28 rounded-[4px]" />
          <SkeletonBlock className="h-4 w-12 rounded-[4px]" />
        </div>
      </div>

      {/* Icons Grid */}
      <div className="flex-1 overflow-hidden p-3" style={{ background: 'var(--bg-example-stage)' }}>
        <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))' }}>
          {Array.from({ length: 48 }).map((_, i) => (
            <div
              key={i}
              className="h-24 px-2 py-2.5 rounded-[6px] border border-[var(--stroke-card)] bg-[var(--bg-card)] flex flex-col items-center justify-center gap-2"
            >
              <SkeletonBlock className="w-7 h-7 rounded-[6px]" />
              <SkeletonBlock className="w-14 h-2.5" />
              <SkeletonBlock className="w-9 h-2" />
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Desktop Right Icon Inspector */}
    <aside className="hidden lg:flex w-[304px] shrink-0 winui-layer flex-col overflow-hidden">
      <div className="h-full p-4 flex flex-col gap-3.5 overflow-hidden">
        <div className="flex flex-col items-center gap-2.5 py-5 rounded-lg bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)]">
          <SkeletonBlock className="w-14 h-14 rounded-[10px]" />
          <SkeletonBlock className="w-28 h-4 mt-1" />
          <div className="flex items-center gap-1.5">
            <SkeletonBlock className="w-16 h-5 rounded-[4px]" />
            <SkeletonBlock className="w-16 h-5 rounded-[4px]" />
          </div>
        </div>

        <SkeletonBlock className="w-full h-8 rounded-[4px]" />

        <div className="flex flex-col gap-3">
          {[0, 1, 2].map((row) => (
            <div key={row} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <SkeletonBlock className="w-24 h-3" />
                <SkeletonBlock className="w-12 h-6 rounded-[4px]" />
              </div>
              <SkeletonBlock className="w-full h-9 rounded-[4px]" />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--stroke-divider)]">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonBlock key={i} className="h-5 w-14 rounded-[4px]" />
          ))}
        </div>
      </div>
    </aside>
  </div>
);
