import { Component, computed, input, output } from '@angular/core';
import { DelictCaseFact } from '../../core/models';

/**
 * Zuordnung der Tatsachen zu einem Prüfmerkmal.
 *
 * Der Lernende wählt die Tatsachen aus, die das Merkmal tragen. Ausgewertet
 * wird erst, wenn das Merkmal beantwortet ist – vorher bleibt die Zuordnung
 * offen und verrät nichts.
 */
@Component({
  selector: 'app-delict-fact-choice',
  template: `
    <div class="facts">
      <p class="facts__label">Welche Tatsachen tragen dieses Merkmal?</p>
      <div class="facts__chips">
        @for (fact of facts(); track fact.id) {
          <button
            type="button"
            class="fact"
            [class.fact--on]="selected().includes(fact.id)"
            [class.fact--key]="evaluated() && isRelevant(fact.id)"
            [class.fact--miss]="evaluated() && selected().includes(fact.id) && !isRelevant(fact.id)"
            [attr.aria-pressed]="selected().includes(fact.id)"
            [disabled]="disabled()"
            (click)="toggle(fact.id)"
          >
            {{ fact.text }}
          </button>
        }
      </div>
      @if (evaluated()) {
        <p class="facts__result" [class.facts__result--partial]="!complete()">
          {{ resultText() }}
        </p>
      }
    </div>
  `,
  styles: [
    `
      .facts {
        display: grid;
        gap: 0.35rem;
        padding: 0.5rem 0.6rem;
        border: 1px dashed var(--delikt-ice-border);
        border-radius: var(--delikt-radius);
        background: var(--delikt-paper);
      }
      .facts__label {
        margin: 0;
        font-size: 0.76rem;
        font-weight: 600;
        color: var(--delikt-steel);
      }
      .facts__chips {
        display: grid;
        gap: 0.15rem;
        grid-template-columns: minmax(0, 1fr);
      }
      .fact {
        display: flex;
        align-items: flex-start;
        gap: 0.45rem;
        padding: 0.28rem 0.4rem;
        border: 1px solid transparent;
        border-radius: 6px;
        background: none;
        color: var(--ft-text);
        font: inherit;
        font-size: 0.76rem;
        line-height: 1.35;
        text-align: left;
        cursor: pointer;
        transition:
          background 160ms ease,
          border-color 160ms ease;
      }
      .fact::before {
        content: '';
        flex: 0 0 auto;
        width: 0.8rem;
        height: 0.8rem;
        margin-top: 0.1rem;
        border: 1.5px solid var(--delikt-steel);
        border-radius: 3px;
        background: var(--ft-surface);
      }
      .fact:hover:not(:disabled) {
        background: var(--delikt-ice);
      }
      .fact--on {
        font-weight: 600;
        color: var(--delikt-heading);
      }
      .fact--on::before {
        background: var(--delikt-steel);
      }
      .fact--key::before {
        border-color: var(--delikt-ok-text);
        background: var(--delikt-ok-text);
      }
      .fact--miss::before {
        border-color: var(--delikt-danger-text);
        background: var(--delikt-danger-text);
      }
      .fact--miss {
        text-decoration: line-through;
        color: var(--ft-muted);
      }
      .fact:disabled {
        cursor: default;
        opacity: 0.85;
      }
      .facts__result {
        margin: 0;
        font-size: 0.76rem;
        font-weight: 600;
        color: var(--delikt-ok-text);
      }
      .facts__result--partial {
        color: var(--delikt-danger-text);
      }
      @media (prefers-reduced-motion: reduce) {
        .fact {
          transition: none;
        }
      }
    `,
  ],
})
export class DelictFactChoiceComponent {
  readonly facts = input.required<readonly DelictCaseFact[]>();
  readonly relevantIds = input.required<readonly string[]>();
  readonly selected = input.required<readonly string[]>();
  readonly evaluated = input(false);
  readonly disabled = input(false);
  readonly selectionChange = output<string[]>();

  readonly complete = computed(() => {
    const selected = new Set(this.selected());
    const relevant = this.relevantIds();
    return relevant.every((id) => selected.has(id)) && selected.size === relevant.length;
  });

  readonly resultText = computed(() => {
    const selected = new Set(this.selected());
    const relevant = this.relevantIds();
    const hits = relevant.filter((id) => selected.has(id)).length;
    if (hits === relevant.length && selected.size === relevant.length) {
      return `Alle ${relevant.length} entscheidenden Tatsachen zugeordnet.`;
    }
    const missing = relevant.length - hits;
    const extra = selected.size - hits;
    const parts = [`${hits} von ${relevant.length} entscheidenden Tatsachen zugeordnet.`];
    if (missing > 0) {
      parts.push(missing === 1 ? 'Eine entscheidende Tatsache fehlt noch.' : `${missing} entscheidende Tatsachen fehlen noch.`);
    }
    if (extra > 0) parts.push(`${extra} gewählte Tatsache${extra === 1 ? ' ist' : 'n sind'} nicht entscheidend.`);
    return parts.join(' ');
  });

  isRelevant(factId: string): boolean {
    return this.relevantIds().includes(factId);
  }

  toggle(factId: string): void {
    if (this.disabled()) return;
    const current = this.selected();
    const next = current.includes(factId)
      ? current.filter((id) => id !== factId)
      : [...current, factId];
    this.selectionChange.emit(next);
  }
}
