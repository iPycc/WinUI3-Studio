import type { GuideGroup } from './types';

export const feedbackGuides = {
  InfoBadge: ['在导航项或图标上显示未读数量或小状态点。', '设置 Value，或使用 IconSource。将 InfoBadge 放在对应的导航项上。', '要让辅助工具能读到变化，完整状态通常还应反映到导航项的可访问名称。'],
  InfoBar: ['在当前页面持续显示非模态的成功、警告或错误信息。', '绑定 IsOpen，设置 Severity、Title、Message，需要操作时配置 ActionButton。', '描述发生了什么和用户能做什么。可自动修复的问题不一定需要弹模态对话框。'],
  ProgressBar: ['显示下载、复制或安装的进度，进度值未知时展示等待动画。', '已知进度设置 Minimum、Maximum 与 Value，未知进度用 IsIndeterminate。', '完成、失败和取消时更新状态文本，避免进度条一直显示。'],
  ProgressRing: ['在卡片或较小区域显示正在忙碌。', '通过 IsActive 控制显示，已知进度时关闭 IsIndeterminate 并绑定 Value。', '耗时任务可以附上具体说明和取消入口。'],
  ToolTip: ['在鼠标停留或键盘聚焦时补充控件用途。', '用 ToolTipService.ToolTip 关联文本或 ToolTip，并按需设置 Placement。', '必须看到的信息应常驻。图标按钮仍然要设置可访问名称。'],
  ContentDialog: ['让用户确认重要操作，或填写一小段需要先完成的表单。', '设置 Title、PrimaryButtonText 和 CloseButtonText，从代码设置 XamlRoot，await ShowAsync 并处理 ContentDialogResult。', '同一个 XAML 根上要协调对话框显示。异步校验可在按钮事件里使用延迟并决定是否关闭。'],
  Flyout: ['在按钮等锚点旁显示简短的上下文内容。', '绑定到按钮的 Flyout，或通过 FlyoutBase 设置并调用 ShowAt。配置 Placement。', '如果内容是命令列表，使用 MenuFlyout 会自带更合适的键盘行为。'],
  Popup: ['在视觉树上层显示临时浮层，需要自己控制位置与关闭。', '设置 Child、IsOpen、HorizontalOffset 和 VerticalOffset，按需启用 IsLightDismissEnabled。', '应用负责焦点和键盘关闭。普通锚点浮层优先使用 Flyout。'],
  TeachingTip: ['在适当时机引导用户注意新功能。', '配置 Target、Title、Subtitle 和 PreferredPlacement，用 IsOpen 打开或关闭。', '记住用户已关闭的提示，避免每次打开页面都重新出现。'],
} satisfies GuideGroup;
