import { CheckAnswer, CheckStatus, DelictCheck } from '../models';

/**
 * Rückmeldung zu einer einzelnen Antwort im Deliktsaufbau.
 *
 * Die Funktion beschreibt ausschließlich die Folge, die sich aus der bereits
 * bestehenden Auswertung ergibt (Merkmal erfüllt/verneint/offen, Gruppe,
 * Zusatzmerkmal, Stufe). Sie trifft keine eigene rechtliche Bewertung.
 */
export type FeedbackTone = 'ok' | 'no' | 'open' | 'info';

export interface AnswerFeedback {
  tone: FeedbackTone;
  text: string;
}

/** Prüfstufe, in der ein Merkmal beantwortet wurde. */
export type FeedbackStage =
  | 'TATBESTAND'
  | 'RECHTSWIDRIGKEIT'
  | 'RECHTFERTIGUNG'
  | 'SCHULDFAEHIGKEIT'
  | 'ENTSCHULDIGUNG';

export interface AnswerFeedbackInput {
  check: DelictCheck;
  answer: CheckAnswer | null;
  status: CheckStatus;
  stage: FeedbackStage;
  /** Ausschlussmerkmal (z. B. § 243 Abs. 2 StGB). */
  modifier?: boolean;
  /** Zusatzmerkmal, das die Prüfung nicht scheitern lässt (§ 226 Abs. 2 StGB). */
  optional?: boolean;
  /** Status der ODER-Gruppe, zu der das Merkmal gehört. */
  groupStatus?: CheckStatus;
  /** Die Gruppe ist bereits über eine andere Alternative erfüllt. */
  groupSatisfiedByOther?: boolean;
  /** Verbleibende offene Pflichtmerkmale der Stufe nach dieser Antwort. */
  openInStage: number;
  /** Status der Stufe nach dieser Antwort. */
  stageStatus: CheckStatus;
  /**
   * Abweichender Satz zur Folge eines verneinten Merkmals. Nötig, wenn die
   * Stufe nicht einheitlich reagiert (z. B. Schuldfähigkeit: § 19/§ 20 StGB
   * schließen die Schuld aus, § 21 StGB mindert sie nur).
   */
  stageResultOverride?: string;
}

/** Folge eines verneinten Merkmals, sofern die Stufe einheitlich reagiert. */
const STAGE_RESULT: Record<FeedbackStage, string> = {
  TATBESTAND: 'Damit ist der Tatbestand nicht erfüllt.',
  RECHTSWIDRIGKEIT: 'Damit ist die Tat nicht rechtswidrig; die Strafbarkeit entfällt.',
  RECHTFERTIGUNG: 'Damit greift dieser Rechtfertigungsgrund nicht.',
  SCHULDFAEHIGKEIT: 'Damit ist die Schuldunfähigkeit nicht belegt.',
  ENTSCHULDIGUNG: 'Damit ist dieser Entschuldigungsgrund nicht erfüllt.',
};

const UNKNOWN_TEXT: Record<FeedbackStage, string> = {
  TATBESTAND:
    'Nicht bekannt: Das Merkmal bleibt offen. Die Prüfung endet dann mit einem offenen Ergebnis und stellt weder Strafbarkeit noch Straflosigkeit fest.',
  RECHTSWIDRIGKEIT:
    'Nicht bekannt: Das Merkmal bleibt offen. Ob die Tat rechtswidrig ist, lässt sich damit nicht abschließend feststellen.',
  RECHTFERTIGUNG:
    'Nicht bekannt: Die Voraussetzung bleibt offen. Der Rechtfertigungsgrund ist damit weder festgestellt noch ausgeschlossen.',
  SCHULDFAEHIGKEIT:
    'Nicht bekannt: Die Voraussetzung bleibt offen. Die Schuldfähigkeit ist damit nicht abschließend geklärt.',
  ENTSCHULDIGUNG:
    'Nicht bekannt: Die Voraussetzung bleibt offen. Der Entschuldigungsgrund ist damit weder festgestellt noch ausgeschlossen.',
};

function resultText(input: AnswerFeedbackInput): string {
  return input.stageResultOverride ?? STAGE_RESULT[input.stage];
}

/** Satz zum verbleibenden Arbeitspensum der Stufe. */
function remainingText(input: AnswerFeedbackInput): string {
  if (input.openInStage > 0) {
    return ` Noch offen in dieser Stufe: ${input.openInStage} ${input.openInStage === 1 ? 'Merkmal' : 'Merkmale'}.`;
  }
  return input.stageStatus === 'ERFUELLT' ? ' Alle Merkmale dieser Stufe sind beantwortet.' : '';
}

/**
 * Beschreibt die Folge einer Antwort. `null`, solange nichts beantwortet ist.
 * Nicht prüfbare Zusatzmerkmale werden am Knoten selbst gekennzeichnet.
 */
export function answerFeedback(input: AnswerFeedbackInput): AnswerFeedback | null {
  if (input.answer === null) return null;

  if (input.answer === 'UNBEKANNT') {
    return { tone: 'open', text: UNKNOWN_TEXT[input.stage] };
  }

  if (input.modifier) {
    return input.answer === 'JA'
      ? {
          tone: 'info',
          text: 'Ausschlussmerkmal liegt vor: Die betroffenen Alternativen können nicht mehr erfüllt werden.',
        }
      : {
          tone: 'info',
          text: 'Ausschlussmerkmal verneint: Die betroffenen Alternativen bleiben prüfbar.',
        };
  }

  if (input.optional) {
    return input.answer === 'JA'
      ? {
          tone: 'ok',
          text: 'Zusatzmerkmal liegt vor. Es ergänzt die Prüfung, ist aber keine Voraussetzung.',
        }
      : {
          tone: 'info',
          text: 'Zusatzmerkmal verneint. Die Prüfung bleibt davon unberührt.',
        };
  }

  if (input.check.group) {
    if (input.answer === 'JA') {
      return {
        tone: 'ok',
        text: `Alternative liegt vor – die Gruppe ist damit erfüllt.${remainingText(input)}`,
      };
    }
    if (input.groupSatisfiedByOther) {
      return {
        tone: 'info',
        text: 'Diese Alternative scheidet aus. Die Gruppe ist über eine andere Alternative bereits erfüllt.',
      };
    }
    if (input.groupStatus === 'NICHT_ERFUELLT') {
      return {
        tone: 'no',
        text: `Diese Alternative scheidet aus – keine Alternative der Gruppe ist erfüllt. ${resultText(input)}`,
      };
    }
    return {
      tone: 'open',
      text: 'Diese Alternative scheidet aus. Die Gruppe bleibt erfüllbar, solange eine andere Alternative bejaht wird.',
    };
  }

  if (input.answer === 'NEIN') {
    return { tone: 'no', text: `${resultText(input)}${remainingText(input)}` };
  }

  return { tone: 'ok', text: `Merkmal liegt vor.${remainingText(input)}` };
}
