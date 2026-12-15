import { CheckAnswer, DelictCheck, DelictDefinition } from '../models';
import {
  DELICTS,
  EXCUSES,
  GUILT_CHECKS,
  JUSTIFICATIONS,
  getDelict,
} from '../data/delict-structure.data';
import { LEGAL_NORMS } from '../data/legal-norms.data';
import { AnswerMap, assessDelict } from './delict-structure-engine';

const schuldfaehig: AnswerMap = {
  'guilt-19': 'NEIN',
  'guilt-20-biologisch': 'NEIN',
  'guilt-20-psychologisch': 'NEIN',
  'guilt-21': 'NEIN',
};

const normIds = new Set(LEGAL_NORMS.map((norm) => norm.id));
const delictIds = new Set(DELICTS.map((delict) => delict.id));

function uniform(target: { checks: readonly { id: string }[] }, answer: CheckAnswer): AnswerMap {
  return Object.fromEntries(target.checks.map((check) => [check.id, answer]));
}

function assess(
  delict: DelictDefinition,
  tatbestand: AnswerMap,
  options: {
    wrongfulness?: AnswerMap;
    justificationId?: string | null;
    justification?: AnswerMap;
    guilt?: AnswerMap;
    excuseId?: string | null;
    excuse?: AnswerMap;
  } = {},
) {
  return assessDelict(
    delict,
    tatbestand,
    options.wrongfulness ?? {},
    options.justificationId ?? null,
    options.justification ?? {},
    options.guilt ?? schuldfaehig,
    options.excuseId ?? null,
    options.excuse ?? {},
  );
}

/** Deliktsspezifische Rechtswidrigkeitsmerkmale (§ 240 Abs. 2, § 253 Abs. 2 StGB). */
function wrongfulness(delict: DelictDefinition, answer: CheckAnswer): AnswerMap {
  return Object.fromEntries(
    (delict.wrongfulness?.checks ?? []).map((check) => [check.id, answer]),
  );
}

/** Alle Pflichtmerkmale erfüllt, optionale und Ausschlussmerkmale nicht. */
function requiredYes(delict: DelictDefinition): AnswerMap {
  return Object.fromEntries(
    delict.checks.filter((check) => !check.optional).map((check) => [check.id, 'JA' as CheckAnswer]),
  );
}

function allChecks(delict: DelictDefinition): DelictCheck[] {
  return [...delict.checks];
}

describe('Deliktsaufbau – Konsistenz des Deliktkatalogs', () => {
  it('enthält 32 Delikte mit eindeutigen IDs', () => {
    expect(DELICTS.length).toBe(32);
    expect(delictIds.size).toBe(DELICTS.length);
  });

  for (const delict of DELICTS) {
    describe(`${delict.paragraph} (${delict.id})`, () => {
      it('hat eindeutige Merkmals-IDs und mindestens ein objektives sowie ein subjektives Merkmal', () => {
        const ids = allChecks(delict).map((check) => check.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect(delict.checks.some((check) => check.level === 'OBJEKTIV')).toBeTrue();
        expect(delict.checks.some((check) => check.level === 'SUBJEKTIV')).toBeTrue();
      });

      it('verweist nur auf vorhandene Gruppen, Merkmale und Normen', () => {
        const checkIds = new Set(allChecks(delict).map((check) => check.id));
        const groupIds = new Set((delict.groups ?? []).map((group) => group.id));

        for (const check of delict.checks) {
          if (check.group) expect(groupIds.has(check.group)).withContext(check.id).toBeTrue();
          for (const required of check.requires ?? []) {
            expect(checkIds.has(required)).withContext(`${check.id} → ${required}`).toBeTrue();
          }
        }

        for (const group of delict.groups ?? []) {
          const members = delict.checks.filter((check) => check.group === group.id);
          expect(members.length).withContext(group.id).toBeGreaterThan(0);
          for (const path of group.paths ?? []) {
            expect(path.ids.length).withContext(group.id).toBeGreaterThan(0);
            for (const id of path.ids) {
              expect(checkIds.has(id)).withContext(`${group.id} → ${id}`).toBeTrue();
            }
            for (const excluded of path.excludedBy ?? []) {
              expect(checkIds.has(excluded)).withContext(`${group.id} → ${excluded}`).toBeTrue();
              expect(path.ids).withContext(excluded).not.toContain(excluded);
            }
          }
        }

        if (delict.normId) {
          expect(normIds.has(delict.normId)).withContext(delict.normId).toBeTrue();
        }
      });

      it('kennzeichnet die Herkunft des Normtexts widerspruchsfrei', () => {
        if (delict.normId) {
          expect(delict.normTextSource).withContext(delict.id).toBe('KB');
        } else {
          expect(delict.normTextSource).withContext(delict.id).not.toBe('KB');
        }
      });

      it('verknüpft Grunddelikt und Zusatzdelikt stimmig', () => {
        if (delict.baseDelictId) {
          expect(delictIds.has(delict.baseDelictId)).withContext(delict.id).toBeTrue();
          expect(delict.baseDelictId).not.toBe(delict.id);
        }
        if (delict.kind === 'GRUNDDELIKT') {
          expect(delict.baseDelictId).withContext(delict.id).toBeUndefined();
        }
        if (delict.kind === 'QUALIFIKATION' || delict.kind === 'REGELBEISPIEL') {
          expect(delict.baseDelictId).withContext(delict.id).toBeDefined();
        }
      });

      it('erfüllt den Tatbestand, wenn alle Pflichtmerkmale bejaht werden', () => {
        const assessment = assess(delict, requiredYes(delict), {
          wrongfulness: wrongfulness(delict, 'JA'),
        });
        expect(assessment.outcome).withContext(assessment.reasons.join(' | ')).toBe('STRAFBAR');
        expect(assessment.guiltReached).toBeTrue();
      });

      it('verneint den Tatbestand, wenn alle Merkmale verneint werden', () => {
        const assessment = assess(delict, uniform(delict, 'NEIN'));
        expect(assessment.outcome).withContext(assessment.reasons.join(' | ')).toBe(
          'KEIN_TATBESTAND',
        );
        expect(assessment.guiltReached).toBeFalse();
        expect(assessment.guilt).toBeUndefined();
      });

      it('lässt die Prüfung offen, wenn alle Merkmale unbekannt sind', () => {
        const assessment = assess(delict, uniform(delict, 'UNBEKANNT'));
        expect(assessment.outcome).withContext(assessment.reasons.join(' | ')).toBe('OFFEN');
        expect(assessment.guilt).toBeUndefined();
      });
    });
  }
});

describe('Deliktsaufbau – Zusatz- und Ausschlussmerkmale', () => {
  it('optionale Merkmale verhindern die Erfüllung des Tatbestands nicht', () => {
    const optional = DELICTS.flatMap((delict) =>
      delict.checks
        .filter((check) => check.optional)
        .map((check) => ({ delict, check })),
    );
    expect(optional.length).withContext('kein optionales Merkmal im Katalog').toBeGreaterThan(0);

    for (const { delict, check } of optional) {
      const assessment = assess(
        delict,
        { ...requiredYes(delict), [check.id]: 'NEIN' },
        { wrongfulness: wrongfulness(delict, 'JA') },
      );
      expect(assessment.evaluation.status).withContext(`${delict.id}:${check.id}`).toBe('ERFUELLT');
      expect(assessment.outcome).withContext(`${delict.id}:${check.id}`).toBe('STRAFBAR');
    }
  });

  const regelbeispiele = [
    'rb-243-einbruch',
    'rb-243-behaeltnis',
    'rb-243-gewerbsmaessig',
    'rb-243-religioes',
    'rb-243-bedeutung',
    'rb-243-hilflosigkeit',
    'rb-243-waffe',
  ];

  function diebstahl243(overrides: AnswerMap): AnswerMap {
    const answers: Record<string, CheckAnswer> = {
      'obj-fremde-sache': 'JA',
      'obj-wegnahme': 'JA',
      'subj-vorsatz': 'JA',
      'subj-zueignungsabsicht': 'JA',
      'subj-zueignung-rechtswidrig': 'JA',
    };
    for (const id of regelbeispiele) answers[id] = 'NEIN';
    return { ...answers, ...overrides };
  }

  it('ein verneintes Ausschlussmerkmal führt nicht zu einem Fehlermerkmal', () => {
    const assessment = assess(
      DELICTS.find((delict) => delict.id === 'diebstahl-243')!,
      diebstahl243({ 'rb-243-nicht-geringwertig': 'JA', 'rb-243-einbruch': 'JA' }),
    );

    expect(assessment.evaluation.status).toBe('ERFUELLT');
    expect(assessment.evaluation.objektiv.failedCheckIds).not.toContain(
      'rb-243-nicht-geringwertig',
    );
    expect(assessment.outcome).toBe('STRAFBAR');
  });

  it('ein verneintes Ausschlussmerkmal schließt die betroffenen Alternativen aus', () => {
    const assessment = assess(
      DELICTS.find((delict) => delict.id === 'diebstahl-243')!,
      diebstahl243({ 'rb-243-nicht-geringwertig': 'NEIN', 'rb-243-einbruch': 'JA' }),
    );

    const group = assessment.evaluation.objektiv.groups.find((entry) => entry.group.id === 'rb-243');
    expect(group?.status).withContext(group?.group.note ?? 'Gruppe fehlt').toBe('NICHT_ERFUELLT');
    expect(assessment.outcome).toBe('GRUNDTATBESTAND');
  });

  it('lässt Nr. 7 auch bei geringwertiger Sache zu (§ 243 Abs. 2 StGB)', () => {
    const assessment = assess(
      DELICTS.find((delict) => delict.id === 'diebstahl-243')!,
      diebstahl243({ 'rb-243-nicht-geringwertig': 'NEIN', 'rb-243-waffe': 'JA' }),
    );

    expect(assessment.evaluation.status).toBe('ERFUELLT');
    expect(assessment.outcome).toBe('STRAFBAR');
  });
});

describe('Deliktsaufbau – Gliederung des § 250 StGB', () => {
  const raub250 = () => getDelict('raub-250')!;
  const gruppe = (id: string) => raub250().checks.filter((check) => check.group === id);

  it('bildet Absatz 1 mit Nr. 1 Buchst. a bis c und Nr. 2 ab', () => {
    expect(gruppe('qual-250-abs1').map((check) => check.norm)).toEqual([
      '§ 250 Abs. 1 Nr. 1 Buchst. a StGB',
      '§ 250 Abs. 1 Nr. 1 Buchst. b StGB',
      '§ 250 Abs. 1 Nr. 1 Buchst. c StGB',
      '§ 250 Abs. 1 Nr. 2 StGB',
    ]);
  });

  it('bildet Absatz 2 mit Nr. 1, Nr. 2 und Nr. 3 Buchst. a/b ab', () => {
    expect(gruppe('qual-250-abs2').map((check) => check.norm)).toEqual([
      '§ 250 Abs. 2 Nr. 1 StGB',
      '§ 250 Abs. 2 Nr. 2 StGB',
      '§ 250 Abs. 2 Nr. 3 Buchst. a StGB',
      '§ 250 Abs. 2 Nr. 3 Buchst. b StGB',
    ]);
  });

  it('erfindet keine Nummern und Buchstaben', () => {
    for (const check of raub250().checks) {
      const norm = check.norm ?? '';
      expect(norm).withContext(check.id).not.toMatch(/Abs\. 1 Nr\. [3-9]/);
      expect(norm).withContext(check.id).not.toMatch(/Abs\. 2 Nr\. [4-9]/);
      expect(norm).withContext(check.id).not.toMatch(/Nr\. 1 Buchst\. [d-z]/i);
      expect(norm).withContext(check.id).not.toMatch(/Nr\. 3 Buchst\. [c-z]/i);
    }
  });

  it('trennt Bei-sich-Führen (Absatz 1) und Verwenden (Absatz 2)', () => {
    const beiSich = gruppe('qual-250-abs1').find((check) => check.id === 'qual-250-waffe-bei-sich');
    const verwendet = gruppe('qual-250-abs2').find((check) => check.id === 'qual-250-waffe-verwendet');

    expect(beiSich?.question).toContain('bei sich');
    expect(verwendet?.question).toContain('verwendet');
    expect(gruppe('qual-250-abs2').some((check) => check.id === 'qual-250-werkzeug-verwendet')).toBeFalse();
  });

  it('verlangt für Absatz 2 Nr. 2 den Bandenraub nach Absatz 1 Nr. 2', () => {
    const abs2 = raub250().groups!.find((group) => group.id === 'qual-250-abs2')!;
    const pfad = abs2.paths!.find((entry) => entry.ids.includes('qual-250-bande-waffe'));
    expect(pfad?.ids).toEqual(['qual-250-bande', 'qual-250-bande-waffe']);
  });

  it('wertet Absatz 2 Nr. 2 ohne Bandenraub nicht als erfüllt', () => {
    const delict = raub250();
    const answers: Record<string, CheckAnswer> = {
      'obj-fremde-sache': 'JA',
      'obj-wegnahme': 'JA',
      'obj-noetigungsmittel': 'JA',
      'obj-finalzusammenhang': 'JA',
      'subj-vorsatz': 'JA',
      'subj-zueignungsabsicht': 'JA',
      'subj-zueignung-rechtswidrig': 'JA',
    };
    for (const check of delict.checks) {
      if (check.group === 'qual-250-abs1' || check.group === 'qual-250-abs2') {
        answers[check.id] = 'NEIN';
      }
    }

    const ohneBandenraub = assess(delict, { ...answers, 'qual-250-bande-waffe': 'JA' });
    expect(ohneBandenraub.outcome).toBe('GRUNDTATBESTAND');

    const mitBandenraub = assess(delict, {
      ...answers,
      'qual-250-bande': 'JA',
      'qual-250-bande-waffe': 'JA',
    });
    expect(mitBandenraub.extension?.norm).toBe('§ 250 Abs. 2 StGB');
  });

  it('behandelt Absatz 2 Nr. 3 Buchst. a und b als Alternativen', () => {
    const delict = raub250();
    const basis: Record<string, CheckAnswer> = {
      'obj-fremde-sache': 'JA',
      'obj-wegnahme': 'JA',
      'obj-noetigungsmittel': 'JA',
      'obj-finalzusammenhang': 'JA',
      'subj-vorsatz': 'JA',
      'subj-zueignungsabsicht': 'JA',
      'subj-zueignung-rechtswidrig': 'JA',
    };
    for (const check of delict.checks) {
      if (check.group === 'qual-250-abs1' || check.group === 'qual-250-abs2') {
        basis[check.id] = 'NEIN';
      }
    }

    const misshandlung = assess(delict, { ...basis, 'qual-250-misshandlung': 'JA' });
    const todesgefahr = assess(delict, { ...basis, 'qual-250-todesgefahr': 'JA' });

    expect(misshandlung.extension?.norm).toBe('§ 250 Abs. 2 StGB');
    expect(todesgefahr.extension?.norm).toBe('§ 250 Abs. 2 StGB');
    expect(misshandlung.qualificationStatus).toBe('ERFUELLT');
    expect(todesgefahr.qualificationStatus).toBe('ERFUELLT');
  });

  it('führt Absatz 3 als Strafzumessungsregel nur im Hinweis', () => {
    const hints = (raub250().hints ?? []).join(' ');
    expect(hints).toContain('Absatz 3');
    expect(hints).toContain('Strafzumessungsregel');
    expect(raub250().checks.some((check) => (check.norm ?? '').includes('Abs. 3'))).toBeFalse();
  });
});

describe('Deliktsaufbau – Rechtfertigungs- und Entschuldigungsgründe', () => {
  it('verweist nur auf vorhandene Delikte und Normen', () => {
    for (const ground of [...JUSTIFICATIONS, ...EXCUSES]) {
      const restricted = 'appliesToDelicts' in ground ? ground.appliesToDelicts : undefined;
      for (const id of restricted ?? []) {
        expect(delictIds.has(id)).withContext(`${ground.id} → ${id}`).toBeTrue();
      }
      if (ground.normId) {
        expect(normIds.has(ground.normId)).withContext(ground.normId).toBeTrue();
      }
      expect(ground.checks.length).withContext(ground.id).toBeGreaterThan(0);
    }
  });

  it('prüft die Schuldfähigkeitsmerkmale mit vorhandenen Normangaben', () => {
    expect(GUILT_CHECKS.length).toBeGreaterThan(0);
    for (const check of GUILT_CHECKS) {
      expect(check.norm).withContext(check.id).toMatch(/^§/);
    }
  });

  it('bietet die Einwilligung nur für Delikte an, in denen sie wirken kann', () => {
    const einwilligung = JUSTIFICATIONS.find((ground) => ground.id === 'einwilligung');
    expect(einwilligung?.appliesToDelicts).withContext('Einwilligung fehlt').toBeDefined();
    for (const id of einwilligung!.appliesToDelicts!) {
      expect(delictIds.has(id)).withContext(id).toBeTrue();
    }
  });
});

describe('Deliktsaufbau – Hinweise ohne falsche Quellenangaben', () => {
  it('behauptet nicht, ein Normtext fehle, obwohl er in der Knowledge Base liegt', () => {
    for (const delict of DELICTS) {
      const hasNorm = delict.normId ? normIds.has(delict.normId) : false;
      for (const hint of delict.hints ?? []) {
        if (/als fehlend markiert|nicht enthalten/i.test(hint)) {
          expect(hasNorm)
            .withContext(`${delict.id}: ${hint}`)
            .toBeFalse();
        }
      }
    }
  });

  it('nennt in Hinweisen zu jedem Paragraphen auch das Gesetz', () => {
    for (const delict of DELICTS) {
      for (const hint of delict.hints ?? []) {
        for (const match of hint.matchAll(/§\s?\d+[a-z]?/g)) {
          const rest = hint.slice(match.index! + 1);
          const nextReference = rest.indexOf('§');
          const scope = nextReference >= 0 ? rest.slice(0, nextReference) : rest;
          expect(/StGB|BGB|StPO|GewO/.test(scope))
            .withContext(`${delict.id}: ${match[0]} ohne Gesetzesangabe`)
            .toBeTrue();
        }
      }
    }
  });

});
