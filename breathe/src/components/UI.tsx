import { useMemo } from 'react';
import { useAppState } from '../state/store';
import { getSceneGraph, getNextChapterId } from '../lib/sceneLoader';
import type { Mode } from '../types/scene';

export function HUD() {
  const { preferences, setPreferences, breathPrint } = useAppState();
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <button onClick={() => setPreferences({ captions: !preferences.captions })}>
        CC {preferences.captions ? 'On' : 'Off'}
      </button>
      <button onClick={() => setPreferences({ auslan: !preferences.auslan })}>AUSLAN {preferences.auslan ? 'On' : 'Off'}</button>
      <button onClick={() => setPreferences({ audioDescription: !preferences.audioDescription })}>
        AD {preferences.audioDescription ? 'On' : 'Off'}
      </button>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
        <span>Empathy</span>
        <BreathingIndicator level={breathPrint.empathy} />
      </div>
    </div>
  );
}

export function BreathingIndicator({ level }: { level: number }) {
  const size = 16 + level * 24;
  const color = `hsl(${180 + (1 - level) * 120} 70% 60%)`;
  return (
    <div
      role="progressbar"
      aria-label="Breathing indicator"
      style={{ width: size, height: size, borderRadius: '50%', background: color, transition: 'all 400ms ease' }}
    />
  );
}

export function SideNav() {
  const graph = getSceneGraph();
  const { chapterId, setChapterId } = useAppState();
  return (
    <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {graph.chapters.map((c) => (
        <button key={c.id} onClick={() => setChapterId(c.id)} style={{ fontWeight: c.id === chapterId ? 700 : 400 }}>
          {c.id.toString().padStart(2, '0')} · {c.title}
        </button>
      ))}
    </nav>
  );
}

export function Timeline() {
  const graph = getSceneGraph();
  const { chapterId, setChapterId } = useAppState();
  return (
    <input
      aria-label="Emotional timeline"
      type="range"
      min={1}
      max={graph.chapters.length}
      value={chapterId}
      onChange={(e) => setChapterId(Number((e.target as HTMLInputElement).value))}
      style={{ width: '100%' }}
    />
  );
}

export function IntroHub() {
  const { setMode, recordInteraction } = useAppState();
  const choose = (m: Mode) => {
    setMode(m);
    recordInteraction(m === 'Empathy' ? 0.1 : m === 'Observer' ? 0 : 0.05);
  };

  return (
    <div style={{ display: 'grid', gap: 16, placeItems: 'center' }}>
      <p style={{ opacity: 0.8 }}>Breathe in as the circle expands. Tap when it peaks.</p>
      <BreathingCalibration />
      <div style={{ display: 'flex', gap: 12 }}>
        <button onClick={() => choose('Empathy')}>Empathy Mode</button>
        <button onClick={() => choose('Observer')}>Observer Mode</button>
        <button onClick={() => choose('Creator')}>Creator Mode</button>
      </div>
    </div>
  );
}

function BreathingCalibration() {
  const { recordInteraction } = useAppState();
  const t = Date.now() / 1000;
  // Simple pulse between 0.2 and 1.0 over time
  const phase = (Math.sin(t) + 1) / 2; // 0..1
  const level = 0.2 + phase * 0.8;
  return (
    <div
      onClick={() => recordInteraction(0.02)}
      style={{ cursor: 'pointer' }}
      title="Tap at the peak to calibrate"
    >
      <BreathingIndicator level={level} />
    </div>
  );
}

export function Viewport() {
  const { chapterId, setChapterId, breathPrint } = useAppState();
  const graph = getSceneGraph();
  const chapter = useMemo(() => graph.chapters.find((c) => c.id === chapterId), [graph, chapterId]);

  if (!chapter) return <div>Missing chapter</div>;

  const hueBase = 200; // cool base
  const emotionShift = emotionToHueShift(chapter.nodes[0]?.emotion);
  const empathyWarm = breathPrint.empathy * 40; // shift towards warm with empathy
  const hue = (hueBase + emotionShift + empathyWarm) % 360;
  const bg = `radial-gradient(120% 120% at 50% 50%, hsl(${hue} 40% 16%), hsl(${hue} 60% 6%))`;

  return (
    <div style={{
      flex: 1,
      minHeight: 360,
      borderRadius: 16,
      background: bg,
      color: 'white',
      padding: 24,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: 'inset 0 0 120px rgba(255,255,255,0.06)'
    }}>
      <div style={{ textAlign: 'center', maxWidth: 640 }}>
        <h2 style={{ margin: 0 }}>{chapter.title}</h2>
        {chapter.description ? <p style={{ opacity: 0.7 }}>{chapter.description}</p> : null}
        {chapter.hub ? <IntroHub /> : null}
        <div style={{ marginTop: 16 }}>
          {(() => {
            const branches: any = chapter.branches;
            if (Array.isArray(branches?.choice)) {
              return (
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                  {branches.choice.map((c: any) => (
                    <button key={c.label} onClick={() => setChapterId(c.to)}>{c.label}</button>
                  ))}
                </div>
              );
            }
            const next = getNextChapterId(chapter.id);
            if (next) {
              return (
                <button onClick={() => setChapterId(next)}>
                  Continue → Chapter {String(next).padStart(2, '0')}
                </button>
              );
            }
            // Endings in chapter 20
            if (chapter.id === 20) {
              return (
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                  <button onClick={() => alert('Ending: Silent Resolution')}>Silent Resolution</button>
                  <button onClick={() => alert('Ending: Shared Breath')}>Shared Breath</button>
                </div>
              );
            }
            return null;
          })()}
        </div>
      </div>
    </div>
  );
}

function emotionToHueShift(emotion?: string): number {
  switch (emotion) {
    case 'fear':
    case 'shock':
    case 'isolation':
      return -40; // colder
    case 'care':
    case 'hope':
    case 'acceptance':
    case 'connection':
      return 40; // warmer
    case 'conflict':
    case 'tension':
      return 10;
    case 'nostalgia':
      return 25;
    default:
      return 0;
  }
}
