import { TestBed } from '@angular/core/testing';
import { ThematicTaskService } from './thematic-task.service';
import { ThematicTaskGroup } from '../models/thematic-task.model';

describe('ThematicTaskService', () => {
  let service: ThematicTaskService;

  beforeEach(() => {
    window.localStorage.clear();
    TestBed.configureTestingModule({ providers: [ThematicTaskService] });
    service = TestBed.inject(ThematicTaskService);
  });

  it('bewertet Zuordnung und Auswahl anhand der Quellschlüssel und erlaubt erneutes Bearbeiten', () => {
    const group = service.categories[0].groups.find((candidate) => candidate.type === 'auswahl')!;
    for (const [index, item] of (group.items ?? []).entries()) {
      service.setAnswer(group, index, item.correctIndex!);
    }
    expect(service.isReady(group)).toBeTrue();
    service.check(group);
    expect(service.score(group)).toBe(group.items!.length);
    service.retry(group);
    expect(service.score(group)).toBe(0);
    expect(service.groupProgress(group).checked).toBeFalse();
  });

  it('wertet Lückentexte und Reihenfolge aus und vergibt Teilpunkte wie in der Quelle', () => {
    const category = service.categories[0];
    service.openCategory(category);
    const blankGroup = category.groups.find((candidate) => candidate.type === 'lueckentext')!;
    for (const [index, gap] of (blankGroup.gaps ?? []).entries()) {
      service.setAnswer(blankGroup, index, gap.correctIndex);
    }
    service.check(blankGroup);
    expect(service.score(blankGroup)).toBe(blankGroup.gaps!.length);

    const orderGroup = category.groups.find((candidate) => candidate.type === 'reihenfolge')!;
    const order = service.groupProgress(orderGroup).order;
    expect(order.length).toBe(orderGroup.items!.length);
    service.check(orderGroup);
    expect(service.score(orderGroup)).toBe(
      order.reduce((score, itemIndex, position) => score + Number(itemIndex === position), 0),
    );
    service.retry(orderGroup);
    expect(service.score(orderGroup)).toBe(0);
  });

  it('speichert Antworten getrennt je Sachgebiet und stellt sie nach erneutem Öffnen wieder her', () => {
    const first = service.categories[0];
    const group = first.groups[0];
    service.openCategory(first);
    service.setAnswer(group, 0, 2);
    service.closeCategory();

    const second = service.categories[1];
    service.openCategory(second);
    expect(service.groupProgress(second.groups[0]).answers).toEqual([]);
    service.openCategory(first);
    expect(service.groupProgress(group).answers[0]).toBe(2);
    expect(window.localStorage.getItem('ft-thematic-tasks-v1-umgang-mit-menschen')).toContain(
      '"answers":[2]',
    );
  });

  it('ignoriert unvollständige Antworten und verhindert Änderungen nach der Auswertung', () => {
    const group = service.categories[0].groups.find((candidate) => candidate.type === 'zuordnung')!;
    expect(service.isReady(group)).toBeFalse();
    service.setAnswer(group, 0, 0);
    service.check(group);
    expect(service.groupProgress(group).checked).toBeFalse();
    expect(service.score(group)).toBe(0);

    for (const [index, item] of (group.items ?? []).entries()) {
      service.setAnswer(group, index, item.correctIndex!);
    }
    service.check(group);
    const snapshot = service.groupProgress(group);
    service.setAnswer(group, 0, 1);
    expect(service.groupProgress(group)).toEqual(snapshot);
    expect(service.score(group)).toBe(group.items!.length);
  });

  it('zählt den Fortschritt nur für das aktive Sachgebiet', () => {
    const category = service.categories[0];
    service.openCategory(category);
    const group = category.groups[0];
    for (const [index, item] of (group.items ?? []).entries()) {
      service.setAnswer(group, index, item.correctIndex!);
    }
    service.check(group);
    expect(service.summary().completedGroups).toBe(1);
    expect(service.summary().totalGroups).toBe(55);
    expect(service.summary().points).toBe(group.items!.length);
  });
});
