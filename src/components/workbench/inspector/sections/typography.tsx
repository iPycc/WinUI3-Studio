import type { Locale } from '../../../../context/I18nContext';
import { FONT_WEIGHTS, TEXT_ALIGNMENTS, TEXT_TRIMMINGS, TEXT_WRAPPINGS } from '../../../../utils/winuiPropertySchema';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { FluentSelect } from '../../../fluent/FluentControls';

interface RenderTypographySectionContext {
  selectedNode: XamlNode;
  setOrRemove: (key: string, val: string) => void;
  locale: Locale;
}

export function renderTypographySection(context: RenderTypographySectionContext) {
  const { selectedNode, setOrRemove, locale } = context;

  return (
    <>
      <div className="grid grid-cols-2 gap-1.5">
        <label className="flex flex-col gap-0.5">
          <span className="text-[10.5px] text-[var(--text-secondary)]">字号 FontSize</span>
          <input
            type="number"
            value={selectedNode.attrs.FontSize || ''}
            placeholder="14"
            onChange={(e) => setOrRemove('FontSize', e.target.value)}
            className="win-input !h-7 !px-2 !text-[12px]"
          />
        </label>
        <div className="flex flex-col gap-0.5">
          <span className="text-[10.5px] text-[var(--text-secondary)]">
            {locale === 'en-US' ? 'FontWeight' : '字重 FontWeight'}
          </span>
          <FluentSelect
            value={selectedNode.attrs.FontWeight || ''}
            onChange={(v) => setOrRemove('FontWeight', v)}
            className="!h-7 !px-2 !text-[12px]"
            options={FONT_WEIGHTS.map((w) => ({ value: w, label: w || (locale === 'en-US' ? '(Default)' : '(默认)') }))}
          />
        </div>
        {['TextBlock', 'RichTextBlock', 'TextBox', 'RichEditBox'].includes(selectedNode.tag) && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10.5px] text-[var(--text-secondary)]">
              {locale === 'en-US' ? 'TextAlignment' : '文本对齐'}
            </span>
            <FluentSelect
              value={selectedNode.attrs.TextAlignment || ''}
              onChange={(v) => setOrRemove('TextAlignment', v)}
              className="!h-7 !px-2 !text-[12px]"
              options={TEXT_ALIGNMENTS.map((a) => ({
                value: a,
                label: a || (locale === 'en-US' ? '(Default)' : '(默认)'),
              }))}
            />
          </div>
        )}
        {['TextBlock', 'RichTextBlock', 'TextBox', 'RichEditBox'].includes(selectedNode.tag) && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10.5px] text-[var(--text-secondary)]">
              {locale === 'en-US' ? 'TextWrapping' : '自动换行'}
            </span>
            <FluentSelect
              value={selectedNode.attrs.TextWrapping || ''}
              onChange={(v) => setOrRemove('TextWrapping', v)}
              className="!h-7 !px-2 !text-[12px]"
              options={TEXT_WRAPPINGS.map((w) => ({
                value: w,
                label: w || (locale === 'en-US' ? '(Default)' : '(默认)'),
              }))}
            />
          </div>
        )}
      </div>
      {['TextBlock', 'RichTextBlock'].includes(selectedNode.tag) && (
        <div className="flex flex-col gap-0.5">
          <span className="text-[10.5px] text-[var(--text-secondary)]">
            {locale === 'en-US' ? 'TextTrimming' : '文本截断 TextTrimming'}
          </span>
          <FluentSelect
            value={selectedNode.attrs.TextTrimming || ''}
            onChange={(v) => setOrRemove('TextTrimming', v)}
            className="!h-7 !px-2 !text-[12px]"
            options={TEXT_TRIMMINGS.map((tr) => ({
              value: tr,
              label: tr || (locale === 'en-US' ? '(Default)' : '(默认)'),
            }))}
          />
        </div>
      )}
    </>
  );
}
