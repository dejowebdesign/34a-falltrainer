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
