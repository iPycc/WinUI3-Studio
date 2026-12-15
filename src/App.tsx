import React,{ lazy,Suspense,useEffect,useMemo,useRef,useState } from 'react';
import { CapsuleNav } from './components/CapsuleNav';
import { HomeView } from './components/home/HomeView';
import { ViewSkeleton } from './components/ViewSkeleton';
import { ThemeProvider } from './context/ThemeContext';
import controlsData from './data/controls';
import iconsData from './data/icons.json';
import type { AppView,ControlGroup,ControlItem,FluentIconItem } from './types/winui';
import type { WindowDoc,WindowStarterKind } from './utils/xamlEngine';
import {
appendChildNode,
createCleanXamlNode,
createWindowDocument,
DEFAULT_APP_RESOURCES_XAML,
isStoredWindowDocument,
nextAvailableClassName,
nextNodeId,
} from './utils/xamlEngine';

const ControlGalleryView = lazy(() => import('./components/gallery/ControlGalleryView').then(module => ({ default: module.ControlGalleryView })));
const WorkbenchView = lazy(() => import('./components/workbench/WorkbenchView').then(module => ({ default: module.WorkbenchView })));
const FontIconBrowserView = lazy(() => import('./components/icons/FontIconBrowserView').then(module => ({ default: module.FontIconBrowserView })));

const GROUPS = controlsData as ControlGroup[];
const ICONS = iconsData as FluentIconItem[];

const STORAGE_KEY = 'winui3_workbench_windows_v2';

function loadSavedWorkspace(): { windows: WindowDoc[]; activeWindowId: string | null; appResourcesXaml: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { windows: [], activeWindowId: null, appResourcesXaml: DEFAULT_APP_RESOURCES_XAML };
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.windows)) {
      const ids = new Set<string>();
      const windows = parsed.windows.filter((doc: unknown): doc is WindowDoc => {
        if (!isStoredWindowDocument(doc) || ids.has(doc.id)) return false;
        ids.add(doc.id);
        return true;
      });
      return {
        windows,
        activeWindowId: ids.has(parsed.activeWindowId) ? parsed.activeWindowId : windows[0]?.id ?? null,
        appResourcesXaml: typeof parsed.appResourcesXaml === 'string' ? parsed.appResourcesXaml : DEFAULT_APP_RESOURCES_XAML,
      };
    }
  } catch {
    // ignore corrupt localStorage
  }
  return { windows: [], activeWindowId: null, appResourcesXaml: DEFAULT_APP_RESOURCES_XAML };
}

const AppShell: React.FC = () => {
  const initial = useMemo(() => loadSavedWorkspace(), []);
  const [saveFailed, setSaveFailed] = useState(false);
  const [activeView, setActiveView] = useState<AppView>('home');
  const [selectedControlId, setSelectedControlId] = useState<string>('Button');
  type Workspace = Pick<typeof initial, 'windows' | 'appResourcesXaml'>;
  type History = { current: Workspace; past: Workspace[]; future: Workspace[] };
  const [history, setHistory] = useState<History>({ current: initial, past: [], future: [] });
  const historyRef = useRef(history);
  const { current: { windows, appResourcesXaml }, past, future } = history;
  const publishHistory = (next: History) => {
    historyRef.current = next;
    setHistory(next);
  };
  const commitWorkspace = (update: (workspace: Workspace) => Workspace) => {
    const { current, past } = historyRef.current;
    const next = update(current);
    if (next === current) return;
    publishHistory({ current: next, past: [...past.slice(-59), current], future: [] });
  };
  const commitWindows = (update: (docs: WindowDoc[]) => WindowDoc[]) => {
    commitWorkspace(current => {
      const windows = update(current.windows);
      const unchanged = windows.length === current.windows.length && windows.every((doc, i) => doc === current.windows[i]);
      return unchanged ? current : { ...current, windows };
    });
  };
  const undo = () => {
    const { current, past, future } = historyRef.current;
    const previous = past.at(-1);
    if (!previous) return false;
    publishHistory({ current: previous, past: past.slice(0, -1), future: [current, ...future.slice(0, 59)] });
    return true;
  };
  const redo = () => {
    const { current, past, future } = historyRef.current;
    const [next, ...rest] = future;
    if (!next) return false;
    publishHistory({ current: next, past: [...past.slice(-59), current], future: rest });
    return true;
  };
  const [activeWindowId, setActiveWindowId] = useState<string | null>(initial.activeWindowId);
  const setAppResourcesXaml = (code: string) => {
    commitWorkspace(current => current.appResourcesXaml === code ? current : { ...current, appResourcesXaml: code });
  };
  const xamlDrafts = useRef(new Map<string, { text: string; base: string }>());

  useEffect(() => {
    if (history.current === initial && history.future.length === 0 && activeWindowId === initial.activeWindowId) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ windows, activeWindowId, appResourcesXaml }));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }, [history.current, history.future.length, initial, windows, activeWindowId, appResourcesXaml]);

  const totalControls = useMemo(
    () => GROUPS.reduce((s, g) => s + g.items.length, 0),
    []
  );

  const insertIntoActiveOrNewWindow = (node: ReturnType<typeof createCleanXamlNode>) => {
    const current = historyRef.current.current.windows;
    if (current.length === 0) {
      const doc = createWindowDocument('MainWindow', 'WinUI3App.MainWindow', 'Mica', 'blank');
      doc.root = appendChildNode(doc.root, doc.root.id, node);
      commitWindows(() => [doc]);
      setActiveWindowId(doc.id);
    } else {
      const targetId = current.find(w => w.id === activeWindowId)?.id ?? current[0].id;
      const target = current.find(w => w.id === targetId)!;
      const root = appendChildNode(target.root, target.root.id, node);
      if (root === target.root) {
        window.alert('当前根控件不支持添加此内容，请先在工作台选择合适的容器。');
        setActiveView('builder');
        return;
      }
      commitWindows(prev => prev.map(w => w.id === targetId ? { ...w, root } : w));
    }
    setActiveView('builder');
  };

  const handleAddControlToBuilder = (item: ControlItem) => {
    insertIntoActiveOrNewWindow(createCleanXamlNode(item.id, item.title));
  };

  const handleInsertIconToBuilder = (code: string) => {
    insertIntoActiveOrNewWindow({
      id: nextNodeId(),
      tag: 'FontIcon',
      attrs: { FontFamily: 'Segoe Fluent Icons', Glyph: `&#x${code};`, FontSize: '24' },
      children: [],
    });
  };

  const handleQuickCreateWindow = (starter: WindowStarterKind) => {
    const current = historyRef.current.current.windows;
    const defaultTitle = current.length === 0 ? 'MainWindow' : `Window${current.length + 1}`;
    const className = nextAvailableClassName(`WinUI3App.${defaultTitle}`, current);
    const doc = createWindowDocument(className.split('.').at(-1)!, className, 'Mica', starter, 'Window');
    commitWindows(prev => [...prev, doc]);
    setActiveWindowId(doc.id);
    setActiveView('builder');
  };

  const handleOpenWindow = (windowId: string) => {
    setActiveWindowId(windowId);
    setActiveView('builder');
  };

  return (
    <div className="h-screen w-screen overflow-hidden mica-canvas relative">
      {saveFailed && <div role="alert" className="absolute bottom-4 left-4 right-4 z-50 p-3 rounded bg-[var(--error-bg)] text-[var(--error-fg)]">
        工作区保存失败 / Workspace could not be saved. 请导出 XAML 或 ZIP 备份。
      </div>}
      <CapsuleNav
        activeView={activeView}
        onChangeView={setActiveView}
        totalControls={totalControls}
        totalIcons={ICONS.length}
        canvasCount={windows.length}
      />

      {activeView === 'home' && (
        <HomeView
          groups={GROUPS}
          totalControls={totalControls}
          totalIcons={ICONS.length}
          windows={windows}
          onNavigate={setActiveView}
          onQuickCreateWindow={handleQuickCreateWindow}
          onOpenWindow={handleOpenWindow}
          onSelectControl={setSelectedControlId}
        />
      )}

      <Suspense fallback={<ViewSkeleton view={activeView} hasWindows={windows.length > 0} />}>
        {activeView === 'builder' && (
          <WorkbenchView
            groups={GROUPS}
            windows={windows}
            commitWindows={commitWindows}
            canUndo={past.length > 0}
            canRedo={future.length > 0}
            undo={undo}
            redo={redo}
            activeWindowId={activeWindowId}
            setActiveWindowId={setActiveWindowId}
            xamlDrafts={xamlDrafts.current}
            appResourcesXaml={appResourcesXaml}
            setAppResourcesXaml={setAppResourcesXaml}
          />
        )}

        {activeView === 'gallery' && (
          <ControlGalleryView
            groups={GROUPS}
            selectedId={selectedControlId}
            onSelectControl={setSelectedControlId}
            onAddToBuilder={handleAddControlToBuilder}
          />
        )}

        {activeView === 'icons' && (
          <FontIconBrowserView
            icons={ICONS}
            onInsertIconToBuilder={handleInsertIconToBuilder}
          />
        )}
      </Suspense>
    </div>
  );
};

export const App: React.FC = () => (
  <ThemeProvider>
    <AppShell />
  </ThemeProvider>
);

export default App;
