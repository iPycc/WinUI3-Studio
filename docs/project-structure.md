# 项目结构与维护

代码按功能组织。页面入口负责组合组件，状态保存在对应 Hook 中，编辑操作和渲染函数放在各自目录。移动代码时保留原有状态的生命周期，控件演示和工作台画布分别维护各自的交互。

## 目录

```text
src/
  components/
    gallery/
      previews/
        basic-input/          基础输入控件演示
        text-navigation/      文本、导航、状态和弹窗演示
        collections-layout/   集合、日期、布局和滚动演示
        system-media-design/  系统、媒体和设计条目演示
    workbench/
      WorkbenchView.tsx       工作台组合入口
      XamlCanvasRenderer.tsx  单个画布节点的状态和递归渲染入口
      PropertyInspector.tsx   属性编辑和代码编辑的组合入口
      hooks/                  工作台状态和清理操作
      actions/                导入、拖放、窗口、键盘和尺寸操作
      panels/
        canvas/               画布工具栏和窗口标签
      canvas/
        layout/               布局控件渲染
        navigation/           导航控件渲染
        input/                输入控件渲染
        text/                 文本控件渲染
        feedback/             状态和弹窗控件渲染
        display/              集合及其他显示控件渲染
      inspector/
        hooks/                属性面板状态和生成代码
        actions/              属性、子项、图标和代码编辑操作
        fields/               通用字段、折叠分区和树节点渲染
        sections/             布局、外观、事件和窗口设置等分区
    home/sections/            首页分区
    navigation/              胶囊导航的定义和强调色选择
    skeletons/               各页面的加载占位组件
  data/
    controls/
      index.ts                组件目录及显示顺序
      basicInput/             基础输入类别及独立控件资料
      .../                    其余类别
    locales/                  中文和英文界面文字
    controlGuides/            控件接入说明
    xamlTemplates/            XAML 示例模板
  utils/
    properties/
      types.ts                属性和事件类型
      geometry.ts             Thickness 和 CornerRadius 转换
      capabilities.ts         控件属性支持范围和选项
      controlSchema.ts        控件专用属性定义
      events.ts               控件事件及其参数类型
    xaml/                     XAML 解析、文档树和序列化
```

`BasicInputPreviews.tsx` 等原有预览文件、`ViewSkeleton.tsx` 和 `winuiPropertySchema.ts` 保留为导出入口。它们的实现位于相应子目录。

## 常见修改入口

| 修改内容 | 文件位置 |
| --- | --- |
| 修改某个控件的组件库演示 | `components/gallery/previews/<类别>/<控件名>Demo.tsx` |
| 修改工作台中的控件显示 | `components/workbench/canvas/<类别>/render<控件名>.tsx` |
| 增加画布控件的渲染分支 | `components/workbench/canvas/renderNodeContent.tsx` |
| 修改选择、拖放提示和节点外框 | `components/workbench/canvas/wrapSelectable.tsx` |
| 修改组件标题、标签或文档链接 | `data/controls/<类别>/<控件名>.json` |
| 增加组件目录条目 | 对应类别的 `index.ts`，以及新控件的 JSON 文件 |
| 修改属性编辑字段 | `components/workbench/inspector/fields/` |
| 修改某个属性分区 | `components/workbench/inspector/sections/` |
| 修改可编辑属性或事件 | `utils/properties/controlSchema.ts`、`events.ts` |
| 修改界面语言 | `data/locales/zh-CN.ts`、`en-US.ts` |

新增控件时，根据用途检查演示注册文件、画布渲染分支、属性定义、XAML 模板和接入说明。类别内的显示顺序由类别 `index.ts` 的 `items` 数组控制，类别顺序由 `data/controls/index.ts` 控制。

## 检查修改

```powershell
npm test
npm run build
npm run test:native
```

`npm test` 检查 XAML 文档读写、节点操作、导出内容和布局计算（需要维护者本地未提交的 tests/ 目录）。`npm run build` 执行 TypeScript 检查并构建网页。`npm run test:native` 同样依赖本地 tests/，并需要 Windows、.NET SDK 和 Python，会导出测试工程并构建，临时文件写入系统临时目录。

涉及页面交互时，运行 `npm run dev`，检查相应控件演示、工作台编辑、撤销重做、代码编辑和预览模式。
