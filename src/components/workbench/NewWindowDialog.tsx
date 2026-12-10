import React, { useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import type { DocumentRootKind, WindowBackdropKind, WindowStarterKind } from '../../utils/xamlEngine';
import { isXamlClassName } from '../../utils/xamlEngine';
import { ModalDialog } from '../ModalDialog';

interface NewWindowDialogProps {
  isOnboarding?: boolean;
  defaultClassName?: string;
  usedClassNames?: string[];
  onCreate: (
    title: string,
    className: string,
    backdrop: WindowBackdropKind,
    starter: WindowStarterKind,
    rootKind: DocumentRootKind
  ) => void;
  onCancel?: () => void;
}

const ROOT_KINDS: { id: DocumentRootKind; label: string }[] = [
  { id: 'Window', label: 'Window (窗口)' },
  { id: 'Page', label: 'Page (页面)' },
  { id: 'UserControl', label: 'UserControl (控件)' },
];

const STARTERS: { id: WindowStarterKind; title: string; zh: string; glyph: string }[] = [
  { id: 'blank', title: 'Blank Window', zh: '空白窗口', glyph: '\uE737' },
  { id: 'sidebar', title: 'NavigationView', zh: '侧边栏窗口', glyph: '\uE700' },
  { id: 'tabs', title: 'TabView', zh: '多标签窗口', glyph: '\uE737' },
  { id: 'split', title: 'SplitView', zh: '分栏窗口', glyph: '\uF246' },
];

const BACKDROPS: { id: WindowBackdropKind; label: string }[] = [
  { id: 'Mica', label: 'Mica' },
  { id: 'MicaAlt', label: 'Mica Alt' },
  { id: 'DesktopAcrylic', label: 'Acrylic' },
  { id: 'None', label: 'Solid' },
];

export const NewWindowDialog: React.FC<NewWindowDialogProps> = ({
  isOnboarding = false,
  defaultClassName = 'WinUI3App.MainWindow',
  usedClassNames = [],
  onCreate,
  onCancel,
}) => {
  const { t } = useI18n();
  const [title, setTitle] = useState(defaultClassName.split('.').at(-1)!);
  const [className, setClassName] = useState(defaultClassName);
  const classValid = isXamlClassName(className.trim()) && !usedClassNames.includes(className.trim());
  const [classTouched, setClassTouched] = useState(false);
  const [backdrop, setBackdrop] = useState<WindowBackdropKind>('Mica');
  const [starter, setStarter] = useState<WindowStarterKind>('sidebar');
  const [rootKind, setRootKind] = useState<DocumentRootKind>('Window');

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!classTouched) {
      const cleaned = val.replace(/[^\p{L}\p{Nd}_]/gu, '');
      const safe = isXamlClassName(cleaned) ? cleaned : cleaned ? `_${cleaned}` : 'MainWindow';
      let name = `WinUI3App.${safe}`;
      for (let index = 2; usedClassNames.includes(name); index++) name = `WinUI3App.${safe}${index}`;
      setClassName(name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!classValid) return;
    onCreate(title.trim() || 'MainWindow', className.trim() || 'WinUI3App.MainWindow', backdrop, starter, rootKind);
  };

  const card = (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md rounded-xl bg-[var(--bg-solid)] border border-[var(--stroke-card)] overflow-hidden"
      style={{ boxShadow: 'var(--shadow-dialog)' }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="px-5 pt-5 pb-4 flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className="w-7 h-7 rounded-[6px] flex items-center justify-center"
              style={{ background: 'var(--accent)', color: 'var(--accent-on)' }}
            >
              <span className="ficon text-[13px]">{'\uE737'}</span>
            </span>
            <h2 className="m-0 text-[16px] font-semibold">
              {isOnboarding ? '创建 Windows 窗口' : '新建 Windows 窗口'}
            </h2>
          </div>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              aria-label={t('wb.closeDialog')}
              className="win-btn win-btn-subtle !h-7 !w-7 !p-0"
            >
              <span className="ficon text-[10px]">{'\uE711'}</span>
            </button>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] text-[var(--text-secondary)]">文档类型 (XAML Root)</span>
          <div className="grid grid-cols-3 gap-1.5">
            {ROOT_KINDS.map((rk) => (
              <button
                key={rk.id}
                type="button"
                data-testid={`root-kind-${rk.id}`}
                aria-pressed={rootKind === rk.id}
                onClick={() => setRootKind(rk.id)}
                className={`win-btn !h-7 !px-1.5 !text-[11.5px] ${rootKind === rk.id ? 'win-btn-accent' : ''}`}
              >
                {rk.label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-1 text-[12px]">
          <span className="text-[var(--text-secondary)]">
            名称 ({rootKind === 'Window' ? 'Window Title' : rootKind})
          </span>
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="例如：MainWindow / 设置中心"
            data-testid="new-window-title"
            autoFocus={isOnboarding}
            data-initial-focus
            className="win-input w-full"
          />
        </label>

        <label className="flex flex-col gap-1 text-[12px]">
          <span className="text-[var(--text-secondary)]">XAML 类名 (x:Class)</span>
          <input
            type="text"
            value={className}
            onChange={(e) => {
              setClassTouched(true);
              setClassName(e.target.value);
            }}
            aria-invalid={!classValid}
            aria-describedby={classValid ? undefined : 'window-class-error'}
            data-testid="new-window-class"
            className="win-input w-full font-mono !text-[12.5px]"
          />
          {!classValid && (
            <span id="window-class-error" className="text-[var(--error-fg)]">
              {t('wb.invalidImportClass')}
            </span>
          )}
        </label>

        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] text-[var(--text-secondary)]">窗口基础示例</span>
          <div className="grid grid-cols-2 gap-2">
            {STARTERS.map((s) => {
              const active = starter === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  data-testid={`starter-${s.id}`}
                  aria-pressed={active}
                  onClick={() => setStarter(s.id)}
                  className="p-2.5 rounded-[6px] text-left flex items-center gap-2.5 cursor-pointer transition-colors bg-[var(--bg-control)] text-[var(--text-primary)]"
                  style={{
                    border: active ? '1.5px solid var(--accent)' : '1px solid var(--stroke-card)',
                    background: active ? 'var(--accent-subtle)' : undefined,
                  }}
                >
                  <span className="ficon text-[15px] text-[var(--accent-text)]">{s.glyph}</span>
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-semibold truncate">{s.zh}</div>
                    <div className="text-[11px] text-[var(--text-secondary)] truncate">{s.title}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] text-[var(--text-secondary)]">窗口材质 (SystemBackdrop)</span>
          <div className="grid grid-cols-4 gap-1.5">
            {BACKDROPS.map((b) => (
              <button
                key={b.id}
                type="button"
                aria-pressed={backdrop === b.id}
                onClick={() => setBackdrop(b.id)}
                className={`win-btn !h-7 !px-1.5 !text-[12px] ${backdrop === b.id ? 'win-btn-accent' : ''}`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 py-3 bg-[var(--bg-layer-alt)] border-t border-[var(--stroke-divider)] flex items-center justify-end gap-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className="win-btn">
            取消
          </button>
        )}
        <button
          type="submit"
          disabled={!classValid}
          data-testid="create-window-submit"
          className="win-btn win-btn-accent"
        >
          创建窗口
        </button>
      </div>
    </form>
  );

  if (isOnboarding) {
    return <div className="h-full w-full flex items-center justify-center p-4">{card}</div>;
  }

  return (
    <ModalDialog
      label="新建 Windows 窗口"
      onClose={() => onCancel?.()}
      className="fixed m-auto w-full max-w-md max-h-[calc(100vh-2rem)] overflow-auto bg-transparent p-0 border-0 backdrop:bg-black/45"
    >
      {card}
    </ModalDialog>
  );
};
