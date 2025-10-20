export type Mode = "empathy" | "observer" | "creator";

export type EmotionTone =
  | "anger"
  | "guilt"
  | "peace"
  | "fear"
  | "hope"
  | "neutral";

export type SceneType =
  | "hub"
  | "free_roam"
  | "reconstruction"
  | "transition"
  | "coma"
  | "narration"
  | "icu_hub"
  | "flashback"
  | "dialogue"
  | "montage"
  | "ending";

export type POV = "jax" | "mia" | "leila" | "renee" | "family" | "omniscient";

export interface AccessibilityPrefs {
  auslan: boolean;
  captions: boolean;
  audioDescription: boolean;
  highContrast: boolean;
}

export interface BranchCondition {
  minEmpathy?: number;
  requiresSeenSceneIds?: string[];
  requiresMode?: Mode[];
  requiresChoiceKey?: string;
}

export interface Branch {
  id: string;
  label: string;
  targetSceneId: string;
  action?: "continue" | "end";
  condition?: BranchCondition;
}

export interface SceneMeta {
  id: string;
  chapter: number; // 0 for intro hub
  title: string;
  cluster:
    | "intro"
    | "act1"
    | "act2"
    | "act3"
    | "act4"
    | "act5"
    | "outro";
  pov?: POV;
  plot?: "A" | "B" | "main";
  tone: EmotionTone;
  description: string;
  type: SceneType;
  perspectiveOptions?: POV[];
  branches: Branch[];
}

export interface EmotionSample {
  t: number; // epoch ms
  value: number; // 0..1 normalized empathy proxy
  tone: EmotionTone;
}

export interface BreathPrint {
  empathyScore: number; // 0..100
  emotionHistory: EmotionSample[];
  mode: Mode;
  seenSceneIds: string[];
  choices: Record<string, string | boolean | number>;
  montageSelection: string[];
  preferences: AccessibilityPrefs;
}

export interface GlobalState {
  currentSceneId: string;
  mode: Mode | null;
  empathyScore: number;
  emotionHistory: EmotionSample[];
  seenSceneIds: string[];
  choices: Record<string, string | boolean | number>;
  preferences: AccessibilityPrefs;
  microphoneEnabled: boolean;
}

export interface GlobalActions {
  setMode: (mode: Mode) => void;
  goToScene: (sceneId: string) => void;
  chooseBranch: (branchId: string) => void;
  updateEmpathy: (delta: number) => void;
  recordEmotion: (sample: EmotionSample) => void;
  setPreference: <K extends keyof AccessibilityPrefs>(key: K, value: AccessibilityPrefs[K]) => void;
  setMicrophoneEnabled: (enabled: boolean) => void;
  recordChoice: (key: string, value: string | boolean | number) => void;
}

export type GlobalStore = GlobalState & GlobalActions;
