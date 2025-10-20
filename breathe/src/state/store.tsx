import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { Mode } from '../types/scene';

export interface Preferences {
  captions: boolean;
  auslan: boolean;
  audioDescription: boolean;
}

export interface BreathPrint {
  empathy: number; // 0..1
  interactions: number;
  lastUpdated: number;
  mode: Mode | null;
}

interface AppState {
  mode: Mode | null;
  setMode: (m: Mode) => void;
  chapterId: number;
  setChapterId: (id: number) => void;
  preferences: Preferences;
  setPreferences: (p: Partial<Preferences>) => void;
  breathPrint: BreathPrint;
  recordInteraction: (deltaEmpathy: number) => void;
}

const DEFAULT_PREFS: Preferences = { captions: true, auslan: false, audioDescription: false };
const BREATHPRINT_KEY = 'BreathPrint.json';

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<Mode | null>(null);
  const [chapterId, setChapterId] = useState<number>(1);
  const [preferences, setPreferencesState] = useState<Preferences>(() => {
    try {
      const raw = localStorage.getItem('preferences');
      if (raw) return { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Preferences) };
    } catch {}
    return DEFAULT_PREFS;
  });
  const savingRef = useRef(false);

  const [breathPrint, setBreathPrint] = useState<BreathPrint>(() => {
    try {
      const raw = localStorage.getItem(BREATHPRINT_KEY);
      if (raw) return JSON.parse(raw) as BreathPrint;
    } catch (_) {}
    return { empathy: 0.5, interactions: 0, lastUpdated: Date.now(), mode: null };
  });

  useEffect(() => {
    if (savingRef.current) return;
    savingRef.current = true;
    try {
      localStorage.setItem(BREATHPRINT_KEY, JSON.stringify(breathPrint));
    } finally {
      savingRef.current = false;
    }
  }, [breathPrint]);

  function setMode(m: Mode) {
    setModeState(m);
    setBreathPrint((bp) => ({ ...bp, mode: m, lastUpdated: Date.now() }));
  }

  function setPreferences(p: Partial<Preferences>) {
    setPreferencesState((prev) => {
      const next = { ...prev, ...p };
      try {
        localStorage.setItem('preferences', JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function recordInteraction(deltaEmpathy: number) {
    setBreathPrint((bp) => {
      const empathy = Math.max(0, Math.min(1, bp.empathy + deltaEmpathy));
      return { empathy, interactions: bp.interactions + 1, lastUpdated: Date.now(), mode: bp.mode };
    });
  }

  const value = useMemo<AppState>(
    () => ({ mode, setMode, chapterId, setChapterId, preferences, setPreferences, breathPrint, recordInteraction }),
    [mode, chapterId, preferences, breathPrint]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppState {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
