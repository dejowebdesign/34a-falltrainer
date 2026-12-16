import { CheckStatus, DelictCheck } from '../models';
import { AnswerFeedbackInput, answerFeedback } from './delict-answer-feedback';

function check(overrides: Partial<DelictCheck> = {}): DelictCheck {
  return {
    id: 'c1',
    label: 'Merkmal',
    question: 'Liegt das Merkmal vor?',
    explanation: 'Erklärung',
    norm: '§ 1 StGB',
    level: 'OBJEKTIV',
    ...overrides,
  };
}

function input(overrides: Partial<AnswerFeedbackInput> = {}): AnswerFeedbackInput {
  return {
    check: check(),
    answer: 'JA',
    status: 'ERFUELLT',
    stage: 'TATBESTAND',
    openInStage: 0,
    stageStatus: 'ERFUELLT',
    ...overrides,
  };
}

describe('answerFeedback', () => {
  it('meldet vor der ersten Antwort nichts', () => {
    expect(answerFeedback(input({ answer: null, status: 'OFFEN', stageStatus: 'OFFEN' }))).toBeNull();
  });

  it('bestätigt ein bejahtes Pflichtmerkmal und nennt das offene Pensum', () => {
    const feedback = answerFeedback(input({ openInStage: 2, stageStatus: 'OFFEN' }));
    expect(feedback?.tone).toBe('ok');
    expect(feedback?.text).toContain('Merkmal liegt vor.');
    expect(feedback?.text).toContain('Noch offen in dieser Stufe: 2 Merkmale.');
  });

  it('nennt bei einem verneinten Merkmal die Folge für die Stufe', () => {
    const feedback = answerFeedback(
      input({ answer: 'NEIN', status: 'NICHT_ERFUELLT', stageStatus: 'NICHT_ERFUELLT', openInStage: 0 }),
    );
    expect(feedback?.tone).toBe('no');
    expect(feedback?.text).toBe('Damit ist der Tatbestand nicht erfüllt.');
  });

  it('formuliert die Folge je Stufe unterschiedlich', () => {
    expect(
      answerFeedback(
        input({
          answer: 'NEIN',
          status: 'NICHT_ERFUELLT',
          stage: 'RECHTFERTIGUNG',
          stageStatus: 'NICHT_ERFUELLT',
        }),
      )?.text,
    ).toBe('Damit greift dieser Rechtfertigungsgrund nicht.');
    expect(
      answerFeedback(
        input({
          answer: 'NEIN',
          status: 'NICHT_ERFUELLT',
          stage: 'RECHTSWIDRIGKEIT',
          stageStatus: 'NICHT_ERFUELLT',
        }),
      )?.text,
    ).toContain('nicht rechtswidrig');
    expect(
      answerFeedback(
        input({
          answer: 'NEIN',
          status: 'NICHT_ERFUELLT',
          stage: 'ENTSCHULDIGUNG',
          stageStatus: 'NICHT_ERFUELLT',
        }),
      )?.text,
    ).toContain('Entschuldigungsgrund nicht erfüllt');
  });

  it('nutzt den abweichenden Satz der Schuldfähigkeit (§ 21 StGB mindert nur)', () => {
    const feedback = answerFeedback(
      input({
        answer: 'NEIN',
        status: 'NICHT_ERFUELLT',
        stage: 'SCHULDFAEHIGKEIT',
        stageStatus: 'ERFUELLT',
        stageResultOverride: 'Eine verminderte Schuldfähigkeit ist damit nicht belegt; die Schuld bleibt bestehen.',
      }),
    );
    expect(feedback?.text).toContain('verminderte Schuldfähigkeit');
    expect(feedback?.text).not.toContain('Tatbestand');
  });

  it('wertet „Nicht bekannt“ als offen und behauptet kein Ergebnis', () => {
    const feedback = answerFeedback(
      input({ answer: 'UNBEKANNT', status: 'OFFEN', stageStatus: 'OFFEN' }),
    );
    expect(feedback?.tone).toBe('open');
    expect(feedback?.text).toContain('bleibt offen');
    expect(feedback?.text).toContain('weder Strafbarkeit noch Straflosigkeit');
  });

  it('erklärt Alternativen einer ODER-Gruppe', () => {
    const group = 'gruppe';
    expect(
      answerFeedback(
        input({
          check: check({ group }),
          status: 'ERFUELLT',
          groupStatus: 'ERFUELLT',
        }),
      )?.text,
    ).toContain('Gruppe ist damit erfüllt');

    expect(
      answerFeedback(
        input({
          check: check({ group }),
          answer: 'NEIN',
          status: 'NICHT_ERFUELLT',
          groupStatus: 'ERFUELLT',
          groupSatisfiedByOther: true,
        }),
      )?.text,
    ).toContain('über eine andere Alternative bereits erfüllt');

    expect(
      answerFeedback(
        input({
          check: check({ group }),
          answer: 'NEIN',
          status: 'NICHT_ERFUELLT',
          groupStatus: 'OFFEN',
        }),
      )?.tone,
    ).toBe('open');

    const failed = answerFeedback(
      input({
        check: check({ group }),
        answer: 'NEIN',
        status: 'NICHT_ERFUELLT',
        groupStatus: 'NICHT_ERFUELLT',
        stageStatus: 'NICHT_ERFUELLT',
      }),
    );
    expect(failed?.tone).toBe('no');
    expect(failed?.text).toContain('keine Alternative der Gruppe ist erfüllt');
  });

  it('behandelt Ausschluss- und Zusatzmerkmale ohne Fehlwertung', () => {
    const modifier = answerFeedback(
      input({ answer: 'NEIN', status: 'NICHT_ERFUELLT', modifier: true }),
    );
    expect(modifier?.tone).toBe('info');
    expect(modifier?.text).toContain('Ausschlussmerkmal');

    const optional = answerFeedback(
      input({ answer: 'NEIN', status: 'NICHT_ERFUELLT', optional: true }),
    );
    expect(optional?.tone).toBe('info');
    expect(optional?.text).toContain('Zusatzmerkmal');
  });

  it('meldet ein vollständig beantwortetes Pensum', () => {
    const feedback = answerFeedback(
      input({ openInStage: 0, stageStatus: 'ERFUELLT' as CheckStatus }),
    );
    expect(feedback?.text).toContain('Alle Merkmale dieser Stufe sind beantwortet.');
  });
});
