export type ThematicTaskType = 'zuordnung' | 'auswahl' | 'lueckentext' | 'reihenfolge';

export interface ThematicTaskItem {
  prompt?: string;
  text?: string;
  correctIndex?: number;
  explanation: string;
  options?: string[];
}

export interface ThematicTaskGap {
  options: string[];
  correctIndex: number;
}

export interface ThematicTaskGroup {
  id: string;
  title: string;
  intro: string;
  group: string;
  type: ThematicTaskType;
  categories?: string[];
  items?: ThematicTaskItem[];
  textTemplate?: string;
  gaps?: ThematicTaskGap[];
  explanation?: string;
}

export interface ThematicTaskCategory {
  id: string;
  name: string;
  groups: ThematicTaskGroup[];
}

export interface ThematicTaskGroupProgress {
  answers: (number | null)[];
  order: number[];
  checked: boolean;
}

export interface ThematicTaskProgress {
  groups: Record<string, ThematicTaskGroupProgress>;
}
