import { AssessmentOutcome, CheckAnswer } from './delict-structure.model';

/**
 * Fallarbeit im Deliktsaufbau.
 *
 * Ein Fall beschreibt einen kurzen Sachverhalt mit Tatsachen, die für die
 * Prüfung entscheidend sind oder bewusst nicht. Er führt durch dieselben drei
 * Prüfungsstufen wie der Katalog – es gibt keine vierte Stufe.
 *
 * Die Musterlösung ist Daten, nicht Text: Sie nennt die Antworten, die zu dem
 * dokumentierten Ergebnis führen. `delict-cases.data.spec.ts` lässt die
 * Prüfungslogik diese Antworten auswerten und vergleicht das Ergebnis.
 */

/** Didaktisches Niveau der Fallarbeit. */
export type CaseLevel = 1 | 2 | 3;

/** Eine Tatsache des Sachverhalts. */
export interface DelictCaseFact {
  id: string;
  text: string;
  /** Für die Prüfung entscheidend? Wird erst in der Falllösung aufgelöst. */
  relevant: boolean;
  /** Erläuterung für die Auflösung (insbesondere bei nicht entscheidenden Tatsachen). */
  note?: string;
}

/** Zuordnung entscheidender Tatsachen zu einem Prüfmerkmal. */
export interface DelictCaseFactLink {
  checkId: string;
  factIds: string[];
}

/** Musterlösung eines Falls für ein Delikt. */
export interface DelictCaseSolution {
  delictId: string;
  tatbestandAnswers: Record<string, CheckAnswer>;
  justificationId?: string | null;
  justificationAnswers?: Record<string, CheckAnswer>;
  guiltAnswers?: Record<string, CheckAnswer>;
  excuseId?: string | null;
  excuseAnswers?: Record<string, CheckAnswer>;
  /** Ergebnis, das die Prüfungslogik mit diesen Antworten liefert. */
  expectedOutcome: AssessmentOutcome;
  /** Begründung der Lösung in Prosa. */
  reasoning: string;
}

/** Vollständiger Fall der Fallarbeit. */
export interface DelictCase {
  id: string;
  level: CaseLevel;
  title: string;
  /** Lernziel in einem Satz. */
  learningGoal: string;
  /** Sachverhalt; bleibt während der Bearbeitung aufrufbar. */
  situation: string;
  facts: DelictCaseFact[];
  /**
   * Niveau 1: der vorgegebene Straftatbestand. Niveau 2 und 3: die erwarteten
   * Straftatbestände (Niveau 3: mehrere).
   */
  delictIds: string[];
  /** Niveau 1 gibt das Delikt vor; auf Niveau 2 und 3 wird es gesucht. */
  givenDelict: boolean;
  /** Tatsachen, die einzelnen Merkmalen zugeordnet werden können. */
  factLinks: DelictCaseFactLink[];
  solutions: DelictCaseSolution[];
  /** Typische Fehler und Missverständnisse. */
  typicalMistakes: string[];
  /** Ausführlicher Fall in den Fallbeispielen, sofern der Sachverhalt dort steht. */
  scenarioId?: string;
}

/** Beschreibung der drei Niveaus für die Oberfläche. */
export interface CaseLevelInfo {
  label: string;
  short: string;
  description: string;
}
