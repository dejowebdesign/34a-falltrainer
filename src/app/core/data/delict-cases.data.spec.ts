import { CASE_LEVELS, DELICT_CASES, casesByLevel, caseSolutionFor, getDelictCase } from './delict-cases.data';
import { SCENARIOS } from './scenarios.data';
import { getDelict } from './delict-structure.data';
import { assessDelict } from '../rules/delict-structure-engine';

/**
 * Die Fallarbeit muss zur Prüfungslogik passen. Diese Spec lässt die Engine die
 * dokumentierten Antworten jedes Falls auswerten und vergleicht das Ergebnis –
 * eine Musterlösung, die nicht zum Katalog passt, fällt hier auf.
 */
describe('Fallarbeit – Datenintegrität', () => {
  it('enthält eindeutige Fälle und Tatsachen', () => {
    const caseIds = DELICT_CASES.map((entry) => entry.id);
    expect(new Set(caseIds).size).toBe(caseIds.length);
    for (const entry of DELICT_CASES) {
      const factIds = entry.facts.map((fact) => fact.id);
      expect(new Set(factIds).size)
        .withContext(`Doppelte Tatsachen in ${entry.id}`)
        .toBe(factIds.length);
      expect(entry.facts.length).toBeGreaterThan(2);
      expect(entry.facts.filter((fact) => fact.relevant).length).toBeGreaterThan(0);
    }
  });

  it('deckt alle drei Niveaus mit je zwei Fällen ab', () => {
    for (const level of [1, 2, 3] as const) {
      expect(casesByLevel(level).length).withContext(`Niveau ${level}`).toBe(2);
      expect(CASE_LEVELS[level].label).toContain(`Niveau ${level}`);
    }
  });

  it('verweist nur auf vorhandene Delikte, Merkmale und Tatsachen', () => {
    for (const entry of DELICT_CASES) {
      const delicts = entry.delictIds.map((id) => getDelict(id));
      expect(delicts.every(Boolean)).withContext(`Unbekanntes Delikt in ${entry.id}`).toBe(true);
      const checkIds = new Set(delicts.flatMap((delict) => delict!.checks.map((check) => check.id)));
      const factIds = new Set(entry.facts.map((fact) => fact.id));

      for (const link of entry.factLinks) {
        expect(checkIds.has(link.checkId))
          .withContext(`Merkmal ${link.checkId} fehlt in ${entry.id}`)
          .toBe(true);
        expect(link.factIds.length).toBeGreaterThan(0);
        for (const factId of link.factIds) {
          expect(factIds.has(factId))
            .withContext(`Tatsache ${factId} fehlt in ${entry.id}`)
            .toBe(true);
        }
      }

      for (const solution of entry.solutions) {
        expect(entry.delictIds).toContain(solution.delictId);
        for (const checkId of Object.keys(solution.tatbestandAnswers)) {
          expect(checkIds.has(checkId))
            .withContext(`Antwort zu unbekanntem Merkmal ${checkId} in ${entry.id}`)
            .toBe(true);
        }
      }
    }
  });

  it('gibt das Delikt nur auf Niveau 1 vor', () => {
    for (const entry of DELICT_CASES) {
      expect(entry.givenDelict).toBe(entry.level === 1);
      if (entry.level === 1) {
        expect(entry.delictIds.length).toBe(1);
        expect(entry.solutions.length).toBe(1);
      }
    }
  });

  it('prüft auf Niveau 3 mehrere Taten oder mehrere Rechtsfiguren', () => {
    for (const entry of casesByLevel(3)) {
      const severalDelicts = entry.solutions.length > 1;
      const severalFigures = entry.solutions.some(
        (solution) => solution.justificationId || solution.excuseId,
      );
      expect(severalDelicts || severalFigures)
        .withContext(`Niveau 3 ohne Abgrenzung: ${entry.id}`)
        .toBe(true);
    }
  });

  it('verweist nur auf vorhandene Fallbeispiele', () => {
    const scenarioIds = new Set(SCENARIOS.map((scenario) => scenario.id));
    for (const entry of DELICT_CASES) {
      if (!entry.scenarioId) continue;
      expect(scenarioIds.has(entry.scenarioId))
        .withContext(`Unbekanntes Fallbeispiel in ${entry.id}`)
        .toBe(true);
    }
  });

  it('findet Fälle über ihre ID und ihre Lösung über das Delikt', () => {
    expect(getDelictCase('fall-markt-diebstahl')?.level).toBe(1);
    expect(getDelictCase('gibt-es-nicht')).toBeUndefined();
    const disko = getDelictCase('fall-disko-flasche')!;
    expect(caseSolutionFor(disko, 'diebstahl')?.expectedOutcome).toBe('STRAFBAR');
    expect(caseSolutionFor(disko, 'raub')).toBeUndefined();
  });

  it('erzeugt mit den dokumentierten Antworten genau das dokumentierte Ergebnis', () => {
    for (const entry of DELICT_CASES) {
      for (const solution of entry.solutions) {
        const delict = getDelict(solution.delictId)!;
        const assessment = assessDelict(
          delict,
          solution.tatbestandAnswers,
          {},
          solution.justificationId ?? null,
          solution.justificationAnswers ?? {},
          solution.guiltAnswers ?? {},
          solution.excuseId ?? null,
          solution.excuseAnswers ?? {},
        );
        expect(assessment.outcome)
          .withContext(`${entry.id} / ${solution.delictId}`)
          .toBe(solution.expectedOutcome);
      }
    }
  });

  it('lässt keinen Fall ohne Begründung und typische Fehler', () => {
    for (const entry of DELICT_CASES) {
      expect(entry.learningGoal.length).withContext(entry.id).toBeGreaterThan(20);
      expect(entry.situation.length).withContext(entry.id).toBeGreaterThan(60);
      expect(entry.typicalMistakes.length).withContext(entry.id).toBeGreaterThan(1);
      for (const solution of entry.solutions) {
        expect(solution.reasoning.length).withContext(entry.id).toBeGreaterThan(80);
      }
    }
  });
});
