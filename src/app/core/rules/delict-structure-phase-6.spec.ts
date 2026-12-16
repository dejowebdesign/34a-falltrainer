import { TestBed } from '@angular/core/testing';
import { CheckAnswer } from '../models';
import { DelictStructureService, clearStoredDelictRun } from '../services/delict-structure.service';
import { DELICTS, EXCUSES, GUILT_CHECKS, JUSTIFICATIONS, getDelict } from '../data/delict-structure.data';
import { evaluateCandidates } from '../rules/delict-structure-engine';
import { LEGAL_NORMS } from '../data/legal-norms.data';
import { SCENARIOS } from '../data/scenarios.data';
import { ORAL_EXAM_QUESTIONS } from '../data/oral-exam-questions.data';
import { ORAL_EXAM_POOL } from '../data/oral-exam-authored.data';
import { THEMATIC_TASK_CATEGORIES } from '../data/thematic-tasks.data';

/**
 * Korrekturphase 6: § 266 StGB (Untreue) ist aus dem interaktiven Deliktskatalog
 * entfernt. Diese Fälle sichern die Entfernung und den Bestandsschutz der übrigen
 * Delikte – insbesondere von § 263 und § 265a StGB.
 */
describe('Deliktsaufbau – Phase 6: § 266 StGB entfernt', () => {
  let service: DelictStructureService;

  const KATALOG_IDS = [
    'diebstahl',
    'diebstahl-243',
    'diebstahl-244',
    'unterschlagung',
    'diebstahl-248a',
    'raub',
    'raub-250',
    'raeuberischer-diebstahl',
    'erpressung',
    'koerperverletzung',
    'gefaehrliche-koerperverletzung',
    'schwere-koerperverletzung',
    'fahrlaessige-koerperverletzung',
    'hausfriedensbruch',
    'amtsanmassung',
    'titelmissbrauch',
    'falsche-aussage',
    'meineid',
    'falsche-verdaechtigung',
    'beleidigung',
    'freiheitsberaubung',
    'noetigung',
    'beguenstigung',
    'hehlerei',
    'betrug',
    'leistungserschleichung',
    'urkundenfaelschung',
    'ausweispapier-missbrauch',
    'sachbeschaedigung',
    'brandstiftung',
    'unterlassene-hilfeleistung',
  ];

  function createService(): DelictStructureService {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    return TestBed.inject(DelictStructureService);
  }

  function answerAll(delictId: string, answer: CheckAnswer = 'JA'): void {
    const delict = getDelict(delictId)!;
    for (const check of delict.checks) {
      service.answerTatbestand(check.id, answer);
    }
  }

  function finishWithoutDefences(): void {
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    for (const id of ['guilt-19', 'guilt-20-biologisch', 'guilt-20-psychologisch', 'guilt-21']) {
      service.answerGuilt(id, 'NEIN');
    }
    service.selectExcuse(null);
  }

  function openResult() {
    service.goToStage('ERGEBNIS');
    return service.assessment();
  }

  beforeEach(() => {
    clearStoredDelictRun();
    service = createService();
  });

  afterEach(() => clearStoredDelictRun());

  it('1 – der Katalog enthält genau 31 Delikte', () => {
    expect(DELICTS.length).toBe(31);
    expect(service.delicts.length).toBe(31);
  });

  it('2 – § 266 StGB ist nicht mehr im interaktiven Katalog', () => {
    expect(DELICTS.some((delict) => delict.id === 'untreue')).toBeFalse();
    expect(DELICTS.some((delict) => delict.paragraph === '§ 266 StGB')).toBeFalse();
    expect(DELICTS.some((delict) => delict.label === 'Untreue')).toBeFalse();
    expect(getDelict('untreue')).toBeUndefined();
  });

  it('3 – § 266 StGB wird nicht mehr als Kandidat ausgegeben', () => {
    const alleMerkmaleJa: Record<string, CheckAnswer> = {};
    for (const delict of DELICTS) {
      for (const check of delict.checks) alleMerkmaleJa[check.id] = 'JA';
    }

    for (const delict of DELICTS) {
      const candidates = evaluateCandidates(delict, alleMerkmaleJa);
      expect(candidates.some((candidate) => candidate.delict.id === 'untreue')).withContext(delict.id).toBeFalse();
      for (const candidate of candidates) {
        expect(getDelict(candidate.delict.id)).withContext(candidate.delict.id).toBeDefined();
      }
    }
  });

  it('4 – § 266 StGB lässt sich nicht mehr als interaktives Delikt starten', () => {
    service.selectDelict('untreue');

    expect(service.stage()).toBe('AUSWAHL');
    expect(service.delictId()).toBeNull();
    expect(service.delict()).toBeUndefined();
    expect(service.tatbestand()).toBeNull();
  });

  it('5 – § 263 StGB bleibt vollständig vorhanden', () => {
    const betrug = getDelict('betrug')!;
    expect(betrug.paragraph).toBe('§ 263 StGB');
    expect(betrug.label).toBe('Betrug');
    expect(betrug.kind).toBe('EIGENSTAENDIG');
    expect(betrug.checks.map((check) => check.id)).toEqual([
      'obj-taeuschung',
      'obj-irrtum',
      'obj-verfuegung',
      'obj-schaden',
      'obj-stoffgleichheit',
      'subj-bereicherungsabsicht',
      'subj-vorsatz',
    ]);
    expect(betrug.checks.filter((check) => check.level === 'OBJEKTIV').length).toBe(5);
    expect(betrug.checks.filter((check) => check.level === 'SUBJEKTIV').length).toBe(2);
    const bereicherung = betrug.checks.find((check) => check.id === 'subj-bereicherungsabsicht')!;
    expect(bereicherung.norm).toBe('§ 263 Abs. 1 StGB');
    const schaden = betrug.checks.find((check) => check.id === 'obj-schaden')!;
    expect(schaden.norm).toBe('§ 263 Abs. 1 StGB');
    expect(betrug.topic).toBe('Betrug');
  });

  it('6 – § 265a StGB bleibt vollständig vorhanden', () => {
    const erschleichen = getDelict('leistungserschleichung')!;
    expect(erschleichen.paragraph).toBe('§ 265a StGB');
    expect(erschleichen.checks.map((check) => check.id)).toEqual([
      'obj-leistung',
      'obj-erschleichen',
      'subj-absicht-nicht-entrichten',
      'subj-vorsatz',
    ]);
    const leistung = erschleichen.checks.find((check) => check.id === 'obj-leistung')!;
    for (const leistungsart of [
      'Automaten',
      'Telekommunikationsnetzes',
      'Beförderung durch ein Verkehrsmittel',
      'Zutritt zu einer Veranstaltung oder Einrichtung',
    ]) {
      expect(leistung.question).withContext(leistungsart).toContain(leistungsart);
    }
    expect(erschleichen.checks.some((check) => check.id === 'subj-absicht-nicht-entrichten')).toBeTrue();
    expect(erschleichen.topic).toBe('Erschleichen von Leistungen');
  });

  it('7 – § 263 StGB lässt sich weiterhin vollständig prüfen', () => {
    service.selectDelict('betrug');
    answerAll('betrug');
    expect(service.tatbestand()?.status).toBe('ERFUELLT');
    finishWithoutDefences();

    const assessment = openResult();
    expect(assessment?.outcome).toBe('STRAFBAR');
    expect(assessment?.evaluation.objektiv.status).toBe('ERFUELLT');
    expect(assessment?.evaluation.subjektiv.status).toBe('ERFUELLT');
  });

  it('8 – § 265a StGB lässt sich weiterhin vollständig prüfen', () => {
    service.selectDelict('leistungserschleichung');
    answerAll('leistungserschleichung');
    expect(service.tatbestand()?.status).toBe('ERFUELLT');
    finishWithoutDefences();

    const assessment = openResult();
    expect(assessment?.outcome).toBe('STRAFBAR');
    expect(assessment?.evaluation.objektiv.status).toBe('ERFUELLT');
  });

  it('9 – die übrigen 29 Delikte bleiben in unveränderter Reihenfolge vorhanden', () => {
    expect(DELICTS.map((delict) => delict.id)).toEqual(KATALOG_IDS);
    expect(KATALOG_IDS.filter((id) => id !== 'betrug' && id !== 'leistungserschleichung').length).toBe(29);
  });

  it('10 – ein gespeicherter Lauf mit § 266 verursacht keinen Fehler', () => {
    sessionStorage.setItem(
      'ft-delict-structure',
      JSON.stringify({
        stage: 'TATBESTAND',
        delictId: 'untreue',
        tatbestandAnswers: { 'obj-befugnis': 'JA', 'obj-missbrauch': 'JA', 'obj-nachteil': 'JA' },
        wrongfulnessAnswers: {},
        justificationId: null,
        justificationChosen: false,
        justificationAnswers: {},
        guiltAnswers: {},
        excuseId: null,
        excuseChosen: false,
        excuseAnswers: {},
      }),
    );

    const restored = createService();
    expect(restored.stage()).toBe('AUSWAHL');
    expect(restored.delictId()).toBeNull();
    expect(restored.delict()).toBeUndefined();
    expect(restored.tatbestand()).toBeNull();
  });

  it('10b – ein gespeicherter Lauf eines verbleibenden Delikts wird weiterhin geladen', () => {
    service.selectDelict('diebstahl');
    answerAll('diebstahl');
    const gespeichert = sessionStorage.getItem('ft-delict-structure');
    expect(gespeichert).not.toBeNull();

    const restored = createService();
    expect(restored.delictId()).toBe('diebstahl');
    expect(restored.tatbestandFulfilled()).toBeTrue();
  });

  it('11 – die allgemeine Knowledge Base bleibt unverändert (sie enthält § 266 nicht)', () => {
    // § 266 StGB war nie Teil der Knowledge Base; die Bibel führt ihn ausdrücklich
    // als nicht enthalten. Es gab daher keinen Eintrag zu löschen.
    expect(LEGAL_NORMS.some((norm) => norm.id === 'stgb-266')).toBeFalse();
    expect(LEGAL_NORMS.length).toBe(52);
    expect(LEGAL_NORMS.some((norm) => norm.id === 'stgb-242')).toBeTrue();
  });

  it('12 – die übrigen Lernbereiche verlieren keine Inhalte', () => {
    expect(JUSTIFICATIONS.length).toBe(4);
    expect(EXCUSES.length).toBe(2);
    expect(GUILT_CHECKS.length).toBe(4);
    expect(SCENARIOS.length).toBe(16);
    expect(ORAL_EXAM_QUESTIONS.length).toBe(244);
    expect(ORAL_EXAM_POOL.length).toBe(27);
    expect(THEMATIC_TASK_CATEGORIES.length).toBe(10);
  });
});
