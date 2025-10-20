export type Mode = 'Empathy' | 'Observer' | 'Creator';

export interface SceneNodeBase {
  id: string;
  type:
    | 'calibration'
    | 'choice'
    | 'free-roam'
    | 'branching'
    | 'tap-sync'
    | 'transition'
    | 'sphere'
    | 'explore'
    | 'overlay'
    | 'flashback'
    | 'switch'
    | 'sequence'
    | 'dialogue'
    | 'perspective'
    | 'conditional'
    | 'linear'
    | 'bio'
    | 'builder'
    | 'ending';
  emotion?:
    | 'neutral'
    | 'energy'
    | 'fear'
    | 'shock'
    | 'numb'
    | 'fragility'
    | 'care'
    | 'faith'
    | 'isolation'
    | 'nostalgia'
    | 'tension'
    | 'hope'
    | 'conflict'
    | 'flux'
    | 'vulnerability'
    | 'resolve'
    | 'intimacy'
    | 'presence'
    | 'agency'
    | 'acceptance'
    | 'connection';
}

export interface ChoiceNode extends SceneNodeBase {
  type: 'choice';
  options: Mode[];
}

export type SceneNode = SceneNodeBase | ChoiceNode;

export interface Chapter {
  id: number;
  title: string;
  description?: string;
  hub?: boolean;
  nodes: SceneNode[];
  branches: Record<string, { to?: number; label?: string } | { end: true } | any>;
}

export interface SceneGraphMeta {
  title: string;
  version: number;
  modes: Mode[];
  acts: { id: string; chapters: number[]; label: string }[];
}

export interface SceneGraph {
  meta: SceneGraphMeta;
  chapters: Chapter[];
}
