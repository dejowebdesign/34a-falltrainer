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
  GuiltEvaluation,
  JustificationEvaluation,
  JustificationGround,
  LevelEvaluation,
} from '../models';
import { GUILT_CHECKS, delictsOfFamily, getExcuse, getJustification } from '../data/delict-structure.data';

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
 * Wertet eine Ebene (objektiv, subjektiv oder einen Rechtfertigungsgrund) aus.
 *
 * Regeln:
 * - Jedes nicht gruppierte Merkmal muss bejaht sein.
 * - Merkmale einer Gruppe sind Alternativen: mindestens eines muss bejaht sein.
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

  const groupEvaluations = (groups ?? []).map((group) => {
    const members = evaluations.filter((entry) => entry.check.group === group.id);
    const satisfied = members.find((entry) => entry.answer === 'JA');
    const allDenied = members.length > 0 && members.every((entry) => entry.answer === 'NEIN');
    return {
      group,
      status: (satisfied ? 'ERFUELLT' : allDenied ? 'NICHT_ERFUELLT' : 'OFFEN') as CheckStatus,
      satisfiedBy: satisfied?.check.id,
    };
  });

  const direct = evaluations.filter((entry) => !entry.check.group);
  const failedDirect = direct.filter((entry) => entry.status === 'NICHT_ERFUELLT');
  const openDirect = direct.filter((entry) => entry.status === 'OFFEN');
  const failedGroup = groupEvaluations.some((entry) => entry.status === 'NICHT_ERFUELLT');
  const openGroup = groupEvaluations.some((entry) => entry.status === 'OFFEN');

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
    failedCheckIds: evaluations
      .filter((entry) => entry.status === 'NICHT_ERFUELLT')
      .map((entry) => entry.check.id),
    openCheckIds: evaluations.filter((entry) => entry.status === 'OFFEN').map((entry) => entry.check.id),
    satisfiedCheckIds: evaluations
      .filter((entry) => entry.status === 'ERFUELLT')
      .map((entry) => entry.check.id),
  };
}

/** Wertet den Tatbestand eines Delikts aus. */
export function evaluateDelict(delict: DelictDefinition, answers: AnswerMap): DelictEvaluation {
  const objektiv = evaluateLevel(
    'OBJEKTIV',
    delict.checks.filter((check) => check.level === 'OBJEKTIV'),
    delict.groups,
    answers,
  );
  const subjektiv = evaluateLevel(
    'SUBJEKTIV',
    delict.checks.filter((check) => check.level === 'SUBJEKTIV'),
    undefined,
    answers,
  );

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
 * Nur vollständig bejahte Delikte werden als Kandidat geführt; offene
 * Varianten (z. B. ein nicht geprüftes Regelbeispiel) erscheinen nicht als
 * Ergebnis, sondern als Hinweis.
 */
export function evaluateCandidates(
  delict: DelictDefinition,
  answers: AnswerMap,
): DelictCandidate[] {
  return delictsOfFamily(delict.family)
    .map((candidate) => ({ delict: candidate, status: evaluateDelict(candidate, answers).status }))
    .filter((candidate) => candidate.status === 'ERFUELLT' && candidate.delict.id !== delict.id);
}

/** Delikte der Familie, deren Zusatzmerkmale noch nicht geprüft sind. */
export function unexaminedFamilyDelicts(
  delict: DelictDefinition,
  answers: AnswerMap,
): DelictDefinition[] {
  return delictsOfFamily(delict.family).filter((candidate) => {
    if (candidate.id === delict.id) return false;
    return evaluateDelict(candidate, answers).status === 'OFFEN';
  });
}

export function evaluateJustification(
  ground: JustificationGround,
  answers: AnswerMap,
): JustificationEvaluation {
  const level = evaluateLevel('OBJEKTIV', ground.checks, ground.groups, answers);
  return {
    ground,
    level,
    status: level.status,
    satisfied: level.status === 'ERFUELLT',
  };
}

export function evaluateExcuse(ground: ExcuseGround, answers: AnswerMap): ExcuseEvaluation {
  const level = evaluateLevel('OBJEKTIV', ground.checks, undefined, answers);
  return { ground, level, status: level.status, satisfied: level.status === 'ERFUELLT' };
}

/**
 * Schuldprüfung: Schuldfähigkeit (§§ 19–21 StGB) und Entschuldigungsgrund.
 *
 * § 19 und § 20 StGB führen zur Schuldunfähigkeit. § 21 StGB lässt die Schuld
 * bestehen und erlaubt nur eine Strafmilderung. Für § 20 StGB müssen der
 * biologische Befund und die aufgehobene Einsichts- oder Steuerungsfähigkeit
 * zusammen vorliegen.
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

  const child = answerOf('guilt-19') === 'JA';
  const biological = answerOf('guilt-20-biologisch') === 'JA';
  const psychological = answerOf('guilt-20-psychologisch') === 'JA';
  const incapable = child || (biological && psychological);
  const diminished = answerOf('guilt-21') === 'JA';

  let capacityStatus: CheckStatus;
  if (incapable) {
    capacityStatus = 'NICHT_ERFUELLT';
  } else if (answerOf('guilt-19') === null || answerOf('guilt-19') === 'UNBEKANNT') {
    capacityStatus = 'OFFEN';
  } else if (biological && (answerOf('guilt-20-psychologisch') === null || answerOf('guilt-20-psychologisch') === 'UNBEKANNT')) {
    capacityStatus = 'OFFEN';
  } else {
    capacityStatus = 'ERFUELLT';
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

function failedLabels(evaluation: DelictEvaluation): string[] {
  const labels = evaluation.objektiv.checks
    .filter((entry) => entry.status === 'NICHT_ERFUELLT')
    .map((entry) => `${entry.check.label} (${entry.check.norm})`);
  const groupFailures = evaluation.objektiv.groups
    .filter((group) => group.status === 'NICHT_ERFUELLT')
    .map((group) => group.group.label);
  return [...labels, ...groupFailures];
}

function openLabels(evaluation: DelictEvaluation): string[] {
  return [
    ...evaluation.objektiv.checks
      .filter((entry) => entry.status === 'OFFEN')
      .map((entry) => entry.check.label),
    ...evaluation.subjektiv.checks
      .filter((entry) => entry.status === 'OFFEN')
      .map((entry) => entry.check.label),
  ];
}

/** Vollständige Prüfung eines Delikts über alle drei Stufen. */
export function assessDelict(
  delict: DelictDefinition,
  tatbestandAnswers: AnswerMap,
  justificationId: string | null | undefined,
  justificationAnswers: AnswerMap,
  guiltAnswers: AnswerMap,
  excuseId: string | null | undefined,
  excuseAnswers: AnswerMap,
): DelictAssessment {
  const evaluation = evaluateDelict(delict, tatbestandAnswers);
  const candidates = evaluateCandidates(delict, tatbestandAnswers);
  const ground = getJustification(justificationId ?? null);
  const justification = ground ? evaluateJustification(ground, justificationAnswers) : undefined;
  const guilt = evaluateGuilt(guiltAnswers, excuseId, excuseAnswers);
  const guiltReached =
    evaluation.status === 'ERFUELLT' && !justification?.satisfied && justification?.status !== 'OFFEN';

  const reasons: string[] = [];
  const notes: string[] = [...(delict.hints ?? [])];

  let outcome: AssessmentOutcome;
  if (evaluation.status === 'NICHT_ERFUELLT') {
    outcome = 'KEIN_TATBESTAND';
    const failed = failedLabels(evaluation);
    reasons.push(
      failed.length > 0
        ? `Der Tatbestand ist nicht erfüllt, weil folgende Voraussetzungen verneint wurden: ${failed.join(', ')}.`
        : 'Der Tatbestand ist nach den ausgewählten Merkmalen nicht erfüllt.',
    );
    if (delict.negligence.available && delict.negligence.norm) {
      notes.push(
        `Fehlt der Vorsatz, ist die fahrlässige Begehungsform gesondert zu prüfen (${delict.negligence.norm}).`,
      );
    }
  } else if (evaluation.status === 'OFFEN') {
    outcome = 'OFFEN';
    const open = openLabels(evaluation);
    reasons.push(
      open.length > 0
        ? `Die Prüfung ist nicht abschließend möglich: Nicht bekannt oder unbeantwortet sind ${open.join(', ')}.`
        : 'Die Prüfung ist nicht abschließend möglich, weil Angaben fehlen.',
    );
  } else if (justification?.satisfied) {
    outcome = 'GERECHTFERTIGT';
    reasons.push(
      `Der Tatbestand ist erfüllt, aber ${justification.ground.label} (${justification.ground.paragraph}) ist nach den Angaben erfüllt. Die Handlung ist nicht rechtswidrig.`,
    );
  } else if (justification && justification.status === 'OFFEN') {
    outcome = 'OFFEN';
    reasons.push(
      `Die Voraussetzungen von ${justification.ground.label} (${justification.ground.paragraph}) sind noch nicht vollständig geklärt.`,
    );
  } else if (guilt.incapable) {
    outcome = 'SCHULDUNFAEHIG';
    reasons.push(
      guilt.capacity.checks.find((entry) => entry.check.id === 'guilt-19')?.answer === 'JA'
        ? 'Der Täter war bei der Tat noch nicht 14 Jahre alt und damit schuldunfähig (§ 19 StGB).'
        : 'Die Voraussetzungen der Schuldunfähigkeit nach § 20 StGB sind nach den Angaben erfüllt. Eine Strafbarkeit scheidet aus.',
    );
  } else if (guilt.capacity.status === 'OFFEN') {
    outcome = 'OFFEN';
    reasons.push('Die Schuldfähigkeit ist noch nicht abschließend geklärt.');
  } else if (guilt.excuse?.satisfied) {
    outcome = 'ENTSCHULDIGT';
    reasons.push(
      `Die Tat ist rechtswidrig, aber ${guilt.excuse.ground.label} (${guilt.excuse.ground.paragraph}) ist nach den Angaben erfüllt. Es fehlt an der Schuld.`,
    );
  } else if (guilt.excuse && guilt.excuse.status === 'OFFEN') {
    outcome = 'OFFEN';
    reasons.push(
      `Die Voraussetzungen von ${guilt.excuse.ground.label} (${guilt.excuse.ground.paragraph}) sind noch nicht vollständig geklärt.`,
    );
  } else {
    outcome = 'STRAFBAR';
    reasons.push(
      'Tatbestand, Rechtswidrigkeit und Schuld sind nach den ausgewählten Merkmalen erfüllt. Die Strafbarkeit ist damit grundsätzlich gegeben.',
    );
  }

  if (guilt.diminished && outcome !== 'SCHULDUNFAEHIG') {
    notes.push(
      'Verminderte Schuldfähigkeit (§ 21 StGB) beseitigt die Schuld nicht; die Strafe kann gemildert werden (§ 49 Abs. 1 StGB).',
    );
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
  const unexamined = unexaminedFamilyDelicts(delict, tatbestandAnswers).filter(
    (candidate) => candidate.kind !== 'PRIVILEGIERUNG',
  );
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
    candidates,
    justification,
    guilt,
    guiltReached,
    outcome,
    headline: headlineFor(outcome, delict),
    reasons,
    notes,
  };
}

export function headlineFor(outcome: AssessmentOutcome, delict: DelictDefinition): string {
  const headlines: Record<AssessmentOutcome, string> = {
    STRAFBAR: `Strafbarkeit nach ${delict.paragraph} grundsätzlich gegeben`,
    KEIN_TATBESTAND: 'Keine Strafbarkeit wegen fehlenden Tatbestands',
    GERECHTFERTIGT: 'Keine Strafbarkeit wegen gerechtfertigten Handelns',
    SCHULDUNFAEHIG: 'Keine Strafbarkeit wegen Schuldunfähigkeit',
    ENTSCHULDIGT: 'Keine Strafbarkeit wegen fehlender Schuld',
    OFFEN: 'Prüfung nicht abschließend möglich',
  };
  return headlines[outcome];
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
