import { CheckAnswer, DelictCheck, DelictDefinition, CheckGroup } from '../models';
import {
  DELICTS,
  JUSTIFICATIONS,
  getDelict,
  getJustification,
} from '../data/delict-structure.data';
import {
  AnswerMap,
  assessDelict,
  evaluateDelict,
  evaluateGuilt,
  evaluateJustification,
  evaluateLevel,
} from './delict-structure-engine';

function delict(id: string): DelictDefinition {
  const found = getDelict(id);
  if (!found) throw new Error(`Delikt fehlt: ${id}`);
  return found;
}

function answers(...ids: string[]): Record<string, CheckAnswer> {
  return Object.fromEntries(ids.map((id) => [id, 'JA' as CheckAnswer]));
}

function allYes(target: { checks: readonly { id: string }[] }): Record<string, CheckAnswer> {
  return Object.fromEntries(target.checks.map((check) => [check.id, 'JA' as CheckAnswer]));
}

const schuldfaehig: Record<string, CheckAnswer> = {
  'guilt-19': 'NEIN',
  'guilt-20-biologisch': 'NEIN',
  'guilt-20-psychologisch': 'NEIN',
  'guilt-21': 'NEIN',
};

function assess(
  delictId: string,
  tatbestand: Record<string, CheckAnswer>,
  options: {
    wrongfulness?: Record<string, CheckAnswer>;
    justificationId?: string | null;
    justification?: Record<string, CheckAnswer>;
    guilt?: Record<string, CheckAnswer>;
    excuseId?: string | null;
    excuse?: Record<string, CheckAnswer>;
  } = {},
) {
  return assessDelict(
    delict(delictId),
    tatbestand,
    options.wrongfulness ?? {},
    options.justificationId ?? null,
    options.justification ?? {},
    options.guilt ?? schuldfaehig,
    options.excuseId ?? null,
    options.excuse ?? {},
  );
}

/** Alle Regelbeispiele des § 243 StGB außer den angegebenen. */
function regelbeispiele(...erfuellt: string[]): Record<string, CheckAnswer> {
  const ids = [
    'rb-243-einbruch',
    'rb-243-behaeltnis',
    'rb-243-gewerbsmaessig',
    'rb-243-religioes',
    'rb-243-bedeutung',
    'rb-243-hilflosigkeit',
    'rb-243-waffe',
  ];
  return Object.fromEntries(
    ids.map((id) => [id, (erfuellt.includes(id) ? 'JA' : 'NEIN') as CheckAnswer]),
  );
}

describe('Deliktsaufbau – Korrekturen aus der Fachprüfung', () => {
  describe('§ 243 StGB – Regelbeispiele', () => {
    it('Nr. 5 verlangt eine öffentlich zugängliche Sammlung oder Ausstellung', () => {
      const nr5 = delict('diebstahl-243').checks.find((check) => check.id === 'rb-243-bedeutung')!;
      expect(nr5.question).toContain('allgemein zugänglichen Sammlung');
      expect(nr5.question).toContain('öffentlich ausgestellt');
      expect(nr5.question).not.toContain('besonders gegen Wegnahme gesichert');
    });

    it('erkennt Nr. 5 als Regelbeispiel (T1)', () => {
      const result = assess('diebstahl-243', {
        ...allYes(delict('diebstahl')),
        ...regelbeispiele('rb-243-bedeutung'),
        'rb-243-nicht-geringwertig': 'JA',
      });

      expect(result.evaluation.status).toBe('ERFUELLT');
      expect(result.outcome).toBe('STRAFBAR');
    });

    it('kennt Nr. 6 (Hilflosigkeit, Unglücksfall, gemeine Gefahr)', () => {
      const result = assess('diebstahl-243', {
        ...allYes(delict('diebstahl')),
        ...regelbeispiele('rb-243-hilflosigkeit'),
        'rb-243-nicht-geringwertig': 'JA',
      });

      expect(result.evaluation.status).toBe('ERFUELLT');
    });

    it('kennt Nr. 7 (Waffen, Kriegswaffen, Sprengstoff)', () => {
      const result = assess('diebstahl-243', {
        ...allYes(delict('diebstahl')),
        ...regelbeispiele('rb-243-waffe'),
        'rb-243-nicht-geringwertig': 'JA',
      });

      expect(result.evaluation.status).toBe('ERFUELLT');
    });

    it('wendet Abs. 2 nur auf Nr. 1 bis 6 an (T3)', () => {
      const mitGeringwertigkeit = assess('diebstahl-243', {
        ...allYes(delict('diebstahl')),
        ...regelbeispiele('rb-243-einbruch'),
        'rb-243-nicht-geringwertig': 'NEIN',
      });
      expect(mitGeringwertigkeit.evaluation.status).toBe('NICHT_ERFUELLT');

      const nr7TrotzGeringwertigkeit = assess('diebstahl-243', {
        ...allYes(delict('diebstahl')),
        ...regelbeispiele('rb-243-waffe'),
        'rb-243-nicht-geringwertig': 'NEIN',
      });
      expect(nr7TrotzGeringwertigkeit.evaluation.status).toBe('ERFUELLT');
    });

    it('behandelt Abs. 2 nicht als Pflichtmerkmal des Grundtatbestands', () => {
      // Geklärt: Nr. 1 greift, keine geringwertige Sache.
      const geklaert = assess('diebstahl-243', {
        ...allYes(delict('diebstahl')),
        ...regelbeispiele('rb-243-einbruch'),
        'rb-243-nicht-geringwertig': 'JA',
      });
      expect(geklaert.evaluation.status).toBe('ERFUELLT');

      // Ungeklärt: Ein offenes Ausschlussmerkmal ist keine Verneinung, hält die
      // Prüfung des Regelbeispiels aber offen und wird nicht als Fehler geführt.
      const offen = assess('diebstahl-243', {
        ...allYes(delict('diebstahl')),
        ...regelbeispiele('rb-243-einbruch'),
      });
      expect(offen.evaluation.status).toBe('OFFEN');
      expect(offen.evaluation.objektiv.failedCheckIds).not.toContain('rb-243-nicht-geringwertig');
      expect(offen.base?.status).toBe('ERFUELLT');
    });

    it('meldet bei fehlendem Regelbeispiel den Grundtatbestand (T2)', () => {
      const result = assess('diebstahl-243', {
        ...allYes(delict('diebstahl')),
        ...regelbeispiele(),
        'rb-243-nicht-geringwertig': 'JA',
      });

      expect(result.outcome).toBe('GRUNDTATBESTAND');
      expect(result.headline).toContain('Grundtatbestand erfüllt');
      expect(result.base?.status).toBe('ERFUELLT');
      expect(result.reasons.join(' ')).toContain('Der Diebstahl (§ 242 StGB) ist erfüllt');
      expect(result.reasons.join(' ')).toContain('besonders schwerer Fall');
      expect(result.headline).not.toContain('Keine Strafbarkeit');
    });
  });

  describe('Qualifikationen – Grunddelikt und Zusatzmerkmal', () => {
    it('§ 244: ohne Qualifikationsmerkmal bleibt der Diebstahl bestehen (T5)', () => {
      const result = assess('diebstahl-244', {
        ...allYes(delict('diebstahl-244')),
        'qual-244-waffe': 'NEIN',
        'qual-244-werkzeug': 'NEIN',
        'qual-244-bande': 'NEIN',
        'qual-244-wohnung': 'NEIN',
      });

      expect(result.outcome).toBe('GRUNDTATBESTAND');
      expect(result.base?.delict.id).toBe('diebstahl');
      expect(result.reasons.join(' ')).toContain('Qualifikation');
    });

    it('§ 250 Abs. 2 Nr. 2 setzt den Bandenraub voraus (T6)', () => {
      const ohneBandenraub = assess('raub-250', {
        ...allYes(delict('raub-250')),
        'qual-250-waffe-bei-sich': 'NEIN',
        'qual-250-werkzeug': 'NEIN',
        'qual-250-gesundheitsgefahr': 'NEIN',
        'qual-250-bande': 'NEIN',
        'qual-250-waffe-verwendet': 'NEIN',
        'qual-250-bande-waffe': 'JA',
        'qual-250-misshandlung': 'NEIN',
      'qual-250-todesgefahr': 'NEIN',
      });

      expect(ohneBandenraub.evaluation.status).toBe('NICHT_ERFUELLT');
      expect(ohneBandenraub.outcome).toBe('GRUNDTATBESTAND');
    });

    it('§ 250 bildet Absatz 1 und Absatz 2 getrennt ab (T7)', () => {
      const abs1 = assess('raub-250', {
        ...allYes(delict('raub-250')),
        'qual-250-waffe-bei-sich': 'JA',
        'qual-250-werkzeug': 'NEIN',
        'qual-250-gesundheitsgefahr': 'NEIN',
        'qual-250-bande': 'NEIN',
        'qual-250-waffe-verwendet': 'NEIN',
        'qual-250-bande-waffe': 'NEIN',
        'qual-250-misshandlung': 'NEIN',
      'qual-250-todesgefahr': 'NEIN',
      });
      expect(abs1.evaluation.status).toBe('ERFUELLT');
      expect(abs1.extension?.norm).toBe('§ 250 Abs. 1 StGB');

      const abs2 = assess('raub-250', {
        ...allYes(delict('raub-250')),
        'qual-250-waffe-bei-sich': 'NEIN',
        'qual-250-werkzeug': 'NEIN',
        'qual-250-gesundheitsgefahr': 'NEIN',
        'qual-250-bande': 'NEIN',
        'qual-250-waffe-verwendet': 'JA',
        'qual-250-bande-waffe': 'NEIN',
        'qual-250-misshandlung': 'NEIN',
      'qual-250-todesgefahr': 'NEIN',
      });
      expect(abs2.evaluation.status).toBe('ERFUELLT');
      expect(abs2.extension?.norm).toBe('§ 250 Abs. 2 StGB');
    });
  });

  describe('§ 266 StGB – getrennte Begehungsformen', () => {
    const basis = {
      ...allYes(delict('untreue')),
      'obj-befugnis': 'NEIN',
      'obj-missbrauch': 'NEIN',
      'obj-pflicht': 'NEIN',
      'obj-pflichtverletzung': 'NEIN',
    } as Record<string, CheckAnswer>;

    it('verlangt für den Missbrauch eine Verfügungsbefugnis (T10)', () => {
      const result = assess('untreue', {
        ...basis,
        'obj-missbrauch': 'JA',
        'obj-pflicht': 'JA',
        'obj-pflichtverletzung': 'NEIN',
      });

      expect(result.evaluation.status).toBe('NICHT_ERFUELLT');
    });

    it('verlangt für den Treuebruch eine Vermögensbetreuungspflicht', () => {
      const result = assess('untreue', {
        ...basis,
        'obj-pflichtverletzung': 'JA',
      });

      expect(result.evaluation.status).toBe('NICHT_ERFUELLT');
    });

    it('erkennt den Treuebruch auch ohne Missbrauch', () => {
      const result = assess('untreue', {
        ...basis,
        'obj-pflicht': 'JA',
        'obj-pflichtverletzung': 'JA',
      });

      expect(result.evaluation.status).toBe('ERFUELLT');
    });
  });

  describe('§ 20 StGB – unbekannte Voraussetzungen', () => {
    it('bleibt offen, wenn der biologische Befund unbekannt ist (T17)', () => {
      const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
        guilt: { ...schuldfaehig, 'guilt-20-biologisch': 'UNBEKANNT', 'guilt-20-psychologisch': 'JA' },
      });

      expect(result.guilt?.capacity.status).toBe('OFFEN');
      expect(result.guilt?.incapable).toBe(false);
      expect(result.outcome).toBe('OFFEN');
    });

    it('bejaht die Schuldfähigkeit bei fehlendem biologischen Befund', () => {
      const guilt = evaluateGuilt(
        { ...schuldfaehig, 'guilt-20-biologisch': 'NEIN', 'guilt-20-psychologisch': 'JA' },
        null,
        {},
      );
      expect(guilt.capacity.status).toBe('ERFUELLT');
    });
  });

  describe('§ 248a StGB – Strafverfolgungsregelung', () => {
    it('ist keine Privilegierung', () => {
      const norm = delict('diebstahl-248a');
      expect(norm.kind).toBe('STRAFVERFOLGUNG');
      expect(norm.kindLabel).toContain('Strafverfolgungsregelung');
      expect(norm.kindExplanation).toContain('Antragsdelikt');
    });

    it('meldet bei fehlender Geringwertigkeit den Diebstahl (T16)', () => {
      const result = assess('diebstahl-248a', {
        ...allYes(delict('diebstahl-248a')),
        'obj-geringwertig': 'NEIN',
      });

      expect(result.outcome).toBe('GRUNDTATBESTAND');
      expect(result.reasons.join(' ')).toContain('§ 248a');
    });
  });

  describe('§ 226 StGB – Absatz 2 und Vorsatz', () => {
    it('bildet die Folge nach Abs. 1 Nr. 1 vollständig ab', () => {
      const folge = delict('schwere-koerperverletzung').checks.find(
        (check) => check.id === 'folge-226-sinnes',
      )!;
      expect(folge.question).toContain('auf einem Auge oder beiden Augen');
    });

    it('führt Absatz 2 als Zusatzmerkmal (T8)', () => {
      const result = assess('schwere-koerperverletzung', {
        ...allYes(delict('schwere-koerperverletzung')),
        'subj-absicht-folge': 'JA',
      });

      expect(result.evaluation.status).toBe('ERFUELLT');
      expect(result.notes.join(' ')).toContain('§ 226 Abs. 2 StGB');
    });

    it('bleibt bei Absatz 1, wenn Absatz 2 verneint wird', () => {
      const result = assess('schwere-koerperverletzung', {
        ...allYes(delict('schwere-koerperverletzung')),
        'subj-absicht-folge': 'NEIN',
      });

      expect(result.evaluation.status).toBe('ERFUELLT');
      expect(result.notes.join(' ')).not.toContain('§ 226 Abs. 2 StGB');
    });

    it('trennt Vorsatz und Fahrlässigkeit bezüglich der Folge', () => {
      const checks = delict('schwere-koerperverletzung').checks;
      const vorsatz = checks.find((check) => check.id === 'subj-vorsatz')!;
      expect(vorsatz.question).toContain('Körperverletzung');
      expect(vorsatz.explanation).toContain('§ 18 StGB');
    });
  });

  describe('§ 252 StGB – Besitzerhaltungsabsicht', () => {
    it('führt die Beutesicherung nur im subjektiven Tatbestand (T15)', () => {
      const norm = delict('raeuberischer-diebstahl');
      expect(norm.checks.some((check) => check.id === 'obj-beutesicherung')).toBe(false);
      const subjektiv = norm.checks.find((check) => check.id === 'subj-besitzerhaltungsabsicht')!;
      expect(subjektiv.level).toBe('SUBJEKTIV');

      const result = assess('raeuberischer-diebstahl', {
        ...allYes(norm),
        'subj-besitzerhaltungsabsicht': 'NEIN',
      });
      expect(result.evaluation.status).toBe('NICHT_ERFUELLT');
    });
  });

  describe('§ 240 und § 253 StGB – Verwerflichkeit', () => {
    it('prüft die Verwerflichkeit auf der Ebene der Rechtswidrigkeit (T13)', () => {
      expect(delict('noetigung').checks.some((check) => check.id === 'obj-verwerflichkeit')).toBe(
        false,
      );
      expect(delict('noetigung').wrongfulness?.checks.length).toBe(1);
      expect(delict('erpressung').wrongfulness?.checks.length).toBe(1);

      const noetigung = assess('noetigung', allYes(delict('noetigung')), {
        wrongfulness: { 'wr-240-verwerflichkeit': 'NEIN' },
      });
      expect(noetigung.evaluation.status).toBe('ERFUELLT');
      expect(noetigung.outcome).toBe('NICHT_RECHTSWIDRIG');

      const erpressung = assess('erpressung', allYes(delict('erpressung')), {
        wrongfulness: { 'wr-253-verwerflichkeit': 'NEIN' },
      });
      expect(erpressung.evaluation.status).toBe('ERFUELLT');
      expect(erpressung.outcome).toBe('NICHT_RECHTSWIDRIG');
    });

    it('verlangt bei § 240 keine zusätzliche Absicht (T12)', () => {
      const norm = delict('noetigung');
      expect(norm.checks.some((check) => check.id === 'subj-finalitaet')).toBe(false);

      const result = assess('noetigung', allYes(norm), {
        wrongfulness: { 'wr-240-verwerflichkeit': 'JA' },
      });
      expect(result.outcome).toBe('STRAFBAR');
    });
  });

  describe('§ 164 StGB – wider besseres Wissen', () => {
    it('liegt im subjektiven Tatbestand (T14)', () => {
      const check = delict('falsche-verdaechtigung').checks.find(
        (entry) => entry.id === 'subj-wider-besseres-wissen',
      )!;
      expect(check.level).toBe('SUBJEKTIV');

      const result = assess('falsche-verdaechtigung', {
        ...allYes(delict('falsche-verdaechtigung')),
        'subj-wider-besseres-wissen': 'NEIN',
      });
      expect(result.evaluation.subjektiv.status).toBe('NICHT_ERFUELLT');
      expect(result.evaluation.status).toBe('NICHT_ERFUELLT');
    });
  });

  describe('§ 32 StGB – Nothilfe', () => {
    it('nennt die Verteidigung für einen anderen ausdrücklich (T24)', () => {
      const notwehr = getJustification('notwehr')!;
      const verteidigung = notwehr.checks.find((check) => check.id === 'nw-verteidigung')!;
      expect(verteidigung.label).toContain('Nothilfe');
      expect(verteidigung.question).toContain('Nothilfe');
      expect(verteidigung.explanation).toContain('zugunsten eines anderen');
    });
  });

  describe('Rechtfertigende Einwilligung', () => {
    it('wird nur bei geeigneten Delikten angeboten (T19)', () => {
      const einwilligung = getJustification('einwilligung')!;
      expect(einwilligung.appliesToDelicts).toBeDefined();
      expect(einwilligung.appliesToDelicts).not.toContain('diebstahl');
      expect(einwilligung.appliesToDelicts).not.toContain('raub');
      expect(einwilligung.appliesToDelicts).toContain('koerperverletzung');
    });

    it('prüft die Sittenwidrigkeitsgrenze nur bei Körperverletzungen (T18)', () => {
      const einwilligung = getJustification('einwilligung')!;
      const ohneDelikt = evaluateJustification(einwilligung, {}, null);
      expect(
        ohneDelikt.level.checks.some((entry) => entry.check.id === 'ew-gute-sitten'),
      ).toBe(false);

      const kv = evaluateJustification(einwilligung, {}, 'koerperverletzung');
      expect(kv.level.checks.some((entry) => entry.check.id === 'ew-gute-sitten')).toBe(true);

      const sittenwidrig = evaluateJustification(
        einwilligung,
        {
          'ew-einwilligungsfaehig': 'JA',
          'ew-aufklaerung': 'JA',
          'ew-freiwillig': 'JA',
          'ew-umfang': 'JA',
          'ew-gute-sitten': 'NEIN',
        },
        'koerperverletzung',
      );
      expect(sittenwidrig.satisfied).toBe(false);

      const wirksam = evaluateJustification(
        einwilligung,
        {
          'ew-einwilligungsfaehig': 'JA',
          'ew-aufklaerung': 'JA',
          'ew-freiwillig': 'JA',
          'ew-umfang': 'JA',
          'ew-gute-sitten': 'JA',
        },
        'koerperverletzung',
      );
      expect(wirksam.satisfied).toBe(true);
    });
  });

  describe('§ 257 StGB – Absatz 3', () => {
    it('schließt die Selbstbegünstigung aus (T11)', () => {
      const result = assess('beguenstigung', {
        ...allYes(delict('beguenstigung')),
        'obj-nicht-beteiligter': 'NEIN',
      });

      expect(result.evaluation.status).toBe('NICHT_ERFUELLT');
      expect(result.reasons.join(' ')).toContain('Keine Beteiligung an der Vortat');
    });
  });

  describe('Doppelte Rechtswidrigkeitsprüfung', () => {
    it('§ 123 und § 303 fragen die Rechtswidrigkeit nicht doppelt ab', () => {
      expect(delict('hausfriedensbruch').checks.some((c) => c.id === 'obj-widerrechtlich')).toBe(
        false,
      );
      expect(delict('sachbeschaedigung').checks.some((c) => c.id === 'obj-rechtswidrig')).toBe(
        false,
      );
    });

    it('§ 246 verlangt keine fehlende Wegnahme', () => {
      const norm = delict('unterschlagung');
      expect(norm.checks.some((c) => c.id === 'obj-keine-wegnahme')).toBe(false);
      expect(assess('unterschlagung', allYes(norm)).evaluation.status).toBe('ERFUELLT');
    });
  });

  describe('Abhängigkeiten und Widersprüche', () => {
    it('erkennt den Gebrauch einer Urkunde ohne Urkunde (§ 267 StGB)', () => {
      const result = assess('urkundenfaelschung', {
        ...allYes(delict('urkundenfaelschung')),
        'obj-urkunde': 'NEIN',
        'obj-gebrauch': 'JA',
      });

      expect(result.notes.join(' ')).toContain('Widersprüchliche Angaben');
    });

    it('erkennt den Gebrauch eines Ausweises ohne Ausweispapier (§ 281 StGB)', () => {
      const result = assess('ausweispapier-missbrauch', {
        ...allYes(delict('ausweispapier-missbrauch')),
        'obj-ausweispapier': 'NEIN',
        'obj-gebrauch': 'JA',
      });

      expect(result.notes.join(' ')).toContain('Widersprüchliche Angaben');
    });
  });

  describe('ODER-Gruppen mit gemischten Antworten (T20)', () => {
    it('wertet eine Gruppe als erfüllt, wenn eine Alternative bejaht ist', () => {
      const result = assess('koerperverletzung', {
        'kv-misshandlung': 'NEIN',
        'kv-gesundheitsschaedigung': 'JA',
        'subj-vorsatz': 'JA',
      });

      expect(result.evaluation.objektiv.groups[0].status).toBe('ERFUELLT');
      expect(result.evaluation.status).toBe('ERFUELLT');
    });

    it('wertet subjektive Gruppen aus (kein stilles Ignorieren)', () => {
      const checks: DelictCheck[] = [
        { id: 'a', label: 'A', question: 'A?', explanation: '', norm: '§ 1', level: 'SUBJEKTIV', group: 'g' },
        { id: 'b', label: 'B', question: 'B?', explanation: '', norm: '§ 1', level: 'SUBJEKTIV', group: 'g' },
      ];
      const groups: CheckGroup[] = [{ id: 'g', label: 'G', note: '' }];

      const offen = evaluateLevel('SUBJEKTIV', checks, groups, { a: 'NEIN' } as AnswerMap);
      expect(offen.status).toBe('OFFEN');

      const erfuellt = evaluateLevel('SUBJEKTIV', checks, groups, {
        a: 'NEIN',
        b: 'JA',
      } as AnswerMap);
      expect(erfuellt.status).toBe('ERFUELLT');

      const verneint = evaluateLevel('SUBJEKTIV', checks, groups, {
        a: 'NEIN',
        b: 'NEIN',
      } as AnswerMap);
      expect(verneint.status).toBe('NICHT_ERFUELLT');
    });
  });

  describe('Ergebnisdarstellung', () => {
    it('nennt bei Rechtfertigung den festgestellten Grund', () => {
      const notwehr = getJustification('notwehr')!;
      const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
        justificationId: 'notwehr',
        justification: allYes(notwehr),
      });

      expect(result.outcome).toBe('GERECHTFERTIGT');
      expect(result.reasons.join(' ')).toContain('Rechtswidrigkeit entfällt jedoch');
      expect(result.guilt).toBeUndefined();
    });

    it('nennt bei Entschuldigung Tatbestand und Rechtswidrigkeit', () => {
      const notstand = getJustification('notwehr')!;
      void notstand;
      const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
        excuseId: 'entschuldigender-notstand',
        excuse: allYes({
          checks: [
            'en-gefahr',
            'en-rechtsgut',
            'en-nahestehende-person',
            'en-gefahrenabwehr',
            'en-zumutbarkeit',
          ].map((id) => ({ id })),
        }),
      });

      expect(result.outcome).toBe('ENTSCHULDIGT');
      expect(result.reasons.join(' ')).toContain('Tatbestand und Rechtswidrigkeit liegen vor');
    });

    it('meldet offene Prüfungen ausdrücklich', () => {
      const result = assess('diebstahl', { 'obj-fremde-sache': 'JA' });
      expect(result.outcome).toBe('OFFEN');
      expect(result.reasons.join(' ')).toContain('nicht möglich');
    });

    it('führt keine Schuldprüfung bei gerechtfertigter Tat durch', () => {
      const notwehr = getJustification('notwehr')!;
      const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
        justificationId: 'notwehr',
        justification: allYes(notwehr),
        guilt: { ...schuldfaehig, 'guilt-21': 'JA' },
      });

      expect(result.guilt).toBeUndefined();
      expect(result.notes.join(' ')).not.toContain('§ 21 StGB');
    });
  });

  describe('Datenbestand', () => {
    it('enthält weiterhin alle 32 Delikte', () => {
      expect(DELICTS.length).toBe(32);
    });

    it('nutzt für § 323c den vollständigen amtlichen Titel', () => {
      expect(delict('unterlassene-hilfeleistung').officialTitle).toContain(
        'Behinderung von hilfeleistenden Personen',
      );
    });

    it('führt § 132a mit den gesetzlichen Varianten und Absatz 2', () => {
      const norm = delict('titelmissbrauch');
      const ids = norm.checks.map((check) => check.id);
      expect(ids).toContain('obj-bezeichnung-amt');
      expect(ids).toContain('obj-bezeichnung-beruf');
      expect(ids).toContain('obj-bezeichnung-sachverstaendiger');
      expect(ids).toContain('obj-uniform');
      expect(ids).toContain('obj-verwechselbar');
      expect(
        norm.checks.find((check) => check.id === 'obj-bezeichnung-amt')!.question,
      ).toContain('öffentliche Würde');
    });

    it('bietet die Einwilligung nicht bei Diebstahl an', () => {
      const einwilligung = JUSTIFICATIONS.find((ground) => ground.id === 'einwilligung')!;
      expect(einwilligung.appliesToDelicts?.includes('diebstahl-243')).toBe(false);
      expect(einwilligung.appliesToDelicts?.includes('sachbeschaedigung')).toBe(true);
    });

    it('prüft § 243 Abs. 2 nur als Ausschlussmerkmal', () => {
      const evaluation = evaluateDelict(delict('diebstahl-243'), {
        ...allYes(delict('diebstahl')),
        ...regelbeispiele('rb-243-einbruch'),
        'rb-243-nicht-geringwertig': 'NEIN',
      });
      expect(evaluation.objektiv.modifierCheckIds).toContain('rb-243-nicht-geringwertig');
      expect(evaluation.objektiv.failedCheckIds).not.toContain('rb-243-nicht-geringwertig');
    });
  });
});
