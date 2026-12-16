import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CheckAnswer, CheckStatus, DelictCheck, GuiltCheck } from '../../core/models';
import { EXCUSES, GUILT_CHECKS } from '../../core/data/delict-structure.data';
import { DelictStructureService } from '../../core/services/delict-structure.service';
import { DecisionNodeComponent } from './decision-node.component';
import { answerFeedback } from '../../core/rules/delict-answer-feedback';

/**
 * Stufe III – Schuld.
 *
 * Zuerst die Schuldfähigkeit (§§ 19–21 StGB), danach die
 * Entschuldigungsgründe (§§ 33, 35 StGB). Rechtfertigung und Entschuldigung
 * werden bewusst getrennt geprüft.
 */
@Component({
  selector: 'app-delict-stage-schuld',
  imports: [MatButtonModule, MatIconModule, DecisionNodeComponent],
  template: `
    <section class="stage" aria-labelledby="stage-3-title">
      <header class="stage__head">
        <h2 id="stage-3-title">III. Schuld</h2>
        <p>Kann der Täter persönlich für die Handlung verantwortlich gemacht werden?</p>
        @if (service.stageProgress().total > 0) {
          <p class="stage__meta">
            {{ service.stageProgress().answered }} von {{ service.stageProgress().total }} Merkmalen
            beantwortet
          </p>
        }
      </header>

      <div class="stage__root">
        <mat-icon aria-hidden="true">check_circle</mat-icon>
        <span>Tatbestand und Rechtswidrigkeit liegen vor.</span>
      </div>

      <section class="block" aria-labelledby="capacity-title">
        <h3 id="capacity-title">
          <span class="block__number">1</span>
          Schuldfähigkeit
        </h3>
        <p class="hint">
          Eine psychische Erkrankung allein bedeutet nicht automatisch Schuldunfähigkeit. Nach § 20
          StGB müssen der biologische Befund und die aufgehobene Einsichts- oder Steuerungsfähigkeit
          zusammen vorliegen.
        </p>

        @for (check of capacityChecks; track check.id) {
          <app-decision-node
            [check]="asCheck(check)"
            [answer]="capacityAnswerOf(check.id)"
            [status]="capacityStatusOf(check.id)"
            [index]="''"
            [active]="activeCapacityId() === check.id"
            [feedback]="feedbackForCapacity(check)"
            (answerChange)="service.answerGuilt(check.id, $event)"
          />
          @if (check.id === 'guilt-20-biologisch') {
            <p class="and-note">
              <mat-icon aria-hidden="true">sync_alt</mat-icon>
              Beide Voraussetzungen des § 20 StGB müssen zusammen vorliegen.
            </p>
          }
        }

        <div [class]="decisionClass(capacityStatus())">
          <span>Schuldfähigkeit gegeben?</span>
          <strong>{{ capacityLabel() }}</strong>
        </div>

        @if (guilt()?.diminished && !guilt()?.incapable) {
          <p class="note note--warn">
            <mat-icon aria-hidden="true">info</mat-icon>
            <span>
              Verminderte Schuldfähigkeit (§ 21 StGB): Die Schuld bleibt bestehen, die Strafe kann
              gemildert werden (§ 49 Abs. 1 StGB).
            </span>
          </p>
        }
      </section>

      @if (guilt()?.incapable) {
        <div class="verdict verdict--no">
          <mat-icon aria-hidden="true">block</mat-icon>
          <div>
            <strong>Keine Strafbarkeit wegen fehlender Schuld.</strong>
            <p>{{ incapacityReason() }}</p>
          </div>
        </div>
      } @else {
        <section class="block" aria-labelledby="excuse-title">
          <h3 id="excuse-title">
            <span class="block__number">2</span>
            Entschuldigungsgründe
          </h3>
          <p class="hint">
            Entschuldigungsgründe beseitigen die Schuld, nicht die Rechtswidrigkeit. Prüfen Sie die
            Voraussetzungen des gewählten Grundes einzeln.
          </p>

          <div class="grounds" role="group" aria-label="Entschuldigungsgrund auswählen">
            @for (ground of excuses; track ground.id) {
              <button
                type="button"
                class="ground"
                [class.ground--selected]="service.excuseId() === ground.id"
                [attr.aria-pressed]="service.excuseId() === ground.id"
                (click)="service.selectExcuse(ground.id)"
              >
                <span class="ground__label">{{ ground.label }}</span>
                <span class="ground__norm">{{ ground.paragraph }}</span>
                <span class="ground__summary">{{ ground.summary }}</span>
              </button>
            }
            <button
              type="button"
              class="ground ground--none"
              [class.ground--selected]="service.excuseChosen() && service.excuseId() === null"
              [attr.aria-pressed]="service.excuseChosen() && service.excuseId() === null"
              (click)="service.selectExcuse(null)"
            >
              <span class="ground__label">Kein Entschuldigungsgrund</span>
              <span class="ground__summary">Die Schuld bleibt bestehen.</span>
            </button>
          </div>

          @if (service.excuseGround(); as ground) {
            <div class="requirements">
              <h4>Voraussetzungen: {{ ground.label }} ({{ ground.paragraph }})</h4>
              @for (check of ground.checks; track check.id) {
                <app-decision-node
                  [check]="check"
                  [answer]="excuseAnswerOf(check.id)"
                  [status]="excuseStatusOf(check.id)"
                  [index]="indexOfExcuse(check.id)"
                  [active]="activeExcuseId() === check.id"
                  [feedback]="feedbackForExcuse(check)"
                  (answerChange)="service.answerExcuse(check.id, $event)"
                />
              }
              @for (note of ground.notes; track note) {
                <p class="note">
                  <mat-icon aria-hidden="true">info</mat-icon>
                  <span>{{ note }}</span>
                </p>
              }
            </div>
          }

          @if (service.excuseChosen()) {
            <div [class]="decisionClass(excuseStatus())">
              <span>Entschuldigungsgrund erfüllt?</span>
              <strong>{{ excuseLabel() }}</strong>
            </div>
          }
        </section>

        @if (service.excuseChosen() && excuseStatus() === 'ERFUELLT') {
          <div class="verdict verdict--ok">
            <mat-icon aria-hidden="true">verified_user</mat-icon>
            <div>
              <strong>Keine Strafbarkeit wegen fehlender Schuld.</strong>
              <p>Der Entschuldigungsgrund ist nach den Angaben erfüllt.</p>
            </div>
          </div>
        } @else if (service.excuseChosen() && excuseStatus() === 'NICHT_ERFUELLT') {
          <div class="verdict verdict--no">
            <mat-icon aria-hidden="true">gavel</mat-icon>
            <div>
              <strong>Schuld liegt vor – Strafbarkeit grundsätzlich gegeben.</strong>
              <p>Kein Entschuldigungsgrund greift nach den Angaben durch.</p>
            </div>
          </div>
        } @else if (service.excuseChosen()) {
          <div class="verdict verdict--open">
            <mat-icon aria-hidden="true">help_outline</mat-icon>
            <div>
              <strong>Prüfung noch offen.</strong>
              <p>Beantworten Sie die verbleibenden Voraussetzungen.</p>
            </div>
          </div>
        }
      }

      <div class="actions">
        <button mat-stroked-button type="button" (click)="service.back()">
          <mat-icon aria-hidden="true">arrow_back</mat-icon>
          Zurück zu Stufe 2
        </button>
        <button
          mat-flat-button
          color="primary"
          type="button"
          [disabled]="!service.canOpenResult()"
          (click)="service.goToStage('ERGEBNIS')"
        >
          Ergebnis ansehen
          <mat-icon aria-hidden="true">flag</mat-icon>
        </button>
      </div>
    </section>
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
        align-items: center;
        gap: 0.5rem;
        border-radius: var(--ft-radius);
        padding: 0.7rem 0.95rem;
        font-weight: 600;
        background: var(--delikt-navy);
        color: var(--delikt-navy-text);
      }
      .block {
        display: grid;
        gap: 0.6rem;
        background: var(--delikt-ice);
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--ft-radius-lg);
        padding: 0.9rem;
      }
      .block h3 {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin: 0;
        font-size: 1rem;
        color: var(--delikt-heading);
      }
      .block__number {
        display: inline-grid;
        place-items: center;
        width: 1.5rem;
        height: 1.5rem;
        border-radius: 50%;
        background: var(--delikt-navy);
        color: var(--delikt-navy-text);
        font-size: 0.78rem;
      }
      .hint {
        margin: 0;
        font-size: 0.82rem;
        line-height: 1.5;
        color: var(--ft-muted);
      }
      .and-note {
        display: flex;
        align-items: center;
        gap: 0.35rem;
        margin: 0 0 0 1.9rem;
        font-size: 0.78rem;
        font-weight: 600;
        color: var(--delikt-steel);
      }
      .and-note mat-icon {
        font-size: 1rem;
        width: 1rem;
        height: 1rem;
      }
      .grounds {
        display: grid;
        gap: 0.6rem;
        grid-template-columns: minmax(0, 1fr);
      }
      @media (min-width: 760px) {
        .grounds {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      .ground {
        display: grid;
        gap: 0.15rem;
        text-align: left;
        padding: 0.7rem 0.85rem;
        border-radius: var(--ft-radius);
        border: 1px solid var(--delikt-ice-border);
        background: var(--delikt-paper);
        color: var(--ft-text);
        font: inherit;
        cursor: pointer;
        transition:
          border-color var(--ft-motion-fast),
          box-shadow var(--ft-motion-fast);
      }
      .ground:hover {
        border-color: var(--delikt-steel);
      }
      .ground:focus-visible {
        outline: 2px solid var(--delikt-heading);
        outline-offset: 2px;
      }
      .ground--selected {
        border-color: var(--delikt-heading);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--delikt-heading) 30%, transparent);
      }
      .ground__label {
        font-weight: 700;
        color: var(--delikt-heading);
      }
      .ground__norm {
        font-size: 0.76rem;
        font-weight: 600;
        color: var(--delikt-steel);
      }
      .ground__summary {
        font-size: 0.8rem;
        line-height: 1.45;
        color: var(--ft-muted);
      }
      .requirements {
        display: grid;
        gap: 0.6rem;
        border-top: 1px solid var(--delikt-ice-border);
        padding-top: 0.6rem;
      }
      .requirements h4 {
        margin: 0;
        font-size: 0.92rem;
        color: var(--delikt-heading);
      }
      .decision {
        display: flex;
        justify-content: space-between;
        gap: 0.6rem;
        align-items: center;
        border: 2px solid var(--delikt-ice-border);
        border-radius: var(--ft-radius);
        padding: 0.65rem 0.8rem;
        background: var(--delikt-paper);
        font-size: 0.88rem;
      }
      .decision strong {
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
      .note {
        display: flex;
        gap: 0.4rem;
        margin: 0;
        font-size: 0.8rem;
        line-height: 1.5;
        color: var(--ft-muted);
      }
      .note--warn {
        color: var(--delikt-amber);
      }
      .note mat-icon {
        flex: 0 0 auto;
        font-size: 1rem;
        width: 1rem;
        height: 1rem;
      }
      .verdict {
        display: flex;
        align-items: flex-start;
        gap: 0.5rem;
        border-radius: var(--ft-radius);
        padding: 0.7rem 0.9rem;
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
        justify-content: space-between;
      }
    `,
  ],
})
export class DelictStageSchuldComponent {
  readonly service = inject(DelictStructureService);

  readonly capacityChecks = GUILT_CHECKS;
  readonly excuses = EXCUSES;

  readonly guilt = computed(() => this.service.assessment()?.guilt);

  private readonly capacityMap = computed(() => {
    const map = new Map<string, { status: CheckStatus; answer: CheckAnswer | null }>();
    for (const entry of this.guilt()?.capacity.checks ?? []) {
      map.set(entry.check.id, { status: entry.status, answer: entry.answer });
    }
    return map;
  });

  private readonly excuseMap = computed(() => {
    const map = new Map<string, { status: CheckStatus; answer: CheckAnswer | null }>();
    for (const entry of this.guilt()?.excuse?.level.checks ?? []) {
      map.set(entry.check.id, { status: entry.status, answer: entry.answer });
    }
    return map;
  });

  readonly activeCapacityId = computed(
    () =>
      this.capacityChecks.find(
        (check) => (this.capacityMap().get(check.id)?.answer ?? null) === null,
      )?.id ?? '',
  );

  readonly activeExcuseId = computed(
    () =>
      (this.service.excuseGround()?.checks ?? []).find(
        (check) => (this.excuseMap().get(check.id)?.answer ?? null) === null,
      )?.id ?? '',
  );

  readonly capacityStatus = computed<CheckStatus>(
    () => this.guilt()?.capacity.status ?? 'OFFEN',
  );

  readonly excuseStatus = computed<CheckStatus>(() => {
    if (this.guilt()?.excuse) return this.guilt()!.excuse!.status;
    return this.service.excuseChosen() ? 'NICHT_ERFUELLT' : 'OFFEN';
  });

  readonly incapacityReason = computed(() => {
    const child = this.capacityMap().get('guilt-19')?.answer === 'JA';
    return child
      ? 'Der Täter war bei der Tat noch nicht 14 Jahre alt und damit schuldunfähig (§ 19 StGB).'
      : 'Die Voraussetzungen der Schuldunfähigkeit nach § 20 StGB sind nach den Angaben erfüllt.';
  });

  asCheck(check: GuiltCheck): DelictCheck {
    return {
      id: check.id,
      label: check.label,
      question: check.question,
      explanation: check.explanation,
      norm: check.norm,
      level: 'OBJEKTIV',
    };
  }

  capacityStatusOf(checkId: string): CheckStatus {
    return this.capacityMap().get(checkId)?.status ?? 'OFFEN';
  }

  capacityAnswerOf(checkId: string): CheckAnswer | null {
    return this.capacityMap().get(checkId)?.answer ?? null;
  }

  excuseStatusOf(checkId: string): CheckStatus {
    return this.excuseMap().get(checkId)?.status ?? 'OFFEN';
  }

  excuseAnswerOf(checkId: string): CheckAnswer | null {
    return this.excuseMap().get(checkId)?.answer ?? null;
  }

  indexOfExcuse(checkId: string): string {
    const index = (this.service.excuseGround()?.checks ?? []).findIndex(
      (check) => check.id === checkId,
    );
    return index >= 0 ? `${index + 1}` : '';
  }

  /**
   * Folge einer Antwort zur Schuldfähigkeit. § 19 und § 20 StGB schließen die
   * Schuld aus, § 21 StGB mindert sie nur – die Sätze sind deshalb je Merkmal
   * unterschiedlich.
   */
  feedbackForCapacity(check: GuiltCheck) {
    const override =
      check.effect === 'VERMINDERT'
        ? 'Eine verminderte Schuldfähigkeit ist damit nicht belegt; die Schuld bleibt bestehen.'
        : check.effect === 'SCHULDUNFAEHIG'
          ? `Damit ist die Schuldunfähigkeit nach ${check.norm} nicht belegt.`
          : 'Das Merkmal wirkt sich auf die Schuld nicht aus.';
    return answerFeedback({
      check: this.asCheck(check),
      answer: this.capacityAnswerOf(check.id),
      status: this.capacityStatusOf(check.id),
      stage: 'SCHULDFAEHIGKEIT',
      openInStage: this.service.stageProgress().open,
      stageStatus: this.capacityStatus(),
      stageResultOverride: override,
    });
  }

  feedbackForExcuse(check: DelictCheck) {
    return answerFeedback({
      check,
      answer: this.excuseAnswerOf(check.id),
      status: this.excuseStatusOf(check.id),
      stage: 'ENTSCHULDIGUNG',
      groupStatus: check.group
        ? this.guilt()?.excuse?.level.groups.find((entry) => entry.group.id === check.group)?.status
        : undefined,
      groupSatisfiedByOther:
        !!check.group &&
        this.excuseStatusOf(check.id) === 'NICHT_ERFUELLT' &&
        this.guilt()?.excuse?.level.groups.find((entry) => entry.group.id === check.group)?.status ===
          'ERFUELLT',
      openInStage: this.service.stageProgress().open,
      stageStatus: this.excuseStatus(),
    });
  }

  capacityLabel(): string {
    const status = this.capacityStatus();
    if (status === 'NICHT_ERFUELLT') return 'Nein – schuldunfähig';
    if (status === 'ERFUELLT') return 'Ja';
    return 'Noch offen';
  }

  excuseLabel(): string {
    const status = this.excuseStatus();
    if (status === 'ERFUELLT') return 'Ja – entschuldigt';
    if (status === 'NICHT_ERFUELLT') return 'Nein';
    return 'Noch offen';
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
}
