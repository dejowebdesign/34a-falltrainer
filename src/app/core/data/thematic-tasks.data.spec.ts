import { THEMATIC_TASK_CATEGORIES } from './thematic-tasks.data';
import { ThematicTaskGroup } from '../models/thematic-task.model';

const EXPECTED = [
  { id: 'umgang-mit-menschen', name: 'Umgang mit Menschen', groups: 55, tasks: 334 },
  { id: 'gewerberecht', name: 'Gewerberecht', groups: 9, tasks: 55 },
  { id: 'datenschutz', name: 'Datenschutz', groups: 10, tasks: 63 },
  { id: 'privatrecht-bgb', name: 'Privatrecht (BGB)', groups: 9, tasks: 49 },
  { id: 'strafrecht', name: 'Strafrecht', groups: 8, tasks: 51 },
  {
    id: 'oeffentliche-sicherheit-ordnung',
    name: 'Öffentliche Sicherheit und Ordnung',
    groups: 15,
    tasks: 85,
  },
  {
    id: 'ausnahmerechte',
    name: 'Ausnahmerechte: Voraussetzungen',
    groups: 15,
    tasks: 86,
  },
  { id: 'unfallverhuetung-dguv', name: 'Unfallverhütung (DGUV)', groups: 15, tasks: 92 },
  { id: 'waffenrecht', name: 'Waffenrecht', groups: 17, tasks: 103 },
  { id: 'sicherheitstechnik', name: 'Sicherheitstechnik', groups: 30, tasks: 166 },
] as const;

function questionCount(group: ThematicTaskGroup): number {
  return group.type === 'lueckentext' ? (group.gaps?.length ?? 0) : (group.items?.length ?? 0);
}

describe('Aufgaben nach Themengebieten – Quelldaten', () => {
  it('enthält genau die zehn Sachgebiete mit vollständiger Gruppen- und Aufgabenanzahl', () => {
    expect(
      THEMATIC_TASK_CATEGORIES.map(({ id, name, groups }) => ({ id, name, groups: groups.length })),
    ).toEqual(EXPECTED.map(({ id, name, groups }) => ({ id, name, groups })));
    expect(
      THEMATIC_TASK_CATEGORIES.map((category) =>
        category.groups.reduce((sum, group) => sum + questionCount(group), 0),
      ),
    ).toEqual(EXPECTED.map(({ tasks }) => tasks));
    expect(
      THEMATIC_TASK_CATEGORIES.reduce((sum, category) => sum + category.groups.length, 0),
    ).toBe(183);
    expect(
      THEMATIC_TASK_CATEGORIES.reduce(
        (sum, category) =>
          sum + category.groups.reduce((groupSum, group) => groupSum + questionCount(group), 0),
        0,
      ),
    ).toBe(1084);
  });

  it('enthält alle vier Quellformate und prüfbare Antwortschlüssel', () => {
    const groups = THEMATIC_TASK_CATEGORIES.flatMap((category) => category.groups);
    expect(new Set(groups.map((group) => group.type))).toEqual(
      new Set(['zuordnung', 'auswahl', 'lueckentext', 'reihenfolge']),
    );
    for (const group of groups) {
      expect(group.id).toBeTruthy();
      expect(group.title).toBeTruthy();
      expect(group.intro).toBeTruthy();
      expect(group.group).toBeTruthy();
      if (group.type === 'lueckentext') {
        expect(group.textTemplate).toContain('{0}');
        for (const gap of group.gaps ?? []) {
          expect(gap.options.length).toBeGreaterThan(0);
          expect(gap.correctIndex).toBeGreaterThanOrEqual(0);
          expect(gap.correctIndex).toBeLessThan(gap.options.length);
        }
        expect(group.explanation).toBeTruthy();
      } else {
        expect(group.items?.length).toBeGreaterThan(0);
        if (group.type === 'zuordnung') expect(group.categories?.length).toBeGreaterThan(0);
        for (const item of group.items ?? []) {
          expect(item.prompt ?? item.text).toBeTruthy();
          expect(item.explanation).toBeTruthy();
          if (group.type === 'zuordnung') {
            expect(item.correctIndex).toBeGreaterThanOrEqual(0);
            expect(item.correctIndex).toBeLessThan(group.categories?.length ?? 0);
          } else if (group.type === 'auswahl') {
            expect(item.options?.length).toBeGreaterThan(0);
            expect(item.correctIndex).toBeGreaterThanOrEqual(0);
            expect(item.correctIndex).toBeLessThan(item.options?.length ?? 0);
          } else {
            expect(item.text).toBeTruthy();
          }
        }
      }
    }
  });

  it('bewahrt ausgewählte vollständige Originalaufgaben einschließlich Lückentexten und Erklärungen', () => {
    const communication = THEMATIC_TASK_CATEGORIES[0].groups.find((group) => group.id === 'l1');
    expect(communication).toEqual(
      jasmine.objectContaining({
        title: 'Lückentext: Kommunikation',
        textTemplate:
          'Bei der Kommunikation verschlüsselt der {0} die Nachricht. Der {1} entschlüsselt sie. Wenn beide die Nachricht unterschiedlich verstehen, entsteht ein {2}. Wer die gehörte Aussage mit eigenen Worten wiedergibt, übt {3} Zuhören.',
        gaps: [
          { options: ['Sender', 'Empfänger', 'Zuhörer'], correctIndex: 0 },
          { options: ['Sender', 'Empfänger', 'Chef'], correctIndex: 1 },
          { options: ['Missverständnis', 'Beweis', 'Vertrag'], correctIndex: 0 },
          { options: ['aktives', 'passives', 'lautes'], correctIndex: 0 },
        ],
        explanation:
          'Sender kodiert, Empfänger dekodiert. Unterschiedliche Deutungen führen zu Missverständnissen. Aktives Zuhören gibt das Gehörte wieder.',
      }),
    );
  });
});
