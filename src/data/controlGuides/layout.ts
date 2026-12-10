import type { GuideGroup } from './types';

export const layoutGuides = {
  Border: ['为单块内容添加背景、边框、圆角或内边距。', '设置 Background、BorderBrush、BorderThickness、CornerRadius 和 Padding，放入一个 Child。', '多项内容要先用布局容器包起来。'],
  Canvas: ['为图示、标注或自由摆放的元素指定坐标。', '对子元素设置 Canvas.Left、Canvas.Top 和 Canvas.ZIndex。', '坐标不会触发自动重排。窗口大小变化时需要按业务重新定位。'],
  Expander: ['将高级选项或次要细节折叠起来。', '设置 Header 和 Content，绑定 IsExpanded。', '初始状态应让常用内容可见。对昂贵的内容可考虑首次展开时加载。'],
  Grid: ['把窗体划分为行列，或用星号尺寸实现布局伸缩。', '配置 RowDefinitions 与 ColumnDefinitions，并对子元素设置 Grid.Row、Grid.Column 和跨行列属性。', 'Auto 随内容，星号按权重分配剩余空间，像素为固定尺寸。'],
  LayoutPanel: ['在少量子元素上使用可替换的布局算法。', '通过 Layout 指定 Layout 实例，例如 StackLayout。', '大数据集合需考虑虚拟化，通常使用支持虚拟化布局的 ItemsRepeater。'],
  RelativePanel: ['让元素相对同级元素或面板边缘对齐。', '给参照元素设置 x:Name，再使用 RelativePanel.Below、RightOf 或 AlignLeftWithPanel 等附加属性。', '避免元素互相依赖形成循环。复杂多列页面可以优先用 Grid。'],
  SplitView: ['做一块能展开或收起的侧栏和一个主内容区域。', '配置 Pane、Content、DisplayMode 和 IsPaneOpen，按需调节 CompactPaneLength。', '小窗口通常使用 Overlay，空间足够时可以用 Inline。'],
  StackPanel: ['把一组表单字段、按钮或文字沿一个方向排列。', '设置 Orientation、Spacing 和 Padding，再加入子元素。', '如果某个孩子需要占满剩余空间，考虑用 Grid 的星号布局。'],
  VariableSizedWrapGrid: ['在可换行网格中放置跨不同格数的磁贴。', '设置 ItemWidth、ItemHeight 和 MaximumRowsOrColumns，子项可用 RowSpan 或 ColumnSpan。', '适合规模有限的磁贴。数据量大时应评估虚拟化需求。'],
  WrapPanel: ['展示标签、过滤器或窄窗口下会换行的按钮。', '通过 CommunityToolkit 的命名空间使用 WrapPanel，设置 Orientation 和行列间距。', '项目需要对应的 CommunityToolkit.WinUI.Controls.Primitives 包。'],
  Viewbox: ['让固定比例的图形或自定义内容随容器缩放。', '放入单个 Child，并用 Stretch、StretchDirection 设定缩放方式。', '整页表单用 Viewbox 容易令文字和点击目标过小，优先使用响应式布局。'],
  FlipView: ['一屏展示一个可翻页项目，例如图片轮播或教程。', '绑定 ItemsSource，配置 ItemTemplate，使用 SelectedIndex 跟踪页码。', '提供当前位置和上一页、下一页操作。需要密集浏览时改用 GridView。'],
  GridView: ['以卡片网格展示文件缩略图、照片和应用。', '绑定 ItemsSource，定义 ItemTemplate，并按需配置 SelectionMode。', '大数据量下保持默认虚拟化，并避免把控件放在同方向无界的 ScrollViewer 中。'],
  ItemsRepeater: ['渲染自定义集合结构，自己负责选中、焦点和命令。', '配置 ItemsSource、ItemTemplate 和 Layout，例如 StackLayout 或 UniformGridLayout。', '它没有 ListView 的默认选中逻辑，应用需要自行补齐键盘操作与可访问性。'],
  ItemsView: ['展示带选中与调用行为的自定义布局集合。', '设置 ItemsSource、ItemTemplate、Layout 与 SelectionMode，处理 ItemInvoked。', '用 ItemContainer 承载可交互条目，具体能力以目标 SDK 版本为准。'],
  ListView: ['按行展示任务、设置项或文件记录。', '设置 ItemsSource 和 ItemTemplate。单击执行操作时配置 IsItemClickEnabled 并处理 ItemClick。', '区别“选中一行”和“打开条目”。大量数据应保留虚拟化。'],
  PullToRefresh: ['让触控用户下拉刷新内容列表。', '用 RefreshContainer 承载可滚动内容，在 RefreshRequested 中刷新数据。', '异步操作通过 GetDeferral 获取并完成延迟。给鼠标和键盘用户提供刷新入口。'],
  TableView: ['将多字段业务数据按行和列展示。', '先确认所选 TableView 实现及其 NuGet 包，再定义列、数据源和排序。', '项目内的 TableView 示例为表格布局表达，所选第三方表格的列 API、编辑和虚拟化需单独接入。'],
  TreeView: ['展示目录、项目结构等层级数据。', '配置 RootNodes，或用 ItemsSource 和模板组织层级。处理 ItemInvoked 或选中变化。', '分支很多时可在 Expanding 按需加载子项；用稳定标识保留展开状态。'],
} satisfies GuideGroup;
