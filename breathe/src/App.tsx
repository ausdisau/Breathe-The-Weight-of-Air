import './App.css';
import { AppStateProvider } from './state/store';
import { HUD, SideNav, Timeline, Viewport } from './components/UI';
import { useEmotionSensors } from './lib/sensors';

function SensorsMount() {
  useEmotionSensors();
  return null;
}

export default function App() {
  return (
    <AppStateProvider>
      <SensorsMount />
      <div
        style={{
          minHeight: '100dvh',
          display: 'grid',
          gridTemplateColumns: '280px 1fr',
          gridTemplateRows: 'auto 1fr auto',
          gap: 16,
          padding: 16,
          background: '#0b1020',
          color: '#e5e7eb',
          fontFamily: 'system-ui, Inter, sans-serif'
        }}
      >
        <header style={{ gridColumn: '1 / -1' }}>
          <HUD />
        </header>
        <aside>
          <SideNav />
        </aside>
        <main>
          <Viewport />
        </main>
        <footer style={{ gridColumn: '1 / -1' }}>
          <Timeline />
        </footer>
      </div>
    </AppStateProvider>
  );
}
