import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CASE_LEVELS } from '../../core/data/delict-cases.data';
import { getDelict } from '../../core/data/delict-structure.data';
import { headlineFor } from '../../core/rules/delict-structure-engine';
import { DelictStructureService } from '../../core/services/delict-structure.service';

/**
 * Falllösung auf der Ergebnisseite: erwartetes Delikt, Begründung, Auflösung der
 * Tatsachen und – bei mehreren Taten – die Fallakte.
 *
 * Die Falllösung erscheint erst mit dem Ergebnis. Während der Bearbeitung bleibt
 * verborgen, welche Tatsachen entscheidend sind und welches Delikt der Fall
 * erwartet.
 */
@Component({
  selector: 'app-delict-case-solution',
  imports: [MatButtonModule, MatIconModule],
  template: `
    @if (definition(); as entry) {
      <section class="solution" aria-labelledby="case-solution-title">
        <header class="solution__head">
          <span class="solution__level">{{ info().label }}</span>
          <h3 id="case-solution-title">Falllösung: {{ entry.title }}</h3>
          <p class="solution__goal">{{ entry.learningGoal }}</p>
        </header>

        <div class="solution__delicts">
          <p>
            <strong>Erwartet:</strong>
            {{ expectedLabels() }}
          </p>
          @if (!service.caseDelictMatches()) {
            <p class="solution__hint">
              Sie haben {{ checkedLabel() }} geprüft. Der Fall ist auf {{ expectedLabels() }} angelegt.
              Ihre Prüfung bleibt vollständig; vergleichen Sie die Begründung.
            </p>
          }
        </div>

        @if (solution(); as entrySolution) {
          <div class="solution__block">
            <h4>Begründung</h4>
            <p>{{ entrySolution.reasoning }}</p>
          </div>
        }

        <div class="solution__block">
          <h4>Entscheidende Tatsachen</h4>
          <ul class="solution__facts">
            @for (fact of entry.facts; track fact.id) {
              <li [class.solution__fact--off]="!fact.relevant">
                <mat-icon aria-hidden="true">{{ fact.relevant ? 'check_circle' : 'remove_circle_outline' }}</mat-icon>
                <span>
                  {{ fact.text }}
                  @if (fact.note) {
                    <em class="solution__note">{{ fact.note }}</em>
                  }
                </span>
              </li>
            }
          </ul>
        </div>

        <div class="solution__block">
          <h4>Typische Fehler</h4>
          <ul class="solution__mistakes">
            @for (mistake of entry.typicalMistakes; track mistake) {
              <li>{{ mistake }}</li>
            }
          </ul>
        </div>

        @if (entry.delictIds.length > 1) {
          <div class="solution__block">
            <h4>Fallakte</h4>
            <ul class="solution__file">
              @for (row of caseFile(); track row.delictId) {
                <li>
                  <span class="solution__file-delict">{{ row.label }}</span>
                  <span class="solution__file-outcome">{{ row.headline }}</span>
                </li>
              }
            </ul>
            @if (openDelicts().length > 0) {
              <p class="solution__open">
                Noch nicht geprüft: {{ openLabels() }}
              </p>
              <button mat-stroked-button type="button" (click)="service.nextCaseDelict()">
                <mat-icon aria-hidden="true">arrow_forward</mat-icon>
                Nächste Tat prüfen
              </button>
            } @else {
              <p class="solution__open">Alle Taten des Falls sind geprüft.</p>
            }
          </div>
        }
      </section>
    }
  `,
  styles: [
    `
      .solution {
        display: grid;
        gap: 0.9rem;
        padding: 1rem;
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--delikt-radius);
        background: var(--delikt-ice);
      }
      .solution__level {
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: var(--delikt-steel);
      }
      .solution__head h3 {
        margin: 0.2rem 0 0.3rem;
        font-size: 1rem;
        color: var(--delikt-heading);
      }
      .solution__goal {
        margin: 0;
        font-size: 0.82rem;
        line-height: 1.5;
        color: var(--ft-muted);
      }
      .solution__delicts p {
        margin: 0 0 0.25rem;
        font-size: 0.84rem;
        line-height: 1.5;
      }
      .solution__hint {
        color: var(--delikt-heading);
      }
      .solution__block h4 {
        margin: 0 0 0.3rem;
        font-size: 0.84rem;
        color: var(--delikt-steel);
      }
      .solution__block p {
        margin: 0;
        font-size: 0.84rem;
        line-height: 1.55;
        color: var(--ft-text);
      }
      .solution__facts,
      .solution__mistakes,
      .solution__file {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.3rem;
      }
      .solution__facts li {
        display: flex;
        gap: 0.35rem;
        font-size: 0.82rem;
        line-height: 1.45;
      }
      .solution__facts mat-icon {
        flex: 0 0 auto;
        font-size: 1rem;
        width: 1rem;
        height: 1rem;
        color: var(--delikt-ok-text);
        margin-top: 0.1rem;
      }
      .solution__fact--off mat-icon {
        color: var(--ft-muted);
      }
      .solution__note {
        display: block;
        font-size: 0.76rem;
        color: var(--ft-muted);
        font-style: normal;
      }
      .solution__mistakes {
        padding-left: 1.1rem;
        list-style: disc;
        font-size: 0.82rem;
        line-height: 1.5;
        color: var(--ft-text);
      }
      .solution__file li {
        display: flex;
        flex-wrap: wrap;
        gap: 0.3rem;
        font-size: 0.82rem;
      }
      .solution__file-delict {
        font-weight: 700;
        color: var(--delikt-heading);
      }
      .solution__open {
        margin: 0.4rem 0 0.2rem;
        font-size: 0.8rem;
        color: var(--ft-muted);
      }
      .solution__block button mat-icon {
        margin-right: 0.15rem;
      }
    `,
  ],
})
export class DelictCaseSolutionComponent {
  readonly service = inject(DelictStructureService);
  readonly definition = this.service.caseDefinition;
  readonly solution = this.service.caseSolution;
  readonly info = computed(() => CASE_LEVELS[this.definition()?.level ?? 1]);

  readonly expectedLabels = computed(() =>
    (this.definition()?.delictIds ?? []).map((id) => this.label(id)).join(' und '),
  );

  readonly checkedLabel = computed(() => this.label(this.service.delictId()));

  readonly caseFile = computed(() =>
    this.service.caseOutcomes().flatMap((entry) => {
      const delict = getDelict(entry.delictId);
      if (!delict) return [];
      return [
        {
          delictId: entry.delictId,
          label: `${delict.paragraph} – ${delict.label}`,
          headline: headlineFor(entry.outcome, delict),
        },
      ];
    }),
  );

  readonly openDelicts = computed(() =>
    this.service.caseOpenDelicts().filter((id) => !!getDelict(id)),
  );

  readonly openLabels = computed(() => this.openDelicts().map((id) => this.label(id)).join(', '));

  private label(delictId: string | null): string {
    const delict = getDelict(delictId);
    return delict ? `${delict.paragraph} – ${delict.label}` : 'kein Delikt gewählt';
  }
}
