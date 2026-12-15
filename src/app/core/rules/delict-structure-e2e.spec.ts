import { TestBed } from '@angular/core/testing';
import { CheckAnswer } from '../models';
import { DelictStructureService } from '../services/delict-structure.service';
import { getDelict } from '../data/delict-structure.data';

/**
 * Ende-zu-Ende-Prüfung über den Service: Der Test durchläuft dieselben Schritte
 * wie ein Nutzer (Delikt wählen, Merkmale beantworten, Stufen öffnen).
 */
describe('Deliktsaufbau – Durchlauf über den Service', () => {
  let service: DelictStructureService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(DelictStructureService);
  });

  afterEach(() => sessionStorage.clear());

  function answerAll(delictId: string, answer: CheckAnswer, except: Record<string, CheckAnswer> = {}) {
    const delict = getDelict(delictId)!;
    for (const check of delict.checks) {
      service.answerTatbestand(check.id, except[check.id] ?? answer);
    }
    for (const check of delict.wrongfulness?.checks ?? []) {
      service.answerWrongfulness(check.id, except[check.id] ?? answer);
    }
  }

  function answerGuilt(answer: CheckAnswer) {
    for (const id of [
      'guilt-19',
      'guilt-20-biologisch',
      'guilt-20-psychologisch',
      'guilt-21',
    ]) {
      service.answerGuilt(id, answer);
    }
  }

  function noExcuse() {
    service.selectExcuse(null);
  }

  /** Rechtfertigungs- und Schuldstufe so beantworten, dass die Strafbarkeit feststeht. */
  function finishRun(guilt: CheckAnswer = 'NEIN') {
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    answerGuilt(guilt);
    noExcuse();
  }

  it('führt einen vollständigen Diebstahl bis zur Strafbarkeit', () => {
    service.selectDelict('diebstahl');
    answerAll('diebstahl', 'JA');
    expect(service.tatbestandFulfilled()).toBeTrue();

    service.goToStage('RECHTFERTIGUNG');
    expect(service.stage()).toBe('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    expect(service.stage()).toBe('SCHULD');

    answerGuilt('NEIN');
    noExcuse();
    service.goToStage('ERGEBNIS');

    expect(service.stage()).toBe('ERGEBNIS');
    expect(service.assessment()?.outcome).toBe('STRAFBAR');
    expect(service.assessment()?.headline).toContain('Strafbarkeit');
  });

  it('verhindert den Sprung in eine Stufe ohne erfüllten Tatbestand', () => {
    service.selectDelict('diebstahl');
    service.answerTatbestand('obj-fremde-sache', 'NEIN');
    service.goToStage('RECHTFERTIGUNG');
    expect(service.stage()).toBe('TATBESTAND');
    service.goToStage('SCHULD');
    expect(service.stage()).toBe('TATBESTAND');
  });

  it('erlaubt die Auswertung, sobald der Tatbestand verneint ist', () => {
    service.selectDelict('diebstahl');
    service.answerTatbestand('obj-fremde-sache', 'NEIN');
    service.goToStage('ERGEBNIS');
    expect(service.stage()).toBe('ERGEBNIS');
    expect(service.assessment()?.outcome).toBe('KEIN_TATBESTAND');
  });

  it('wertet Notwehr als gerechtfertigte Tat', () => {
    service.selectDelict('koerperverletzung');
    answerAll('koerperverletzung', 'JA');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification('notwehr');
    for (const id of [
      'nw-angriff-gegenwaertig',
      'nw-angriff-rechtswidrig',
      'nw-verteidigung',
      'nw-erforderlichkeit',
      'nw-gebotenheit',
    ]) {
      service.answerJustification(id, 'JA');
    }
    expect(service.justified()).toBeTrue();
    service.goToStage('ERGEBNIS');
    expect(service.assessment()?.outcome).toBe('GERECHTFERTIGT');
    expect(service.assessment()?.guilt).toBeUndefined();
  });

  it('wertet eine Einwilligung nur bei Vereinbarkeit mit den guten Sitten als Rechtfertigung', () => {
    service.selectDelict('koerperverletzung');
    answerAll('koerperverletzung', 'JA');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification('einwilligung');
    for (const id of [
      'ew-einwilligungsfaehig',
      'ew-aufklaerung',
      'ew-freiwillig',
      'ew-umfang',
      'ew-gute-sitten',
    ]) {
      service.answerJustification(id, 'JA');
    }
    expect(service.justified()).toBeTrue();

    service.answerJustification('ew-gute-sitten', 'NEIN');
    expect(service.justified()).toBeFalse();
    expect(service.canOpenSchuld()).toBeTrue();
  });

  it('verneint die Rechtswidrigkeit der Nötigung bei fehlender Verwerflichkeit', () => {
    service.selectDelict('noetigung');
    answerAll('noetigung', 'JA');
    service.answerWrongfulness('wr-240-verwerflichkeit', 'NEIN');
    expect(service.wrongfulnessDenied()).toBeTrue();
    expect(service.canOpenJustification()).toBeTrue();
    service.goToStage('ERGEBNIS');
    expect(service.stage()).toBe('ERGEBNIS');
    expect(service.assessment()?.outcome).toBe('NICHT_RECHTSWIDRIG');
    expect(service.assessment()?.reasons.join(' ')).toContain('nicht rechtswidrig');
  });

  it('meldet die absichtliche schwere Folge des § 226 Abs. 2 StGB als Zusatz, nicht als Pflicht', () => {
    service.selectDelict('schwere-koerperverletzung');
    answerAll('schwere-koerperverletzung', 'JA');
    service.answerTatbestand('subj-absicht-folge', 'NEIN');
    expect(service.tatbestand()?.status).toBe('ERFUELLT');

    service.answerTatbestand('subj-absicht-folge', 'JA');
    expect(service.assessment()?.notes.join(' ')).toContain('§ 226 Abs. 2 StGB');
  });

  it('meldet bei § 243 den Grundtatbestand, wenn nur das Regelbeispiel bejaht wird', () => {
    service.selectDelict('diebstahl-243');
    answerAll('diebstahl-243', 'NEIN', {
      'rb-243-einbruch': 'JA',
      'rb-243-nicht-geringwertig': 'JA',
    });
    expect(service.assessment()?.base?.status).toBe('NICHT_ERFUELLT');
    expect(service.assessment()?.outcome).toBe('KEIN_TATBESTAND');
    expect(service.assessment()?.reasons.join(' ')).toContain('Grundtatbestand');
  });

  it('erkennt den besonders schweren Fall des Diebstahls bei erfülltem Grundtatbestand', () => {
    service.selectDelict('diebstahl-243');
    answerAll('diebstahl-243', 'JA');
    finishRun();
    expect(service.assessment()?.base?.status).toBe('ERFUELLT');
    expect(service.assessment()?.outcome).toBe('STRAFBAR');
    const regelbeispiel = service
      .assessment()
      ?.evaluation.objektiv.groups.find((entry) => entry.group.id === 'rb-243');
    expect(regelbeispiel?.status).toBe('ERFUELLT');
  });

  it('stuft § 250 über die verwendete Waffe in Absatz 2 ein', () => {
    service.selectDelict('raub-250');
    answerAll('raub-250', 'JA');
    finishRun();
    expect(service.assessment()?.extension?.id).toBe('qual-250-abs2');
  });

  it('stuft § 250 über den Bandenraub mit Waffe in Absatz 2 ein', () => {
    service.selectDelict('raub-250');
    answerAll('raub-250', 'NEIN', {
      'obj-fremde-sache': 'JA',
      'obj-wegnahme': 'JA',
      'obj-noetigungsmittel': 'JA',
      'obj-finalzusammenhang': 'JA',
      'subj-vorsatz': 'JA',
      'subj-zueignungsabsicht': 'JA',
      'subj-zueignung-rechtswidrig': 'JA',
      'qual-250-bande': 'JA',
      'qual-250-bande-waffe': 'JA',
    });
    finishRun();
    expect(service.assessment()?.extension?.id).toBe('qual-250-abs2');
  });

  it('bleibt bei § 250 auf Absatz 1, wenn der Bandenraub ohne Waffe begangen wird', () => {
    service.selectDelict('raub-250');
    answerAll('raub-250', 'NEIN', {
      'obj-fremde-sache': 'JA',
      'obj-wegnahme': 'JA',
      'obj-noetigungsmittel': 'JA',
      'obj-finalzusammenhang': 'JA',
      'subj-vorsatz': 'JA',
      'subj-zueignungsabsicht': 'JA',
      'subj-zueignung-rechtswidrig': 'JA',
      'qual-250-bande': 'JA',
      'qual-250-bande-waffe': 'NEIN',
    });
    finishRun();
    expect(service.assessment()?.extension?.id).toBe('qual-250-abs1');
  });

  it('bleibt bei § 250 auf Absatz 1, wenn das Werkzeug nur mitgeführt wird', () => {
    service.selectDelict('raub-250');
    answerAll('raub-250', 'NEIN', {
      'obj-fremde-sache': 'JA',
      'obj-wegnahme': 'JA',
      'obj-noetigungsmittel': 'JA',
      'obj-finalzusammenhang': 'JA',
      'subj-vorsatz': 'JA',
      'subj-zueignungsabsicht': 'JA',
      'subj-zueignung-rechtswidrig': 'JA',
      'qual-250-werkzeug': 'JA',
    });
    expect(service.assessment()?.extension?.id).toBe('qual-250-abs1');
    finishRun();
    expect(service.assessment()?.outcome).toBe('STRAFBAR');
  });

  it('verlangt bei § 252 einen vollendeten Diebstahl', () => {
    service.selectDelict('raeuberischer-diebstahl');
    answerAll('raeuberischer-diebstahl', 'JA');
    service.answerTatbestand('obj-vollendeter-diebstahl', 'NEIN');
    expect(service.assessment()?.outcome).toBe('KEIN_TATBESTAND');
  });

  it('nennt verneinte Alternativen einer erfüllten Gruppe nicht als fehlende Voraussetzung', () => {
    service.selectDelict('diebstahl-243');
    answerAll('diebstahl-243', 'NEIN', {
      'rb-243-einbruch': 'JA',
      'rb-243-nicht-geringwertig': 'JA',
    });
    const reasons = service.assessment()?.reasons.join(' ') ?? '';
    expect(reasons).not.toContain('§ 243 Abs. 1 Nr. 2 StGB');
    expect(reasons).toContain('§ 242 Abs. 1 StGB');
  });

  it('weist das Zusatzmerkmal nicht als erfüllt aus, wenn der Grundtatbestand fehlt', () => {
    service.selectDelict('diebstahl-243');
    answerAll('diebstahl-243', 'NEIN', {
      'rb-243-einbruch': 'JA',
      'rb-243-nicht-geringwertig': 'JA',
    });
    const assessment = service.assessment()!;
    expect(assessment.base?.status).toBe('NICHT_ERFUELLT');
    expect(assessment.qualificationBlocked).toBeTrue();
    expect(assessment.qualificationStatus).toBeUndefined();
    expect(assessment.outcome).toBe('KEIN_TATBESTAND');
    expect(assessment.reasons.join(' ')).toContain('setzen einen erfüllten Diebstahl');
  });

  it('lässt das Zusatzmerkmal offen, solange Alternativen unbeantwortet sind', () => {
    service.selectDelict('diebstahl-243');
    for (const id of [
      'obj-fremde-sache',
      'obj-wegnahme',
      'subj-vorsatz',
      'subj-zueignungsabsicht',
      'subj-zueignung-rechtswidrig',
    ]) {
      service.answerTatbestand(id, 'JA');
    }
    for (const id of [
      'rb-243-einbruch',
      'rb-243-behaeltnis',
      'rb-243-gewerbsmaessig',
      'rb-243-religioes',
      'rb-243-bedeutung',
      'rb-243-hilflosigkeit',
      'rb-243-nicht-geringwertig',
    ]) {
      service.answerTatbestand(id, 'NEIN');
    }
    const assessment = service.assessment()!;
    expect(assessment.base?.status).toBe('ERFUELLT');
    expect(assessment.qualificationBlocked).toBeFalse();
    expect(assessment.qualificationStatus).toBe('OFFEN');
  });

  it('nennt bei Delikten der Sammelgruppe keine „weiteren Deliktsformen“', () => {
    service.selectDelict('noetigung');
    answerAll('noetigung', 'JA');
    finishRun();
    expect(service.assessment()?.notes.join(' ')).not.toContain('Weitere Deliktsformen');
  });

  it('nennt bei § 249 StGB die übrigen Formen der Raubfamilie', () => {
    service.selectDelict('raub');
    answerAll('raub', 'JA');
    finishRun();
    const notes = service.assessment()?.notes.join(' ') ?? '';
    expect(notes).toContain('Weitere Deliktsformen');
    expect(notes).toContain('§ 252 StGB');
  });

  it('erkennt Schuldunfähigkeit nach § 19 StGB', () => {
    service.selectDelict('diebstahl');
    answerAll('diebstahl', 'JA');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    answerGuilt('NEIN');
    service.answerGuilt('guilt-19', 'JA');
    noExcuse();
    expect(service.assessment()?.outcome).toBe('SCHULDUNFAEHIG');
    expect(service.assessment()?.guilt?.incapable).toBeTrue();
  });

  it('behandelt verminderte Schuldfähigkeit nach § 21 StGB als Strafbarkeit mit Hinweis', () => {
    service.selectDelict('diebstahl');
    answerAll('diebstahl', 'JA');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    answerGuilt('NEIN');
    service.answerGuilt('guilt-21', 'JA');
    noExcuse();
    expect(service.assessment()?.outcome).toBe('STRAFBAR');
    expect(service.assessment()?.guilt?.diminished).toBeTrue();
    expect(service.assessment()?.notes.join(' ')).toContain('§ 21 StGB');
  });

  it('entschuldigt den entschuldigenden Notstand nach § 35 StGB', () => {
    service.selectDelict('diebstahl');
    answerAll('diebstahl', 'JA');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    answerGuilt('NEIN');
    service.selectExcuse('entschuldigender-notstand');
    for (const id of [
      'en-gefahr',
      'en-rechtsgut',
      'en-nahestehende-person',
      'en-gefahrenabwehr',
      'en-zumutbarkeit',
    ]) {
      service.answerExcuse(id, 'JA');
    }
    expect(service.assessment()?.outcome).toBe('ENTSCHULDIGT');
    expect(service.assessment()?.guilt?.incapable).toBeFalse();
  });

  it('entschuldigt den Notwehrexzess nach § 33 StGB', () => {
    service.selectDelict('koerperverletzung');
    answerAll('koerperverletzung', 'JA');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    answerGuilt('NEIN');
    service.selectExcuse('notwehrexzess');
    for (const id of ['nx-notwehrlage', 'nx-grenzueberschreitung', 'nx-verwirrung']) {
      service.answerExcuse(id, 'JA');
    }
    expect(service.assessment()?.outcome).toBe('ENTSCHULDIGT');
  });

  it('prüft die beiden Begehungsformen der Untreue getrennt', () => {
    service.selectDelict('untreue');
    answerAll('untreue', 'NEIN', {
      'obj-befugnis': 'JA',
      'obj-missbrauch': 'JA',
      'obj-nachteil': 'JA',
      'subj-vorsatz': 'JA',
    });
    expect(service.tatbestand()?.status).toBe('ERFUELLT');

    service.answerTatbestand('obj-missbrauch', 'NEIN');
    service.answerTatbestand('obj-befugnis', 'NEIN');
    expect(service.tatbestand()?.status).toBe('NICHT_ERFUELLT');
  });

  it('stellt Widersprüche bei § 266 als solche dar', () => {
    service.selectDelict('untreue');
    answerAll('untreue', 'NEIN');
    service.answerTatbestand('obj-befugnis', 'NEIN');
    service.answerTatbestand('obj-missbrauch', 'JA');
    expect(service.tatbestand()?.contradictions.length).toBeGreaterThan(0);
  });

  it('stellt die Prüfung nach einem Wechsel des Delikts zurück', () => {
    service.selectDelict('diebstahl');
    answerAll('diebstahl', 'JA');
    service.selectDelict('koerperverletzung');
    expect(service.tatbestand()?.status).toBe('OFFEN');
    expect(service.stage()).toBe('TATBESTAND');
  });

  it('stellt die Folgestufen zurück, wenn sich der Tatbestand ändert', () => {
    service.selectDelict('diebstahl');
    answerAll('diebstahl', 'JA');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification('notwehr');
    service.answerJustification('nw-angriff-gegenwaertig', 'JA');
    service.goToStage('TATBESTAND');
    service.answerTatbestand('obj-wegnahme', 'NEIN');

    expect(service.justificationId()).toBeNull();
    expect(service.justificationAnswers()).toEqual({});
  });

  it('stellt den gespeicherten Stand nach einem Neuladen wieder her', () => {
    service.selectDelict('diebstahl');
    answerAll('diebstahl', 'JA');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    answerGuilt('NEIN');
    noExcuse();

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const restored = TestBed.inject(DelictStructureService);

    expect(restored.delictId()).toBe('diebstahl');
    expect(restored.stage()).toBe('SCHULD');
    expect(restored.tatbestandFulfilled()).toBeTrue();
    expect(restored.assessment()?.outcome).toBe('STRAFBAR');
  });

  it('beginnt nach dem Neustart mit leerer Prüfung', () => {
    service.selectDelict('diebstahl');
    answerAll('diebstahl', 'JA');
    service.restart();
    expect(service.stage()).toBe('TATBESTAND');
    expect(service.tatbestandAnswers()).toEqual({});
  });
});
