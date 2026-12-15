import { CheckAnswer, DelictDefinition } from '../models';
import {
  DELICTS,
  EXCUSES,
  GUILT_CHECKS,
  JUSTIFICATIONS,
  getDelict,
  getExcuse,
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

function yes(...ids: string[]): Record<string, CheckAnswer> {
  return Object.fromEntries(ids.map((id) => [id, 'JA' as CheckAnswer]));
}

function allYes(target: DelictDefinition | { checks: readonly { id: string }[] }): Record<string, CheckAnswer> {
  return Object.fromEntries(target.checks.map((check) => [check.id, 'JA' as CheckAnswer]));
}

/** Schuldfähigkeit bejaht, kein Entschuldigungsgrund. */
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

describe('Deliktsaufbau – Prüfungslogik', () => {
  it('wertet den vollständigen Diebstahl als erfüllt und strafbar', () => {
    const result = assess('diebstahl', allYes(delict('diebstahl')));

    expect(result.evaluation.status).toBe('ERFUELLT');
    expect(result.evaluation.objektiv.status).toBe('ERFUELLT');
    expect(result.evaluation.subjektiv.status).toBe('ERFUELLT');
    expect(result.outcome).toBe('STRAFBAR');
    expect(result.headline).toContain('§ 242 StGB');
  });

  it('verneint den Diebstahl, wenn die Wegnahme fehlt', () => {
    const answers = { ...allYes(delict('diebstahl')), 'obj-wegnahme': 'NEIN' as CheckAnswer };
    const result = assess('diebstahl', answers);

    expect(result.evaluation.status).toBe('NICHT_ERFUELLT');
    expect(result.outcome).toBe('KEIN_TATBESTAND');
    expect(result.reasons.join(' ')).toContain('Wegnahme');
  });

  it('verneint den Diebstahl, wenn die Zueignungsabsicht fehlt', () => {
    const answers = {
      ...allYes(delict('diebstahl')),
      'subj-zueignungsabsicht': 'NEIN' as CheckAnswer,
    };
    const result = assess('diebstahl', answers);

    expect(result.evaluation.subjektiv.status).toBe('NICHT_ERFUELLT');
    expect(result.evaluation.objektiv.status).toBe('ERFUELLT');
    expect(result.outcome).toBe('KEIN_TATBESTAND');
  });

  it('behandelt § 243 StGB als Regelbeispiel und nicht als Qualifikation', () => {
    const regelbeispiel = delict('diebstahl-243');
    expect(regelbeispiel.kind).toBe('REGELBEISPIEL');
    expect(regelbeispiel.baseDelictId).toBe('diebstahl');
    expect(regelbeispiel.kindExplanation).toContain('Regelbeispiel');

    const answers = {
      ...allYes(delict('diebstahl')),
      'rb-243-einbruch': 'JA' as CheckAnswer,
      'rb-243-nicht-geringwertig': 'JA' as CheckAnswer,
    };
    const result = assess('diebstahl-243', answers);
    expect(result.evaluation.status).toBe('ERFUELLT');
  });

  it('erkennt ohne Regelbeispiel nur das Grunddelikt § 242 StGB', () => {
    const answers = {
      ...allYes(delict('diebstahl')),
      'rb-243-einbruch': 'NEIN' as CheckAnswer,
      'rb-243-behaeltnis': 'NEIN' as CheckAnswer,
      'rb-243-gewerbsmaessig': 'NEIN' as CheckAnswer,
      'rb-243-religioes': 'NEIN' as CheckAnswer,
      'rb-243-bedeutung': 'NEIN' as CheckAnswer,
      'rb-243-hilflosigkeit': 'NEIN' as CheckAnswer,
      'rb-243-waffe': 'NEIN' as CheckAnswer,
      'rb-243-nicht-geringwertig': 'JA' as CheckAnswer,
    };
    const result = assess('diebstahl-243', answers);

    expect(result.evaluation.status).toBe('NICHT_ERFUELLT');
    expect(result.base?.delict.id).toBe('diebstahl');
    expect(result.base?.status).toBe('ERFUELLT');
    expect(result.outcome).toBe('GRUNDTATBESTAND');
    expect(result.reasons.join(' ')).toContain('besonders schwerer Fall');
  });

  it('prüft die Qualifikation nach § 244 StGB nur mit Qualifikationsmerkmal', () => {
    const basis = allYes(delict('diebstahl-244'));

    const ohneQualifikation = assess('diebstahl-244', {
      ...basis,
      'qual-244-waffe': 'NEIN',
      'qual-244-werkzeug': 'NEIN',
      'qual-244-bande': 'NEIN',
      'qual-244-wohnung': 'NEIN',
    });
    expect(ohneQualifikation.evaluation.status).toBe('NICHT_ERFUELLT');
    expect(ohneQualifikation.base?.delict.id).toBe('diebstahl');
    expect(ohneQualifikation.base?.status).toBe('ERFUELLT');
    expect(ohneQualifikation.outcome).toBe('GRUNDTATBESTAND');

    const mitWaffe = assess('diebstahl-244', { ...basis, 'qual-244-waffe': 'JA' });
    expect(mitWaffe.evaluation.status).toBe('ERFUELLT');
    expect(mitWaffe.outcome).toBe('STRAFBAR');
  });

  it('wertet den vollständigen Raub als erfüllt', () => {
    const result = assess('raub', allYes(delict('raub')));
    expect(result.evaluation.status).toBe('ERFUELLT');
    expect(result.outcome).toBe('STRAFBAR');
  });

  it('verneint den Raub ohne Nötigungsmittel', () => {
    const answers = { ...allYes(delict('raub')), 'obj-noetigungsmittel': 'NEIN' as CheckAnswer };
    const result = assess('raub', answers);

    expect(result.evaluation.status).toBe('NICHT_ERFUELLT');
    expect(result.reasons.join(' ')).toContain('Nötigungsmittel');
  });

  it('unterscheidet beim schweren Raub Grunddelikt und Qualifikation', () => {
    const basis = allYes(delict('raub-250'));
    const ohneQualifikation = assess('raub-250', {
      ...basis,
      'qual-250-waffe-bei-sich': 'NEIN',
      'qual-250-werkzeug': 'NEIN',
      'qual-250-gesundheitsgefahr': 'NEIN',
      'qual-250-bande': 'NEIN',
      'qual-250-waffe-verwendet': 'NEIN',
      'qual-250-bande-waffe': 'NEIN',
      'qual-250-misshandlung': 'NEIN',
      'qual-250-todesgefahr': 'NEIN',
    });

    expect(ohneQualifikation.evaluation.status).toBe('NICHT_ERFUELLT');
    expect(ohneQualifikation.base?.delict.id).toBe('raub');
    expect(ohneQualifikation.base?.status).toBe('ERFUELLT');
    expect(ohneQualifikation.outcome).toBe('GRUNDTATBESTAND');

    const mitWaffe = assess('raub-250', { ...basis, 'qual-250-waffe-verwendet': 'JA' });
    expect(mitWaffe.evaluation.status).toBe('ERFUELLT');
  });

  it('prüft den räuberischen Diebstahl nach § 252 StGB', () => {
    const result = assess('raeuberischer-diebstahl', allYes(delict('raeuberischer-diebstahl')));
    expect(result.evaluation.status).toBe('ERFUELLT');

    const ohneVollendung = assess('raeuberischer-diebstahl', {
      ...allYes(delict('raeuberischer-diebstahl')),
      'obj-vollendeter-diebstahl': 'NEIN',
    });
    expect(ohneVollendung.evaluation.status).toBe('NICHT_ERFUELLT');
    expect(ohneVollendung.notes.join(' ')).toContain('Widersprüchliche Angaben');
  });

  it('wertet die Körperverletzung mit erfülltem Tatbestand und Schuld als strafbar', () => {
    const answers = { ...allYes(delict('koerperverletzung')) };
    const result = assess('koerperverletzung', answers);

    expect(result.evaluation.status).toBe('ERFUELLT');
    expect(result.outcome).toBe('STRAFBAR');
  });

  it('erkennt eine vollständige Notwehr als Rechtfertigung', () => {
    const notwehr = getJustification('notwehr');
    expect(notwehr).toBeDefined();
    const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
      justificationId: 'notwehr',
      justification: allYes(notwehr!),
    });

    expect(result.justification?.satisfied).toBe(true);
    expect(result.outcome).toBe('GERECHTFERTIGT');
    expect(result.guiltReached).toBe(false);
  });

  it('rechtfertigt nicht, wenn eine Notwehrvoraussetzung fehlt', () => {
    const notwehr = getJustification('notwehr')!;
    const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
      justificationId: 'notwehr',
      justification: { ...allYes(notwehr), 'nw-erforderlichkeit': 'NEIN' },
    });

    expect(result.justification?.satisfied).toBe(false);
    expect(result.outcome).toBe('STRAFBAR');
  });

  it('erkennt den rechtfertigenden Notstand nach § 34 StGB', () => {
    const notstand = getJustification('rechtfertigender-notstand')!;
    const result = assess('sachbeschaedigung', allYes(delict('sachbeschaedigung')), {
      justificationId: 'rechtfertigender-notstand',
      justification: allYes(notstand),
    });

    expect(result.outcome).toBe('GERECHTFERTIGT');
    expect(result.reasons.join(' ')).toContain('§ 34 StGB');
  });

  it('erkennt Schuldunfähigkeit nach § 19 StGB', () => {
    const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
      guilt: { ...schuldfaehig, 'guilt-19': 'JA' },
    });

    expect(result.guilt!.incapable).toBe(true);
    expect(result.outcome).toBe('SCHULDUNFAEHIG');
    expect(result.reasons.join(' ')).toContain('§ 19 StGB');
  });

  it('setzt § 20 StGB nicht mit einer seelischen Störung allein gleich', () => {
    const nurStoerung = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
      guilt: { ...schuldfaehig, 'guilt-20-biologisch': 'JA', 'guilt-20-psychologisch': 'NEIN' },
    });
    expect(nurStoerung.guilt!.incapable).toBe(false);
    expect(nurStoerung.outcome).toBe('STRAFBAR');

    const beideVoraussetzungen = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
      guilt: { ...schuldfaehig, 'guilt-20-biologisch': 'JA', 'guilt-20-psychologisch': 'JA' },
    });
    expect(beideVoraussetzungen.guilt!.incapable).toBe(true);
    expect(beideVoraussetzungen.outcome).toBe('SCHULDUNFAEHIG');
    expect(beideVoraussetzungen.reasons.join(' ')).toContain('§ 20 StGB');
  });

  it('behandelt § 21 StGB als verminderte, nicht als aufgehobene Schuld', () => {
    const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
      guilt: { ...schuldfaehig, 'guilt-21': 'JA' },
    });

    expect(result.guilt!.diminished).toBe(true);
    expect(result.guilt!.incapable).toBe(false);
    expect(result.outcome).toBe('STRAFBAR');
    expect(result.notes.join(' ')).toContain('§ 21 StGB');
  });

  it('entschuldigt den Notwehrexzess nach § 33 StGB', () => {
    const exzess = getExcuse('notwehrexzess')!;
    const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
      excuseId: 'notwehrexzess',
      excuse: allYes(exzess),
    });

    expect(result.guilt!.excuse?.satisfied).toBe(true);
    expect(result.outcome).toBe('ENTSCHULDIGT');
    expect(result.reasons.join(' ')).toContain('§ 33 StGB');
  });

  it('entschuldigt den entschuldigenden Notstand nach § 35 StGB', () => {
    const notstand = getExcuse('entschuldigender-notstand')!;
    const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
      excuseId: 'entschuldigender-notstand',
      excuse: allYes(notstand),
    });

    expect(result.outcome).toBe('ENTSCHULDIGT');
    expect(result.reasons.join(' ')).toContain('§ 35 StGB');
  });

  it('wertet unbekannte Angaben nicht als erfüllt', () => {
    const answers = {
      ...allYes(delict('diebstahl')),
      'obj-wegnahme': 'UNBEKANNT' as CheckAnswer,
    };
    const result = assess('diebstahl', answers);

    expect(result.evaluation.status).toBe('OFFEN');
    expect(result.outcome).toBe('OFFEN');
    expect(result.headline).toContain('nicht abschließend');
  });

  it('verlangt für eine Merkmalsgruppe mindestens eine bejahte Alternative', () => {
    const kv = delict('koerperverletzung');
    const beideVerneint = evaluateDelict(kv, {
      'kv-misshandlung': 'NEIN',
      'kv-gesundheitsschaedigung': 'NEIN',
      'subj-vorsatz': 'JA',
    });
    expect(beideVerneint.status).toBe('NICHT_ERFUELLT');

    const eineBejaht = evaluateDelict(kv, {
      'kv-misshandlung': 'NEIN',
      'kv-gesundheitsschaedigung': 'JA',
      'subj-vorsatz': 'JA',
    });
    expect(eineBejaht.status).toBe('ERFUELLT');
  });

  it('meldet widersprüchliche Angaben', () => {
    const result = assess('raeuberischer-diebstahl', {
      ...allYes(delict('raeuberischer-diebstahl')),
      'obj-vollendeter-diebstahl': 'NEIN',
    });

    expect(result.evaluation.contradictions.length).toBeGreaterThan(0);
    expect(result.notes.join(' ')).toContain('Widersprüchliche Angaben');
  });

  it('weist auf die fahrlässige Begehungsform hin, wenn der Vorsatz fehlt', () => {
    const result = assess('koerperverletzung', {
      ...allYes(delict('koerperverletzung')),
      'subj-vorsatz': 'NEIN',
    });

    expect(result.outcome).toBe('KEIN_TATBESTAND');
    expect(result.notes.join(' ')).toContain('§ 229 StGB');
  });

  it('weist bei vermuteter Notwehr auf die gesonderte Prüfung hin', () => {
    const notwehr = getJustification('notwehr')!;
    const result = assess('koerperverletzung', allYes(delict('koerperverletzung')), {
      justificationId: 'notwehr',
      justification: { ...allYes(notwehr), 'nw-angriff-gegenwaertig': 'NEIN' },
    });

    expect(result.outcome).toBe('STRAFBAR');
    expect(result.notes.join(' ')).toContain('Putativnotwehr');
  });

  it('liefert konsistente Daten für alle Delikte', () => {
    const ids = new Set<string>();
    for (const entry of DELICTS) {
      expect(ids.has(entry.id)).toBe(false);
      ids.add(entry.id);
      expect(entry.checks.length).toBeGreaterThan(0);
      const checkIds = new Set(entry.checks.map((check) => check.id));
      expect(checkIds.size).toBe(entry.checks.length);
      for (const check of entry.checks) {
        if (check.group) {
          expect(entry.groups?.some((group) => group.id === check.group)).toBe(true);
        }
        for (const required of check.requires ?? []) {
          expect(checkIds.has(required)).toBe(true);
        }
      }
      if (entry.baseDelictId) {
        expect(getDelict(entry.baseDelictId)).toBeDefined();
      }
    }
  });

  it('liefert konsistente Rechtfertigungs- und Entschuldigungsdaten', () => {
    for (const ground of JUSTIFICATIONS) {
      expect(ground.checks.length).toBeGreaterThan(0);
      const result = evaluateJustification(ground, allYes(ground));
      expect(result.satisfied).toBe(true);
    }
    for (const ground of EXCUSES) {
      expect(ground.checks.length).toBeGreaterThan(0);
      expect(evaluateLevel('OBJEKTIV', ground.checks, undefined, allYes(ground)).status).toBe(
        'ERFUELLT',
      );
    }
    expect(GUILT_CHECKS.map((check) => check.id)).toEqual([
      'guilt-19',
      'guilt-20-biologisch',
      'guilt-20-psychologisch',
      'guilt-21',
    ]);
    expect(evaluateGuilt({}, null, {}).capacity.status).toBe('OFFEN');
  });

  it('führt ohne Angaben zu keinem positiven Ergebnis', () => {
    const result = assess('diebstahl', {} as AnswerMap);
    expect(result.outcome).toBe('OFFEN');
    expect(result.evaluation.status).toBe('OFFEN');
  });
});
