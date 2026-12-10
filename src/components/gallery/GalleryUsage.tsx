import type { ControlItem } from '../../types/winui';
import { controlGuides } from '../../data/controlGuides';
import { useI18n } from '../../context/I18nContext';

export function GalleryUsage({ item }: { item: ControlItem }) {
  const { locale } = useI18n();
  const guide = controlGuides[item.id];
  const zh = locale === 'zh-CN';
  const labels = zh ? ['适用场景', '如何接入', '开发要点'] : ['When to use', 'Setup', 'Implementation notes'];
  const fidelity = item.fidelity === 'native-api'
    ? (zh ? '此处展示概念或浏览器替代交互。Windows API 的运行结果需在原生项目中验证。'
          : 'This demo illustrates the concept in a browser. Verify the Windows API in a native project.')
    : (zh ? '此处以网页模拟控件。实际外观、视觉状态和键盘行为以目标 Windows App SDK 为准。'
          : 'This is a browser approximation. Check native appearance, visual states, and keyboard behavior with your target Windows App SDK.');
  return (
    <section className="fluent-card p-4 sm:p-5" data-testid="gallery-usage" data-control-id={item.id}>
      <h2 className="m-0 text-[16px] font-semibold">{zh ? '组件用法' : 'Usage guide'}</h2>
      {guide && (
        <dl lang="zh-CN" className="grid gap-x-4 gap-y-2 mt-3 mb-0 text-sm sm:grid-cols-[max-content_1fr]">
          {guide.map((description, index) => (
            <div className="contents" key={labels[index]}>
              <dt lang={locale} className="font-semibold">{labels[index]}</dt>
              <dd className="m-0 leading-6 text-[var(--text-secondary)]">{description}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-4 mb-0 text-[13px] text-[var(--text-secondary)]">{fidelity}</p>
      {item.docs.length > 0 && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1 list-none p-0 mt-3 mb-0 text-[13px]">
          {item.docs.map(doc => (
            <li key={doc.uri}>
              <a className="text-[var(--accent-text)] underline" href={doc.uri} target="_blank" rel="noreferrer">
                {doc.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
