import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CheckAnswer, CheckGroup, CheckStatus, DelictCheck } from '../../core/models';
import { DelictStructureService } from '../../core/services/delict-structure.service';
import { qualificationCheckIds } from '../../core/rules/delict-structure-engine';
import { getDelict } from '../../core/data/delict-structure.data';
import { answerFeedback } from '../../core/rules/delict-answer-feedback';
import { DecisionNodeComponent, FactChoice } from './decision-node.component';

interface CheckBlock {
  group: CheckGroup | null;
  checks: DelictCheck[];
}

/**
 * Stufe I – Tatbestand.
 *
 * Links der objektive, rechts der subjektive Tatbestand. Jedes Merkmal wird
 * einzeln abgefragt; darunter stehen die Entscheidungsknoten und der Übergang
 * zur Rechtswidrigkeit.
 */
@Component({
  selector: 'app-delict-stage-tatbestand',
  imports: [MatButtonModule, MatIconModule, DecisionNodeComponent],
  template: `
    @if (service.delict(); as delict) {
      <section class="stage" aria-labelledby="stage-1-title">
        <header class="stage__head">
          <h2 id="stage-1-title">I. Tatbestand</h2>
          <p>Liegen der objektive und der subjektive Tatbestand vor?</p>
          @if (service.stageProgress().total > 0) {
            <p class="stage__meta">
              {{ service.stageProgress().answered }} von {{ service.stageProgress().total }} Merkmalen
              beantwortet
            </p>
          }
        </header>

        <div class="stage__root">
          <mat-icon aria-hidden="true">account_tree</mat-icon>
          <span>Tatbestand des ausgewählten Delikts</span>
          <strong>{{ delict.paragraph }}</strong>
        </div>

        <div class="kind-banner" [class.kind-banner--qual]="delict.kind === 'QUALIFIKATION'">
          <mat-icon aria-hidden="true">info</mat-icon>
          <div>
            <strong>{{ delict.kindLabel }}</strong>
            <p>{{ delict.kindExplanation }}</p>
            @if (delict.baseDelictId) {
              <p class="kind-banner__base">
                Zuerst ist das Grunddelikt zu prüfen; die Merkmale sind unten mit aufgeführt. Die
                Zusatzmerkmale werden erst geprüft, wenn das Grunddelikt erfüllt ist.
              </p>
            }
          </div>
        </div>

        <div class="split">
          <section class="lane lane--obj" aria-labelledby="lane-obj-title">
            <h3 id="lane-obj-title">
              <mat-icon aria-hidden="true">search</mat-icon>
              Objektiver Tatbestand
            </h3>
            @for (block of objectiveBlocks(); track block.group?.id ?? 'basis') {
              @if (block.group; as group) {
                <div
                  class="group"
                  [class.group--ok]="!isBlockedGroup(group.id) && groupStatus(group.id) === 'ERFUELLT'"
                  [class.group--no]="!isBlockedGroup(group.id) && groupStatus(group.id) === 'NICHT_ERFUELLT'"
                  [class.group--blocked]="isBlockedGroup(group.id)"
                >
                  <p class="group__label">{{ group.label }}</p>
                  <p class="group__note">{{ group.note }}</p>
                  <span class="group__state">{{ groupStateLabel(group.id) }}</span>
                  @for (check of block.checks; track check.id) {
                    <app-decision-node
                      [check]="check"
                      [answer]="answerOf(check.id)"
                      [status]="statusOf(check.id)"
                      [index]="objectiveIndex(check.id)"
                      [active]="activeCheckId() === check.id"
                      [dimmed]="isDimmedAlternative(check)"
                      [badge]="badgeFor(check)"
                      [blocked]="isBlockedQualification(check)"
                      [feedback]="feedbackFor(check)"
                      [factChoice]="factChoiceFor(check.id)"
                      (answerChange)="answer(check.id, $event)"
                      (factSelectionChange)="service.answerFacts(check.id, $event)"
                    />
                  }
                </div>
              } @else {
                @for (check of block.checks; track check.id) {
                  <app-decision-node
                    [check]="check"
                    [answer]="answerOf(check.id)"
                    [status]="statusOf(check.id)"
                    [index]="objectiveIndex(check.id)"
                    [active]="activeCheckId() === check.id"
                    [badge]="badgeFor(check)"
                    [feedback]="feedbackFor(check)"
                    [factChoice]="factChoiceFor(check.id)"
                    (answerChange)="answer(check.id, $event)"
                    (factSelectionChange)="service.answerFacts(check.id, $event)"
                  />
                }
              }
            }
          </section>

          <section class="lane lane--subj" aria-labelledby="lane-subj-title">
            <h3 id="lane-subj-title">
              <mat-icon aria-hidden="true">psychology</mat-icon>
              Subjektiver Tatbestand
            </h3>
            @for (check of subjectiveChecks(); track check.id) {
              <app-decision-node
                [check]="check"
                [answer]="answerOf(check.id)"
                [status]="statusOf(check.id)"
                [index]="subjectiveIndex(check.id)"
                [active]="activeCheckId() === check.id"
                [badge]="badgeFor(check)"
                [blocked]="isBlockedQualification(check)"
                [feedback]="feedbackFor(check)"
                [factChoice]="factChoiceFor(check.id)"
                (answerChange)="answer(check.id, $event)"
                (factSelectionChange)="service.answerFacts(check.id, $event)"
              />
            }
          </section>
        </div>

        <div class="decisions" aria-label="Entscheidungsknoten Stufe 1">
          <div class="decision" [class]="decisionClass(objektivStatus())">
            <span>Objektiver Tatbestand erfüllt?</span>
            <strong>{{ statusLabel(objektivStatus()) }}</strong>
          </div>
          <div class="decision" [class]="decisionClass(subjektivStatus())">
            <span>Subjektiver Tatbestand erfüllt?</span>
            <strong>{{ statusLabel(subjektivStatus()) }}</strong>
          </div>
          <div [class]="resultClass(tatbestandStatus())">
            <span>Tatbestand erfüllt?</span>
            <strong>{{ statusLabel(tatbestandStatus()) }}</strong>
          </div>
        </div>

        @if (tatbestandStatus() === 'ERFUELLT') {
          <p class="verdict verdict--ok">
            <mat-icon aria-hidden="true">arrow_forward</mat-icon>
            Tatbestand erfüllt – weiter zur Rechtswidrigkeit.
          </p>
        } @else if (tatbestandStatus() === 'NICHT_ERFUELLT') {
          <div class="verdict verdict--no">
            <mat-icon aria-hidden="true">block</mat-icon>
            <div>
              <strong>Tatbestand nicht erfüllt.</strong>
              <p>{{ failText() }}</p>
              @if (negligenceHint(); as hint) {
                <p>{{ hint }}</p>
              }
            </div>
          </div>
        } @else {
          <p class="verdict verdict--open">
            <mat-icon aria-hidden="true">help_outline</mat-icon>
            Die Prüfung ist noch offen: Mindestens ein Merkmal ist unbeantwortet oder als
            „nicht bekannt“ beantwortet. Das Ergebnis weist die Prüfung dann als offen aus.
          </p>
        }

        <div class="actions">
          <button mat-stroked-button type="button" (click)="service.changeDelict()">
            <mat-icon aria-hidden="true">swap_horiz</mat-icon>
            Delikt wechseln
          </button>
          <button mat-stroked-button type="button" (click)="service.restart()">
            <mat-icon aria-hidden="true">restart_alt</mat-icon>
            Neu starten
          </button>
          @if (service.canOpenResult()) {
            <button
              mat-flat-button
              color="primary"
              type="button"
              (click)="service.goToStage('ERGEBNIS')"
            >
              Ergebnis ansehen
              <mat-icon aria-hidden="true">flag</mat-icon>
            </button>
          }
          <button
            mat-flat-button
            color="primary"
            type="button"
            [disabled]="!service.tatbestandFulfilled()"
            (click)="service.goToStage('RECHTFERTIGUNG')"
          >
            Weiter zur Rechtswidrigkeit
            <mat-icon aria-hidden="true">arrow_forward</mat-icon>
          </button>
        </div>
      </section>
    }
  `,
  styles: [
    `
      .stage {
        display: grid;
        gap: 1rem;
      }
      .stage__head h2 {
        margin: 0.2rem 0 0.3rem;
        font-size: clamp(1.35rem, 2.6vw, 1.7rem);
        color: var(--delikt-heading);
      }
      .stage__head p {
        margin: 0;
        color: var(--ft-muted);
      }
      .stage__meta {
        margin-top: 0.25rem;
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--delikt-steel);
      }
      .stage__root {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
        background: var(--delikt-navy);
        color: var(--delikt-navy-text);
        border-radius: var(--ft-radius);
        padding: 0.7rem 0.95rem;
        font-weight: 600;
      }
      .stage__root strong {
        margin-left: auto;
        font-size: 0.86rem;
        padding: 0.15rem 0.55rem;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.16);
      }
      .kind-banner {
        display: flex;
        gap: 0.6rem;
        align-items: flex-start;
        background: var(--delikt-ice);
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--ft-radius);
        padding: 0.7rem 0.9rem;
      }
      .kind-banner--qual {
        background: var(--delikt-amber-surface);
        border-color: var(--delikt-amber-border);
      }
      .kind-banner strong {
        display: block;
        font-size: 0.86rem;
        color: var(--delikt-heading);
      }
      .kind-banner p {
        margin: 0.15rem 0 0;
        font-size: 0.82rem;
        line-height: 1.5;
        color: var(--ft-muted);
      }
      .kind-banner__base {
        font-weight: 600;
      }
      .split {
        display: grid;
        gap: 1rem;
        grid-template-columns: minmax(0, 1fr);
      }
      @media (min-width: 900px) {
        .split {
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
          align-items: start;
        }
      }
      .lane {
        display: grid;
        gap: 0.65rem;
        background: var(--delikt-ice);
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--ft-radius-lg);
        padding: 0.85rem;
      }
      .lane h3 {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        margin: 0;
        font-size: 1rem;
        color: var(--delikt-heading);
      }
      .lane h3 mat-icon {
        font-size: 1.2rem;
        width: 1.2rem;
        height: 1.2rem;
        color: var(--delikt-steel);
      }
      .group {
        display: grid;
        gap: 0.55rem;
        border: 1px dashed var(--delikt-steel);
        border-radius: var(--ft-radius);
        padding: 0.6rem 0.75rem 0.75rem;
        background: color-mix(in srgb, var(--delikt-paper) 55%, transparent);
      }
      .group--ok {
        border-style: solid;
        border-color: var(--delikt-ok-border);
      }
      .group--blocked {
        border-color: var(--delikt-border, rgba(120, 130, 160, 0.35));
      }

      .group--no {
        border-style: solid;
        border-color: var(--delikt-danger-border);
      }
      .group__label {
        margin: 0;
        font-size: 0.82rem;
        font-weight: 700;
        color: var(--delikt-heading);
      }
      .group__note {
        margin: 0.15rem 0 0;
        font-size: 0.78rem;
        line-height: 1.45;
        color: var(--ft-muted);
      }
      .group__state {
        display: inline-block;
        margin-top: 0.3rem;
        font-size: 0.74rem;
        font-weight: 700;
        color: var(--delikt-steel);
      }
      .decisions {
        display: grid;
        gap: 0.55rem;
        grid-template-columns: minmax(0, 1fr);
      }
      @media (min-width: 720px) {
        .decisions {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      .decision {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--ft-radius);
        padding: 0.65rem 0.8rem;
        background: var(--delikt-paper);
      }
      .decision span {
        font-size: 0.8rem;
        color: var(--ft-muted);
      }
      .decision strong {
        font-size: 0.95rem;
        color: var(--delikt-heading);
      }
      .decision--ok {
        border-color: var(--delikt-ok-border);
        background: var(--delikt-ok-surface);
      }
      .decision--ok strong {
        color: var(--delikt-ok-text);
      }
      .decision--no {
        border-color: var(--delikt-danger-border);
        background: var(--delikt-danger-surface);
      }
      .decision--no strong {
        color: var(--delikt-danger-text);
      }
      .decision--open {
        border-color: var(--delikt-amber-border);
        background: var(--delikt-amber-surface);
      }
      .decision--result {
        border-width: 2px;
      }
      .verdict {
        display: flex;
        align-items: flex-start;
        gap: 0.5rem;
        margin: 0;
        padding: 0.7rem 0.9rem;
        border-radius: var(--ft-radius);
        font-size: 0.9rem;
        line-height: 1.5;
      }
      .verdict p {
        margin: 0.2rem 0 0;
      }
      .verdict--ok {
        background: var(--delikt-ok-surface);
        border: 1px solid var(--delikt-ok-border);
        color: var(--delikt-ok-text);
        font-weight: 600;
      }
      .verdict--no {
        background: var(--delikt-danger-surface);
        border: 1px solid var(--delikt-danger-border);
        color: var(--delikt-danger-text);
      }
      .verdict--open {
        background: var(--delikt-amber-surface);
        border: 1px solid var(--delikt-amber-border);
        color: var(--delikt-amber);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        justify-content: flex-end;
      }
    `,
  ],
})
export class DelictStageTatbestandComponent {
  readonly service = inject(DelictStructureService);

  readonly objectiveBlocks = computed<CheckBlock[]>(() => {
    const delict = this.service.delict();
    if (!delict) return [];
    const objective = delict.checks.filter((check) => check.level === 'OBJEKTIV');
    const blocks: CheckBlock[] = [{ group: null, checks: objective.filter((check) => !check.group) }];
    for (const group of delict.groups ?? []) {
      blocks.push({ group, checks: objective.filter((check) => check.group === group.id) });
    }
    return blocks.filter((block) => block.checks.length > 0);
  });

  readonly subjectiveChecks = computed<DelictCheck[]>(
    () => this.service.delict()?.checks.filter((check) => check.level === 'SUBJEKTIV') ?? [],
  );

  private readonly checkMap = computed(() => {
    const evaluation = this.service.tatbestand();
    const map = new Map<string, { status: CheckStatus; answer: CheckAnswer | null }>();
    for (const entry of [...(evaluation?.objektiv.checks ?? []), ...(evaluation?.subjektiv.checks ?? [])]) {
      map.set(entry.check.id, { status: entry.status, answer: entry.answer });
    }
    return map;
  });

  readonly activeCheckId = computed(() => {
    const ordered = [
      ...this.objectiveBlocks().flatMap((block) => block.checks),
      ...this.subjectiveChecks(),
    ];
    return ordered.find((check) => (this.checkMap().get(check.id)?.answer ?? null) === null)?.id ?? '';
  });

  readonly objektivStatus = computed<CheckStatus>(
    () => this.service.tatbestand()?.objektiv.status ?? 'OFFEN',
  );

  readonly subjektivStatus = computed<CheckStatus>(
    () => this.service.tatbestand()?.subjektiv.status ?? 'OFFEN',
  );

  readonly tatbestandStatus = computed<CheckStatus>(
    () => this.service.tatbestand()?.status ?? 'OFFEN',
  );

  readonly negligenceHint = computed(() => {
    const delict = this.service.delict();
    if (!delict || this.subjektivStatus() !== 'NICHT_ERFUELLT') return '';
    return delict.negligence.available && delict.negligence.norm
      ? `Der Vorsatz fehlt. Die fahrlässige Begehungsform ist gesondert zu prüfen (${delict.negligence.norm}).`
      : delict.negligence.note;
  });

  readonly failText = computed(() => {
    const evaluation = this.service.tatbestand();
    if (!evaluation) return '';
    const blocked = this.qualificationBlocked() ? qualificationCheckIds(this.service.delict()!) : undefined;
    const labels = evaluation.objektiv.checks
      .filter((entry) => entry.status === 'NICHT_ERFUELLT' && !blocked?.has(entry.check.id))
      .map((entry) => entry.check.label);
    const subjective = evaluation.subjektiv.checks
      .filter((entry) => entry.status === 'NICHT_ERFUELLT')
      .map((entry) => entry.check.label);
    const groupLabels = evaluation.objektiv.groups
      .filter((group) => group.status === 'NICHT_ERFUELLT' && !blocked?.has(group.group.id))
      .map((group) => group.group.label);
    const all = [...labels, ...subjective, ...groupLabels];
    return all.length > 0
      ? `Verneint: ${all.join(', ')}.`
      : 'Mindestens eine Voraussetzung ist nicht erfüllt.';
  });

  /** Ausschlussmerkmale (z. B. § 243 Abs. 2 StGB) sind keine Pflichtmerkmale. */
  private readonly modifierIds = computed(
    () => new Set(this.service.tatbestand()?.objektiv.modifierCheckIds ?? []),
  );

  /**
   * Zusatzmerkmal, das ohne erfüllten Grundtatbestand nicht geprüft wird.
   * Nur die Merkmale der Qualifikation selbst sind gesperrt – die Merkmale des
   * Grunddelikts müssen beantwortbar bleiben, sonst wäre die Prüfung blockiert.
   */
  isBlockedQualification(check: DelictCheck): boolean {
    return this.blockedQualificationIds().has(check.id);
  }

  /** Gruppe, deren Merkmale ohne erfüllten Grundtatbestand gesperrt sind. */
  isBlockedGroup(groupId: string): boolean {
    return this.blockedQualificationIds().has(groupId);
  }

  /**
   * Nur die Zusatzmerkmale der Qualifikation selbst, nicht die Merkmale des
   * Grunddelikts, die im selben Delikt mitgeführt werden.
   */
  private readonly blockedQualificationIds = computed(() => {
    const delict = this.service.delict();
    if (!delict || !this.qualificationBlocked()) return new Set<string>();
    const base = getDelict(delict.baseDelictId ?? null);
    const baseIds = new Set(
      base ? [...base.checks.map((check) => check.id), ...(base.groups ?? []).map((group) => group.id)] : [],
    );
    return new Set([...qualificationCheckIds(delict)].filter((id) => !baseIds.has(id)));
  });

  badgeFor(check: DelictCheck): string {
    if (this.isBlockedQualification(check)) return 'Nicht geprüft – Grundtatbestand fehlt';
    if (check.optional) return 'Zusatzmerkmal – nicht erforderlich';
    if (this.modifierIds().has(check.id)) return 'Ausschlussmerkmal – kein Pflichtmerkmal';
    return '';
  }

  statusOf(checkId: string): CheckStatus {
    return this.checkMap().get(checkId)?.status ?? 'OFFEN';
  }

  /**
   * Verneinte Alternative einer erfüllten ODER-Gruppe: Die Gruppe trägt das
   * Ergebnis, das einzelne Nein wird nicht als Fehler dargestellt.
   */
  isDimmedAlternative(check: DelictCheck): boolean {
    if (!check.group) return false;
    return (
      this.statusOf(check.id) === 'NICHT_ERFUELLT' && this.groupStatus(check.group) === 'ERFUELLT'
    );
  }

  answerOf(checkId: string): CheckAnswer | null {
    return this.checkMap().get(checkId)?.answer ?? null;
  }

  objectiveIndex(checkId: string): string {
    const index = this.objectiveBlocks()
      .flatMap((block) => block.checks)
      .findIndex((check) => check.id === checkId);
    return index >= 0 ? `O${index + 1}` : '';
  }

  subjectiveIndex(checkId: string): string {
    const index = this.subjectiveChecks().findIndex((check) => check.id === checkId);
    return index >= 0 ? `S${index + 1}` : '';
  }

  groupStatus(groupId: string): CheckStatus {
    const group = this.service.tatbestand()?.objektiv.groups.find((entry) => entry.group.id === groupId);
    return group?.status ?? 'OFFEN';
  }

  /** Zusatzmerkmale sind erst prüfbar, wenn der Grundtatbestand erfüllt ist. */
  qualificationBlocked(): boolean {
    return this.service.assessment()?.qualificationBlocked === true;
  }

  groupStateLabel(groupId: string): string {
    if (this.qualificationBlocked()) {
      return 'Setzt einen erfüllten Grundtatbestand voraus – nicht prüfbar';
    }
    switch (this.groupStatus(groupId)) {
      case 'ERFUELLT':
        return 'Mindestens eine Alternative liegt vor';
      case 'NICHT_ERFUELLT':
        return 'Keine der Alternativen liegt vor';
      default:
        return 'Noch nicht vollständig geprüft';
    }
  }

  statusLabel(status: CheckStatus): string {
    switch (status) {
      case 'ERFUELLT':
        return 'Ja';
      case 'NICHT_ERFUELLT':
        return 'Nein';
      default:
        return 'Noch offen';
    }
  }

  decisionClass(status: CheckStatus): string {
    const modifier =
      status === 'ERFUELLT'
        ? 'decision--ok'
        : status === 'NICHT_ERFUELLT'
          ? 'decision--no'
          : 'decision--open';
    return `decision ${modifier}`;
  }

  resultClass(status: CheckStatus): string {
    return `${this.decisionClass(status)} decision--result`;
  }

  feedbackFor(check: DelictCheck) {
    return answerFeedback({
      check,
      answer: this.answerOf(check.id),
      status: this.statusOf(check.id),
      stage: 'TATBESTAND',
      modifier: this.modifierIds().has(check.id),
      optional: check.optional === true,
      groupStatus: check.group ? this.groupStatus(check.group) : undefined,
      groupSatisfiedByOther: this.isDimmedAlternative(check),
      openInStage: this.service.stageProgress().open,
      stageStatus: this.tatbestandStatus(),
    });
  }

  /**
   * Tatsachenzuordnung des Falls für ein Merkmal. Der Lernende sieht alle
   * Tatsachen des Falls; welche davon entscheidend sind, steht erst in der
   * Falllösung.
   */
  factChoiceFor(checkId: string): FactChoice | null {
    const definition = this.service.caseDefinition();
    if (!definition) return null;
    const link = definition.factLinks.find((entry) => entry.checkId === checkId);
    if (!link) return null;
    return {
      facts: definition.facts,
      relevantIds: link.factIds,
      selected: this.service.factAnswers()[checkId] ?? [],
    };
  }

  answer(checkId: string, answer: CheckAnswer): void {
    this.service.answerTatbestand(checkId, answer);
  }
}
