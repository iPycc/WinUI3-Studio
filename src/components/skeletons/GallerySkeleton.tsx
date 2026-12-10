import React from 'react';
import { SkeletonBlock } from './SkeletonBlock';

export const GallerySkeleton: React.FC = () => (
  <div className="h-full w-full flex pt-[72px] pb-3 px-3 gap-2.5 overflow-hidden relative">
    {/* Left NavigationView Pane */}
    <aside className="hidden lg:flex w-[292px] shrink-0 flex-col overflow-hidden">
      <div className="px-2.5 pt-1 pb-2 flex flex-col gap-2 shrink-0">
        <SkeletonBlock className="h-8 w-full rounded-[4px]" />
        <div className="h-9 px-2.5 rounded-[6px] border border-[var(--stroke-card)] bg-[var(--bg-card-secondary)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SkeletonBlock className="w-3.5 h-3.5 rounded-[3px]" />
            <SkeletonBlock className="w-20 h-3.5" />
          </div>
          <SkeletonBlock className="w-12 h-3" />
        </div>
      </div>

      <div className="flex-1 overflow-hidden px-2 pb-3 flex flex-col gap-1.5">
        {[0, 1, 2, 3, 4].map((groupIdx) => (
          <div key={groupIdx} className="flex flex-col">
            <div className="h-9 px-2.5 rounded-[6px] border border-[var(--stroke-card)] bg-[var(--bg-card-secondary)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SkeletonBlock className="w-3.5 h-3.5 rounded-[3px]" />
                <SkeletonBlock className="w-24 h-3" />
              </div>
              <SkeletonBlock className="w-10 h-3" />
            </div>
            {groupIdx < 2 && (
              <div className="ml-3 pl-2 border-l border-[var(--stroke-divider)] flex flex-col gap-1 my-1.5">
                {Array.from({ length: groupIdx === 0 ? 5 : 4 }).map((_, i) => (
                  <div key={i} className="h-7 px-2.5 flex items-center justify-between">
                    <SkeletonBlock className="h-3" style={{ width: `${55 + ((i * 13) % 30)}%` }} />
                    <SkeletonBlock className="w-10 h-2.5" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>

    {/* Right WinUI 3 Layer Surface */}
    <main className="flex-1 min-w-0 winui-layer flex flex-col overflow-hidden">
      <header className="px-4 sm:px-5 py-2.5 border-b border-[var(--stroke-divider)] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5">
          <SkeletonBlock className="lg:hidden w-8 h-8 rounded-[4px]" />
          <SkeletonBlock className="w-32 h-5 rounded-[4px]" />
          <SkeletonBlock className="hidden sm:block w-16 h-3.5" />
        </div>
        <div className="flex items-center gap-1.5">
          <SkeletonBlock className="hidden sm:block w-24 h-7 rounded-[4px]" />
          <SkeletonBlock className="w-24 h-7 rounded-[4px]" />
        </div>
      </header>

      <div className="flex-1 overflow-hidden p-3 sm:p-5">
        <div className="flex flex-col gap-4 max-w-5xl mx-auto">
          {/* Usage Card */}
          <section className="fluent-card p-4 sm:p-5 flex flex-col gap-3">
            <SkeletonBlock className="w-24 h-4" />
            <div className="flex flex-col gap-2">
              {[0, 1, 2].map((row) => (
                <div key={row} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <SkeletonBlock className="w-16 h-3.5 shrink-0" />
                  <SkeletonBlock className="h-3.5 flex-1" style={{ maxWidth: `${88 - row * 10}%` }} />
                </div>
              ))}
            </div>
            <SkeletonBlock className="w-72 h-3 mt-1" />
          </section>

          {/* Interactive Example + Options Rail + XAML Card */}
          <section className="fluent-card overflow-hidden">
            <div className="flex flex-col md:flex-row min-h-[290px]">
              <div
                className="flex-1 p-6 sm:p-10 flex items-center justify-center"
                style={{ background: 'var(--bg-example-stage)' }}
              >
                <div className="flex flex-col items-center gap-3 w-full max-w-xs">
                  <SkeletonBlock className="w-40 h-9 rounded-[6px]" />
                  <SkeletonBlock className="w-56 h-3" />
                </div>
              </div>

              <div className="w-full md:w-[216px] shrink-0 border-t md:border-t-0 md:border-l border-[var(--stroke-divider)] bg-[var(--bg-card-secondary)] p-3.5 flex flex-col gap-3">
                <SkeletonBlock className="w-16 h-3" />
                <div className="grid grid-cols-3 md:grid-cols-2 gap-1.5">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonBlock key={i} className="h-7 rounded-[4px]" />
                  ))}
                </div>
                <div className="pt-2 border-t border-[var(--stroke-divider)] flex flex-col gap-1.5">
                  <SkeletonBlock className="w-16 h-3" />
                  <div className="grid grid-cols-3 gap-1">
                    <SkeletonBlock className="h-7 rounded-[4px]" />
                    <SkeletonBlock className="h-7 rounded-[4px]" />
                    <SkeletonBlock className="h-7 rounded-[4px]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--stroke-divider)]">
              <div className="px-4 py-2 bg-[var(--bg-card-secondary)] border-b border-[var(--stroke-divider)] flex items-center justify-between">
                <SkeletonBlock className="w-28 h-3.5" />
                <SkeletonBlock className="w-14 h-6 rounded-[4px]" />
              </div>
              <div className="p-4 flex flex-col gap-2">
                <SkeletonBlock className="w-3/4 h-3" />
                <SkeletonBlock className="w-1/2 h-3" />
                <SkeletonBlock className="w-2/3 h-3" />
                <SkeletonBlock className="w-2/5 h-3" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  </div>
);
