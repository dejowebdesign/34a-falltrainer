import { Component, input } from '@angular/core';
import { CheckAnswer } from '../../core/models';
import { ProtocolStage } from '../../core/services/delict-structure.service';

/**
 * Protokoll der eigenen Angaben auf der Ergebnisseite: je Stufe die
 * beantworteten Merkmale mit Antwort und Norm. Reine Darstellung, die Inhalte
 * liefert `DelictStructureService.protocol`.
 */
@Component({
  selector: 'app-delict-protocol',
  template: `
    <details class="protocol">
      <summary>Ihre Angaben im Überblick</summary>
      @for (stage of stages(); track stage.stage) {
        <h4>{{ stage.stage }}</h4>
        <ul>
          @for (entry of stage.entries; track entry.label) {
            <li>
              <span class="protocol__label">{{ entry.label }}</span>
              <span class="protocol__norm">{{ entry.norm }}</span>
              <span [class]="'protocol__answer protocol__answer--' + tone(entry.answer)">
                {{ label(entry.answer) }}
              </span>
            </li>
          }
        </ul>
      }
    </details>
  `,
  styles: [
    `
      .protocol summary {
        cursor: pointer;
        font-size: 0.95rem;
        font-weight: 700;
        color: var(--delikt-heading);
      }
      .protocol h4 {
        margin: 0.7rem 0 0.3rem;
        font-size: 0.85rem;
        color: var(--delikt-steel);
      }
      .protocol ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.25rem;
      }
      .protocol li {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0.35rem;
        padding: 0.3rem 0;
        border-bottom: 1px solid var(--delikt-ice-border);
        font-size: 0.84rem;
      }
      .protocol li:last-child {
        border-bottom: none;
      }
      .protocol__label {
        flex: 1 1 12rem;
        color: var(--ft-text);
      }
      .protocol__norm {
        font-size: 0.76rem;
        color: var(--ft-muted);
      }
      .protocol__answer {
        font-weight: 700;
        white-space: nowrap;
      }
      .protocol__answer--ja {
        color: var(--delikt-ok-text);
      }
      .protocol__answer--nein {
        color: var(--delikt-danger-text);
      }
      .protocol__answer--offen {
        color: var(--delikt-amber);
      }
    `,
  ],
})
export class DelictProtocolComponent {
  readonly stages = input.required<ProtocolStage[]>();

  label(answer: CheckAnswer): string {
    switch (answer) {
      case 'JA':
        return 'Ja';
      case 'NEIN':
        return 'Nein';
      default:
        return 'Nicht bekannt';
    }
  }

  tone(answer: CheckAnswer): 'ja' | 'nein' | 'offen' {
    if (answer === 'JA') return 'ja';
    if (answer === 'NEIN') return 'nein';
    return 'offen';
  }
}
