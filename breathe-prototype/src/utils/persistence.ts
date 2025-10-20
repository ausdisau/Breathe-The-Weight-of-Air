import { BreathPrint, GlobalState } from "../types";

const STORAGE_KEY = "BreathPrint.json";

export function loadBreathPrint(): Partial<BreathPrint> | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as BreathPrint;
  } catch (error) {
    console.warn("Failed to load BreathPrint:", error);
    return null;
  }
}

export function saveBreathPrint(state: GlobalState) {
  const data: BreathPrint = {
    empathyScore: state.empathyScore,
    emotionHistory: state.emotionHistory,
    mode: state.mode ?? "observer",
    seenSceneIds: state.seenSceneIds,
    choices: state.choices,
    montageSelection: [],
    preferences: state.preferences,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data, null, 2));
  } catch (error) {
    console.warn("Failed to save BreathPrint:", error);
  }
}

export function exportBreathPrint(state: GlobalState) {
  const blob = new Blob([JSON.stringify({
    empathyScore: state.empathyScore,
    emotionHistory: state.emotionHistory,
    mode: state.mode ?? "observer",
    seenSceneIds: state.seenSceneIds,
    choices: state.choices,
    preferences: state.preferences,
  }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "BreathPrint.json";
  a.click();
  URL.revokeObjectURL(url);
}
