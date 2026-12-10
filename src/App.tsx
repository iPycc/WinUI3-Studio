import React, { useState } from 'react';
import { CapsuleNav } from './components/CapsuleNav';
import { ThemeProvider } from './context/ThemeContext';
import type { AppView, ControlGroup } from './types/winui';
import controlsData from './data/controls';
import { ControlPreview } from './components/gallery/ControlPreview';
const groups: ControlGroup[] = controlsData as ControlGroup[];
function StudioShell() {
  const [view, setView] = useState<AppView>('home');
  const [selectedId, setSelectedId] = useState('Button');
  const controls = groups.flatMap(group => group.items);
  const selected = controls.find(item => item.id === selectedId) || controls[0];
  return <div className="h-screen w-screen mica-canvas overflow-auto">
    <CapsuleNav activeView={view} onChangeView={setView} totalControls={controls.length} totalIcons={0} canvasCount={0} />
    <main className="pt-24 px-8 pb-8 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold">WinUI3 Studio</h1>
      <div className="mt-6 flex gap-8">
        <nav className="w-64 shrink-0 flex flex-col gap-4" aria-label="Components">
          {groups.map(group => <section key={group.id}>
            <h2 className="font-semibold mb-2">{group.zhTitle}</h2>
            {group.items.map(item => <button type="button" className="win-btn m-1" key={item.id} onClick={() => setSelectedId(item.id)}>{item.title}</button>)}
          </section>)}
        </nav>
        <section className="flex-1 min-w-0">
          {selected && <h2 className="text-xl mb-4">{selected.title}</h2>}
          {selected && <ControlPreview controlId={selected.id} title={selected.title} />}
        </section>
      </div>
    </main>
  </div>;
}
export const App = () => <ThemeProvider><StudioShell /></ThemeProvider>;
export default App;
