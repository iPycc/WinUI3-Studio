import React from 'react';
import { SkeletonBlock } from './SkeletonBlock';

export const HomeSkeleton: React.FC = () => (
  <div className="h-full w-full pt-[72px] pb-4 px-3 overflow-hidden flex flex-col">
    <div className="flex-1 overflow-hidden flex flex-col">
      <div className="max-w-6xl w-full mx-auto p-4 sm:p-6 flex-1 flex flex-col gap-5">
        <header className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--stroke-divider)]">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="w-10 h-10 rounded-[8px]" />
            <div className="flex flex-col gap-2">
              <SkeletonBlock className="w-36 h-5" />
              <SkeletonBlock className="w-56 h-3" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <SkeletonBlock className="w-28 h-8 rounded-[4px]" />
            <SkeletonBlock className="w-20 h-8 rounded-[4px]" />
            <SkeletonBlock className="w-24 h-8 rounded-[4px]" />
          </div>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          <div className="lg:col-span-5 fluent-card p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <SkeletonBlock className="w-28 h-4" />
              <SkeletonBlock className="w-16 h-3" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <SkeletonBlock key={i} className="h-14 rounded-[6px]" />
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 fluent-card p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <SkeletonBlock className="w-28 h-4" />
              <SkeletonBlock className="w-16 h-5" />
            </div>
            <SkeletonBlock className="flex-1 min-h-[124px] rounded-[6px]" />
          </div>

          <div className="lg:col-span-3 fluent-card p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <SkeletonBlock className="w-24 h-4" />
              <SkeletonBlock className="w-12 h-3" />
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {Array.from({ length: 12 }).map((_, i) => (
                <SkeletonBlock key={i} className="h-9 rounded-[4px]" />
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <SkeletonBlock className="w-36 h-4" />
            <SkeletonBlock className="w-24 h-6" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="fluent-card p-3.5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <SkeletonBlock className="w-24 h-4" />
                  <SkeletonBlock className="w-8 h-3" />
                </div>
                <SkeletonBlock className="w-full h-3" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  </div>
);
