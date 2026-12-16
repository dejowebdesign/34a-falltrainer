import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CheckAnswer, CheckStatus, DelictCheck } from '../../core/models';
import { DelictStructureService } from '../../core/services/delict-structure.service';
import { DecisionNodeComponent } from './decision-node.component';
import { answerFeedback } from '../../core/rules/delict-answer-feedback';

/**
 * Stufe II – Rechtswidrigkeit.
 *
 * Der Rechtfertigungsgrund wird ausgewählt und anschließend seine gesetzlichen
 * Voraussetzungen einzeln geprüft. Die Auswahl allein rechtfertigt nicht.
 */
@Component({
  selector: 'app-delict-stage-rechtswidrigkeit',
  imports: [MatButtonModule, MatIconModule, DecisionNodeComponent],
  template: `
    <section class="stage" aria-labelledby="stage-2-title">
      <header class="stage__head">
        <h2 id="stage-2-title">II. Rechtswidrigkeit</h2>
        <p>Liegt ein Rechtfertigungsgrund vor?</p>
        @if (service.stageProgress().total > 0) {
          <p class="stage__meta">
            {{ service.stageProgress().answered }} von {{ service.stageProgress().total }} Merkmalen
            beantwortet
          </p>
        }
      </header>

      <div class="stage__root stage__root--ok">
        <mat-icon aria-hidden="true">check_circle</mat-icon>
        <span>Tatbestand ist erfüllt.</span>
      </div>

      @if (service.wrongfulness(); as wrongfulness) {
        <section class="requirements" aria-labelledby="wrongfulness-title">
          <h3 id="wrongfulness-title" class="question">Rechtswidrigkeit des Delikts</h3>
          <p class="hint">
            {{ service.delict()!.wrongfulness!.label }} gehört zur Rechtswidrigkeit und ist vor
            einem Rechtfertigungsgrund zu prüfen.
          </p>
          @for (entry of wrongfulness.checks; track entry.check.id) {
            <app-decision-node
              [check]="entry.check"
              [answer]="entry.answer"
              [status]="entry.status"
              [index]="''"
              [active]="false"
              [feedback]="feedbackForWrongfulness(entry.check)"
              (answerChange)="service.answerWrongfulness(entry.check.id, $event)"
            />
          }
          <div [class]="decisionClass(wrongfulness.status)">
            <span>{{ service.delict()!.wrongfulness!.label }} erfüllt?</span>
            <strong>{{ statusLabel(wrongfulness.status) }}</strong>
          </div>
        </section>

        @if (service.wrongfulnessDenied()) {
          <div class="verdict verdict--ok">
            <mat-icon aria-hidden="true">verified_user</mat-icon>
            <div>
              <strong>Der Tatbestand ist erfüllt, die Tat ist jedoch nicht rechtswidrig.</strong>
              <p>
                {{ service.delict()!.wrongfulness!.label }} liegt nicht vor; die Strafbarkeit
                entfällt.
              </p>
            </div>
          </div>
        }
      }

      @if (!service.wrongfulnessDenied()) {
        <h3 class="question">Liegt ein Rechtfertigungsgrund vor?</h3>
      <p class="hint">
        Ein ausgewählter Rechtfertigungsgrund rechtfertigt nicht automatisch. Erst wenn alle
        gesetzlichen Voraussetzungen erfüllt sind, entfällt die Rechtswidrigkeit.
      </p>

      <div class="grounds" role="group" aria-label="Rechtfertigungsgrund auswählen">
        @for (ground of service.availableJustifications(); track ground.id) {
          <button
            type="button"
            class="ground"
            [class.ground--selected]="service.justificationId() === ground.id"
            [attr.aria-pressed]="service.justificationId() === ground.id"
            (click)="service.selectJustification(ground.id)"
          >
            <span class="ground__label">{{ ground.label }}</span>
            <span class="ground__norm">{{ ground.paragraph }}</span>
            <span class="ground__summary">{{ ground.summary }}</span>
          </button>
        }
        <button
          type="button"
          class="ground ground--none"
          [class.ground--selected]="service.justificationChosen() && service.justificationId() === null"
          [attr.aria-pressed]="service.justificationChosen() && service.justificationId() === null"
          (click)="service.selectJustification(null)"
        >
          <span class="ground__label">Kein Rechtfertigungsgrund</span>
          <span class="ground__summary">
            Die Handlung ist rechtswidrig; die Prüfung geht weiter zur Schuld.
          </span>
        </button>
      </div>

      @if (service.justificationGround(); as ground) {
        <section class="requirements" aria-labelledby="requirements-title">
          <h4 id="requirements-title">Voraussetzungen: {{ ground.label }} ({{ ground.paragraph }})</h4>
          @for (check of ground.checks; track check.id) {
            <app-decision-node
              [check]="check"
              [answer]="answerOf(check.id)"
              [status]="statusOf(check.id)"
              [index]="indexOf(check.id)"
              [active]="activeCheckId() === check.id"
              [feedback]="feedbackForJustification(check)"
              (answerChange)="service.answerJustification(check.id, $event)"
            />
          }
          <div [class]="decisionClass(justificationStatus())">
            <span>Voraussetzungen des {{ ground.label }} erfüllt?</span>
            <strong>{{ statusLabel(justificationStatus()) }}</strong>
          </div>
          @for (note of ground.notes; track note) {
            <p class="note">
              <mat-icon aria-hidden="true">info</mat-icon>
              <span>{{ note }}</span>
            </p>
          }
        </section>
      }

      @if (service.justified()) {
        <div class="verdict verdict--ok">
          <mat-icon aria-hidden="true">verified_user</mat-icon>
          <div>
            <strong>Handlung ist nicht rechtswidrig – Strafbarkeit entfällt wegen Rechtfertigung.</strong>
            <p>Die Schuld ist nicht mehr zu prüfen.</p>
          </div>
        </div>
      } @else if (service.justificationChosen() && service.justification()?.status === 'NICHT_ERFUELLT') {
        <div class="verdict verdict--no">
          <mat-icon aria-hidden="true">arrow_forward</mat-icon>
          <div>
            <strong>Rechtswidrigkeit liegt vor – weiter zur Schuld.</strong>
            <p>Die Voraussetzungen des gewählten Rechtfertigungsgrundes sind nicht erfüllt.</p>
          </div>
        </div>
      } @else if (service.justificationChosen() && service.justification()?.status === 'OFFEN') {
        <div class="verdict verdict--open">
          <mat-icon aria-hidden="true">help_outline</mat-icon>
          <div>
            <strong>Prüfung noch offen.</strong>
            <p>Beantworten Sie die verbleibenden Voraussetzungen des Rechtfertigungsgrundes.</p>
          </div>
        </div>
      }

      }

      <div class="actions">
        <button mat-stroked-button type="button" (click)="service.back()">
          <mat-icon aria-hidden="true">arrow_back</mat-icon>
          Zurück zu Stufe 1
        </button>
        @if (service.canOpenResult()) {
          <button mat-flat-button color="primary" type="button" (click)="service.goToStage('ERGEBNIS')">
            Ergebnis ansehen
            <mat-icon aria-hidden="true">flag</mat-icon>
          </button>
        } @else {
          <button
            mat-flat-button
            color="primary"
            type="button"
            [disabled]="!service.canOpenSchuld()"
            (click)="service.goToStage('SCHULD')"
          >
            Weiter zur Schuld
            <mat-icon aria-hidden="true">arrow_forward</mat-icon>
          </button>
        }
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
      .stage__root--ok {
        background: var(--delikt-ok-surface);
        border: 1px solid var(--delikt-ok-border);
        color: var(--delikt-ok-text);
      }
      .question {
        margin: 0;
        font-size: 1.05rem;
        color: var(--delikt-heading);
      }
      .hint {
        margin: -0.5rem 0 0;
        font-size: 0.84rem;
        line-height: 1.5;
        color: var(--ft-muted);
      }
      .grounds {
        display: grid;
        gap: 0.6rem;
        grid-template-columns: minmax(0, 1fr);
      }
      @media (min-width: 760px) {
        .grounds {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .ground {
        display: grid;
        gap: 0.15rem;
        text-align: left;
        padding: 0.75rem 0.9rem;
        border-radius: var(--ft-radius);
        border: 1px solid var(--delikt-ice-border);
        background: var(--delikt-ice);
        color: var(--ft-text);
        font: inherit;
        cursor: pointer;
        transition:
          border-color var(--ft-motion-fast),
          background var(--ft-motion-fast),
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
        background: var(--delikt-paper);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--delikt-heading) 30%, transparent);
      }
      .ground--none {
        background: var(--delikt-paper);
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
        font-size: 0.82rem;
        line-height: 1.45;
        color: var(--ft-muted);
      }
      .requirements {
        display: grid;
        gap: 0.6rem;
        background: var(--delikt-ice);
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--ft-radius-lg);
        padding: 0.9rem;
      }
      .requirements h4 {
        margin: 0;
        font-size: 0.95rem;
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
      .note mat-icon {
        flex: 0 0 auto;
        font-size: 1rem;
        width: 1rem;
        height: 1rem;
        color: var(--delikt-steel);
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
export class DelictStageRechtswidrigkeitComponent {
  readonly service = inject(DelictStructureService);

  private readonly checkMap = computed(() => {
    const map = new Map<string, { status: CheckStatus; answer: CheckAnswer | null }>();
    for (const entry of this.service.justification()?.level.checks ?? []) {
      map.set(entry.check.id, { status: entry.status, answer: entry.answer });
    }
    return map;
  });

  readonly activeCheckId = computed(
    () =>
      (this.service.justificationGround()?.checks ?? []).find(
        (check) => (this.checkMap().get(check.id)?.answer ?? null) === null,
      )?.id ?? '',
  );

  readonly justificationStatus = computed<CheckStatus>(
    () => this.service.justification()?.status ?? 'OFFEN',
  );

  private readonly wrongfulnessMap = computed(() => {
    const map = new Map<string, { status: CheckStatus; answer: CheckAnswer | null }>();
    for (const entry of this.service.wrongfulness()?.checks ?? []) {
      map.set(entry.check.id, { status: entry.status, answer: entry.answer });
    }
    return map;
  });

  wrongfulnessStatusOf(checkId: string): CheckStatus {
    return this.wrongfulnessMap().get(checkId)?.status ?? 'OFFEN';
  }

  wrongfulnessAnswerOf(checkId: string): CheckAnswer | null {
    return this.wrongfulnessMap().get(checkId)?.answer ?? null;
  }

  feedbackForWrongfulness(check: DelictCheck) {
    return answerFeedback({
      check,
      answer: this.wrongfulnessAnswerOf(check.id),
      status: this.wrongfulnessStatusOf(check.id),
      stage: 'RECHTSWIDRIGKEIT',
      groupStatus: check.group ? this.groupStatus(check.group, true) : undefined,
      groupSatisfiedByOther:
        !!check.group &&
        this.wrongfulnessStatusOf(check.id) === 'NICHT_ERFUELLT' &&
        this.groupStatus(check.group, true) === 'ERFUELLT',
      openInStage: this.service.stageProgress().open,
      stageStatus: this.service.wrongfulness()?.status ?? 'OFFEN',
    });
  }

  feedbackForJustification(check: DelictCheck) {
    return answerFeedback({
      check,
      answer: this.answerOf(check.id),
      status: this.statusOf(check.id),
      stage: 'RECHTFERTIGUNG',
      groupStatus: check.group ? this.groupStatus(check.group, false) : undefined,
      groupSatisfiedByOther:
        !!check.group &&
        this.statusOf(check.id) === 'NICHT_ERFUELLT' &&
        this.groupStatus(check.group, false) === 'ERFUELLT',
      openInStage: this.service.stageProgress().open,
      stageStatus: this.justificationStatus(),
    });
  }

  private groupStatus(groupId: string, wrongfulness: boolean): CheckStatus {
    const groups = wrongfulness
      ? this.service.wrongfulness()?.groups
      : this.service.justification()?.level.groups;
    return groups?.find((entry) => entry.group.id === groupId)?.status ?? 'OFFEN';
  }

  statusOf(checkId: string): CheckStatus {
    return this.checkMap().get(checkId)?.status ?? 'OFFEN';
  }

  answerOf(checkId: string): CheckAnswer | null {
    return this.checkMap().get(checkId)?.answer ?? null;
  }

  indexOf(checkId: string): string {
    const index = (this.service.justificationGround()?.checks ?? []).findIndex(
      (check) => check.id === checkId,
    );
    return index >= 0 ? `${index + 1}` : '';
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
}
