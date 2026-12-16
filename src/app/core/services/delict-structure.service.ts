import { Injectable, computed, signal } from '@angular/core';
import {
  AssessmentOutcome,
  CheckAnswer,
  CheckStatus,
  DelictAssessment,
  DelictCase,
  DelictDefinition,
  DelictEvaluation,
  DelictStage,
  JustificationEvaluation,
} from '../models';
import { caseSolutionFor, getDelictCase } from '../data/delict-cases.data';
import {
  DELICTS,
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
  evaluateJustification,
  evaluateWrongfulness,
  progressFor,
} from '../rules/delict-structure-engine';

/** Ergebnis eines im Fall geprüften Delikts (Fallakte). */
export interface CaseOutcome {
  delictId: string;
  outcome: AssessmentOutcome;
}

interface StoredRun {
  stage: DelictStage;
  caseId: string | null;
  factAnswers: Record<string, string[]>;
  caseOutcomes: CaseOutcome[];
  delictId: string | null;
  tatbestandAnswers: Record<string, CheckAnswer>;
  wrongfulnessAnswers: Record<string, CheckAnswer>;
  justificationId: string | null;
  justificationChosen: boolean;
  justificationAnswers: Record<string, CheckAnswer>;
  guiltAnswers: Record<string, CheckAnswer>;
  excuseId: string | null;
  excuseChosen: boolean;
  excuseAnswers: Record<string, CheckAnswer>;
}

const STORAGE_KEY = 'ft-delict-structure';

/** Eine beantwortete Prüfungszeile des Protokolls. */
export interface ProtocolEntry {
  label: string;
  norm: string;
  answer: CheckAnswer;
  status: CheckStatus;
}

export interface ProtocolStage {
  stage: string;
  entries: ProtocolEntry[];
}
const STAGES: DelictStage[] = ['AUSWAHL', 'TATBESTAND', 'RECHTFERTIGUNG', 'SCHULD', 'ERGEBNIS'];

/**
 * Zustand der Lernseite „Deliktsaufbau“.
 *
 * Die Prüfung wird während der Sitzung in `sessionStorage` gesichert, damit ein
 * Neuladen die Antworten nicht verliert. Änderungen auf Stufe I setzen die
 * abhängigen Ergebnisse der Stufen II und III zurück; alle Auswertungen sind
 * abgeleitete Signale und werden dadurch neu berechnet.
 */
@Injectable({ providedIn: 'root' })
export class DelictStructureService {
  readonly delicts: readonly DelictDefinition[] = DELICTS;

  readonly stage = signal<DelictStage>('AUSWAHL');
  readonly delictId = signal<string | null>(null);
  readonly tatbestandAnswers = signal<AnswerMap>({});
  readonly wrongfulnessAnswers = signal<AnswerMap>({});
  readonly justificationId = signal<string | null>(null);
  readonly justificationChosen = signal(false);
  readonly justificationAnswers = signal<AnswerMap>({});
  readonly guiltAnswers = signal<AnswerMap>({});
  readonly excuseId = signal<string | null>(null);
  readonly excuseChosen = signal(false);
  readonly excuseAnswers = signal<AnswerMap>({});

  /** Gewählter Fall der Fallarbeit (Niveau 1–3). */
  readonly caseId = signal<string | null>(null);
  /** Zuordnung der Tatsachen je Merkmal (Check-ID → Tatsachen-IDs). */
  readonly factAnswers = signal<Record<string, string[]>>({});
  /** Bereits geprüfte Delikte des Falls mit ihrem Ergebnis. */
  readonly caseOutcomes = signal<CaseOutcome[]>([]);

  readonly caseDefinition = computed<DelictCase | undefined>(() => getDelictCase(this.caseId()));

  /** Musterlösung des Falls für das aktuell geprüfte Delikt. */
  readonly caseSolution = computed(() => {
    const definition = this.caseDefinition();
    return definition ? caseSolutionFor(definition, this.delictId()) : undefined;
  });

  /** Prüft der Lernende das im Fall erwartete Delikt? */
  readonly caseDelictMatches = computed(() => {
    const definition = this.caseDefinition();
    const id = this.delictId();
    return !!definition && !!id && definition.delictIds.includes(id);
  });

  /** Noch nicht geprüfte Delikte des Falls. */
  readonly caseOpenDelicts = computed(() => {
    const definition = this.caseDefinition();
    if (!definition) return [];
    return definition.delictIds.filter(
      (id) => !this.caseOutcomes().some((entry) => entry.delictId === id),
    );
  });

  readonly delict = computed(() => getDelict(this.delictId()));

  readonly tatbestand = computed<DelictEvaluation | null>(() => {
    const delict = this.delict();
    return delict ? evaluateDelict(delict, this.tatbestandAnswers()) : null;
  });

  readonly tatbestandFulfilled = computed(() => this.tatbestand()?.status === 'ERFUELLT');

  /** Rechtfertigungsgründe, die für das gewählte Delikt einschlägig sind. */
  readonly availableJustifications = computed(() => {
    const id = this.delictId();
    return JUSTIFICATIONS.filter(
      (ground) => !ground.appliesToDelicts || (id !== null && ground.appliesToDelicts.includes(id)),
    );
  });

  /** Deliktsspezifische Rechtswidrigkeitsmerkmale (§ 240 Abs. 2, § 253 Abs. 2 StGB). */
  readonly wrongfulness = computed(() => {
    const delict = this.delict();
    return delict ? evaluateWrongfulness(delict, this.wrongfulnessAnswers()) : undefined;
  });

  readonly wrongfulnessDenied = computed(() => this.wrongfulness()?.status === 'NICHT_ERFUELLT');

  readonly wrongfulnessOpen = computed(() => this.wrongfulness()?.status === 'OFFEN');

  readonly justificationGround = computed(() => getJustification(this.justificationId()));

  readonly justification = computed<JustificationEvaluation | null>(() => {
    const ground = this.justificationGround();
    return ground
      ? evaluateJustification(ground, this.justificationAnswers(), this.delictId())
      : null;
  });

  readonly justified = computed(() => this.justification()?.satisfied === true);

  readonly excuseGround = computed(() => getExcuse(this.excuseId()));

  readonly assessment = computed<DelictAssessment | null>(() => {
    const delict = this.delict();
    if (!delict) return null;
    return assessDelict(
      delict,
      this.tatbestandAnswers(),
      this.wrongfulnessAnswers(),
      this.justificationId(),
      this.justificationAnswers(),
      this.guiltAnswers(),
      this.excuseId(),
      this.excuseAnswers(),
    );
  });

  readonly progress = computed(() => progressFor(this.stage()));

  /**
   * Protokoll der eigenen Angaben. Es zeigt je Stufe, welche Merkmale wie
   * beantwortet wurden, damit das Ergebnis nachvollziehbar bleibt.
   */
  readonly protocol = computed<ProtocolStage[]>(() => {
    const delict = this.delict();
    if (!delict) return [];
    const stages: ProtocolStage[] = [];

    const tatbestand = this.tatbestand();
    const tatbestandEntries = [...(tatbestand?.objektiv.checks ?? []), ...(tatbestand?.subjektiv.checks ?? [])]
      .filter((entry) => entry.answer !== null)
      .map((entry) => ({
        label: entry.check.label,
        norm: entry.check.norm,
        answer: entry.answer as CheckAnswer,
        status: entry.status,
      }));
    if (tatbestandEntries.length > 0) {
      stages.push({ stage: 'I. Tatbestand', entries: tatbestandEntries });
    }

    const justification = this.justification();
    const rechtswidrigkeitEntries = [
      ...(this.wrongfulness()?.checks ?? []),
      ...(justification?.level.checks ?? []),
    ]
      .filter((entry) => entry.answer !== null)
      .map((entry) => ({
        label: entry.check.label,
        norm: entry.check.norm,
        answer: entry.answer as CheckAnswer,
        status: entry.status,
      }));
    if (rechtswidrigkeitEntries.length > 0) {
      stages.push({
        stage: justification ? `II. Rechtswidrigkeit – ${justification.ground.label}` : 'II. Rechtswidrigkeit',
        entries: rechtswidrigkeitEntries,
      });
    }

    const guilt = this.assessment()?.guilt;
    const schuldEntries = [
      ...(guilt?.capacity.checks ?? []).map((entry) => ({
        label: entry.check.label,
        norm: entry.check.norm,
        answer: entry.answer as CheckAnswer | null,
        status: entry.status,
      })),
      ...(guilt?.excuse?.level.checks ?? []).map((entry) => ({
        label: entry.check.label,
        norm: entry.check.norm,
        answer: entry.answer as CheckAnswer | null,
        status: entry.status,
      })),
    ]
      .filter((entry) => entry.answer !== null)
      .map((entry) => ({ ...entry, answer: entry.answer as CheckAnswer }));
    if (schuldEntries.length > 0) {
      stages.push({ stage: 'III. Schuld', entries: schuldEntries });
    }

    return stages;
  });

  /**
   * Fortschritt innerhalb der laufenden Stufe. Gezählt werden die Merkmale,
   * die aktuell geprüft werden – bei Stufe II und III einschließlich des
   * gewählten Grundes. „Offen“ sind unbeantwortete und mit „Nicht bekannt“
   * beantwortete Merkmale.
   */
  readonly stageProgress = computed<{ answered: number; total: number; open: number }>(() => {
    const stage = this.stage();
    let total = 0;
    let open = 0;
    if (stage === 'TATBESTAND') {
      const evaluation = this.tatbestand();
      total = this.delict()?.checks.length ?? 0;
      open =
        (evaluation?.objektiv.openCheckIds.length ?? 0) +
        (evaluation?.subjektiv.openCheckIds.length ?? 0);
    } else if (stage === 'RECHTFERTIGUNG') {
      total =
        (this.wrongfulness()?.checks.length ?? 0) +
        (this.justificationGround()?.checks.length ?? 0);
      open =
        (this.wrongfulness()?.openCheckIds.length ?? 0) +
        (this.justification()?.level.openCheckIds.length ?? 0);
    } else if (stage === 'SCHULD') {
      const guilt = this.assessment()?.guilt;
      total = GUILT_CHECKS.length + (this.excuseGround()?.checks.length ?? 0);
      open =
        (guilt?.capacity.checks.filter((entry) => entry.status === 'OFFEN').length ?? 0) +
        (guilt?.excuse?.level.openCheckIds.length ?? 0);
    }
    return { answered: Math.max(total - open, 0), total, open };
  });

  readonly canOpenJustification = computed(() => this.tatbestandFulfilled());

  readonly canOpenSchuld = computed(
    () =>
      this.tatbestandFulfilled() &&
      !this.wrongfulnessDenied() &&
      !this.wrongfulnessOpen() &&
      this.justificationChosen() &&
      !this.justified() &&
      this.justification()?.status !== 'OFFEN',
  );

  /**
   * Ergebnis ist auch dann einsehbar, wenn eine Stufe offen bleibt: „Nicht
   * bekannt“ ist eine zulässige Antwort, und der offene Sachverhalt muss als
   * offenes Ergebnis dargestellt werden statt die Prüfung zu blockieren.
   * Vor der ersten Antwort bleibt der Weg zum Ergebnis verschlossen.
   */
  readonly canOpenResult = computed(
    () =>
      this.tatbestand()?.status === 'NICHT_ERFUELLT' ||
      (Object.keys(this.tatbestandAnswers()).length > 0 && this.tatbestand()?.status === 'OFFEN') ||
      this.wrongfulnessDenied() ||
      this.wrongfulnessOpen() ||
      this.justified() ||
      this.justification()?.status === 'OFFEN' ||
      (this.canOpenSchuld() &&
        (this.assessment()?.guilt?.incapable === true || this.excuseChosen())),
  );

  constructor() {
    this.restore();
  }

  /**
   * Startet einen Fall. Auf Niveau 1 ist der Straftatbestand vorgegeben; auf
   * Niveau 2 und 3 bleibt die Auswahl offen, damit der Lernende ihn selbst
   * findet.
   */
  startCase(id: string): void {
    const definition = getDelictCase(id);
    if (!definition) return;
    this.caseId.set(definition.id);
    this.caseOutcomes.set([]);
    this.resetAnswers();
    if (definition.givenDelict && definition.delictIds.length === 1) {
      this.selectDelict(definition.delictIds[0]);
      return;
    }
    this.delictId.set(null);
    this.stage.set('AUSWAHL');
    this.persist();
  }

  /** Verlässt die Fallarbeit und kehrt zum Katalog zurück. */
  leaveCase(): void {
    this.caseId.set(null);
    this.caseOutcomes.set([]);
    this.changeDelict();
  }

  /** Ordnet einem Merkmal die ausgewählten Tatsachen zu. */
  answerFacts(checkId: string, factIds: string[]): void {
    this.factAnswers.update((answers) => ({ ...answers, [checkId]: [...factIds] }));
    this.persist();
  }

  /** Nächste noch offene Tat des Falls prüfen. */
  nextCaseDelict(): void {
    if (!this.caseDefinition()) return;
    this.delictId.set(null);
    this.resetAnswers();
    this.stage.set('AUSWAHL');
    this.persist();
  }

  /** Ergebnis des geprüften Delikts in der Fallakte festhalten. */
  private recordCaseOutcome(): void {
    const definition = this.caseDefinition();
    const id = this.delictId();
    const outcome = this.assessment()?.outcome;
    if (!definition || !id || !outcome) return;
    if (this.caseOutcomes().some((entry) => entry.delictId === id)) return;
    this.caseOutcomes.update((entries) => [...entries, { delictId: id, outcome }]);
  }

  selectDelict(id: string): void {
    if (!getDelict(id)) return;
    this.delictId.set(id);
    this.resetAnswers();
    this.stage.set('TATBESTAND');
    this.persist();
  }

  answerTatbestand(checkId: string, answer: CheckAnswer): void {
    const before = this.tatbestand()?.status;
    this.tatbestandAnswers.update((answers) => ({ ...answers, [checkId]: answer }));
    // Nur zurücksetzen, wenn sich das Ergebnis des Tatbestands tatsächlich ändert.
    if (this.tatbestand()?.status !== before) {
      this.resetDependentStages();
    }
    this.persist();
  }

  answerWrongfulness(checkId: string, answer: CheckAnswer): void {
    this.wrongfulnessAnswers.update((answers) => ({ ...answers, [checkId]: answer }));
    this.persist();
  }

  selectJustification(id: string | null): void {
    // Erneutes Anklicken desselben Grundes darf die Antworten nicht löschen.
    if (this.justificationChosen() && this.justificationId() === id) return;
    this.justificationId.set(id);
    this.justificationChosen.set(true);
    this.justificationAnswers.set({});
    this.excuseId.set(null);
    this.excuseChosen.set(false);
    this.excuseAnswers.set({});
    this.persist();
  }

  answerJustification(checkId: string, answer: CheckAnswer): void {
    this.justificationAnswers.update((answers) => ({ ...answers, [checkId]: answer }));
    this.persist();
  }

  answerGuilt(checkId: string, answer: CheckAnswer): void {
    this.guiltAnswers.update((answers) => ({ ...answers, [checkId]: answer }));
    this.persist();
  }

  selectExcuse(id: string | null): void {
    if (this.excuseChosen() && this.excuseId() === id) return;
    this.excuseId.set(id);
    this.excuseChosen.set(true);
    this.excuseAnswers.set({});
    this.persist();
  }

  answerExcuse(checkId: string, answer: CheckAnswer): void {
    this.excuseAnswers.update((answers) => ({ ...answers, [checkId]: answer }));
    this.persist();
  }

  goToStage(stage: DelictStage): void {
    if (stage === 'AUSWAHL') {
      this.changeDelict();
      return;
    }
    if (!this.delict()) return;
    if (stage === 'TATBESTAND') {
      this.stage.set(stage);
      this.persist();
      return;
    }
    if (stage === 'RECHTFERTIGUNG' && this.canOpenJustification()) {
      this.stage.set(stage);
      this.persist();
      return;
    }
    if (stage === 'SCHULD' && this.canOpenSchuld()) {
      this.stage.set(stage);
      this.persist();
      return;
    }
    if (stage === 'ERGEBNIS' && this.canOpenResult()) {
      this.stage.set(stage);
      this.recordCaseOutcome();
      this.persist();
    }
  }

  back(): void {
    const current = this.stage();
    if (current === 'ERGEBNIS') {
      this.goToStage(this.canOpenSchuld() ? 'SCHULD' : 'RECHTFERTIGUNG');
      return;
    }
    if (current === 'SCHULD') {
      this.stage.set('RECHTFERTIGUNG');
      this.persist();
      return;
    }
    if (current === 'RECHTFERTIGUNG') {
      this.stage.set('TATBESTAND');
      this.persist();
    }
  }

  /** Prüfung mit demselben Delikt neu beginnen. */
  restart(): void {
    if (!this.delict()) {
      this.stage.set('AUSWAHL');
      this.persist();
      return;
    }
    this.resetAnswers();
    this.stage.set('TATBESTAND');
    this.persist();
  }

  /** Zurück zur Deliktauswahl. */
  changeDelict(): void {
    this.delictId.set(null);
    this.resetAnswers();
    this.stage.set('AUSWAHL');
    this.persist();
  }

  private resetAnswers(): void {
    this.factAnswers.set({});
    this.tatbestandAnswers.set({});
    this.wrongfulnessAnswers.set({});
    this.justificationId.set(null);
    this.justificationChosen.set(false);
    this.justificationAnswers.set({});
    this.guiltAnswers.set({});
    this.excuseId.set(null);
    this.excuseChosen.set(false);
    this.excuseAnswers.set({});
  }

  /** Stufe I geändert: Stufen II und III zurücksetzen. */
  private resetDependentStages(): void {
    this.wrongfulnessAnswers.set({});
    this.justificationId.set(null);
    this.justificationChosen.set(false);
    this.justificationAnswers.set({});
    this.guiltAnswers.set({});
    this.excuseId.set(null);
    this.excuseChosen.set(false);
    this.excuseAnswers.set({});
    if (this.stage() === 'ERGEBNIS' || this.stage() === 'SCHULD') {
      this.stage.set('TATBESTAND');
    }
  }

  private persist(): void {
    const data: StoredRun = {
      stage: this.stage(),
      caseId: this.caseId(),
      factAnswers: { ...this.factAnswers() },
      caseOutcomes: [...this.caseOutcomes()],
      delictId: this.delictId(),
      tatbestandAnswers: { ...this.tatbestandAnswers() },
      wrongfulnessAnswers: { ...this.wrongfulnessAnswers() },
      justificationId: this.justificationId(),
      justificationChosen: this.justificationChosen(),
      justificationAnswers: { ...this.justificationAnswers() },
      guiltAnswers: { ...this.guiltAnswers() },
      excuseId: this.excuseId(),
      excuseChosen: this.excuseChosen(),
      excuseAnswers: { ...this.excuseAnswers() },
    };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Sitzungsspeicher kann blockiert sein; die Prüfung funktioniert ohne Persistenz.
    }
  }

  private restore(): void {
    let raw: string | null = null;
    try {
      raw = sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return;
    }
    if (!raw) return;
    try {
      const data = JSON.parse(raw) as Partial<StoredRun>;
      const definition = getDelictCase(data.caseId ?? null);
      const delict = getDelict(data.delictId ?? null);
      if (definition) {
        this.caseId.set(definition.id);
        this.caseOutcomes.set(
          (data.caseOutcomes ?? []).filter((entry) => definition.delictIds.includes(entry.delictId)),
        );
      }
      // Ein Fall ohne gewähltes Delikt (Niveau 2/3) bleibt in der Auswahl erhalten.
      if (!delict) {
        if (definition) {
          this.factAnswers.set(data.factAnswers ?? {});
          this.stage.set('AUSWAHL');
        }
        return;
      }
      this.delictId.set(delict.id);
      this.factAnswers.set(data.factAnswers ?? {});
      this.tatbestandAnswers.set(data.tatbestandAnswers ?? {});
      this.wrongfulnessAnswers.set(data.wrongfulnessAnswers ?? {});
      this.justificationId.set(data.justificationId ?? null);
      this.justificationChosen.set(data.justificationChosen === true);
      this.justificationAnswers.set(data.justificationAnswers ?? {});
      this.guiltAnswers.set(data.guiltAnswers ?? {});
      this.excuseId.set(data.excuseId ?? null);
      this.excuseChosen.set(data.excuseChosen === true);
      this.excuseAnswers.set(data.excuseAnswers ?? {});
      this.stage.set(STAGES.includes(data.stage ?? 'AUSWAHL') ? (data.stage as DelictStage) : 'TATBESTAND');
    } catch {
      this.stage.set('AUSWAHL');
    }
  }
}

/** Nur für Tests: gespeicherten Durchlauf entfernen. */
export function clearStoredDelictRun(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignorieren
  }
}
