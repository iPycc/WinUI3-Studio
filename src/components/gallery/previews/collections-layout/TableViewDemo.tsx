import React, { useState } from 'react';

export const TableViewDemo: React.FC = () => {
  const [sortAsc, setSortAsc] = useState(true);
  const rows = [
    { name: 'Button', group: 'BasicInput', ver: '1.0' },
    { name: 'SelectorBar', group: 'Navigation', ver: '1.5' },
    { name: 'TitleBar', group: 'Windowing', ver: '1.6' },
  ].sort((a, b) => (sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));
  return (
    <div className="w-full max-w-md fluent-card overflow-hidden">
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr className="bg-[var(--bg-layer-alt)] border-b border-[var(--stroke-divider)]">
            <th
              scope="col"
              aria-sort={sortAsc ? 'ascending' : 'descending'}
              className="text-left px-3 py-2 font-semibold"
            >
              <button
                type="button"
                className="bg-transparent border-0 p-0 font-inherit text-inherit cursor-pointer"
                onClick={() => setSortAsc((s) => !s)}
              >
                Control{' '}
                <span aria-hidden="true" className="ficon text-[9px] ml-1">
                  {sortAsc ? '\uE70E' : '\uE70D'}
                </span>
              </button>
            </th>
            <th className="text-left px-3 py-2 font-semibold">Category</th>
            <th className="text-left px-3 py-2 font-semibold">SDK</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.name}
              className="border-b border-[var(--stroke-divider)] last:border-0 hover:bg-[var(--bg-subtle-hover)]"
            >
              <td className="px-3 py-2 font-medium">{r.name}</td>
              <td className="px-3 py-2 text-[var(--text-secondary)]">{r.group}</td>
              <td className="px-3 py-2 font-mono text-[12px]">{r.ver}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
