import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CASE_LEVELS, casesByLevel } from '../../core/data/delict-cases.data';
import { CaseLevel } from '../../core/models';
import { DelictStructureService } from '../../core/services/delict-structure.service';

/**
 * Einstieg in die Fallarbeit: drei Niveaus mit je zwei Fällen.
 *
 * Die Karten nennen bewusst keinen Straftatbestand – auf Niveau 2 und 3 ist das
 * Erkennen des passenden Delikts Teil der Aufgabe.
 */
@Component({
  selector: 'app-delict-case-list',
  imports: [MatButtonModule, MatIconModule],
  template: `
    <section class="cases" aria-labelledby="cases-title">
      <div class="cases__head">
        <h2 id="cases-title">Fälle bearbeiten</h2>
        <p>
          Ein Fall beginnt mit einem Sachverhalt. Sie prüfen ihn in denselben drei Stufen wie im
          Katalog – vom geführten Durchlauf bis zur Konstellation mit mehreren Taten.
        </p>
      </div>

      <div class="cases__levels">
        @for (level of levels; track level) {
          <article class="level">
            <header class="level__head">
              <span class="level__badge">Niveau {{ level }}</span>
              <h3>{{ info(level).label.replace('Niveau ' + level + ' – ', '') }}</h3>
              <p>{{ info(level).description }}</p>
            </header>
            <ul class="level__list">
              @for (entry of cases(level); track entry.id) {
                <li>
                  <div class="case">
                    <span class="case__title">{{ entry.title }}</span>
                    <span class="case__goal">{{ entry.learningGoal }}</span>
                    <span class="case__meta">
                      {{ entry.delictIds.length === 1 ? 'Eine Tat' : entry.delictIds.length + ' Taten' }}
                    </span>
                    <button mat-stroked-button type="button" (click)="service.startCase(entry.id)">
                      <mat-icon aria-hidden="true">play_arrow</mat-icon>
                      Fall starten
                    </button>
                  </div>
                </li>
              }
            </ul>
          </article>
        }
      </div>
    </section>
  `,
  styles: [
    `
      .cases {
        background: var(--delikt-paper);
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--ft-radius-xl);
        padding: clamp(1rem, 2.4vw, 1.6rem);
        display: grid;
        gap: 1rem;
      }
      .cases__head h2 {
        margin: 0 0 0.3rem;
        font-size: clamp(1.3rem, 2.6vw, 1.6rem);
        color: var(--delikt-heading);
      }
      .cases__head p {
        margin: 0;
        max-width: 62ch;
        color: var(--ft-muted);
        line-height: 1.55;
      }
      .cases__levels {
        display: grid;
        gap: 0.9rem;
        grid-template-columns: minmax(0, 1fr);
        align-items: stretch;
      }
      @media (min-width: 940px) {
        .cases__levels {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      .level {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        padding: 0.9rem 1rem;
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--ft-radius-lg);
        background: var(--ft-surface);
      }
      .level__badge {
        display: inline-block;
        padding: 0.1rem 0.5rem;
        border-radius: 999px;
        background: var(--delikt-ice);
        color: var(--delikt-steel);
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }
      .level__head h3 {
        margin: 0.35rem 0 0.25rem;
        font-size: 1rem;
        color: var(--delikt-heading);
      }
      .level__head p {
        margin: 0;
        font-size: 0.82rem;
        line-height: 1.5;
        color: var(--ft-muted);
      }
      .level__list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.6rem;
      }
      .case {
        display: grid;
        gap: 0.35rem;
        padding: 0.7rem 0.8rem;
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--delikt-radius);
        background: var(--delikt-paper);
      }
      .case__title {
        font-weight: 700;
        color: var(--delikt-heading);
      }
      .case__goal {
        font-size: 0.8rem;
        line-height: 1.45;
        color: var(--ft-muted);
      }
      .case__meta {
        font-size: 0.72rem;
        font-weight: 600;
        color: var(--delikt-steel);
      }
      .case button {
        justify-self: start;
        margin-top: 0.2rem;
      }
      .case button mat-icon {
        margin-right: 0.2rem;
      }
    `,
  ],
})
export class DelictCaseListComponent {
  readonly service = inject(DelictStructureService);
  readonly levels: CaseLevel[] = [1, 2, 3];

  info(level: CaseLevel) {
    return CASE_LEVELS[level];
  }

  cases(level: CaseLevel) {
    return casesByLevel(level);
  }
}
