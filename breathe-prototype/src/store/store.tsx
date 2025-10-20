import React, { createContext, useContext, useMemo, useReducer } from "react";
import type { GlobalActions, GlobalState, GlobalStore, Mode, EmotionSample, AccessibilityPrefs } from "../types";
import scenes from "../data/scenes.json";
import { saveBreathPrint, loadBreathPrint } from "../utils/persistence";

interface ActionSetMode { type: "setMode"; mode: Mode }
interface ActionGoTo { type: "goTo"; sceneId: string }
interface ActionChooseBranch { type: "chooseBranch"; branchId: string; targetSceneId: string }
interface ActionEmpathy { type: "empathy"; delta: number }
interface ActionRecordEmotion { type: "recordEmotion"; sample: EmotionSample }
interface ActionPref { type: "pref"; key: keyof AccessibilityPrefs; value: AccessibilityPrefs[keyof AccessibilityPrefs] }
interface ActionMic { type: "mic"; enabled: boolean }
interface ActionChoice { type: "choice"; key: string; value: string | boolean | number }

const defaultPrefs: AccessibilityPrefs = {
  auslan: false,
  captions: true,
  audioDescription: false,
  highContrast: false,
};

const persisted = typeof window !== "undefined" ? loadBreathPrint() : null;

const initialState: GlobalState = {
  currentSceneId: "intro_hub",
  mode: null,
  empathyScore: persisted?.empathyScore ?? 30,
  emotionHistory: persisted?.emotionHistory ?? [],
  seenSceneIds: persisted?.seenSceneIds ?? [],
  choices: persisted?.choices ?? {},
  preferences: persisted?.preferences ?? defaultPrefs,
  microphoneEnabled: false,
};

function reducer(state: GlobalState, action:
  | ActionSetMode | ActionGoTo | ActionChooseBranch | ActionEmpathy | ActionRecordEmotion | ActionPref | ActionMic | ActionChoice
): GlobalState {
  switch (action.type) {
    case "setMode": {
      const next = { ...state, mode: action.mode };
      saveBreathPrint(next);
      return next;
    }
    case "goTo": {
      const next = { ...state, currentSceneId: action.sceneId, seenSceneIds: state.seenSceneIds.includes(action.sceneId) ? state.seenSceneIds : [...state.seenSceneIds, action.sceneId] };
      saveBreathPrint(next);
      return next;
    }
    case "chooseBranch": {
      const next = { ...state, currentSceneId: action.targetSceneId, seenSceneIds: state.seenSceneIds.includes(action.targetSceneId) ? state.seenSceneIds : [...state.seenSceneIds, action.targetSceneId] };
      saveBreathPrint(next);
      return next;
    }
    case "empathy": {
      const clamped = Math.max(0, Math.min(100, state.empathyScore + action.delta));
      const next = { ...state, empathyScore: clamped };
      saveBreathPrint(next);
      return next;
    }
    case "recordEmotion": {
      const history = [...state.emotionHistory, action.sample].slice(-1000);
      const next = { ...state, emotionHistory: history };
      return next;
    }
    case "pref": {
      const prefs = { ...state.preferences, [action.key]: action.value } as AccessibilityPrefs;
      const next = { ...state, preferences: prefs };
      saveBreathPrint(next);
      return next;
    }
    case "mic": {
      const next = { ...state, microphoneEnabled: action.enabled };
      return next;
    }
    case "choice": {
      const next = { ...state, choices: { ...state.choices, [action.key]: action.value } };
      saveBreathPrint(next);
      return next;
    }
    default:
      return state;
  }
}

const StoreContext = createContext<GlobalStore | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const actions: GlobalActions = useMemo(() => ({
    setMode: (mode) => dispatch({ type: "setMode", mode }),
    goToScene: (sceneId) => dispatch({ type: "goTo", sceneId }),
    chooseBranch: (branchId) => {
      const scene = scenes.find(s => s.id === state.currentSceneId);
      const branch = scene?.branches.find(b => b.id === branchId);
      if (!branch) return;
      dispatch({ type: "chooseBranch", branchId, targetSceneId: branch.targetSceneId });
    },
    updateEmpathy: (delta) => dispatch({ type: "empathy", delta }),
    recordEmotion: (sample) => dispatch({ type: "recordEmotion", sample }),
    setPreference: (key, value) => dispatch({ type: "pref", key, value }),
    setMicrophoneEnabled: (enabled) => dispatch({ type: "mic", enabled }),
    recordChoice: (key, value) => dispatch({ type: "choice", key, value }),
  }), [state.currentSceneId]);

  const value: GlobalStore = useMemo(() => ({ ...state, ...actions }), [state, actions]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): GlobalStore {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("StoreProvider missing");
  return ctx;
}
