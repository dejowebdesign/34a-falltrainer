import { Component, computed, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CheckAnswer, CheckStatus, DelictCaseFact, DelictCheck } from '../../core/models';
import { AnswerFeedback } from '../../core/rules/delict-answer-feedback';
import { DelictFactChoiceComponent } from './delict-fact-choice.component';

/** Tatsachenzuordnung eines Merkmals im Fall (nur in der Fallarbeit belegt). */
export interface FactChoice {
  facts: readonly DelictCaseFact[];
  relevantIds: readonly string[];
  selected: readonly string[];
}

interface AnswerOption {
  value: CheckAnswer;
  label: string;
  hint: string;
}

/**
 * Einzelner Prüfknoten eines Entscheidungsbaums.
 *
 * Der Knoten ist rein darstellend: Er zeigt Frage, Erklärung und Norm und
 * meldet die gewählte Antwort nach oben. Die Auswertung bleibt in der Engine.
 */
@Component({
  selector: 'app-decision-node',
  imports: [MatIconModule, DelictFactChoiceComponent],
  template: `
    <article
      class="node"
      [class.node--ok]="status() === 'ERFUELLT' && !blocked()"
      [class.node--no]="status() === 'NICHT_ERFUELLT' && !badge() && !blocked()"
      [class.node--info]="(status() === 'NICHT_ERFUELLT' && !!badge()) || blocked()"
      [class.node--open]="status() === 'OFFEN' && !!answer()"
      [class.node--active]="active()"
      [class.node--dimmed]="dimmed()"
      [attr.aria-current]="active() ? 'step' : null"
    >
      <header class="node__head">
        @if (index()) {
          <span class="node__index" aria-hidden="true">{{ index() }}</span>
        }
        <div class="node__title">
          <h4>{{ check().label }}</h4>
          <span class="node__norm">{{ check().norm }}</span>
          @if (badge()) {
            <span class="node__badge">{{ badge() }}</span>
          }
        </div>
        <mat-icon class="node__state" aria-hidden="true">{{ stateIcon() }}</mat-icon>
      </header>

      <p class="node__question">{{ check().question }}</p>
      <p class="node__explanation">{{ check().explanation }}</p>
      @if (check().hint) {
        <p class="node__hint">{{ check().hint }}</p>
      }

      <div class="node__answers" role="group" [attr.aria-label]="check().question">
        @for (option of options; track option.value) {
          <button
            type="button"
            class="answer"
            [class.answer--yes]="option.value === 'JA' && answer() === 'JA'"
            [class.answer--no]="option.value === 'NEIN' && answer() === 'NEIN'"
            [class.answer--unknown]="option.value === 'UNBEKANNT' && answer() === 'UNBEKANNT'"
            [class.answer--selected]="answer() === option.value"
            [attr.aria-pressed]="answer() === option.value"
            [disabled]="blocked()"
            [title]="blocked() ? 'Erst prüfbar, wenn der Grundtatbestand erfüllt ist.' : option.hint"
            (click)="answerChange.emit(option.value)"
          >
            {{ option.label }}
          </button>
        }
      </div>

      @if (feedback(); as entry) {
        <p class="node__feedback" [class]="'node__feedback node__feedback--' + entry.tone" role="status">
          <mat-icon aria-hidden="true">{{ feedbackIcon() }}</mat-icon>
          <span>{{ entry.text }}</span>
        </p>
      }

      @if (factChoice(); as choice) {
        <app-delict-fact-choice
          [facts]="choice.facts"
          [relevantIds]="choice.relevantIds"
          [selected]="choice.selected"
          [evaluated]="!!answer()"
          [disabled]="blocked()"
          (selectionChange)="factSelectionChange.emit($event)"
        />
      }
    </article>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .node {
        position: relative;
        background: var(--delikt-paper);
        border: 1px solid var(--delikt-ice-border);
        border-left: 4px solid var(--delikt-steel);
        border-radius: var(--ft-radius);
        padding: 0.9rem 1rem 1rem;
        display: grid;
        gap: 0.45rem;
        transition:
          border-color var(--ft-motion),
          box-shadow var(--ft-motion),
          background var(--ft-motion);
      }
      .node--ok {
        border-left-color: var(--delikt-ok-border);
        background: var(--delikt-ok-surface);
      }
      .node--no {
        border-left-color: var(--delikt-danger-border);
        background: var(--delikt-danger-surface);
      }
      .node--open {
        border-left-color: var(--delikt-amber-border);
        background: var(--delikt-amber-surface);
      }
      /*
       * Zusatz- und Ausschlussmerkmale: Ein "Nein" ist kein fehlendes
       * Tatbestandsmerkmal und wird deshalb nicht als Fehler dargestellt.
       */
      .node--info {
        border-left-color: var(--delikt-ice-border);
        background: var(--delikt-ice);
      }
      .node--active {
        border-color: var(--delikt-heading);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--delikt-heading) 30%, transparent);
      }
      /*
       * Verneinte Alternative einer bereits erfüllten ODER-Gruppe: Die Gruppe ist
       * erfüllt, deshalb wird das einzelne Nein nicht als Fehler hervorgehoben.
       */
      .node--dimmed {
        opacity: 0.72;
        border-left-color: var(--delikt-ice-border);
        background: var(--delikt-ice);
      }
      .node--dimmed .node__state {
        color: var(--ft-muted);
      }
      .node__head {
        display: flex;
        align-items: flex-start;
        gap: 0.6rem;
      }
      .node__index {
        flex: 0 0 auto;
        display: inline-grid;
        place-items: center;
        width: 1.65rem;
        height: 1.65rem;
        border-radius: 50%;
        background: var(--delikt-ice);
        color: var(--delikt-heading);
        font-size: 0.78rem;
        font-weight: 700;
      }
      .node__title {
        flex: 1 1 auto;
        min-width: 0;
      }
      .node__title h4 {
        margin: 0;
        font-size: 0.98rem;
        line-height: 1.3;
        color: var(--delikt-heading);
      }
      .node__norm {
        display: inline-block;
        margin-top: 0.15rem;
        font-size: 0.74rem;
        font-weight: 600;
        letter-spacing: 0.02em;
        color: var(--delikt-steel);
      }
      .node__badge {
        display: inline-block;
        margin-top: 0.25rem;
        padding: 0.1rem 0.5rem;
        border-radius: 999px;
        background: var(--delikt-ice);
        border: 1px solid var(--delikt-ice-border);
        color: var(--delikt-steel);
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.02em;
      }
      .node__state {
        flex: 0 0 auto;
        font-size: 1.25rem;
        width: 1.25rem;
        height: 1.25rem;
        color: var(--delikt-steel);
      }
      .node--ok .node__state {
        color: var(--ft-ok);
      }
      .node--no .node__state {
        color: var(--ft-danger);
      }
      .node--open .node__state {
        color: var(--ft-warn);
      }
      .node__question {
        margin: 0;
        font-weight: 600;
        font-size: 0.92rem;
        line-height: 1.45;
        color: var(--ft-text);
      }
      .node__explanation {
        margin: 0;
        font-size: 0.84rem;
        line-height: 1.5;
        color: var(--ft-muted);
      }
      .node__hint {
        margin: 0;
        font-size: 0.8rem;
        line-height: 1.45;
        color: var(--delikt-amber);
      }
      .node__answers {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin-top: 0.15rem;
      }
      /*
       * Rückmeldung zur gewählten Antwort: beschreibt nur die Folge, die sich
       * aus der bestehenden Auswertung ergibt (Merkmal, Gruppe, Stufe).
       */
      .node__feedback {
        display: flex;
        align-items: flex-start;
        gap: 0.4rem;
        margin: 0.1rem 0 0;
        padding: 0.45rem 0.6rem;
        border-radius: var(--ft-radius);
        font-size: 0.82rem;
        line-height: 1.45;
        border: 1px solid transparent;
      }
      .node__feedback mat-icon {
        flex: 0 0 auto;
        font-size: 1.05rem;
        width: 1.05rem;
        height: 1.05rem;
        margin-top: 0.1rem;
      }
      .node__feedback--ok {
        background: var(--delikt-ok-surface);
        border-color: var(--delikt-ok-border);
        color: var(--delikt-ok-text);
      }
      .node__feedback--no {
        background: var(--delikt-danger-surface);
        border-color: var(--delikt-danger-border);
        color: var(--delikt-danger-text);
      }
      .node__feedback--open {
        background: var(--delikt-amber-surface);
        border-color: var(--delikt-amber-border);
        color: var(--delikt-amber);
      }
      .node__feedback--info {
        background: var(--delikt-ice);
        border-color: var(--delikt-ice-border);
        color: var(--ft-muted);
      }
      .answer:disabled {
        cursor: not-allowed;
        opacity: 0.55;
      }
      .answer {
        flex: 1 1 5.5rem;
        min-height: 2.4rem;
        padding: 0.45rem 0.7rem;
        border-radius: 999px;
        border: 1px solid var(--delikt-ice-border);
        background: var(--delikt-paper);
        color: var(--delikt-heading);
        font: inherit;
        font-size: 0.86rem;
        font-weight: 600;
        cursor: pointer;
        transition:
          background var(--ft-motion-fast),
          border-color var(--ft-motion-fast),
          color var(--ft-motion-fast);
      }
      .answer:hover {
        border-color: var(--delikt-steel);
      }
      .answer:focus-visible {
        outline: 2px solid var(--delikt-heading);
        outline-offset: 2px;
      }
      .answer--yes {
        background: var(--ft-ok);
        border-color: var(--ft-ok);
        color: #ffffff;
      }
      .answer--no {
        background: var(--ft-danger);
        border-color: var(--ft-danger);
        color: #ffffff;
      }
      .answer--unknown {
        background: var(--ft-warn);
        border-color: var(--ft-warn);
        color: #ffffff;
      }
    `,
  ],
})
export class DecisionNodeComponent {
  readonly check = input.required<DelictCheck>();
  readonly answer = input<CheckAnswer | null>(null);
  readonly status = input<CheckStatus>('OFFEN');
  readonly index = input<string>('');
  readonly active = input(false);

  /** Verneinte Alternative einer erfüllten Gruppe: sachlich neutral darstellen. */
  readonly dimmed = input(false);
  /** Zusatzmerkmal, das ohne erfüllten Grundtatbestand nicht geprüft wird. */
  readonly blocked = input(false);

  /**
   * Kennzeichnung als Zusatz- oder Ausschlussmerkmal. Ein "Nein" wird dann
   * neutral dargestellt, weil es den Tatbestand nicht scheitern lässt.
   */
  readonly badge = input('');

  /** Folge der gewählten Antwort, berechnet aus der bestehenden Auswertung. */
  readonly feedback = input<AnswerFeedback | null>(null);
  /** Zuordnung der Fall-Tatsachen zu diesem Merkmal. */
  readonly factChoice = input<FactChoice | null>(null);
  readonly factSelectionChange = output<string[]>();

  readonly answerChange = output<CheckAnswer>();

  readonly feedbackIcon = computed(() => {
    switch (this.feedback()?.tone) {
      case 'ok':
        return 'check_circle';
      case 'no':
        return 'cancel';
      case 'open':
        return 'help_outline';
      default:
        return 'info';
    }
  });

  readonly options: AnswerOption[] = [
    { value: 'JA', label: 'Ja', hint: 'Das Merkmal liegt vor.' },
    { value: 'NEIN', label: 'Nein', hint: 'Das Merkmal liegt nicht vor.' },
    {
      value: 'UNBEKANNT',
      label: 'Nicht bekannt',
      hint: 'Der Sachverhalt lässt das Merkmal offen – es wird nicht als erfüllt gewertet.',
    },
  ];

  readonly stateIcon = computed(() => {
    if (this.blocked()) return 'remove_circle_outline';
    if (!this.answer()) return 'radio_button_unchecked';
    switch (this.status()) {
      case 'ERFUELLT':
        return 'check_circle';
      case 'NICHT_ERFUELLT':
        return this.badge() ? 'info' : 'cancel';
      default:
        return 'help_outline';
    }
  });
}
