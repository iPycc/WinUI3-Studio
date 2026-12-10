import type { GuideGroup } from './types';

export const platformGuides = {
  AppWindow: ['调整桌面窗口大小、位置、显示方式和图标。', '从 WinUI Window 获取 AppWindow，再用 Resize、Move 或 Presenter 修改窗口行为。', '同时检查最小窗口尺寸、高 DPI、跨显示器和活动屏幕工作区。'],
  AppWindowTitleBar: ['自定义系统窗口标题栏颜色和部分布局。', '检查标题栏自定义支持，按需要设置 AppWindow.TitleBar，并为自绘标题栏配置拖动区域。', '保留系统按钮和交互元素所需区域，浅色与深色下都测试。'],
  TitleBar: ['在 WinUI 中放置窗口标题、图标和自定义操作。', '启用 ExtendsContentIntoTitleBar，通过 SetTitleBar 关联 TitleBar 元素。配置 Title、Subtitle 等属性。', '测试鼠标拖动、双击最大化、标题按钮及自绘内容的焦点。'],
  Windowing: ['为应用创建额外工具窗、编辑窗口或详情窗口。', '创建 Window，设置 Content，调用 Activate，并维护窗口实例及 Closed 处理。', '为每个窗口管理独立状态与生命周期。弹出对话框时使用相应窗口的 XamlRoot。'],
  Clipboard: ['把文本、位图或其他格式在应用之间共享。', '写入用 DataPackage 和 Clipboard.SetContent；读取时获取 DataPackageView 并检查格式。', '只在用户明确操作时读取内容。根据应用生命周期需求决定是否调用 Flush。'],
  ContentIsland: ['将 Composition 内容嵌入额外的桌面宿主。', '在目标 Windows App SDK 版本创建 ContentIsland，并用适合的桥接 API 接到原生宿主。', '分别验证 DPI、焦点、输入和释放顺序。这里的网页只展示 API 概念。'],
  StoragePickers: ['让用户选取打开的文件、保存路径或文件夹。', '按 SDK 选择 Microsoft.Windows.Storage.Pickers，或使用 Windows.Storage.Pickers 并初始化所属窗口。', '处理取消与无权限。配置恰当的扩展名和初始位置。'],
  AppNotification: ['应用在前台之外提示用户任务已完成或发生了事件。', '配置 AppNotificationManager，注册激活处理，用 AppNotificationBuilder 构造内容后调用 Show。', '按是否打包配置激活方式，并处理从通知按钮启动应用时的参数。'],
  BadgeNotificationManager: ['在支持的任务栏应用图标上显示小型未读计数。', '在目标 SDK 调用 BadgeNotificationManager.Current，并设置、更新或清空徽标。', '先验证应用身份与 Windows Shell 支持。应在应用内部提供同样的状态。'],
  JumpList: ['给任务栏或开始菜单的应用入口添加常用任务或历史文件。', '用 JumpList.LoadCurrentAsync 读列表，添加带启动参数的 JumpListItem，再调用 SaveAsync。', '测试打包与桌面环境支持，并用启动参数处理用户选中的动作。'],
  AccessibilityColorContrast: ['让低视力和高对比度设置用户也能识别信息。', '使用系统主题画刷，用对比度检查工具同时验证默认、悬停、禁用和选中状态。', '普通文本可用 WCAG AA 的 4.5:1 作为目标。错误和状态应提供文字或形状提示。'],
  AccessibilityKeyboard: ['支持只用键盘完成导航、编辑和执行命令。', '检查 Tab 顺序与焦点显示，用 AccessKey 或 KeyboardAccelerators 提供常用快捷入口。', '由键盘打开的浮层应能用 Esc 关闭，并把焦点还给触发控件。'],
  AccessibilityScreenReader: ['让讲述人等辅助技术读出元素名称、状态与操作。', '设置 AutomationProperties.Name、LabeledBy 或 HelpText，动态消息按需使用 LiveSetting。', '用讲述人验收真实操作流程。浏览器演示无法确认 Windows UI Automation 树。'],
} satisfies GuideGroup;

export const xamlGuides = {
  XamlResources: ['共享画刷、尺寸和模板，避免同类 XAML 块重复写值。', '把资源放在合适范围的 ResourceDictionary，使用 StaticResource 或 ThemeResource 引用。', '主题切换相关值用 ThemeResource，跨页复用资源可用 MergedDictionaries。'],
  XamlStyles: ['为同一类控件统一设置多项属性。', '用 Style 设置 TargetType 和 Setter，按需使用 x:Key 或 BasedOn。', '颜色小调整优先覆盖主题资源。替换模板前要考虑键盘、焦点和禁用视觉。'],
  Binding: ['让控件跟随视图模型、其他控件或表单状态。', '使用 Binding 绑定 DataContext，或用 x:Bind 绑定强类型成员；按需配置 Mode。', '动态更新使用属性变化通知；列表增删使用可通知的集合。'],
  Templates: ['自定义集合项的展示，或重写控件的视觉树。', '数据项布局用 DataTemplate；控件外观用 ControlTemplate 与 TemplateBinding。', '覆盖 ControlTemplate 时保留视觉状态、焦点和辅助技术交互。'],
  CustomUserControls: ['把多个控件和自身逻辑封装为可在多个页面复用的元素。', '创建 UserControl，把内容写进独立 XAML 与 code-behind，按需暴露依赖属性和事件。', '如果使用者需要全面换肤与替换模板，考虑继承 Control。'],
  CustomXamlConditionals: ['按 API 契约或设备族条件使用不同 XAML 属性。', '通过条件命名空间添加对应属性，也可在 C# 中用 ApiInformation 检测运行时支持。', 'API 契约不覆盖所有 Windows App SDK 版本差异。根据目标系统和依赖版本分别验证。'],
  ScratchPad: ['快速验证一小段控件、资源或布局的 XAML 写法。', '先写最小可运行片段，再加入资源、绑定或事件。当前工作台可将片段导入并继续编辑。', '在原生项目重新构建和运行。调试绑定、事件和视觉状态时用 Visual Studio 或 WinUI Gallery 对照。'],
} satisfies GuideGroup;
