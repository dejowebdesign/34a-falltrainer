import {
  AssessmentOutcome,
  CheckAnswer,
  DelictStage,
  CheckEvaluation,
  CheckGroup,
  CheckStatus,
  DelictAssessment,
  DelictCandidate,
  DelictCheck,
  DelictDefinition,
  DelictEvaluation,
  ExcuseEvaluation,
  ExcuseGround,
  GroupEvaluation,
  GuiltEvaluation,
  JustificationEvaluation,
  JustificationGround,
  LevelEvaluation,
} from '../models';
import { GUILT_CHECKS, delictsOfFamily, getDelict, getExcuse, getJustification } from '../data/delict-structure.data';

/** Antworten je Merkmals-ID. */
export type AnswerMap = Readonly<Record<string, CheckAnswer>>;

function statusOfAnswer(answer: CheckAnswer | null | undefined): CheckStatus {
  if (answer === 'JA') return 'ERFUELLT';
  if (answer === 'NEIN') return 'NICHT_ERFUELLT';
  return 'OFFEN';
}

function combineStatus(a: CheckStatus, b: CheckStatus): CheckStatus {
  if (a === 'NICHT_ERFUELLT' || b === 'NICHT_ERFUELLT') return 'NICHT_ERFUELLT';
  if (a === 'OFFEN' || b === 'OFFEN') return 'OFFEN';
  return 'ERFUELLT';
}

/**
 * Wertet eine UND-Alternative aus (alle Merkmale müssen bejaht sein).
 *
 * `excludedBy`-Merkmale sind Voraussetzungen der Alternative (z. B. „keine
 * geringwertige Sache" für die Regelbeispiele des § 243 Abs. 1 Nr. 1 bis 6):
 * Ein „Nein" schließt die Alternative aus, ein unbekannter Wert hält sie offen.
 */
function evaluatePath(
  ids: readonly string[],
  excludedBy: readonly string[] | undefined,
  answers: AnswerMap,
): CheckStatus {
  let open = false;
  for (const id of [...ids, ...(excludedBy ?? [])]) {
    const answer = answers[id];
    if (answer === 'NEIN') return 'NICHT_ERFUELLT';
    if (answer !== 'JA') open = true;
  }
  return open ? 'OFFEN' : 'ERFUELLT';
}

/** Gruppen, die zu einer Merkmalsliste gehören (nur Gruppen mit Mitgliedern). */
export function groupsFor(
  checks: readonly DelictCheck[],
  groups: readonly CheckGroup[] | undefined,
): CheckGroup[] {
  return (groups ?? []).filter((group) => checks.some((check) => check.group === group.id));
}

/**
 * Wertet eine Ebene (objektiv, subjektiv oder einen Rechtfertigungsgrund) aus.
 *
 * Regeln:
 * - Jedes nicht gruppierte Merkmal muss bejaht sein.
 * - Merkmale einer Gruppe sind Alternativen: mindestens eines muss bejaht sein.
 * - Alternativen mit `paths` sind UND-Verknüpfungen; `excludedBy` schließt eine
 *   Alternative aus (z. B. § 243 Abs. 2 StGB).
 * - Gruppen mit `setId` bilden eine Auswahl: mindestens eine Gruppe muss erfüllt sein.
 * - „Nicht bekannt“ zählt weder als Ja noch als Nein; die Ebene bleibt offen.
 * - Ein einziges verneintes Pflichtmerkmal führt zu „nicht erfüllt“.
 */
export function evaluateLevel(
  level: LevelEvaluation['level'],
  checks: readonly DelictCheck[],
  groups: readonly CheckGroup[] | undefined,
  answers: AnswerMap,
): LevelEvaluation {
  const evaluations: CheckEvaluation[] = checks.map((check) => {
    const answer = answers[check.id] ?? null;
    return { check, answer, status: statusOfAnswer(answer) };
  });

  const activeGroups = groupsFor(checks, groups);

  const modifierCheckIds = new Set<string>();
  for (const group of activeGroups) {
    for (const path of group.paths ?? []) {
      for (const id of path.excludedBy ?? []) modifierCheckIds.add(id);
    }
  }

  const groupEvaluations = activeGroups.map((group) => {
    const members = evaluations.filter((entry) => entry.check.group === group.id);
    let status: CheckStatus;
    let satisfiedBy: string | undefined;

    if (group.paths && group.paths.length > 0) {
      const results = group.paths.map((path) => ({
        path,
        status: evaluatePath(path.ids, path.excludedBy, answers),
      }));
      const satisfied = results.find((entry) => entry.status === 'ERFUELLT');
      status = satisfied
        ? 'ERFUELLT'
        : results.some((entry) => entry.status === 'OFFEN')
          ? 'OFFEN'
          : 'NICHT_ERFUELLT';
      satisfiedBy = satisfied?.path.ids.join(' + ');
    } else {
      const satisfied = members.find((entry) => entry.answer === 'JA');
      const allDenied = members.length > 0 && members.every((entry) => entry.answer === 'NEIN');
      status = satisfied ? 'ERFUELLT' : allDenied ? 'NICHT_ERFUELLT' : 'OFFEN';
      satisfiedBy = satisfied?.check.id;
    }

    return { group, status, satisfiedBy };
  });

  const setIds = [
    ...new Set(
      groupEvaluations.map((entry) => entry.group.setId).filter((id): id is string => !!id),
    ),
  ];
  const setResults = setIds.map((setId) => {
    const members = groupEvaluations.filter((entry) => entry.group.setId === setId);
    const status: CheckStatus = members.some((entry) => entry.status === 'ERFUELLT')
      ? 'ERFUELLT'
      : members.some((entry) => entry.status === 'OFFEN')
        ? 'OFFEN'
        : 'NICHT_ERFUELLT';
    return { setId, status };
  });

  const direct = evaluations.filter(
    (entry) =>
      !entry.check.group && !entry.check.optional && !modifierCheckIds.has(entry.check.id),
  );
  const requiredGroups = groupEvaluations.filter((entry) => !entry.group.setId);
  const failedDirect = direct.filter((entry) => entry.status === 'NICHT_ERFUELLT');
  const openDirect = direct.filter((entry) => entry.status === 'OFFEN');
  const failedGroup =
    requiredGroups.some((entry) => entry.status === 'NICHT_ERFUELLT') ||
    setResults.some((entry) => entry.status === 'NICHT_ERFUELLT');
  const openGroup =
    requiredGroups.some((entry) => entry.status === 'OFFEN') ||
    setResults.some((entry) => entry.status === 'OFFEN');

  const status: CheckStatus =
    failedDirect.length > 0 || failedGroup
      ? 'NICHT_ERFUELLT'
      : openDirect.length > 0 || openGroup
        ? 'OFFEN'
        : 'ERFUELLT';

  return {
    level,
    status,
    checks: evaluations,
    groups: groupEvaluations,
    modifierCheckIds: [...modifierCheckIds],
    failedCheckIds: evaluations
      .filter(
        (entry) =>
          entry.status === 'NICHT_ERFUELLT' &&
          !entry.check.optional &&
          !modifierCheckIds.has(entry.check.id),
      )
      .map((entry) => entry.check.id),
    openCheckIds: evaluations
      .filter(
        (entry) =>
          entry.status === 'OFFEN' && !entry.check.optional && !modifierCheckIds.has(entry.check.id),
      )
      .map((entry) => entry.check.id),
    satisfiedCheckIds: evaluations
      .filter((entry) => entry.status === 'ERFUELLT')
      .map((entry) => entry.check.id),
  };
}

/** Wertet den Tatbestand eines Delikts aus. */
export function evaluateDelict(delict: DelictDefinition, answers: AnswerMap): DelictEvaluation {
  const objektivChecks = delict.checks.filter((check) => check.level === 'OBJEKTIV');
  const subjektivChecks = delict.checks.filter((check) => check.level === 'SUBJEKTIV');

  const objektiv = evaluateLevel('OBJEKTIV', objektivChecks, delict.groups, answers);
  const subjektiv = evaluateLevel('SUBJEKTIV', subjektivChecks, delict.groups, answers);

  const contradictions = delict.checks.flatMap((check) => {
    if (answers[check.id] !== 'JA') return [];
    return (check.requires ?? [])
      .filter((requiredId) => answers[requiredId] === 'NEIN')
      .map((requiredId) => ({ checkId: check.id, requiresId: requiredId }));
  });

  return {
    delict,
    objektiv,
    subjektiv,
    status: combineStatus(objektiv.status, subjektiv.status),
    contradictions,
  };
}

/**
 * Delikte derselben Familie, die nach den vorliegenden Angaben erfüllt sind.
 *
 * Regelbeispiele, Sonderregelungen und das Grunddelikt des gewählten Eintrags
 * erscheinen nicht als „ebenfalls erfüllt“ – sie sind keine zusätzliche Tat.
 */
export function evaluateCandidates(delict: DelictDefinition, answers: AnswerMap): DelictCandidate[] {
  return delictsOfFamily(delict.family)
    .filter(
      (candidate) =>
        candidate.id !== delict.id &&
        candidate.id !== delict.baseDelictId &&
        candidate.kind !== 'STRAFVERFOLGUNG' &&
        candidate.kind !== 'PRIVILEGIERUNG' &&
        candidate.kind !== 'REGELBEISPIEL',
    )
    .map((candidate) => ({ delict: candidate, status: evaluateDelict(candidate, answers).status }))
    .filter((candidate) => candidate.status === 'ERFUELLT');
}

/**
 * Delikte der Familie, deren Zusatzmerkmale noch nicht geprüft sind.
 *
 * `SONSTIGE` ist eine didaktische Sammelgruppe ohne gemeinsamen Grundtatbestand;
 * dort gäbe es keine sinnvolle „weitere Deliktsform“ zu prüfen.
 */
export function unexaminedFamilyDelicts(
  delict: DelictDefinition,
  answers: AnswerMap,
): DelictDefinition[] {
  if (delict.family === 'SONSTIGE') return [];
  return delictsOfFamily(delict.family).filter((candidate) => {
    if (candidate.id === delict.id) return false;
    if (candidate.kind === 'STRAFVERFOLGUNG' || candidate.kind === 'PRIVILEGIERUNG') return false;
    return evaluateDelict(candidate, answers).status === 'OFFEN';
  });
}

export function evaluateJustification(
  ground: JustificationGround,
  answers: AnswerMap,
  delictId?: string | null,
): JustificationEvaluation {
  const checks = ground.checks.filter(
    (check) => !check.onlyForDelicts || (!!delictId && check.onlyForDelicts.includes(delictId)),
  );
  const level = evaluateLevel('OBJEKTIV', checks, ground.groups, answers);
  return { ground, level, status: level.status, satisfied: level.status === 'ERFUELLT' };
}

export function evaluateExcuse(ground: ExcuseGround, answers: AnswerMap): ExcuseEvaluation {
  const level = evaluateLevel('OBJEKTIV', ground.checks, undefined, answers);
  return { ground, level, status: level.status, satisfied: level.status === 'ERFUELLT' };
}

/** Deliktsspezifische Rechtswidrigkeitsmerkmale (§ 240 Abs. 2, § 253 Abs. 2 StGB). */
export function evaluateWrongfulness(
  delict: DelictDefinition,
  answers: AnswerMap,
): LevelEvaluation | undefined {
  if (!delict.wrongfulness) return undefined;
  return evaluateLevel('OBJEKTIV', delict.wrongfulness.checks, delict.wrongfulness.groups, answers);
}

/**
 * Schuldprüfung: Schuldfähigkeit (§§ 19–21 StGB) und Entschuldigungsgrund.
 *
 * § 19 und § 20 StGB führen zur Schuldunfähigkeit. § 21 StGB lässt die Schuld
 * bestehen und erlaubt nur eine Strafmilderung. Für § 20 StGB müssen der
 * biologische Befund und die aufgehobene Einsichts- oder Steuerungsfähigkeit
 * zusammen vorliegen. Ist eine der Voraussetzungen unbekannt, bleibt die
 * Schuldfähigkeit offen.
 */
export function evaluateGuilt(
  capacityAnswers: AnswerMap,
  excuseId: string | null | undefined,
  excuseAnswers: AnswerMap,
): GuiltEvaluation {
  const checks = GUILT_CHECKS.map((check) => {
    const answer = capacityAnswers[check.id] ?? null;
    return { check, answer, status: statusOfAnswer(answer) };
  });
  const answerOf = (id: string): CheckAnswer | null => capacityAnswers[id] ?? null;

  const child = answerOf('guilt-19');
  const biological = answerOf('guilt-20-biologisch');
  const psychological = answerOf('guilt-20-psychologisch');
  const incapable = child === 'JA' || (biological === 'JA' && psychological === 'JA');
  const diminished = answerOf('guilt-21') === 'JA';

  let capacityStatus: CheckStatus;
  if (incapable) {
    capacityStatus = 'NICHT_ERFUELLT';
  } else if (child !== 'NEIN') {
    capacityStatus = 'OFFEN';
  } else if (biological === 'NEIN' || (biological === 'JA' && psychological === 'NEIN')) {
    capacityStatus = 'ERFUELLT';
  } else {
    capacityStatus = 'OFFEN';
  }

  const ground = getExcuse(excuseId ?? null);
  const excuse = ground ? evaluateExcuse(ground, excuseAnswers) : undefined;

  let status: CheckStatus;
  if (incapable) {
    status = 'NICHT_ERFUELLT';
  } else if (capacityStatus === 'OFFEN') {
    status = 'OFFEN';
  } else if (excuse) {
    status = excuse.satisfied ? 'NICHT_ERFUELLT' : excuse.status;
  } else {
    status = 'ERFUELLT';
  }

  return {
    capacity: { status: capacityStatus, checks },
    incapable,
    diminished,
    excuse,
    status,
  };
}

/**
 * Status mehrerer Alternativgruppen: eine erfüllte Gruppe genügt, offene Fragen
 * halten das Ergebnis offen.
 */
function statusOfGroups(groups: readonly GroupEvaluation[]): CheckStatus | undefined {
  if (groups.length === 0) return undefined;
  if (groups.some((group) => group.status === 'ERFUELLT')) return 'ERFUELLT';
  if (groups.some((group) => group.status === 'OFFEN')) return 'OFFEN';
  return 'NICHT_ERFUELLT';
}

function failedLabels(evaluation: DelictEvaluation, exclude?: Set<string>): string[] {
  const modifier = new Set(evaluation.objektiv.modifierCheckIds);
  // Verneinte Alternativen einer bereits erfüllten Gruppe sind keine offene Voraussetzung.
  const satisfiedGroups = new Set(
    evaluation.objektiv.groups
      .filter((group) => group.status === 'ERFUELLT')
      .map((group) => group.group.id),
  );
  const objektiv = evaluation.objektiv.checks
    .filter(
      (entry) =>
        entry.status === 'NICHT_ERFUELLT' &&
        !entry.check.optional &&
        !exclude?.has(entry.check.id) &&
        !modifier.has(entry.check.id) &&
        !(entry.check.group && satisfiedGroups.has(entry.check.group)),
    )
    .map((entry) => `${entry.check.label} (${entry.check.norm})`);
  const subjektiv = evaluation.subjektiv.checks
    .filter((entry) => entry.status === 'NICHT_ERFUELLT')
    .map((entry) => `${entry.check.label} (${entry.check.norm})`);
  const groupFailures = evaluation.objektiv.groups
    .filter((group) => group.status === 'NICHT_ERFUELLT' && !exclude?.has(group.group.id))
    .map((group) => group.group.label);
  return [...objektiv, ...subjektiv, ...groupFailures];
}

function openLabels(evaluation: DelictEvaluation, exclude?: Set<string>): string[] {
  const modifier = new Set(evaluation.objektiv.modifierCheckIds);
  return [
    ...evaluation.objektiv.checks
      .filter(
        (entry) =>
          entry.status === 'OFFEN' &&
          !entry.check.optional &&
          !modifier.has(entry.check.id) &&
          !exclude?.has(entry.check.id),
      )
      .map((entry) => entry.check.label),
    ...evaluation.subjektiv.checks
      .filter((entry) => entry.status === 'OFFEN' && !exclude?.has(entry.check.id))
      .map((entry) => entry.check.label),
    ...evaluation.objektiv.groups
      .filter((group) => group.status === 'OFFEN' && !exclude?.has(group.group.id))
      .map((group) => group.group.label),
  ];
}

/**
 * Verneinte Voraussetzungen eines Rechtfertigungsgrundes.
 *
 * Nur Merkmale, die für das geprüfte Delikt gelten (`onlyForDelicts`), werden
 * genannt; ausgeblendete Merkmale dürfen nicht als „verneint" erscheinen.
 */
function failedJustificationLabels(
  justification: JustificationEvaluation,
  delictId: string,
): string[] {
  const relevant = justification.ground.checks.filter(
    (check) => !check.onlyForDelicts || check.onlyForDelicts.includes(delictId),
  );
  return justification.level.failedCheckIds.map(
    (id) => relevant.find((check) => check.id === id)?.label ?? id,
  );
}

/**
 * Noch offene Voraussetzungen eines Rechtfertigungsgrundes.
 *
 * Wie bei den verneinten Merkmalen werden nur Merkmale genannt, die für das
 * geprüfte Delikt gelten (`onlyForDelicts`).
 */
function openJustificationLabels(
  justification: JustificationEvaluation,
  delictId: string,
): string[] {
  const relevant = justification.ground.checks.filter(
    (check) => !check.onlyForDelicts || check.onlyForDelicts.includes(delictId),
  );
  return justification.level.openCheckIds.map(
    (id) => relevant.find((check) => check.id === id)?.label ?? id,
  );
}

/**
 * IDs der Zusatzmerkmale (Gruppen und ihre Prüfknoten) eines Delikts, das auf
 * einem Grunddelikt aufbaut. Leer, wenn das Delikt keine Gruppen hat.
 */
export function qualificationCheckIds(delict: DelictDefinition): Set<string> {
  const groups = delict.groups ?? [];
  return new Set([
    ...groups.map((group) => group.id),
    ...delict.checks.filter((check) => groups.some((group) => group.id === check.group)).map((check) => check.id),
  ]);
}

/** Vollständige Prüfung eines Delikts über alle drei Stufen. */
export function assessDelict(
  delict: DelictDefinition,
  tatbestandAnswers: AnswerMap,
  wrongfulnessAnswers: AnswerMap,
  justificationId: string | null | undefined,
  justificationAnswers: AnswerMap,
  guiltAnswers: AnswerMap,
  excuseId: string | null | undefined,
  excuseAnswers: AnswerMap,
): DelictAssessment {
  const evaluation = evaluateDelict(delict, tatbestandAnswers);
  const baseDelict = getDelict(delict.baseDelictId ?? null);
  const base = baseDelict ? evaluateDelict(baseDelict, tatbestandAnswers) : undefined;
  const candidates = evaluateCandidates(delict, tatbestandAnswers);
  const wrongfulness = evaluateWrongfulness(delict, wrongfulnessAnswers);
  const ground = getJustification(justificationId ?? null);
  const justification = ground
    ? evaluateJustification(ground, justificationAnswers, delict.id)
    : undefined;

  const wrongfulnessDenied = wrongfulness?.status === 'NICHT_ERFUELLT';
  const wrongfulnessOpen = wrongfulness?.status === 'OFFEN';
  const justificationOpen = justification?.status === 'OFFEN';
  const guiltReached =
    evaluation.status === 'ERFUELLT' &&
    !wrongfulnessDenied &&
    !wrongfulnessOpen &&
    !justification?.satisfied &&
    !justificationOpen;
  const guilt = guiltReached ? evaluateGuilt(guiltAnswers, excuseId, excuseAnswers) : undefined;

  // Zusatzmerkmale (Regelbeispiel, Qualifikation) setzen einen erfüllten
  // Grundtatbestand voraus; ohne ihn werden sie nicht bewertet.
  const qualificationBlocked = !!base && base.status !== 'ERFUELLT';
  const qualificationStatus = qualificationBlocked
    ? undefined
    : statusOfGroups([...evaluation.objektiv.groups, ...evaluation.subjektiv.groups]);
  // Ohne Grundtatbestand werden die Zusatzmerkmale nicht geprüft; sie dürfen
  // deshalb auch nicht als verneint oder offen begründet werden.
  const qualificationIds = qualificationBlocked ? qualificationCheckIds(delict) : undefined;

  // Bei mehreren erfüllten Stufen gilt die höhere (zuletzt definierte) Qualifikation.
  const extension = [...(delict.groups ?? [])].reverse().find(
    (group) =>
      !!group.setId &&
      [...evaluation.objektiv.groups, ...evaluation.subjektiv.groups].some(
        (entry) => entry.group.id === group.id && entry.status === 'ERFUELLT',
      ),
  );

  const reasons: string[] = [];
  const notes: string[] = [...(delict.hints ?? [])];

  let outcome: AssessmentOutcome;
  if (evaluation.status === 'NICHT_ERFUELLT') {
    const failed = failedLabels(evaluation, qualificationIds);
    const extensionFails =
      base?.status === 'ERFUELLT' &&
      (delict.kind === 'QUALIFIKATION' ||
        delict.kind === 'REGELBEISPIEL' ||
        delict.kind === 'STRAFVERFOLGUNG');

    if (extensionFails && base) {
      outcome = 'GRUNDTATBESTAND';
      if (delict.kind === 'REGELBEISPIEL') {
        reasons.push(
          `Der ${base.delict.label} (${base.delict.paragraph}) ist erfüllt. Ein besonders schwerer Fall nach ${delict.paragraph} wurde anhand der Angaben nicht festgestellt.`,
        );
      } else if (delict.kind === 'STRAFVERFOLGUNG') {
        reasons.push(
          `Der ${base.delict.label} (${base.delict.paragraph}) ist erfüllt. Die Sonderregel des ${delict.paragraph} greift nach den Angaben nicht.`,
        );
      } else {
        reasons.push(
          `Der Grundtatbestand (${base.delict.label}, ${base.delict.paragraph}) ist erfüllt. Die zusätzlichen Voraussetzungen der Qualifikation nach ${delict.paragraph} liegen nicht vor.`,
        );
      }
      // Die Gruppen selbst sind das Zusatzmerkmal; genannt werden nur die
      // einzelnen Voraussetzungen, die nicht vorliegen.
      const ownGroupLabels = new Set((delict.groups ?? []).map((group) => group.label));
      const missing = failed.filter((label) => !ownGroupLabels.has(label));
      if (missing.length > 0) {
        reasons.push(`Nicht erfüllt sind: ${missing.join(', ')}.`);
      }
    } else {
      outcome = 'KEIN_TATBESTAND';
      reasons.push(
        failed.length > 0
          ? `Der Tatbestand ist nicht erfüllt, weil folgende Voraussetzungen verneint wurden: ${failed.join(', ')}.`
          : 'Der Tatbestand ist nach den ausgewählten Merkmalen nicht erfüllt.',
      );
      if (base?.status === 'NICHT_ERFUELLT') {
        reasons.push(
          `Auch der Grundtatbestand (${base.delict.label}, ${base.delict.paragraph}) ist nach den Angaben nicht erfüllt.`,
        );
        reasons.push(blockedQualificationReason(delict, base));
      } else if (base?.status === 'OFFEN') {
        reasons.push(
          `Der Grundtatbestand (${base.delict.label}, ${base.delict.paragraph}) ist nach den Angaben noch nicht geklärt. ${delict.paragraph} wird erst geprüft, wenn feststeht, ob der Grundtatbestand erfüllt ist.`,
        );
      }
      if (delict.negligence.available && delict.negligence.norm) {
        notes.push(
          `Fehlt der Vorsatz, ist die fahrlässige Begehungsform gesondert zu prüfen (${delict.negligence.norm}).`,
        );
      }
    }
  } else if (evaluation.status === 'OFFEN') {
    outcome = 'OFFEN';
    const open = openLabels(evaluation, qualificationIds);
    if (qualificationBlocked && base) {
      notes.push(
        `${delict.paragraph} wird erst geprüft, wenn der Grundtatbestand (${base.delict.label}, ${base.delict.paragraph}) feststeht.`,
      );
    }
    reasons.push(
      open.length > 0
        ? `Eine abschließende Bewertung ist nicht möglich, da mindestens eine erforderliche Voraussetzung noch unbekannt ist: ${open.join(', ')}.`
        : 'Eine abschließende Bewertung ist nicht möglich, da mindestens eine erforderliche Voraussetzung noch unbekannt ist.',
    );
  } else if (wrongfulnessDenied) {
    outcome = 'NICHT_RECHTSWIDRIG';
    reasons.push(
      `Der Tatbestand ist erfüllt, die Tat ist jedoch nicht rechtswidrig: ${delict.wrongfulness?.label ?? 'die Rechtswidrigkeit'} ist nach den Angaben nicht gegeben.`,
    );
  } else if (wrongfulnessOpen) {
    outcome = 'OFFEN';
    reasons.push(
      `Die Rechtswidrigkeit ist noch nicht abschließend geklärt: ${delict.wrongfulness?.label ?? 'ein Rechtswidrigkeitsmerkmal'} ist unbekannt.`,
    );
  } else if (justification?.satisfied) {
    outcome = 'GERECHTFERTIGT';
    reasons.push(
      `Der Tatbestand ist erfüllt, die Rechtswidrigkeit entfällt jedoch aufgrund des festgestellten Rechtfertigungsgrundes ${justification.ground.label} (${justification.ground.paragraph}).`,
    );
  } else if (justificationOpen && justification) {
    outcome = 'OFFEN';
    const open = openJustificationLabels(justification, delict.id);
    reasons.push(
      open.length > 0
        ? `Die Voraussetzungen von ${justification.ground.label} (${justification.ground.paragraph}) sind noch nicht vollständig geklärt. Unbekannt sind: ${open.join(', ')}.`
        : `Die Voraussetzungen von ${justification.ground.label} (${justification.ground.paragraph}) sind noch nicht vollständig geklärt.`,
    );
  } else if (guilt?.incapable) {
    outcome = 'SCHULDUNFAEHIG';
    reasons.push(
      guilt.capacity.checks.find((entry) => entry.check.id === 'guilt-19')?.answer === 'JA'
        ? 'Der Täter war bei der Tat noch nicht 14 Jahre alt und damit schuldunfähig (§ 19 StGB).'
        : 'Die Voraussetzungen der Schuldunfähigkeit nach § 20 StGB sind nach den Angaben erfüllt. Eine Strafbarkeit scheidet aus.',
    );
  } else if (guilt?.capacity.status === 'OFFEN') {
    outcome = 'OFFEN';
    reasons.push('Die Schuldfähigkeit ist noch nicht abschließend geklärt.');
  } else if (guilt?.excuse?.satisfied) {
    outcome = 'ENTSCHULDIGT';
    reasons.push(
      `Tatbestand und Rechtswidrigkeit liegen vor. Die Strafbarkeit entfällt jedoch wegen des festgestellten Entschuldigungsgrundes ${guilt.excuse.ground.label} (${guilt.excuse.ground.paragraph}).`,
    );
  } else if (guilt?.excuse && guilt.excuse.status === 'OFFEN') {
    outcome = 'OFFEN';
    const open = guilt.excuse.level.openCheckIds.map(
      (id) => guilt.excuse!.ground.checks.find((check) => check.id === id)?.label ?? id,
    );
    reasons.push(
      open.length > 0
        ? `Die Voraussetzungen von ${guilt.excuse.ground.label} (${guilt.excuse.ground.paragraph}) sind noch nicht vollständig geklärt. Unbekannt sind: ${open.join(', ')}.`
        : `Die Voraussetzungen von ${guilt.excuse.ground.label} (${guilt.excuse.ground.paragraph}) sind noch nicht vollständig geklärt.`,
    );
  } else {
    outcome = 'STRAFBAR';
    reasons.push(
      'Tatbestand, Rechtswidrigkeit und Schuld sind nach den ausgewählten Merkmalen erfüllt. Die Strafbarkeit ist damit grundsätzlich gegeben.',
    );
  }

  for (const entry of [...evaluation.objektiv.checks, ...evaluation.subjektiv.checks]) {
    if (entry.check.optional && entry.answer === 'JA') {
      notes.push(`${entry.check.norm}: ${entry.check.label} liegt vor.`);
    }
  }
  if (guilt?.diminished) {
    notes.push(
      'Verminderte Schuldfähigkeit (§ 21 StGB) beseitigt die Schuld nicht; die Strafe kann gemildert werden (§ 49 Abs. 1 StGB).',
    );
  }
  if (justification && !justification.satisfied) {
    const failed = failedJustificationLabels(justification, delict.id);
    if (failed.length > 0) {
      reasons.push(
        `${justification.ground.label} (${justification.ground.paragraph}) greift nicht: Verneint wurden ${failed.join(', ')}.`,
      );
    }
  }
  if (justification && !justification.satisfied && ground?.id === 'notwehr') {
    const attackDenied =
      justificationAnswers['nw-angriff-gegenwaertig'] === 'NEIN' ||
      justificationAnswers['nw-angriff-rechtswidrig'] === 'NEIN';
    if (attackDenied) {
      notes.push(
        'Wurde ein Angriff nur vermutet (Putativnotwehr), liegt keine Notwehrlage vor. Diese Konstellation ist gesondert zu prüfen und ist kein Fall des § 33 oder § 35 StGB.',
      );
    }
  }
  for (const contradiction of evaluation.contradictions) {
    const check = delict.checks.find((entry) => entry.id === contradiction.checkId);
    const required = delict.checks.find((entry) => entry.id === contradiction.requiresId);
    notes.push(
      `Widersprüchliche Angaben: „${check?.label ?? contradiction.checkId}“ wurde bejaht, obwohl „${required?.label ?? contradiction.requiresId}“ verneint wurde. Bitte prüfen.`,
    );
  }
  const unexamined = unexaminedFamilyDelicts(delict, tatbestandAnswers);
  if (evaluation.status === 'ERFUELLT' && unexamined.length > 0) {
    notes.push(
      `Weitere Deliktsformen setzen zusätzliche Merkmale voraus und sind gesondert zu prüfen: ${unexamined
        .map((candidate) => `${candidate.label} (${candidate.paragraph})`)
        .join(', ')}.`,
    );
  }

  return {
    delict,
    evaluation,
    base,
    qualificationStatus,
    qualificationBlocked,
    candidates,
    wrongfulness,
    extension,
    justification,
    guilt,
    guiltReached,
    outcome,
    headline: headlineFor(outcome, delict, base?.status),
    reasons,
    notes,
  };
}

/**
 * Begründung, warum ein Regelbeispiel oder eine Qualifikation ohne erfüllten
 * Grundtatbestand nicht als erfüllt dargestellt werden darf.
 */
function blockedQualificationReason(delict: DelictDefinition, base: DelictEvaluation): string {
  const grunddelikt = `${base.delict.label} (${base.delict.paragraph})`;
  if (delict.kind === 'REGELBEISPIEL') {
    return `Die Regelbeispiele des ${delict.paragraph} setzen einen erfüllten ${grunddelikt} voraus. Ohne Grundtatbestand wird ${delict.paragraph} nicht geprüft; ein bejahtes Regelbeispiel begründet keinen eigenen Diebstahl.`;
  }
  if (delict.kind === 'QUALIFIKATION') {
    return `Die Qualifikation nach ${delict.paragraph} setzt einen erfüllten ${grunddelikt} voraus. Ohne Grundtatbestand wird sie nicht geprüft.`;
  }
  return `${delict.paragraph} setzt einen erfüllten ${grunddelikt} voraus und wird ohne ihn nicht geprüft.`;
}

export function headlineFor(
  outcome: AssessmentOutcome,
  delict: DelictDefinition,
  baseStatus?: CheckStatus,
): string {
  const headlines: Record<AssessmentOutcome, string> = {
    STRAFBAR: `Strafbarkeit nach ${delict.paragraph} grundsätzlich gegeben`,
    KEIN_TATBESTAND: missingTatbestandHeadline(delict, baseStatus),
    GRUNDTATBESTAND:
      delict.kind === 'REGELBEISPIEL'
        ? `Grundtatbestand erfüllt – kein besonders schwerer Fall nach ${delict.paragraph}`
        : delict.kind === 'STRAFVERFOLGUNG'
          ? `Grundtatbestand erfüllt – ${delict.paragraph} greift nicht`
          : `Grundtatbestand erfüllt – Qualifikation nach ${delict.paragraph} nicht erfüllt`,
    NICHT_RECHTSWIDRIG: 'Tatbestand erfüllt, aber nicht rechtswidrig',
    GERECHTFERTIGT: 'Keine Strafbarkeit wegen gerechtfertigten Handelns',
    SCHULDUNFAEHIG: 'Keine Strafbarkeit wegen Schuldunfähigkeit',
    ENTSCHULDIGT: 'Keine Strafbarkeit wegen fehlender Schuld',
    OFFEN: 'Prüfung nicht abschließend möglich',
  };
  return headlines[outcome];
}

/**
 * Überschrift, wenn der Tatbestand fehlt.
 *
 * Ein offener Grundtatbestand ist nicht „nicht erfüllt": Die Überschrift darf
 * dann weder die Tat noch den Grundtatbestand verneinen.
 */
function missingTatbestandHeadline(
  delict: DelictDefinition,
  baseStatus?: CheckStatus,
): string {
  if (delict.kind !== 'REGELBEISPIEL') return 'Keine Strafbarkeit wegen fehlenden Tatbestands';
  if (baseStatus === 'OFFEN') {
    return `Grundtatbestand noch nicht geklärt – ${delict.paragraph} nicht abschließend geprüft`;
  }
  const base = getDelict(delict.baseDelictId ?? null);
  return `Kein ${base?.label ?? 'Grundtatbestand'} – ${delict.paragraph} nicht prüfbar`;
}

/** Fortschritt der Prüfung in Prozent (für die Fortschrittsanzeige). */
export function progressFor(stage: DelictStage): number {
  const steps: Record<string, number> = {
    AUSWAHL: 0,
    TATBESTAND: 33,
    RECHTFERTIGUNG: 66,
    SCHULD: 90,
    ERGEBNIS: 100,
  };
  return steps[stage] ?? 0;
}
