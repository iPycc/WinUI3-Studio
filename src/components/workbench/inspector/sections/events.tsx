import { getWinUIEvents, SUPPORTS_COMMAND, SUPPORTS_ITEMS_SOURCE } from '../../../../utils/winuiPropertySchema';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderEventsSectionContext {
  selectedNode: XamlNode;
  setOrRemove: (key: string, val: string) => void;
}

export function renderEventsSection(context: RenderEventsSectionContext) {
  const { selectedNode, setOrRemove } = context;

  return (
    <>
      <label className="flex flex-col gap-0.5">
        <span className="text-[10.5px] text-[var(--text-secondary)] font-mono">x:Name</span>
        <input
          type="text"
          data-testid="attr-input-xName"
          value={selectedNode.attrs['x:Name'] || ''}
          placeholder={`例如 ${selectedNode.tag}1`}
          onChange={(e) => setOrRemove('x:Name', e.target.value)}
          className="win-input !h-7 !text-[12px] font-mono"
        />
      </label>

      {/* Real Event Handler Wiring -> writes XAML attr AND generates matching C# method! */}
      {(() => {
        const base = (selectedNode.attrs['x:Name'] || selectedNode.tag).replace(/[^a-zA-Z0-9_]/g, '') || 'Control';
        return getWinUIEvents(selectedNode.tag).map(({ name }) => {
          const ev = { attr: name, defaultFn: `On_${base}_${name}_${selectedNode.id.replace(/[^a-zA-Z0-9_]/g, '')}` };
          const val = selectedNode.attrs[ev.attr] || '';
          return (
            <div key={ev.attr} className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[var(--text-secondary)]">{ev.attr} 事件</span>
                <button
                  type="button"
                  data-testid={`wire-event-${ev.attr}`}
                  aria-pressed={!!val}
                  onClick={() => setOrRemove(ev.attr, val ? '' : ev.defaultFn)}
                  className={`win-btn !h-5 !px-1.5 !text-[10.5px] ${val ? 'win-btn-accent' : ''}`}
                >
                  {val ? '已接线' : '+ 生成处理函数'}
                </button>
              </div>
              {val && (
                <input
                  type="text"
                  value={val}
                  onChange={(e) => setOrRemove(ev.attr, e.target.value)}
                  className="win-input !h-7 !text-[11.5px] font-mono"
                />
              )}
            </div>
          );
        });
      })()}

      {/* Data Binding (x:Bind) helpers */}
      {SUPPORTS_ITEMS_SOURCE.has(selectedNode.tag) && (
        <label className="flex flex-col gap-0.5">
          <span className="text-[10.5px] text-[var(--text-secondary)] font-mono">ItemsSource / Data Binding</span>
          <input
            type="text"
            data-testid="attr-input-ItemsSource"
            value={selectedNode.attrs.ItemsSource || ''}
            placeholder="{Binding Items}"
            onChange={(e) => setOrRemove('ItemsSource', e.target.value)}
            className="win-input !h-7 !text-[11.5px] font-mono"
          />
        </label>
      )}
      {SUPPORTS_COMMAND.has(selectedNode.tag) && (
        <label className="flex flex-col gap-0.5">
          <span className="text-[10.5px] text-[var(--text-secondary)] font-mono">Command</span>
          <input
            type="text"
            value={selectedNode.attrs.Command || ''}
            placeholder="{Binding SubmitCommand}"
            onChange={(e) => setOrRemove('Command', e.target.value)}
            className="win-input !h-7 !text-[11.5px] font-mono"
          />
        </label>
      )}
    </>
  );
}
