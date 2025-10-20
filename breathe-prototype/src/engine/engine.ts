import scenes from "../data/scenes.json";
import type { Branch, GlobalState, SceneMeta } from "../types";

export function getScene(sceneId: string): SceneMeta | undefined {
  return scenes.find((s) => s.id === sceneId);
}

export function getChapters(): number[] {
  const chapters = new Set<number>();
  scenes.forEach((s) => chapters.add(s.chapter));
  return Array.from(chapters).sort((a, b) => a - b);
}

export function getScenesForChapter(chapter: number): SceneMeta[] {
  return scenes.filter((s) => s.chapter === chapter);
}

export function evaluateBranchCondition(branch: Branch, state: GlobalState): boolean {
  const c = branch.condition;
  if (!c) return true;
  if (typeof c.minEmpathy === "number" && state.empathyScore < c.minEmpathy) return false;
  if (c.requiresSeenSceneIds && !c.requiresSeenSceneIds.every((id) => state.seenSceneIds.includes(id))) return false;
  if (c.requiresMode && state.mode && !c.requiresMode.includes(state.mode)) return false;
  if (c.requiresChoiceKey && !state.choices[c.requiresChoiceKey]) return false;
  return true;
}

export function getAvailableBranches(scene: SceneMeta, state: GlobalState): Branch[] {
  return scene.branches.filter((b) => evaluateBranchCondition(b, state));
}

export function autoChooseBranch(scene: SceneMeta, state: GlobalState): Branch | null {
  const branches = getAvailableBranches(scene, state);
  if (branches.length === 0) return null;
  return branches[0];
}

export function computeToneColor(tone: SceneMeta["tone"], empathyScore: number): string {
  const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
  const e = empathyScore / 100;
  switch (tone) {
    case "anger":
      return `hsl(${clamp(10 + 20 * e, 0, 360)} 80% 45%)`;
    case "guilt":
      return `hsl(${clamp(300 - 40 * e, 0, 360)} 60% 40%)`;
    case "peace":
      return `hsl(${clamp(160 + 20 * e, 0, 360)} 45% 55%)`;
    case "fear":
      return `hsl(${clamp(220 - 20 * e, 0, 360)} 50% 35%)`;
    case "hope":
      return `hsl(${clamp(120 + 40 * e, 0, 360)} 60% 55%)`;
    case "neutral":
    default:
      return `hsl(${clamp(200, 0, 360)} 10% 50%)`;
  }
}

export function smoothScrollToChapter(container: HTMLElement, index: number) {
  container.scrollTo({ left: index * 64, behavior: "smooth" });
}
