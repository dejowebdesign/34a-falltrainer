import { TestBed } from '@angular/core/testing';
import { CheckAnswer } from '../models';
import { DelictStructureService } from '../services/delict-structure.service';
import { getDelict } from '../data/delict-structure.data';

/**
 * Regressionstests zu §§ 243, 244 und 250 StGB gegen die amtliche
 * Gesetzesgliederung. Geprüft wird das Nutzerergebnis über den Service, nicht
 * nur einzelne Hilfsfunktionen.
 */
describe('Deliktsaufbau – §§ 243, 244 und 250 StGB', () => {
  let service: DelictStructureService;

  const diebstahlBasis = [
    'obj-fremde-sache',
    'obj-wegnahme',
    'subj-vorsatz',
    'subj-zueignungsabsicht',
    'subj-zueignung-rechtswidrig',
  ];

  const raubBasis = [
    'obj-fremde-sache',
    'obj-wegnahme',
    'obj-noetigungsmittel',
    'obj-finalzusammenhang',
    'subj-vorsatz',
    'subj-zueignungsabsicht',
    'subj-zueignung-rechtswidrig',
  ];

  const regelbeispiele = [
    'rb-243-einbruch',
    'rb-243-behaeltnis',
    'rb-243-gewerbsmaessig',
    'rb-243-religioes',
    'rb-243-bedeutung',
    'rb-243-hilflosigkeit',
    'rb-243-waffe',
    'rb-243-nicht-geringwertig',
  ];

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(DelictStructureService);
  });

  afterEach(() => sessionStorage.clear());

  function answer(delictId: string, ids: string[], answerValue: CheckAnswer) {
    for (const id of ids) service.answerTatbestand(id, answerValue);
  }

  function answerAll(delictId: string, value: CheckAnswer, except: Record<string, CheckAnswer> = {}) {
    for (const check of getDelict(delictId)!.checks) {
      service.answerTatbestand(check.id, except[check.id] ?? value);
    }
  }

  /** Rechtswidrigkeit und Schuld so beantworten, dass die Strafbarkeit feststeht. */
  function finishRun() {
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    for (const id of ['guilt-19', 'guilt-20-biologisch', 'guilt-20-psychologisch', 'guilt-21']) {
      service.answerGuilt(id, 'NEIN');
    }
    service.selectExcuse(null);
  }

  /** Raub vollständig bejahen, alle Qualifikationsmerkmale verneinen. */
  function raubOhneQualifikation(overrides: Record<string, CheckAnswer> = {}) {
    service.selectDelict('raub-250');
    answerAll('raub-250', 'NEIN', { ...Object.fromEntries(raubBasis.map((id) => [id, 'JA'])), ...overrides });
  }

  describe('§ 250 StGB – Gliederung', () => {
    it('Abs. 1 Nr. 1 Buchst. a: Waffe oder gefährliches Werkzeug bei sich geführt', () => {
      raubOhneQualifikation({ 'qual-250-waffe-bei-sich': 'JA' });
      const assessment = service.assessment()!;
      expect(assessment.evaluation.status).toBe('ERFUELLT');
      expect(assessment.extension?.norm).toBe('§ 250 Abs. 1 StGB');
      expect(assessment.qualificationStatus).toBe('ERFUELLT');
    });

    it('Abs. 1 Nr. 1 Buchst. b: sonstiges Werkzeug oder Mittel', () => {
      raubOhneQualifikation({ 'qual-250-werkzeug': 'JA' });
      const assessment = service.assessment()!;
      expect(assessment.extension?.norm).toBe('§ 250 Abs. 1 StGB');
      expect(assessment.evaluation.status).toBe('ERFUELLT');
    });

    it('Abs. 1 Nr. 1 Buchst. c: Gefahr einer schweren Gesundheitsschädigung', () => {
      raubOhneQualifikation({ 'qual-250-gesundheitsgefahr': 'JA' });
      const assessment = service.assessment()!;
      expect(assessment.extension?.norm).toBe('§ 250 Abs. 1 StGB');
    });

    it('Abs. 1 Nr. 2: Bandenraub', () => {
      raubOhneQualifikation({ 'qual-250-bande': 'JA' });
      const assessment = service.assessment()!;
      expect(assessment.extension?.norm).toBe('§ 250 Abs. 1 StGB');
    });

    it('Abs. 2 Nr. 1: Waffe oder gefährliches Werkzeug verwendet', () => {
      raubOhneQualifikation({ 'qual-250-waffe-verwendet': 'JA' });
      const assessment = service.assessment()!;
      expect(assessment.extension?.norm).toBe('§ 250 Abs. 2 StGB');
    });

    it('Abs. 2 Nr. 2 mit erfülltem Bandenraub (Abs. 1 Nr. 2)', () => {
      raubOhneQualifikation({ 'qual-250-bande': 'JA', 'qual-250-bande-waffe': 'JA' });
      const assessment = service.assessment()!;
      expect(assessment.extension?.norm).toBe('§ 250 Abs. 2 StGB');
      expect(assessment.evaluation.status).toBe('ERFUELLT');
    });

    it('Abs. 2 Nr. 2 ohne erfüllten Bandenraub (Abs. 1 Nr. 2)', () => {
      raubOhneQualifikation({ 'qual-250-bande-waffe': 'JA' });
      const assessment = service.assessment()!;
      expect(assessment.base?.status).toBe('ERFUELLT');
      expect(assessment.outcome).toBe('GRUNDTATBESTAND');
      expect(assessment.extension).toBeUndefined();
    });

    it('Abs. 2 Nr. 3 Buchst. a: körperlich schwere Misshandlung', () => {
      raubOhneQualifikation({ 'qual-250-misshandlung': 'JA' });
      const assessment = service.assessment()!;
      expect(assessment.extension?.norm).toBe('§ 250 Abs. 2 StGB');
    });

    it('Abs. 2 Nr. 3 Buchst. b: Gefahr des Todes', () => {
      raubOhneQualifikation({ 'qual-250-todesgefahr': 'JA' });
      const assessment = service.assessment()!;
      expect(assessment.extension?.norm).toBe('§ 250 Abs. 2 StGB');
    });

    it('Abs. 3: minder schwerer Fall ist kein Tatbestandsmerkmal', () => {
      raubOhneQualifikation();
      const assessment = service.assessment()!;

      expect(assessment.outcome).toBe('GRUNDTATBESTAND');
      expect(assessment.base?.status).toBe('ERFUELLT');
      expect(assessment.qualificationStatus).toBe('NICHT_ERFUELLT');
      const norms = getDelict('raub-250')!.checks.map((check) => check.norm ?? '');
      expect(norms.some((norm) => norm.includes('Abs. 3'))).toBeFalse();
      expect(assessment.notes.join(' ')).toContain('Absatz 3');
    });

    it('trennt Bei-sich-Führen und Verwenden', () => {
      raubOhneQualifikation({ 'qual-250-waffe-bei-sich': 'JA' });
      expect(service.assessment()?.extension?.norm).toBe('§ 250 Abs. 1 StGB');

      raubOhneQualifikation({ 'qual-250-waffe-bei-sich': 'JA', 'qual-250-waffe-verwendet': 'JA' });
      expect(service.assessment()?.extension?.norm).toBe('§ 250 Abs. 2 StGB');
    });
  });

  describe('§ 244 StGB – Abs. 1 Nr. 3 und Abs. 4', () => {
    it('Abs. 1 Nr. 3: Wohnungseinbruchdiebstahl erfüllt die Qualifikation', () => {
      service.selectDelict('diebstahl-244');
      answerAll('diebstahl-244', 'NEIN', {
        ...Object.fromEntries(diebstahlBasis.map((id) => [id, 'JA'])),
        'qual-244-wohnung': 'JA',
      });
      const assessment = service.assessment()!;
      expect(assessment.evaluation.status).toBe('ERFUELLT');
      expect(assessment.qualificationBlocked).toBeFalse();
    });

    it('Abs. 1 Nr. 3 nennt alle vier Begehungsweisen', () => {
      const check = getDelict('diebstahl-244')!.checks.find((entry) => entry.id === 'qual-244-wohnung')!;
      expect(check.question).toContain('eingebrochen');
      expect(check.question).toContain('eingestiegen');
      expect(check.question).toContain('falschen Schlüssel');
      expect(check.question).toContain('verborgen gehalten');
      expect(check.norm).toBe('§ 244 Abs. 1 Nr. 3 StGB');
    });

    it('Abs. 4: dauerhaft genutzte Privatwohnung ist als Hinweis abgebildet', () => {
      const delict = getDelict('diebstahl-244')!;
      const hints = (delict.hints ?? []).join(' ');
      expect(hints).toContain('Absatz 4');
      expect(hints).toContain('dauerhaft genutzte Privatwohnung');
      expect(hints).toContain('ein Jahr bis zehn Jahre');
      expect(delict.checks.some((check) => (check.norm ?? '').includes('Abs. 4'))).toBeFalse();
    });

    it('Abs. 2 und Abs. 3 sind Strafzumessungs- und Versuchsregeln ohne eigenes Merkmal', () => {
      const delict = getDelict('diebstahl-244')!;
      const norms = delict.checks.map((check) => check.norm ?? '');
      expect(norms.some((norm) => norm.includes('Abs. 2'))).toBeFalse();
      expect(norms.some((norm) => norm.includes('Abs. 3'))).toBeFalse();
      const hints = (delict.hints ?? []).join(' ');
      expect(hints).toContain('Versuch');
      expect(hints).toContain('drei Monate bis fünf Jahre');
    });

    it('verlangt für die Qualifikation einen erfüllten Diebstahl', () => {
      service.selectDelict('diebstahl-244');
      answerAll('diebstahl-244', 'NEIN', { 'qual-244-wohnung': 'JA' });
      const assessment = service.assessment()!;
      expect(assessment.base?.status).toBe('NICHT_ERFUELLT');
      expect(assessment.qualificationBlocked).toBeTrue();
      expect(assessment.outcome).toBe('KEIN_TATBESTAND');
    });

    it('behandelt Abs. 1 Nr. 1 Buchst. a und b als Alternativen', () => {
      service.selectDelict('diebstahl-244');
      answerAll('diebstahl-244', 'NEIN', {
        ...Object.fromEntries(diebstahlBasis.map((id) => [id, 'JA'])),
        'qual-244-werkzeug': 'JA',
      });
      expect(service.assessment()?.evaluation.status).toBe('ERFUELLT');
    });
  });

  describe('§ 243 StGB – Grundtatbestand und Regelbeispiel', () => {
    function regelbeispielFall(overrides: Record<string, CheckAnswer>) {
      service.selectDelict('diebstahl-243');
      answerAll('diebstahl-243', 'NEIN', overrides);
      return service.assessment()!;
    }

    it('1: Grundtatbestand erfüllt, kein Regelbeispiel erfüllt', () => {
      const assessment = regelbeispielFall({
        ...Object.fromEntries(diebstahlBasis.map((id) => [id, 'JA'])),
      });
      expect(assessment.outcome).toBe('GRUNDTATBESTAND');
      expect(assessment.base?.status).toBe('ERFUELLT');
      expect(assessment.qualificationStatus).toBe('NICHT_ERFUELLT');
      expect(assessment.qualificationBlocked).toBeFalse();
    });

    it('2: Grundtatbestand erfüllt, Regelbeispiel Nr. 1 erfüllt', () => {
      const assessment = regelbeispielFall({
        ...Object.fromEntries(diebstahlBasis.map((id) => [id, 'JA'])),
        'rb-243-einbruch': 'JA',
        'rb-243-nicht-geringwertig': 'JA',
      });
      finishRun();
      expect(service.assessment()?.outcome).toBe('STRAFBAR');
      expect(assessment.qualificationStatus).toBe('ERFUELLT');
    });

    it('3: Grundtatbestand erfüllt, mehrere Regelbeispiele erfüllt', () => {
      const assessment = regelbeispielFall({
        ...Object.fromEntries(diebstahlBasis.map((id) => [id, 'JA'])),
        'rb-243-einbruch': 'JA',
        'rb-243-gewerbsmaessig': 'JA',
        'rb-243-nicht-geringwertig': 'JA',
      });
      finishRun();
      expect(service.assessment()?.outcome).toBe('STRAFBAR');
      expect(assessment.qualificationStatus).toBe('ERFUELLT');
      const reasons = assessment.reasons.join(' ');
      expect(reasons).not.toContain('Verschlossenes Behältnis');
    });

    it('4: Grundtatbestand nicht erfüllt, Regelbeispiel bejaht', () => {
      const assessment = regelbeispielFall({ 'rb-243-einbruch': 'JA' });

      expect(assessment.outcome).toBe('KEIN_TATBESTAND');
      expect(assessment.base?.status).toBe('NICHT_ERFUELLT');
      expect(assessment.qualificationBlocked).toBeTrue();
      expect(assessment.qualificationStatus).toBeUndefined();
      expect(assessment.reasons.join(' ')).toContain('setzen einen erfüllten Diebstahl');
      expect(assessment.reasons.join(' ')).not.toContain('Regelbeispiel nach § 243 Abs. 1 StGB');
      expect(assessment.reasons.join(' ')).not.toContain('Verschlossenes Behältnis');
      expect(assessment.headline).toContain('nicht prüfbar');
      expect(assessment.candidates.length).toBe(0);
    });

    it('5: Grundtatbestand unbekannt, Regelbeispiel bejaht', () => {
      service.selectDelict('diebstahl-243');
      service.answerTatbestand('rb-243-einbruch', 'JA');
      const assessment = service.assessment()!;

      expect(assessment.outcome).toBe('OFFEN');
      expect(assessment.base?.status).toBe('OFFEN');
      expect(assessment.qualificationBlocked).toBeTrue();
      expect(assessment.qualificationStatus).toBeUndefined();
      expect(assessment.notes.join(' ')).toContain('feststeht');
    });

    it('6: Regelbeispiel erfüllt, Grundtatbestand nachträglich verneint', () => {
      service.selectDelict('diebstahl-243');
      answer('diebstahl-243', diebstahlBasis, 'JA');
      service.answerTatbestand('rb-243-nicht-geringwertig', 'JA');
      service.answerTatbestand('rb-243-einbruch', 'JA');
      expect(service.assessment()?.qualificationStatus).toBe('ERFUELLT');

      service.answerTatbestand('obj-wegnahme', 'NEIN');
      const assessment = service.assessment()!;
      expect(assessment.base?.status).toBe('NICHT_ERFUELLT');
      expect(assessment.qualificationBlocked).toBeTrue();
      expect(assessment.qualificationStatus).toBeUndefined();
      expect(assessment.outcome).toBe('KEIN_TATBESTAND');
    });

    it('7: Grundtatbestand bleibt erfüllt, Regelbeispiel nachträglich verneint', () => {
      service.selectDelict('diebstahl-243');
      answer('diebstahl-243', diebstahlBasis, 'JA');
      answer('diebstahl-243', regelbeispiele, 'NEIN');
      service.answerTatbestand('rb-243-nicht-geringwertig', 'JA');
      service.answerTatbestand('rb-243-einbruch', 'JA');
      finishRun();
      expect(service.assessment()?.outcome).toBe('STRAFBAR');

      service.answerTatbestand('rb-243-einbruch', 'NEIN');
      const assessment = service.assessment()!;
      expect(assessment.base?.status).toBe('ERFUELLT');
      expect(assessment.qualificationStatus).toBe('NICHT_ERFUELLT');
      expect(assessment.outcome).toBe('GRUNDTATBESTAND');
    });

    it('nennt in der Begründung die einzelnen Regelbeispiele ohne Gruppenetikett', () => {
      service.selectDelict('diebstahl-243');
      answerAll('diebstahl-243', 'NEIN', {
        ...Object.fromEntries(diebstahlBasis.map((id) => [id, 'JA'])),
        'rb-243-einbruch': 'JA',
      });
      finishRun();
      const assessment = service.assessment()!;
      const reasons = assessment.reasons.join(' ');

      expect(assessment.outcome).toBe('GRUNDTATBESTAND');
      expect(reasons).toContain('Nicht erfüllt sind');
      expect(reasons).toContain('Verschlossenes Behältnis oder besondere Sicherung');
      expect(reasons).not.toContain('Regelbeispiel nach § 243 Abs. 1 StGB');
    });

    it('bildet Abs. 1 bis 3 des § 243 StGB in den Hinweisen ab', () => {
      const delict = getDelict('diebstahl-243')!;
      const hints = (delict.hints ?? []).join(' ');

      expect(hints).toContain('drei Monaten bis zu zehn Jahren');
      expect(hints).toContain('Abs. 2');
      expect(hints).toContain('geringwertigen Sache');
      expect(hints).toContain('nicht für Nr. 7');
      expect(hints).toContain('Absatz 3');
      expect(hints).toContain('Strafzumessungsregel');
      expect(delict.checks.some((check) => (check.norm ?? '').includes('Abs. 3'))).toBeFalse();
    });

    it('nennt § 243 StGB nicht als „ebenfalls erfüllt“', () => {
      service.selectDelict('diebstahl');
      answerAll('diebstahl', 'JA');
      const assessment = service.assessment()!;
      expect(assessment.candidates.map((candidate) => candidate.delict.id)).not.toContain(
        'diebstahl-243',
      );
    });
  });
});
