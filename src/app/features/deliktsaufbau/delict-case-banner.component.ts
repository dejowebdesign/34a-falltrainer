import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CASE_LEVELS } from '../../core/data/delict-cases.data';
import { DelictStructureService } from '../../core/services/delict-structure.service';

/**
 * Fallkopf über der Arbeitsfläche: Niveau, Lernziel und Sachverhalt.
 *
 * Der Sachverhalt bleibt während aller drei Stufen aufrufbar. Welche Tatsachen
 * entscheidend sind, verrät der Kopf nicht – das gehört zur Aufgabe und steht
 * erst in der Falllösung.
 */
@Component({
  selector: 'app-delict-case-banner',
  imports: [MatButtonModule, MatIconModule, RouterLink],
  template: `
    @if (definition(); as entry) {
      <section class="case" aria-labelledby="case-title">
        <div class="case__head">
          <span class="case__level">Niveau {{ entry.level }} · {{ info().short }}</span>
          <h2 id="case-title">{{ entry.title }}</h2>
        </div>

        <p class="case__goal"><strong>Lernziel:</strong> {{ entry.learningGoal }}</p>

        <details class="case__text" open>
          <summary>Sachverhalt anzeigen</summary>
          <p class="case__situation">{{ entry.situation }}</p>
          <ul class="case__facts">
            @for (fact of entry.facts; track fact.id) {
              <li>{{ fact.text }}</li>
            }
          </ul>
        </details>

        @if (hint(); as text) {
          <p class="case__hint">{{ text }}</p>
        }

        <div class="case__actions">
          <button mat-stroked-button type="button" (click)="service.leaveCase()">
            <mat-icon aria-hidden="true">close</mat-icon>
            Fall verlassen
          </button>
          @if (entry.scenarioId) {
            <a mat-button [routerLink]="['/scenarios', entry.scenarioId]">
              <mat-icon aria-hidden="true">menu_book</mat-icon>
              Ausführlicher Fall
            </a>
          }
        </div>
      </section>
    }
  `,
  styles: [
    `
      .case {
        display: grid;
        gap: 0.6rem;
        padding: clamp(0.8rem, 2vw, 1.1rem);
        border: 1px solid var(--delikt-ice-border);
        border-left: 4px solid var(--delikt-steel);
        border-radius: var(--ft-radius-lg);
        background: var(--delikt-ice);
      }
      .case__level {
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: var(--delikt-steel);
      }
      .case__head h2 {
        margin: 0.15rem 0 0;
        font-size: clamp(1.05rem, 2.2vw, 1.25rem);
        color: var(--delikt-heading);
      }
      .case__goal {
        margin: 0;
        font-size: 0.85rem;
        line-height: 1.5;
        color: var(--ft-text);
      }
      .case__text summary {
        cursor: pointer;
        font-size: 0.85rem;
        font-weight: 700;
        color: var(--delikt-heading);
      }
      .case__situation {
        margin: 0.5rem 0 0;
        font-size: 0.86rem;
        line-height: 1.55;
        color: var(--ft-text);
      }
      .case__facts {
        margin: 0.5rem 0 0;
        padding-left: 1.1rem;
        display: grid;
        gap: 0.2rem;
        font-size: 0.82rem;
        line-height: 1.45;
        color: var(--ft-muted);
      }
      .case__hint {
        margin: 0;
        padding: 0.45rem 0.6rem;
        border-radius: var(--delikt-radius);
        background: var(--delikt-paper);
        font-size: 0.82rem;
        line-height: 1.45;
        color: var(--delikt-heading);
      }
      .case__actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
      }
      .case__actions mat-icon {
        margin-right: 0.15rem;
      }
    `,
  ],
})
export class DelictCaseBannerComponent {
  readonly service = inject(DelictStructureService);
  readonly definition = this.service.caseDefinition;
  readonly info = computed(() => CASE_LEVELS[this.definition()?.level ?? 1]);

  readonly hint = computed(() => {
    const entry = this.definition();
    if (!entry) return null;
    if (entry.givenDelict) {
      const delict = this.service.delict();
      return delict
        ? `Straftatbestand vorgegeben: ${delict.paragraph} – ${delict.label}.`
        : 'Der Straftatbestand ist vorgegeben.';
    }
    if (this.service.stage() === 'AUSWAHL') {
      return entry.delictIds.length > 1
        ? `Dieser Fall enthält ${entry.delictIds.length} Taten. Wählen Sie den Straftatbestand, den Sie zuerst prüfen wollen.`
        : 'Wählen Sie den Straftatbestand, der den Sachverhalt erfasst.';
    }
    const checked = this.service.caseOutcomes().length;
    if (checked > 0 && entry.delictIds.length > 1) {
      return `Bereits geprüft: ${checked} von ${entry.delictIds.length} Taten. Die Fallakte steht in der Falllösung.`;
    }
    return null;
  });
}
