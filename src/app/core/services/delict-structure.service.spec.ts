import { TestBed } from '@angular/core/testing';
import { DelictStructureService, clearStoredDelictRun } from './delict-structure.service';
import { getDelict } from '../data/delict-structure.data';

describe('DelictStructureService', () => {
  let service: DelictStructureService;

  function createService(): DelictStructureService {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    return TestBed.inject(DelictStructureService);
  }

  beforeEach(() => {
    clearStoredDelictRun();
    service = createService();
  });

  afterEach(() => clearStoredDelictRun());

  function answerAllTatbestand(delictId: string): void {
    const delict = getDelict(delictId);
    if (!delict) throw new Error(`Delikt fehlt: ${delictId}`);
    for (const check of delict.checks) {
      service.answerTatbestand(check.id, 'JA');
    }
  }

  it('startet mit der Deliktauswahl', () => {
    expect(service.stage()).toBe('AUSWAHL');
    expect(service.delict()).toBeUndefined();
    expect(service.progress()).toBe(0);
  });

  it('öffnet nach der Deliktauswahl Stufe I', () => {
    service.selectDelict('diebstahl');

    expect(service.stage()).toBe('TATBESTAND');
    expect(service.delict()?.id).toBe('diebstahl');
    expect(service.progress()).toBe(33);
  });

  it('ignoriert unbekannte Delikte', () => {
    service.selectDelict('gibt-es-nicht');
    expect(service.stage()).toBe('AUSWAHL');
  });

  it('gibt die Stufe II erst bei erfülltem Tatbestand frei', () => {
    service.selectDelict('diebstahl');
    service.goToStage('RECHTFERTIGUNG');
    expect(service.stage()).toBe('TATBESTAND');

    answerAllTatbestand('diebstahl');
    expect(service.tatbestandFulfilled()).toBe(true);
    service.goToStage('RECHTFERTIGUNG');
    expect(service.stage()).toBe('RECHTFERTIGUNG');
  });

  it('setzt bei einer Änderung in Stufe I die späteren Stufen zurück', () => {
    service.selectDelict('koerperverletzung');
    answerAllTatbestand('koerperverletzung');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    service.answerGuilt('guilt-19', 'NEIN');
    service.selectExcuse(null);

    expect(service.stage()).toBe('SCHULD');
    expect(service.justificationChosen()).toBe(true);

    // Die zweite Alternative der Gruppe bleibt bejaht: Das Ergebnis ändert sich nicht,
    // deshalb bleiben die späteren Stufen erhalten.
    service.answerTatbestand('kv-misshandlung', 'NEIN');
    expect(service.stage()).toBe('SCHULD');
    expect(service.justificationChosen()).toBe(true);

    // Jetzt entfällt die Gruppe insgesamt: Die späteren Stufen werden zurückgesetzt.
    service.answerTatbestand('kv-gesundheitsschaedigung', 'NEIN');
    expect(service.stage()).toBe('TATBESTAND');
    expect(service.justificationId()).toBeNull();
    expect(service.justificationChosen()).toBe(false);
    expect(service.justificationAnswers()).toEqual({});
    expect(service.guiltAnswers()).toEqual({});
    expect(service.excuseChosen()).toBe(false);
  });

  it('erlaubt die Rückkehr zu früheren Stufen', () => {
    service.selectDelict('diebstahl');
    answerAllTatbestand('diebstahl');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');

    expect(service.stage()).toBe('SCHULD');
    service.back();
    expect(service.stage()).toBe('RECHTFERTIGUNG');
    service.back();
    expect(service.stage()).toBe('TATBESTAND');
  });

  it('berechnet nach einer Antwortänderung das Ergebnis neu', () => {
    service.selectDelict('diebstahl');
    answerAllTatbestand('diebstahl');
    expect(service.assessment()?.outcome).toBe('OFFEN');

    service.answerGuilt('guilt-19', 'NEIN');
    service.answerGuilt('guilt-20-biologisch', 'NEIN');
    service.answerGuilt('guilt-20-psychologisch', 'NEIN');
    service.answerGuilt('guilt-21', 'NEIN');
    service.selectExcuse(null);
    expect(service.assessment()?.outcome).toBe('STRAFBAR');

    service.answerTatbestand('obj-wegnahme', 'NEIN');
    expect(service.assessment()?.outcome).toBe('KEIN_TATBESTAND');
  });

  it('startet die Prüfung mit demselben Delikt neu', () => {
    service.selectDelict('raub');
    answerAllTatbestand('raub');
    service.goToStage('RECHTFERTIGUNG');

    service.restart();

    expect(service.stage()).toBe('TATBESTAND');
    expect(service.delict()?.id).toBe('raub');
    expect(service.tatbestandAnswers()).toEqual({});
    expect(service.justificationChosen()).toBe(false);
  });

  it('führt zurück zur Deliktauswahl', () => {
    service.selectDelict('raub');
    service.changeDelict();

    expect(service.stage()).toBe('AUSWAHL');
    expect(service.delictId()).toBeNull();
  });

  it('stellt den Durchlauf nach einem Neuladen wieder her', () => {
    service.selectDelict('diebstahl');
    answerAllTatbestand('diebstahl');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification('rechtfertigender-notstand');

    const restored = createService();

    expect(restored.delictId()).toBe('diebstahl');
    expect(restored.stage()).toBe('RECHTFERTIGUNG');
    expect(restored.justificationId()).toBe('rechtfertigender-notstand');
    expect(restored.tatbestandFulfilled()).toBe(true);
  });

  it('ignoriert unbrauchbare gespeicherte Daten', () => {
    sessionStorage.setItem('ft-delict-structure', '{"delictId":"unbekannt","stage":"ERGEBNIS"}');
    const restored = createService();

    expect(restored.stage()).toBe('AUSWAHL');
    expect(restored.delictId()).toBeNull();
  });

  it('zählt den Fortschritt innerhalb der Stufe', () => {
    service.selectDelict('diebstahl');
    const delict = getDelict('diebstahl')!;
    expect(service.stageProgress()).toEqual({
      answered: 0,
      total: delict.checks.length,
      open: delict.checks.length,
    });

    service.answerTatbestand(delict.checks[0].id, 'JA');
    expect(service.stageProgress().answered).toBe(1);

    // „Nicht bekannt“ bleibt offen und zählt nicht als beantwortet.
    service.answerTatbestand(delict.checks[1].id, 'UNBEKANNT');
    expect(service.stageProgress().answered).toBe(1);
    expect(service.stageProgress().open).toBe(delict.checks.length - 1);
  });

  it('löscht die Antworten nicht beim erneuten Wählen desselben Grundes', () => {
    service.selectDelict('diebstahl');
    answerAllTatbestand('diebstahl');
    service.selectJustification('notwehr');
    service.answerJustification('nw-angriff-gegenwaertig', 'JA');

    service.selectJustification('notwehr');
    expect(service.justificationAnswers()['nw-angriff-gegenwaertig']).toBe('JA');

    // Ein anderer Grund beginnt dagegen mit leeren Antworten.
    service.selectJustification('rechtfertigender-notstand');
    expect(service.justificationAnswers()).toEqual({});
  });

  it('stellt die eigenen Angaben als Protokoll je Stufe zusammen', () => {
    service.selectDelict('diebstahl');
    answerAllTatbestand('diebstahl');
    service.selectJustification('notwehr');
    service.answerJustification('nw-angriff-gegenwaertig', 'JA');

    const protocol = service.protocol();
    expect(protocol.map((entry) => entry.stage)).toEqual([
      'I. Tatbestand',
      'II. Rechtswidrigkeit – Notwehr',
    ]);
    expect(protocol[0].entries.length).toBe(getDelict('diebstahl')!.checks.length);
    expect(protocol[1].entries[0].answer).toBe('JA');
  });


  it('startet auf Niveau 1 mit vorgegebenem Delikt und auf Niveau 2 ohne', () => {
    service.startCase('fall-markt-diebstahl');
    expect(service.caseDefinition()?.id).toBe('fall-markt-diebstahl');
    expect(service.delictId()).toBe('diebstahl');
    expect(service.stage()).toBe('TATBESTAND');

    service.startCase('fall-attest-faelschung');
    expect(service.caseDefinition()?.id).toBe('fall-attest-faelschung');
    expect(service.delictId()).toBeNull();
    expect(service.stage()).toBe('AUSWAHL');
  });

  it('ignoriert unbekannte Fälle', () => {
    service.startCase('gibt-es-nicht');
    expect(service.caseDefinition()).toBeUndefined();
    expect(service.stage()).toBe('AUSWAHL');
  });

  it('merkt sich die Zuordnung der Tatsachen je Merkmal', () => {
    service.startCase('fall-markt-diebstahl');
    service.answerFacts('obj-wegnahme', ['f3']);

    expect(service.factAnswers()['obj-wegnahme']).toEqual(['f3']);

    // Ein Deliktwechsel im Fall setzt die Zuordnung zurück.
    service.changeDelict();
    expect(service.factAnswers()).toEqual({});
  });

  it('erkennt das erwartete Delikt des Falls', () => {
    service.startCase('fall-attest-faelschung');
    service.selectDelict('betrug');
    expect(service.caseDelictMatches()).toBe(false);

    service.changeDelict();
    service.selectDelict('urkundenfaelschung');
    expect(service.caseDelictMatches()).toBe(true);
    expect(service.caseSolution()?.expectedOutcome).toBe('STRAFBAR');
  });

  it('führt bei mehreren Taten eine Fallakte und öffnet die nächste Tat', () => {
    service.startCase('fall-disko-flasche');
    expect(service.caseOpenDelicts()).toEqual(['gefaehrliche-koerperverletzung', 'diebstahl']);

    service.selectDelict('gefaehrliche-koerperverletzung');
    answerAllTatbestand('gefaehrliche-koerperverletzung');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    for (const check of ['guilt-19', 'guilt-20-biologisch', 'guilt-20-psychologisch', 'guilt-21']) {
      service.answerGuilt(check, 'NEIN');
    }
    service.selectExcuse(null);
    service.goToStage('ERGEBNIS');

    expect(service.caseOutcomes()).toEqual([
      { delictId: 'gefaehrliche-koerperverletzung', outcome: 'STRAFBAR' },
    ]);
    expect(service.caseOpenDelicts()).toEqual(['diebstahl']);

    service.nextCaseDelict();
    expect(service.stage()).toBe('AUSWAHL');
    expect(service.delictId()).toBeNull();
    expect(service.caseDefinition()?.id).toBe('fall-disko-flasche');
    expect(service.caseOutcomes().length).toBe(1);
  });

  it('verlässt den Fall und kehrt zum Katalog zurück', () => {
    service.startCase('fall-hausverbot');
    service.selectDelict('hausfriedensbruch');
    service.leaveCase();

    expect(service.caseDefinition()).toBeUndefined();
    expect(service.delictId()).toBeNull();
    expect(service.stage()).toBe('AUSWAHL');
    expect(service.caseOutcomes()).toEqual([]);
  });

  it('blendet § 193 StGB außerhalb der Beleidigung aus', () => {
    service.selectDelict('koerperverletzung');
    expect(service.availableJustifications().map((ground) => ground.id)).not.toContain(
      'wahrnehmung-berechtigter-interessen',
    );

    service.changeDelict();
    service.selectDelict('beleidigung');
    expect(service.availableJustifications().map((ground) => ground.id)).toContain(
      'wahrnehmung-berechtigter-interessen',
    );
  });
});
