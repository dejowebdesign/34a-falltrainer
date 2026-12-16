import { TestBed } from '@angular/core/testing';
import { CheckAnswer } from '../models';
import { DelictStructureService } from '../services/delict-structure.service';
import { DELICTS, EXCUSES, GUILT_CHECKS, JUSTIFICATIONS, getDelict } from '../data/delict-structure.data';

/**
 * Unabhängige Gesamtabnahme des Deliktsaufbaus.
 *
 * Jeder Fall trägt eine Fall-ID (E01…) und durchläuft den echten Prüfdienst
 * (Delikt wählen, Merkmale beantworten, Stufen öffnen, Auswertung lesen) – also
 * dieselben Code-Pfade wie die Oberfläche. Die Fälle entsprechen der
 * Abnahmematrix in `docs/fachpruefung-deliktsaufbau-gesamtabnahme.md`.
 */
describe('Deliktsaufbau – Gesamtabnahme (Ende-zu-Ende)', () => {
  let service: DelictStructureService;

  const guiltClear: Record<string, CheckAnswer> = {
    'guilt-19': 'NEIN',
    'guilt-20-biologisch': 'NEIN',
    'guilt-20-psychologisch': 'NEIN',
    'guilt-21': 'NEIN',
  };

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(DelictStructureService);
  });

  afterEach(() => sessionStorage.clear());

  /** Beantwortet alle Merkmale eines Delikts; Vorgaben überschreiben einzelne IDs. */
  function answerDelict(delictId: string, overrides: Record<string, CheckAnswer> = {}) {
    const delict = getDelict(delictId)!;
    for (const check of delict.checks) {
      service.answerTatbestand(check.id, overrides[check.id] ?? 'JA');
    }
  }

  function answerWrongfulness(delictId: string, overrides: Record<string, CheckAnswer> = {}) {
    const delict = getDelict(delictId)!;
    for (const check of delict.wrongfulness?.checks ?? []) {
      service.answerWrongfulness(check.id, overrides[check.id] ?? 'JA');
    }
  }

  function answerGuilt(overrides: Record<string, CheckAnswer> = {}) {
    for (const [id, answer] of Object.entries({ ...guiltClear, ...overrides })) {
      service.answerGuilt(id, answer);
    }
  }

  /** Stufen II und III ohne Rechtfertigung und ohne Entschuldigung abschließen. */
  function finishWithoutDefences() {
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    answerGuilt();
    service.selectExcuse(null);
  }

  function openResult() {
    service.goToStage('ERGEBNIS');
    return service.assessment();
  }

  function justificationChecks(groundId: string): string[] {
    return JUSTIFICATIONS.find((ground) => ground.id === groundId)!.checks.map((check) => check.id);
  }

  function answerJustification(groundId: string, answer: CheckAnswer, overrides: Record<string, CheckAnswer> = {}) {
    for (const id of justificationChecks(groundId)) {
      service.answerJustification(id, overrides[id] ?? answer);
    }
  }

  function excuseChecks(groundId: string): string[] {
    return EXCUSES.find((ground) => ground.id === groundId)!.checks.map((check) => check.id);
  }

  function answerExcuse(groundId: string, answer: CheckAnswer) {
    for (const id of excuseChecks(groundId)) {
      service.answerExcuse(id, answer);
    }
  }

  // ---------------------------------------------------------------- Stufe I

  it('E01 vollständig erfüllter Grundtatbestand (§ 242 StGB) ergibt Strafbarkeit', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl');
    finishWithoutDefences();

    const assessment = openResult();
    expect(service.stage()).toBe('ERGEBNIS');
    expect(assessment?.outcome).toBe('STRAFBAR');
    expect(assessment?.evaluation.objektiv.status).toBe('ERFUELLT');
    expect(assessment?.evaluation.subjektiv.status).toBe('ERFUELLT');
  });

  it('E02 nicht erfüllter Grundtatbestand ergibt keine Strafbarkeit', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl', { 'obj-wegnahme': 'NEIN' });

    const assessment = openResult();
    expect(assessment?.outcome).toBe('KEIN_TATBESTAND');
    expect(assessment?.reasons.join(' ')).toContain('Wegnahme');
  });

  it('E03 unbekanntes Tatbestandsmerkmal erzeugt ein offenes Ergebnis, das einsehbar ist', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl', { 'obj-wegnahme': 'UNBEKANNT' });

    expect(service.canOpenResult()).withContext('Ergebnis muss erreichbar sein').toBeTrue();
    const assessment = openResult();
    expect(service.stage()).toBe('ERGEBNIS');
    expect(assessment?.outcome).toBe('OFFEN');
    expect(assessment?.headline).toContain('nicht abschließend');
    expect(assessment?.reasons.join(' ')).toContain('Wegnahme');
  });

  it('E04 objektiver Tatbestand erfüllt, subjektiver nicht (fehlender Vorsatz)', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl', { 'subj-vorsatz': 'NEIN' });

    const assessment = openResult();
    expect(assessment?.evaluation.objektiv.status).toBe('ERFUELLT');
    expect(assessment?.evaluation.subjektiv.status).toBe('NICHT_ERFUELLT');
    expect(assessment?.outcome).toBe('KEIN_TATBESTAND');
  });

  it('E05 ODER-Gruppe: eine verneinte, eine erfüllte Alternative genügt (§ 223 StGB)', () => {
    service.selectDelict('koerperverletzung');
    answerDelict('koerperverletzung', { 'kv-misshandlung': 'NEIN' });
    finishWithoutDefences();

    const assessment = openResult();
    expect(assessment?.outcome).toBe('STRAFBAR');
    expect(assessment?.evaluation.objektiv.groups[0].status).toBe('ERFUELLT');
    expect(assessment?.reasons.join(' ')).not.toContain('Körperliche Misshandlung');
  });

  it('E06 alternative Begehungsform A: Eindringen (§ 123 StGB)', () => {
    service.selectDelict('hausfriedensbruch');
    answerDelict('hausfriedensbruch', { 'obj-verweilen': 'NEIN' });
    finishWithoutDefences();

    expect(openResult()?.outcome).toBe('STRAFBAR');
  });

  it('E07 alternative Begehungsform B: Verweilen trotz Aufforderung (§ 123 StGB)', () => {
    service.selectDelict('hausfriedensbruch');
    answerDelict('hausfriedensbruch', { 'obj-eindringen': 'NEIN' });
    finishWithoutDefences();

    expect(openResult()?.outcome).toBe('STRAFBAR');
  });

  it('E08 unzulässige Kombination beider Begehungswege (§ 266 StGB)', () => {
    service.selectDelict('untreue');
    answerDelict('untreue', {
      'obj-befugnis': 'NEIN',
      'obj-missbrauch': 'JA',
      'obj-pflicht': 'NEIN',
      'obj-pflichtverletzung': 'NEIN',
    });

    const assessment = openResult();
    expect(assessment?.evaluation.objektiv.groups[0].status).toBe('NICHT_ERFUELLT');
    expect(assessment?.outcome).toBe('KEIN_TATBESTAND');
    expect(assessment?.notes.join(' ')).toContain('Widersprüchliche Angaben');
  });

  it('E09 Grundtatbestand erfüllt, Qualifikation nicht (§ 244 StGB)', () => {
    service.selectDelict('diebstahl-244');
    answerDelict('diebstahl-244', {
      'qual-244-waffe': 'NEIN',
      'qual-244-werkzeug': 'NEIN',
      'qual-244-bande': 'NEIN',
      'qual-244-wohnung': 'NEIN',
    });

    const assessment = openResult();
    expect(assessment?.outcome).toBe('GRUNDTATBESTAND');
    expect(assessment?.base?.status).toBe('ERFUELLT');
    expect(assessment?.qualificationStatus).toBe('NICHT_ERFUELLT');
    expect(assessment?.headline).toContain('Grundtatbestand erfüllt');
  });

  it('E10 Grundtatbestand erfüllt, Regelbeispiel erfüllt (§ 243 Abs. 1 Nr. 1 StGB)', () => {
    service.selectDelict('diebstahl-243');
    answerDelict('diebstahl-243', {
      'rb-243-behaeltnis': 'NEIN',
      'rb-243-gewerbsmaessig': 'NEIN',
      'rb-243-religioes': 'NEIN',
      'rb-243-bedeutung': 'NEIN',
      'rb-243-hilflosigkeit': 'NEIN',
      'rb-243-waffe': 'NEIN',
    });
    finishWithoutDefences();

    const assessment = openResult();
    expect(assessment?.outcome).toBe('STRAFBAR');
    expect(assessment?.qualificationStatus).toBe('ERFUELLT');
    expect(assessment?.qualificationBlocked).toBeFalse();
  });

  it('E11 Grundtatbestand nicht erfüllt, Regelbeispiel scheinbar erfüllt (§ 243 StGB)', () => {
    service.selectDelict('diebstahl-243');
    answerDelict('diebstahl-243', {
      'obj-wegnahme': 'NEIN',
      'rb-243-behaeltnis': 'JA',
      'rb-243-gewerbsmaessig': 'NEIN',
      'rb-243-religioes': 'NEIN',
      'rb-243-bedeutung': 'NEIN',
      'rb-243-hilflosigkeit': 'NEIN',
      'rb-243-waffe': 'NEIN',
    });

    const assessment = openResult();
    expect(assessment?.outcome).toBe('KEIN_TATBESTAND');
    expect(assessment?.qualificationBlocked).toBeTrue();
    expect(assessment?.qualificationStatus).toBeUndefined();
    expect(assessment?.headline).toContain('nicht prüfbar');
    expect(assessment?.reasons.join(' ')).toContain('Regelbeispiele');
  });

  it('E12 Ausschlussmerkmal greift: geringwertige Sache schließt Nr. 1 bis 6 aus', () => {
    service.selectDelict('diebstahl-243');
    answerDelict('diebstahl-243', {
      'rb-243-nicht-geringwertig': 'NEIN',
      'rb-243-behaeltnis': 'NEIN',
      'rb-243-gewerbsmaessig': 'NEIN',
      'rb-243-religioes': 'NEIN',
      'rb-243-bedeutung': 'NEIN',
      'rb-243-hilflosigkeit': 'NEIN',
      'rb-243-waffe': 'NEIN',
    });

    const assessment = openResult();
    expect(assessment?.outcome).toBe('GRUNDTATBESTAND');
    expect(assessment?.evaluation.objektiv.failedCheckIds).not.toContain(
      'rb-243-nicht-geringwertig',
    );
  });

  it('E12b unbekanntes Ausschlussmerkmal hält das Regelbeispiel offen', () => {
    service.selectDelict('diebstahl-243');
    answerDelict('diebstahl-243', {
      'rb-243-nicht-geringwertig': 'UNBEKANNT',
      'rb-243-behaeltnis': 'NEIN',
      'rb-243-gewerbsmaessig': 'NEIN',
      'rb-243-religioes': 'NEIN',
      'rb-243-bedeutung': 'NEIN',
      'rb-243-hilflosigkeit': 'NEIN',
      'rb-243-waffe': 'NEIN',
    });

    const assessment = openResult();
    expect(assessment?.outcome).withContext('unbekannt ist nicht „erfüllt“').toBe('OFFEN');
    expect(assessment?.qualificationStatus).toBe('OFFEN');
  });

  it('E13 optionales Zusatzmerkmal nicht erfüllt lässt die Prüfung nicht scheitern (§ 226 Abs. 2 StGB)', () => {
    service.selectDelict('schwere-koerperverletzung');
    answerDelict('schwere-koerperverletzung', { 'subj-absicht-folge': 'NEIN' });
    finishWithoutDefences();

    const assessment = openResult();
    expect(assessment?.outcome).toBe('STRAFBAR');
    expect(assessment?.evaluation.subjektiv.failedCheckIds).not.toContain('subj-absicht-folge');
  });

  it('E14 Notwehr rechtfertigt die Tat (§ 32 StGB)', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification('notwehr');
    answerJustification('notwehr', 'JA');

    const assessment = openResult();
    expect(assessment?.outcome).toBe('GERECHTFERTIGT');
    expect(assessment?.justification?.ground.id).toBe('notwehr');
    expect(assessment?.guiltReached).toBeFalse();
  });

  it('E15 Nothilfe wird als Verteidigung für einen anderen geprüft (§ 32 Abs. 2 StGB)', () => {
    const notwehr = JUSTIFICATIONS.find((ground) => ground.id === 'notwehr')!;
    const verteidigung = notwehr.checks.find((check) => check.id === 'nw-verteidigung')!;
    expect(`${verteidigung.label} ${verteidigung.question}`).toContain('Nothilfe');

    service.selectDelict('diebstahl');
    answerDelict('diebstahl');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification('notwehr');
    answerJustification('notwehr', 'JA');

    expect(openResult()?.outcome).toBe('GERECHTFERTIGT');
  });

  it('E16 rechtfertigender Notstand rechtfertigt die Tat (§ 34 StGB)', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification('rechtfertigender-notstand');
    answerJustification('rechtfertigender-notstand', 'JA');

    expect(openResult()?.outcome).toBe('GERECHTFERTIGT');
  });

  it('E17 Einwilligung rechtfertigt die Körperverletzung (§ 228 StGB)', () => {
    service.selectDelict('koerperverletzung');
    answerDelict('koerperverletzung');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification('einwilligung');
    answerJustification('einwilligung', 'JA');

    expect(openResult()?.outcome).toBe('GERECHTFERTIGT');
  });

  it('E17b Einwilligung wird bei Delikten ohne Einwilligungsebene nicht angeboten', () => {
    service.selectDelict('diebstahl');
    expect(service.availableJustifications().map((ground) => ground.id)).not.toContain('einwilligung');

    service.selectDelict('beleidigung');
    expect(service.availableJustifications().map((ground) => ground.id)).toContain('einwilligung');
  });

  // --------------------------------------------------------------- Stufe III

  it('E18 entschuldigender Notstand entschuldigt die Tat (§ 35 StGB)', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    answerGuilt();
    service.selectExcuse('entschuldigender-notstand');
    answerExcuse('entschuldigender-notstand', 'JA');

    const assessment = openResult();
    expect(assessment?.outcome).toBe('ENTSCHULDIGT');
    expect(assessment?.guilt?.excuse?.ground.id).toBe('entschuldigender-notstand');
  });

  it('E19 Schuldunfähigkeit nach § 20 StGB bei beiden Voraussetzungen', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl');
    finishWithoutDefences();
    service.answerGuilt('guilt-20-biologisch', 'JA');
    service.answerGuilt('guilt-20-psychologisch', 'JA');

    const assessment = openResult();
    expect(assessment?.outcome).toBe('SCHULDUNFAEHIG');
    expect(assessment?.guilt?.incapable).toBeTrue();
  });

  it('E20 unbekannte Voraussetzung bei § 20 StGB führt zu einem offenen Ergebnis', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl');
    finishWithoutDefences();
    service.answerGuilt('guilt-20-biologisch', 'JA');
    service.answerGuilt('guilt-20-psychologisch', 'UNBEKANNT');

    expect(service.canOpenResult()).toBeTrue();
    const assessment = openResult();
    expect(assessment?.outcome).toBe('OFFEN');
    expect(assessment?.guilt?.incapable).toBeFalse();
    expect(assessment?.reasons.join(' ')).toContain('Schuldfähigkeit');
  });

  it('E21 verminderte Schuldfähigkeit (§ 21 StGB) beseitigt die Schuld nicht', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl');
    finishWithoutDefences();
    service.answerGuilt('guilt-21', 'JA');

    const assessment = openResult();
    expect(assessment?.outcome).toBe('STRAFBAR');
    expect(assessment?.guilt?.diminished).toBeTrue();
    expect(assessment?.notes.join(' ')).toContain('§ 21 StGB');
  });

  it('E22 Notwehrexzess entschuldigt (§ 33 StGB)', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl');
    service.goToStage('RECHTFERTIGUNG');
    service.selectJustification(null);
    service.goToStage('SCHULD');
    answerGuilt();
    service.selectExcuse('notwehrexzess');
    answerExcuse('notwehrexzess', 'JA');

    const assessment = openResult();
    expect(assessment?.outcome).toBe('ENTSCHULDIGT');
    expect(assessment?.guilt?.excuse?.ground.id).toBe('notwehrexzess');
  });

  // ------------------------------------------------ Qualifikationsstufen u. a.

  it('E23 § 250 StGB weist die erfüllte Qualifikationsstufe aus', () => {
    service.selectDelict('raub-250');
    answerDelict('raub-250', {
      'qual-250-waffe-bei-sich': 'NEIN',
      'qual-250-werkzeug': 'NEIN',
      'qual-250-gesundheitsgefahr': 'NEIN',
      'qual-250-bande': 'NEIN',
      'qual-250-bande-waffe': 'NEIN',
      'qual-250-misshandlung': 'NEIN',
      'qual-250-todesgefahr': 'NEIN',
    });
    finishWithoutDefences();

    const assessment = openResult();
    expect(assessment?.outcome).toBe('STRAFBAR');
    expect(assessment?.extension?.norm).toBe('§ 250 Abs. 2 StGB');
  });

  it('E24 § 250 Abs. 2 Nr. 2 setzt den Bandenraub voraus', () => {
    service.selectDelict('raub-250');
    answerDelict('raub-250', {
      'qual-250-waffe-bei-sich': 'NEIN',
      'qual-250-werkzeug': 'NEIN',
      'qual-250-gesundheitsgefahr': 'NEIN',
      'qual-250-bande': 'NEIN',
      'qual-250-waffe-verwendet': 'NEIN',
      'qual-250-misshandlung': 'NEIN',
      'qual-250-todesgefahr': 'NEIN',
    });

    const assessment = openResult();
    expect(assessment?.outcome).toBe('GRUNDTATBESTAND');
    expect(assessment?.extension).toBeUndefined();
  });

  it('E25 § 248a StGB greift bei nicht geringwertiger Sache nicht, der Diebstahl bleibt strafbar', () => {
    service.selectDelict('diebstahl-248a');
    answerDelict('diebstahl-248a', { 'obj-geringwertig': 'NEIN' });

    const assessment = openResult();
    expect(assessment?.outcome).toBe('GRUNDTATBESTAND');
    expect(assessment?.headline).toContain('§ 248a StGB greift nicht');
  });

  it('E26 offener Grundtatbestand wird nicht als „nicht erfüllt“ dargestellt', () => {
    service.selectDelict('diebstahl-243');
    answerDelict('diebstahl-243', {
      'obj-wegnahme': 'UNBEKANNT',
      'rb-243-einbruch': 'NEIN',
      'rb-243-behaeltnis': 'NEIN',
      'rb-243-gewerbsmaessig': 'NEIN',
      'rb-243-religioes': 'NEIN',
      'rb-243-bedeutung': 'NEIN',
      'rb-243-hilflosigkeit': 'NEIN',
      'rb-243-waffe': 'NEIN',
    });

    const assessment = openResult();
    const text = `${assessment?.headline} ${assessment?.reasons.join(' ')}`;
    expect(text).not.toContain('Kein Diebstahl');
    expect(text).not.toContain('Grundtatbestand (Diebstahl, § 242 StGB) ist nach den Angaben nicht erfüllt');
    expect(text).toContain('noch nicht geklärt');
  });

  it('E03b vor der ersten Antwort bleibt der Weg zum Ergebnis verschlossen', () => {
    service.selectDelict('diebstahl');
    expect(service.canOpenResult()).toBeFalse();

    service.answerTatbestand('obj-fremde-sache', 'JA');
    expect(service.canOpenResult()).withContext('offener Tatbestand nach erster Antwort').toBeTrue();
  });

  it('E27 offene Rechtswidrigkeit ist als Ergebnis einsehbar', () => {
    service.selectDelict('noetigung');
    answerDelict('noetigung');
    answerWrongfulness('noetigung', { 'wr-240-verwerflichkeit': 'UNBEKANNT' });

    expect(service.canOpenResult()).toBeTrue();
    const assessment = openResult();
    expect(assessment?.outcome).toBe('OFFEN');
    expect(assessment?.reasons.join(' ')).toContain('Verwerflichkeit');
  });

  it('E28 Stufen II und III werden nur bei geändertem Tatbestandsergebnis zurückgesetzt', () => {
    service.selectDelict('diebstahl');
    answerDelict('diebstahl');
    finishWithoutDefences();
    expect(service.stage()).toBe('SCHULD');

    service.goToStage('TATBESTAND');
    service.answerTatbestand('subj-vorsatz', 'JA');
    expect(service.guiltAnswers()['guilt-19']).withContext('unverändertes Ergebnis').toBe('NEIN');

    service.answerTatbestand('subj-vorsatz', 'NEIN');
    expect(service.guiltAnswers()['guilt-19']).withContext('geändertes Ergebnis').toBeUndefined();
    expect(service.stage()).toBe('TATBESTAND');
  });

  // ------------------------------------------------------ Daten- und Bestandsschutz

  it('E29 § 257 StGB nennt keine Straflosigkeit für Angehörige', () => {
    const beguenstigung = getDelict('beguenstigung')!;
    const hints = (beguenstigung.hints ?? []).join(' ');
    expect(hints).not.toContain('Angehörigen');
    expect(hints).toContain('Absatz 2');
    expect(hints).toContain('Absatz 4');
  });

  it('E30 § 243 Abs. 2 StGB fragt nach dem Wert, nicht nach der Anzahl', () => {
    const abs2 = getDelict('diebstahl-243')!.checks.find((check) => check.id === 'rb-243-nicht-geringwertig')!;
    expect(abs2.question).not.toContain('mehr als eine');
    expect(abs2.question).toContain('nicht geringwertig');
  });

  it('E31 § 265a StGB beschreibt das Merkmal statt die Norm zu wiederholen', () => {
    const leistung = getDelict('leistungserschleichung')!.checks.find((check) => check.id === 'obj-leistung')!;
    expect(leistung.label).not.toBe('Leistung nach § 265a Abs. 1 StGB');
    expect(leistung.label).toContain('Automat');
  });

  it('E32 Bestandsschutz: 32 Delikte, vier Rechtfertigungsgründe, zwei Entschuldigungsgründe', () => {
    expect(DELICTS.length).toBe(32);
    expect(JUSTIFICATIONS.map((ground) => ground.id)).toEqual([
      'notwehr',
      'rechtfertigender-notstand',
      'einwilligung',
      'wahrnehmung-berechtigter-interessen',
    ]);
    expect(EXCUSES.map((ground) => ground.id)).toEqual(['notwehrexzess', 'entschuldigender-notstand']);
    expect(GUILT_CHECKS.map((check) => check.id)).toEqual([
      'guilt-19',
      'guilt-20-biologisch',
      'guilt-20-psychologisch',
      'guilt-21',
    ]);
  });

  it('E33 § 33 und § 35 StGB sind Entschuldigungs-, nicht Rechtfertigungsgründe', () => {
    expect(JUSTIFICATIONS.some((ground) => ground.paragraph.includes('§ 33'))).toBeFalse();
    expect(JUSTIFICATIONS.some((ground) => ground.paragraph.includes('§ 35'))).toBeFalse();
    expect(EXCUSES.map((ground) => ground.paragraph)).toEqual(['§ 33 StGB', '§ 35 StGB']);
  });
});
