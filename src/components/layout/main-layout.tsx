import { ControlPanel } from '@/components/sidebar/control-panel';
import { InteractiveCanvas } from '@/components/canvas/interactive-canvas';
import { Header } from '@/components/header';

export function MainLayout() {
  return (
    <div className="flex h-screen w-full bg-background font-body">
      <aside className="w-[350px] h-screen flex flex-col border-r border-border bg-card">
        <ControlPanel />
      </aside>
      <main className="flex-1 flex flex-col h-screen relative">
        <Header />
        <div className="flex-1 relative">
          <InteractiveCanvas />
        </div>
      </main>
    </div>
  );
}
