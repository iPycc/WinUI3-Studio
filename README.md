<p align="center"><img src="./public/favicon.svg" alt="WinUI3 Studio logo" width="180"></p>
<h1 align="center">WinUI3 Studio</h1>
<p align="center"><em>让WinUI开发更便捷，易上手。</em></p>

<img src="./example.png">

## 这是什么

WinUI 3 Studio 是一个在浏览器里画 Windows 原生应用原型的工具。先在组件库里试试按钮、下拉框和导航，再把需要的控件拖到工作台排列。布局定下来后，可以复制 XAML 到手头的项目，也可以导出一个 WinUI 3 工程，在 Visual Studio 里继续接事件和业务逻辑。

## 有什么功能

| 入口 | 可以做什么 |
| --- | --- |
| 组件库 | 搜索 127 个控件、设计模式和 Windows API 条目。每项提供用途、接入方式、注意事项、示例代码和微软文档。 |
| 工作台 | 创建 Window、Page 或 UserControl，拖入控件，调整属性和布局，导入或导出 XAML。也可以把页面导出为 C# WinUI 3 项目 ZIP。 |
| 图标库 | 查找 Segoe Fluent Icons 字形，复制 FontIcon 的 XAML，或把图标插入画布。 |
| 外观预览 | 切换浅色、深色、强调色和控件密度。常用控件可以查看悬停、按下、聚焦和禁用状态。 |

## 本地运行

建议用 Node.js 22.12 或更高版本。进入项目目录运行：

```bash
npm ci
npm run dev
```

打开 [http://127.0.0.1:5173](http://127.0.0.1:5173)。开发服务器只监听本机。

```bash
npm run build
npm run preview
```

生产构建输出到 `dist/`。本地工作台文档保存在当前浏览器的站点数据里，换设备或清除浏览器数据前可以先导出。

## 做一个页面

1. 在组件库里打开 `ComboBox` 或 `TextBox`，先看用法说明，再试下面的演示。
2. 选择「在工作台打开」，或在工作台新建页面，再从左侧将组件拖到画布。
3. 在右侧修改属性，通过预览检查布局，复制生成的 XAML，或导出项目 ZIP。
4. 在 Windows 上用安装了 WinUI 开发工具的 Visual Studio 打开导出项目的 `.csproj`。还原 NuGet 包，构建运行，然后补充真实数据、事件逻辑和必要权限。

## 预览和原生运行的区别

组件库和工作台使用 React 与 CSS 预览布局和交互。样式参考 WinUI 的资源值及控件模板，文字渲染、弹层对齐、高对比度、动画和系统材质可能因浏览器与系统不同而有差异。网页使用设备已安装的 Segoe Fluent Icons，设备缺少对应字体时部分字形可能无法显示。

系统通知、窗口管理、相机等条目会在组件页标明原生环境要求。导出的原生工程运行时由 Windows App SDK 渲染，交付前以实际应用为准。

设计规范和原生示例可参考 [Microsoft WinUI Gallery](https://github.com/microsoft/WinUI-Gallery)、[Windows 控件与模式](https://learn.microsoft.com/windows/apps/design/controls/) 和 [WinUI 源码](https://github.com/microsoft/microsoft-ui-xaml)。

## 源码维护

组件演示按控件拆分，工作台按状态、操作、面板和控件渲染分别组织。控件资料按类别存放，每个控件使用独立 JSON 文件。目录说明和修改入口见 [项目结构与维护](docs/project-structure.md)。

运行 `npm run build` 检查类型并生成网页。`npm test` 与 `npm run test:native` 依赖维护者本地的 `tests/` 目录（未纳入 Git），普通克隆不包含这些测试。原生工程验收需要在 Windows 上解压导出的 ZIP，使用 Visual Studio 或 .NET SDK 还原、构建和运行。
