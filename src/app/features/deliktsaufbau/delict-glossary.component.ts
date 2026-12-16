import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DELICT_GLOSSARY, GlossaryTerm } from '../../core/data/delict-glossary.data';

/**
 * Aufklappbare Kurzerklärungen der Fachbegriffe, die in den Prüfmerkmalen
 * vorkommen. Reine Darstellung; die Texte stehen in
 * `core/data/delict-glossary.data.ts`.
 */
@Component({
  selector: 'app-delict-glossary',
  imports: [MatIconModule],
  template: `
    <details class="glossary">
      <summary>
        <mat-icon aria-hidden="true">menu_book</mat-icon>
        Fachbegriffe kurz erklärt
      </summary>
      <dl>
        @for (term of terms; track term.term) {
          <div class="glossary__item">
            <dt>{{ term.term }}</dt>
            <dd>{{ term.explanation }}</dd>
          </div>
        }
      </dl>
    </details>
  `,
  styles: [
    `
      .glossary {
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--delikt-radius);
        background: var(--delikt-ice);
        padding: 0.5rem 0.8rem;
      }
      .glossary summary {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        cursor: pointer;
        font-size: 0.84rem;
        font-weight: 600;
        color: var(--delikt-heading);
      }
      .glossary summary mat-icon {
        font-size: 1.05rem;
        width: 1.05rem;
        height: 1.05rem;
        color: var(--delikt-steel);
      }
      .glossary dl {
        margin: 0.6rem 0 0.2rem;
        display: grid;
        gap: 0.5rem;
        grid-template-columns: minmax(0, 1fr);
      }
      @media (min-width: 780px) {
        .glossary dl {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .glossary__item dt {
        font-size: 0.82rem;
        font-weight: 700;
        color: var(--delikt-heading);
      }
      .glossary__item dd {
        margin: 0.1rem 0 0;
        font-size: 0.8rem;
        line-height: 1.45;
        color: var(--ft-muted);
      }
    `,
  ],
})
export class DelictGlossaryComponent {
  readonly terms: readonly GlossaryTerm[] = DELICT_GLOSSARY;
}
