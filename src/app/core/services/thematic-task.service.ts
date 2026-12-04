import { Injectable, computed, signal } from '@angular/core';
import { THEMATIC_TASK_CATEGORIES } from '../data/thematic-tasks.data';
import {
  ThematicTaskCategory,
  ThematicTaskGroup,
  ThematicTaskGroupProgress,
  ThematicTaskProgress,
} from '../models/thematic-task.model';

const STORAGE_PREFIX = 'ft-thematic-tasks-v1-';

@Injectable({ providedIn: 'root' })
export class ThematicTaskService {
  readonly categories = THEMATIC_TASK_CATEGORIES;
  readonly activeCategoryId = signal<string | null>(null);
  readonly progress = signal<ThematicTaskProgress>({ groups: {} });
  readonly summary = computed(() => {
    const category = this.activeCategory();
    const progress = this.progress();
    if (!category) return { completedGroups: 0, totalGroups: 0, points: 0, maxPoints: 0 };
    const completedGroups = category.groups.filter(
      (group) => progress.groups[group.id]?.checked,
    ).length;
    let points = 0;
    let maxPoints = 0;
    for (const group of category.groups) {
      const size =
        group.type === 'lueckentext' ? (group.gaps?.length ?? 0) : (group.items?.length ?? 0);
      maxPoints += size;
      points += this.score(group, progress.groups[group.id]);
    }
    return { completedGroups, totalGroups: category.groups.length, points, maxPoints };
  });

  activeCategory(): ThematicTaskCategory | undefined {
    const id = this.activeCategoryId();
    return this.categories.find((category) => category.id === id);
  }

  openCategory(category: ThematicTaskCategory): void {
    this.activeCategoryId.set(category.id);
    this.progress.set(readProgress(category.id));
  }

  closeCategory(): void {
    this.activeCategoryId.set(null);
    this.progress.set({ groups: {} });
  }

  groupProgress(group: ThematicTaskGroup): ThematicTaskGroupProgress {
    const saved = this.progress().groups[group.id];
    if (saved) return saved;
    const initial: ThematicTaskGroupProgress = {
      answers: [],
      order: group.type === 'reihenfolge' ? initialOrder(group) : [],
      checked: false,
    };
    return initial;
  }

  setAnswer(group: ThematicTaskGroup, itemIndex: number, answer: number | undefined): void {
    const current = this.groupProgress(group);
    if (current.checked) return;
    const answers = [...current.answers];
    answers[itemIndex] = answer ?? null;
    this.saveGroup(group.id, { ...current, answers });
  }

  moveOrder(group: ThematicTaskGroup, from: number, delta: -1 | 1): void {
    const current = this.groupProgress(group);
    if (current.checked || group.type !== 'reihenfolge') return;
    const to = from + delta;
    if (from < 0 || from >= current.order.length || to < 0 || to >= current.order.length) return;
    const order = [...current.order];
    [order[from], order[to]] = [order[to], order[from]];
    this.saveGroup(group.id, { ...current, order });
  }

  check(group: ThematicTaskGroup): void {
    const current = this.groupProgress(group);
    if (current.checked || !this.isReady(group, current)) return;
    this.saveGroup(group.id, { ...current, checked: true });
  }

  retry(group: ThematicTaskGroup): void {
    const order = group.type === 'reihenfolge' ? initialOrder(group) : [];
    this.saveGroup(group.id, { answers: [], order, checked: false });
  }

  isReady(group: ThematicTaskGroup, progress = this.groupProgress(group)): boolean {
    if (group.type === 'reihenfolge') return progress.order.length === (group.items?.length ?? 0);
    const count =
      group.type === 'lueckentext' ? (group.gaps?.length ?? 0) : (group.items?.length ?? 0);
    return (
      progress.answers.length >= count && progress.answers.slice(0, count).every(Number.isInteger)
    );
  }

  score(group: ThematicTaskGroup, progress = this.groupProgress(group)): number {
    if (!progress.checked) return 0;
    if (group.type === 'reihenfolge') {
      return progress.order.reduce(
        (sum, itemIndex, position) => sum + Number(itemIndex === position),
        0,
      );
    }
    const expected =
      group.type === 'lueckentext'
        ? (group.gaps?.map((gap) => gap.correctIndex) ?? [])
        : (group.items?.map((item) => item.correctIndex ?? -1) ?? []);
    return expected.reduce(
      (sum, correctIndex, index) => sum + Number(progress.answers[index] === correctIndex),
      0,
    );
  }

  private saveGroup(groupId: string, value: ThematicTaskGroupProgress): void {
    const groups = { ...this.progress().groups, [groupId]: value };
    const updated = { groups };
    this.progress.set(updated);
    const categoryId = this.activeCategoryId();
    if (!categoryId || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(`${STORAGE_PREFIX}${categoryId}`, JSON.stringify(updated));
    } catch {
      // Lernen bleibt auch ohne verfügbaren lokalen Speicher möglich.
    }
  }
}

function initialOrder(group: ThematicTaskGroup): number[] {
  const count = group.items?.length ?? 0;
  const indices = Array.from({ length: count }, (_, index) => index);
  const groupIndex = group.items?.length ? groupIndexFor(group) : 0;
  const seed = groupIndex + 2;
  indices.sort((a, b) => ((a * 13 + seed * 7 + 3) % 11) - ((b * 13 + seed * 7 + 3) % 11) || a - b);
  if (indices.every((value, index) => value === index)) indices.reverse();
  return indices;
}

function groupIndexFor(group: ThematicTaskGroup): number {
  for (const category of THEMATIC_TASK_CATEGORIES) {
    const index = category.groups.findIndex((candidate) => candidate.id === group.id);
    if (index >= 0) return index;
  }
  return 0;
}

function readProgress(categoryId: string): ThematicTaskProgress {
  if (typeof window === 'undefined') return { groups: {} };
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${categoryId}`);
    if (!raw) return { groups: {} };
    const parsed: unknown = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !('groups' in parsed) ||
      !parsed.groups ||
      typeof parsed.groups !== 'object'
    ) {
      return { groups: {} };
    }
    return parsed as ThematicTaskProgress;
  } catch {
    return { groups: {} };
  }
}
