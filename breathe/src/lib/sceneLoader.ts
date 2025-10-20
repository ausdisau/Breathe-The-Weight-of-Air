import sceneGraph from '../data/sceneGraph.json';
import type { SceneGraph, Chapter } from '../types/scene';

export function getSceneGraph(): SceneGraph {
  return sceneGraph as unknown as SceneGraph;
}

export function getChapterById(id: number): Chapter | undefined {
  const graph = getSceneGraph();
  return graph.chapters.find((c) => c.id === id);
}

export function getNextChapterId(currentId: number, choiceKey?: string): number | null {
  const chapter = getChapterById(currentId);
  if (!chapter) return null;
  const branches: any = chapter.branches || {};
  if (choiceKey && branches[choiceKey]?.to) return branches[choiceKey].to as number;
  if (branches.to) return branches.to as number;
  if (branches.default?.to) return branches.default.to as number;
  return null;
}
