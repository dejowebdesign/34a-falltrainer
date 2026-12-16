/**
 * Datenmodell der Lernseite „Deliktsaufbau“.
 *
 * Die Delikte, ihre Tatbestandsmerkmale und die Rechtfertigungs- und
 * Entschuldigungsgründe sind reine Daten. Die Auswertung liegt in
 * `core/rules/delict-structure-engine.ts`, die Darstellung in
 * `features/deliktsaufbau`.
 */

/** Sachliche Familie – Delikte einer Familie teilen sich Grundmerkmale. */
export type DelictFamily = 'DIEBSTAHL' | 'RAUB' | 'KOERPERVERLETZUNG' | 'SONSTIGE';

/**
 * Rechtliche Einordnung des Eintrags.
 *
 * `REGELBEISPIEL` ist bewusst von `QUALIFIKATION` getrennt: § 243 StGB ist ein
 * Regelbeispiel für einen besonders schweren Fall und keine Qualifikation im
 * technischen Sinne.
 */
export type DelictKind =
  | 'GRUNDDELIKT'
  | 'REGELBEISPIEL'
  | 'QUALIFIKATION'
  | 'PRIVILEGIERUNG'
  | 'STRAFVERFOLGUNG'
  | 'EIGENSTAENDIG';

export type CheckLevel = 'OBJEKTIV' | 'SUBJEKTIV';

/** Antwort des Lernenden auf ein einzelnes Prüfungsmerkmal. */
export type CheckAnswer = 'JA' | 'NEIN' | 'UNBEKANNT';

/** Ergebnis eines Merkmals, einer Gruppe oder einer Stufe. */
export type CheckStatus = 'ERFUELLT' | 'NICHT_ERFUELLT' | 'OFFEN';

/** Herkunft des abgedruckten Gesetzeswortlauts. */
export type NormTextSource = 'KB' | 'GESETZESFASSUNG' | 'FEHLT';

/** Einzelnes Prüfungsmerkmal (objektiv oder subjektiv). */
export interface DelictCheck {
  id: string;
  label: string;
  question: string;
  explanation: string;
  /** Norm, aus der sich das Merkmal ergibt, z. B. „§ 242 Abs. 1 StGB“. */
  norm: string;
  level: CheckLevel;
  /** Merkmale derselben Gruppe sind Alternativen (mindestens eines nötig). */
  group?: string;
  /** Merkmale, die logisch vorausgesetzt werden (Widerspruchserkennung). */
  requires?: string[];
  /** Nur bei diesen Delikten prüfen (z. B. § 228 StGB nur bei Körperverletzungen). */
  onlyForDelicts?: string[];
  /**
   * Zusatzmerkmal, das die Prüfung nicht scheitern lässt (z. B. § 226 Abs. 2
   * StGB: absichtliches oder wissentliches Verursachen der schweren Folge).
   */
  optional?: boolean;
  /** Hinweis, der nur bei diesem Merkmal angezeigt wird. */
  hint?: string;
}

/**
 * UND-Verknüpfung innerhalb einer Alternative.
 *
 * `excludedBy` benennt Merkmale, deren Verneinung diese Alternative ausschließt
 * (z. B. § 243 Abs. 2 StGB für die Regelbeispiele Nr. 1 bis 6).
 */
export interface CheckPath {
  ids: string[];
  excludedBy?: string[];
}

/**
 * Gruppe von Alternativen.
 *
 * Ohne `paths` sind die Mitglieder gleichwertige Alternativen (ODER). Mit
 * `paths` besteht jede Alternative aus mehreren Merkmalen (UND). Gruppen mit
 * derselben `setId` bilden eine Auswahl: mindestens eine Gruppe des Sets muss
 * erfüllt sein (z. B. § 250 Abs. 1 oder Abs. 2 StGB).
 */
export interface CheckGroup {
  id: string;
  label: string;
  note: string;
  /** Gesetzliche Fundstelle der Alternative, z. B. „§ 250 Abs. 2 StGB“. */
  norm?: string;
  paths?: CheckPath[];
  setId?: string;
}

export interface NegligenceInfo {
  /** Ist für dieses Delikt eine fahrlässige Begehungsform gesetzlich vorgesehen? */
  available: boolean;
  norm?: string;
  note: string;
}

export interface DelictDefinition {
  id: string;
  label: string;
  /** Kurzbezeichnung für Auswahl und Ergebnis, z. B. „§ 242 StGB“. */
  paragraph: string;
  officialTitle: string;
  /** ID der Norm in `legal-norms.data.ts`, falls dort vorhanden. */
  normId?: string;
  family: DelictFamily;
  kind: DelictKind;
  kindLabel: string;
  kindExplanation: string;
  /** Themengebiet des DIHK-Rahmenstoffplans. */
  topic: string;
  /** Kurze Einordnung, warum das Delikt zum §34a-Stoff gehört. */
  examNote: string;
  /** Grunddelikt, auf dem Regelbeispiel/Qualifikation aufbauen. */
  baseDelictId?: string;
  checks: DelictCheck[];
  groups?: CheckGroup[];
  /**
   * Deliktsspezifische Rechtswidrigkeitsmerkmale (z. B. Verwerflichkeit nach
   * § 240 Abs. 2, § 253 Abs. 2 StGB). Sie werden auf Stufe II vor den
   * Rechtfertigungsgründen geprüft.
   */
  wrongfulness?: { label: string; checks: DelictCheck[]; groups?: CheckGroup[] };
  negligence: NegligenceInfo;
  hints?: string[];
  normTextSource: NormTextSource;
}

export type JustificationGroundId =
  | 'notwehr'
  | 'rechtfertigender-notstand'
  | 'einwilligung'
  | 'wahrnehmung-berechtigter-interessen';

export interface JustificationGround {
  id: JustificationGroundId;
  label: string;
  paragraph: string;
  normId?: string;
  summary: string;
  /** Prüfungsmerkmale des Rechtfertigungsgrundes. */
  checks: DelictCheck[];
  groups?: CheckGroup[];
  /** Nur für diese Delikte anwendbar; leer/fehlend = für alle. */
  appliesToDelicts?: string[];
  notes: string[];
  normTextSource: NormTextSource;
}

export type ExcuseGroundId = 'notwehrexzess' | 'entschuldigender-notstand';

export interface ExcuseGround {
  id: ExcuseGroundId;
  label: string;
  paragraph: string;
  normId?: string;
  summary: string;
  checks: DelictCheck[];
  notes: string[];
  normTextSource: NormTextSource;
}

export interface GuiltCheck {
  id: string;
  label: string;
  question: string;
  explanation: string;
  norm: string;
  /** Wirkung der bejahten Prüfung. */
  effect: 'SCHULDUNFAEHIG' | 'VERMINDERT' | 'OHNE_AUSWIRKUNG';
  normTextSource: NormTextSource;
}

/** Einzelauswertung eines Merkmals. */
export interface CheckEvaluation {
  check: DelictCheck;
  answer: CheckAnswer | null;
  status: CheckStatus;
}

export interface GroupEvaluation {
  group: CheckGroup;
  status: CheckStatus;
  /** Merkmal, das die Gruppe erfüllt (bei mehreren das erste bejahte). */
  satisfiedBy?: string;
}

export interface LevelEvaluation {
  level: CheckLevel;
  status: CheckStatus;
  checks: CheckEvaluation[];
  groups: GroupEvaluation[];
  failedCheckIds: string[];
  openCheckIds: string[];
  satisfiedCheckIds: string[];
  /** Ausschlussmerkmale (z. B. § 243 Abs. 2 StGB), die keine Pflichtmerkmale sind. */
  modifierCheckIds: string[];
}

export interface DelictEvaluation {
  delict: DelictDefinition;
  objektiv: LevelEvaluation;
  subjektiv: LevelEvaluation;
  status: CheckStatus;
  /** Widersprüchliche Angaben (Merkmal bejaht, Voraussetzung verneint). */
  contradictions: { checkId: string; requiresId: string }[];
}

export interface JustificationEvaluation {
  ground: JustificationGround;
  level: LevelEvaluation;
  status: CheckStatus;
  /** Alle Voraussetzungen sind bejaht. */
  satisfied: boolean;
}

export interface ExcuseEvaluation {
  ground: ExcuseGround;
  level: LevelEvaluation;
  status: CheckStatus;
  satisfied: boolean;
}

export interface GuiltCheckEvaluation {
  check: GuiltCheck;
  answer: CheckAnswer | null;
  status: CheckStatus;
}

export interface GuiltCapacityEvaluation {
  /** ERFUELLT = Schuldfähigkeit bejaht, NICHT_ERFUELLT = schuldunfähig. */
  status: CheckStatus;
  checks: GuiltCheckEvaluation[];
}

export interface GuiltEvaluation {
  capacity: GuiltCapacityEvaluation;
  /** § 19 oder § 20 StGB bejaht. */
  incapable: boolean;
  /** § 21 StGB bejaht (Schuld bleibt bestehen, Strafe kann gemildert werden). */
  diminished: boolean;
  excuse?: ExcuseEvaluation;
  status: CheckStatus;
}

/** Gesamtergebnis der Prüfung. */
export type AssessmentOutcome =
  | 'STRAFBAR'
  | 'KEIN_TATBESTAND'
  /** Grundtatbestand erfüllt, Qualifikation/Regelbeispiel/Sonderregel greift nicht. */
  | 'GRUNDTATBESTAND'
  /** Tatbestand erfüllt, aber deliktsspezifische Rechtswidrigkeit verneint. */
  | 'NICHT_RECHTSWIDRIG'
  | 'GERECHTFERTIGT'
  | 'SCHULDUNFAEHIG'
  | 'ENTSCHULDIGT'
  | 'OFFEN';

export interface DelictCandidate {
  delict: DelictDefinition;
  status: CheckStatus;
}

export interface DelictAssessment {
  delict: DelictDefinition;
  evaluation: DelictEvaluation;
  /** Auswertung des Grunddelikts, wenn der Eintrag darauf aufbaut. */
  base?: DelictEvaluation;
  candidates: DelictCandidate[];
  /** Deliktsspezifische Rechtswidrigkeitsmerkmale (§ 240 Abs. 2, § 253 Abs. 2 StGB). */
  wrongfulness?: LevelEvaluation;
  /** Erfüllte Qualifikationsstufe (z. B. § 250 Abs. 2 StGB). */
  extension?: CheckGroup;
  /**
   * Status der Zusatzmerkmale (Regelbeispiel, Qualifikation) ohne den Grundtatbestand.
   * Bleibt unbestimmt, wenn die Zusatzmerkmale nicht prüfbar sind.
   */
  qualificationStatus?: CheckStatus;
  /**
   * Zusatzmerkmale setzen einen erfüllten Grundtatbestand voraus. `true`, wenn
   * die Prüfung deshalb unterbleibt (Grundtatbestand verneint oder noch offen).
   */
  qualificationBlocked: boolean;
  justification?: JustificationEvaluation;
  /** Wird nur berechnet, wenn die Schuldprüfung tatsächlich erreicht ist. */
  guilt?: GuiltEvaluation;
  /** Schuld ist nur zu prüfen, wenn der Tatbestand erfüllt und nicht gerechtfertigt ist. */
  guiltReached: boolean;
  outcome: AssessmentOutcome;
  headline: string;
  reasons: string[];
  /** Hinweise, die fachlich gesondert zu prüfen sind. */
  notes: string[];
}

/** Sichtbare Prüfungsstufen der Seite. */
export type DelictStage = 'AUSWAHL' | 'TATBESTAND' | 'RECHTFERTIGUNG' | 'SCHULD' | 'ERGEBNIS';
