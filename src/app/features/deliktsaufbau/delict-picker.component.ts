import { Component, computed, inject } from '@angular/core';
import { DelictDefinition } from '../../core/models';
import { DelictStructureService } from '../../core/services/delict-structure.service';

/**
 * Deliktauswahl der Lernseite „Deliktsaufbau“.
 *
 * Die Auswahl ist datengetrieben: Sie zeigt alle Delikte aus
 * `delict-structure.data.ts`, gruppiert nach Themengebiet des
 * DIHK-Rahmenstoffplans, und kennzeichnet Regelbeispiele und Qualifikationen.
 */
@Component({
  selector: 'app-delict-picker',
  template: `
    <section class="picker" aria-labelledby="picker-title">
      <div class="picker__head">
        <h2 id="picker-title">Delikt auswählen</h2>
        <p>
          Der Katalog ist auf den DIHK-Rahmenstoffplan für die Sachkundeprüfung im Bewachungsgewerbe
          begrenzt. Regelbeispiele und Qualifikationen sind gesondert gekennzeichnet.
        </p>
      </div>

      @for (group of delictGroups(); track group.topic) {
        <section class="topic" [attr.aria-labelledby]="'topic-' + $index">
          <h3 [id]="'topic-' + $index">{{ group.topic }}</h3>
          <div class="delicts">
            @for (delict of group.delicts; track delict.id) {
              <button type="button" class="delict" (click)="service.selectDelict(delict.id)">
                <span class="delict__para">{{ delict.paragraph }}</span>
                <span class="delict__label">{{ delict.label }}</span>
                <span
                  class="delict__kind"
                  [class.delict__kind--regel]="delict.kind === 'REGELBEISPIEL'"
                  >{{ delict.kindLabel }}</span
                >
              </button>
            }
          </div>
        </section>
      }
    </section>
  `,
  styles: [
    `
      .picker {
        background: var(--delikt-paper);
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--ft-radius-xl);
        padding: clamp(1rem, 2.4vw, 1.6rem);
        display: grid;
        gap: 1.1rem;
      }
      .picker__head h2 {
        margin: 0 0 0.3rem;
        font-size: clamp(1.3rem, 2.6vw, 1.6rem);
        color: var(--delikt-heading);
      }
      .picker__head p {
        margin: 0;
        max-width: 760px;
        color: var(--ft-muted);
        line-height: 1.6;
      }
      .topic {
        display: grid;
        gap: 0.5rem;
      }
      .topic h3 {
        margin: 0;
        font-size: 0.82rem;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--delikt-steel);
      }
      .delicts {
        display: grid;
        gap: 0.5rem;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      }
      .delict {
        display: grid;
        gap: 0.12rem;
        text-align: left;
        padding: 0.7rem 0.85rem;
        border-radius: var(--ft-radius);
        border: 1px solid var(--delikt-ice-border);
        background: var(--delikt-ice);
        color: var(--ft-text);
        font: inherit;
        cursor: pointer;
        transition:
          border-color var(--ft-motion-fast),
          background var(--ft-motion-fast);
      }
      .delict:hover {
        border-color: var(--delikt-heading);
        background: var(--delikt-paper);
      }
      .delict:focus-visible {
        outline: 2px solid var(--delikt-heading);
        outline-offset: 2px;
      }
      .delict__para {
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--delikt-steel);
      }
      .delict__label {
        font-weight: 600;
        line-height: 1.35;
      }
      .delict__kind {
        font-size: 0.72rem;
        font-weight: 600;
        color: var(--ft-muted);
      }
      .delict__kind--regel {
        color: var(--delikt-amber);
      }
    `,
  ],
})
export class DelictPickerComponent {
  readonly service = inject(DelictStructureService);

  readonly delictGroups = computed(() => {
    const groups = new Map<string, DelictDefinition[]>();
    for (const delict of this.service.delicts) {
      const list = groups.get(delict.topic) ?? [];
      list.push(delict);
      groups.set(delict.topic, list);
    }
    return [...groups.entries()].map(([topic, delicts]) => ({ topic, delicts }));
  });
}
