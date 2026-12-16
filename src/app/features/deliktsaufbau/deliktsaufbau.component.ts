import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AssessmentOutcome, CheckStatus } from '../../core/models';
import { DelictStructureService } from '../../core/services/delict-structure.service';
import { DelictPickerComponent } from './delict-picker.component';
import { DelictGlossaryComponent } from './delict-glossary.component';
import { DelictProtocolComponent } from './delict-protocol.component';
import { DelictCaseListComponent } from './delict-case-list.component';
import { DelictCaseBannerComponent } from './delict-case-banner.component';
import { DelictCaseSolutionComponent } from './delict-case-solution.component';
import { DelictStageTatbestandComponent } from './delict-stage-tatbestand.component';
import { DelictStageRechtswidrigkeitComponent } from './delict-stage-rechtswidrigkeit.component';
import { DelictStageSchuldComponent } from './delict-stage-schuld.component';

interface ResultRow {
  label: string;
  value: string;
  tone: 'ok' | 'no' | 'open' | 'neutral';
}

/**
 * Lernseite „Deliktsaufbau“.
 *
 * Der Lernende wählt ein Delikt aus dem §34a-Prüfungsstoff und prüft es in den
 * drei Stufen Tatbestand, Rechtswidrigkeit und Schuld. Die Seite ist eine
 * Lernhilfe und trifft keine verbindliche rechtliche Einzelfallentscheidung.
 */
@Component({
  selector: 'app-deliktsaufbau',
  imports: [
    MatButtonModule,
    MatIconModule,
    DelictPickerComponent,
    DelictStageTatbestandComponent,
    DelictStageRechtswidrigkeitComponent,
    DelictStageSchuldComponent,
    DelictGlossaryComponent,
    DelictProtocolComponent,
    DelictCaseListComponent,
    DelictCaseBannerComponent,
    DelictCaseSolutionComponent,
  ],
  template: `
    <div class="ft-container ft-page delikt-page">
      <header class="hero" [class.hero--compact]="!!service.delict()">
        <span class="hero__eyebrow">Deliktsaufbau</span>
        <h1>Strafbarkeit prüfen in drei Stufen</h1>
        @if (!service.delict()) {
          <p class="hero__intro">
            Wählen Sie einen Straftatbestand aus dem Prüfungsstoff der Sachkundeprüfung nach § 34a
            GewO und prüfen Sie ihn Schritt für Schritt: Tatbestand, Rechtswidrigkeit und Schuld.
          </p>
        }

        <ol class="stepper" aria-label="Prüfungsstufen">
          <li [class.stepper__item--active]="service.stage() === 'TATBESTAND'">
            <button
              type="button"
              [disabled]="!service.delict()"
              [attr.aria-current]="service.stage() === 'TATBESTAND' ? 'step' : null"
              (click)="service.goToStage('TATBESTAND')"
            >
              <span class="stepper__num">I</span>
              <span class="stepper__label">Tatbestand</span>
            </button>
          </li>
          <li class="stepper__arrow" aria-hidden="true">→</li>
          <li [class.stepper__item--active]="service.stage() === 'RECHTFERTIGUNG'">
            <button
              type="button"
              [disabled]="!service.canOpenJustification()"
              [attr.aria-current]="service.stage() === 'RECHTFERTIGUNG' ? 'step' : null"
              (click)="service.goToStage('RECHTFERTIGUNG')"
            >
              <span class="stepper__num">II</span>
              <span class="stepper__label">Rechtswidrigkeit</span>
            </button>
          </li>
          <li class="stepper__arrow" aria-hidden="true">→</li>
          <li [class.stepper__item--active]="service.stage() === 'SCHULD'">
            <button
              type="button"
              [disabled]="!service.canOpenSchuld()"
              [attr.aria-current]="service.stage() === 'SCHULD' ? 'step' : null"
              (click)="service.goToStage('SCHULD')"
            >
              <span class="stepper__num">III</span>
              <span class="stepper__label">Schuld</span>
            </button>
          </li>
        </ol>

        <div class="progress">
          <div
            class="progress__bar"
            role="progressbar"
            [attr.aria-valuenow]="service.progress()"
            aria-valuemin="0"
            aria-valuemax="100"
            [attr.aria-label]="progressLabel()"
          >
            <span [style.width.%]="service.progress()"></span>
          </div>
          <span class="progress__label">{{ progressLabel() }}</span>
        </div>
      </header>

      @if (service.caseDefinition()) {
        <app-delict-case-banner />
      }

      @if (!service.delict()) {
        @if (!service.caseDefinition()) {
          <app-delict-case-list />
        }
        <app-delict-picker />
      } @else {
        <div class="workbench">
          <div class="workbench__bar">
            <div class="workbench__delict">
              <span class="chip">{{ service.delict()!.paragraph }}</span>
              <strong>{{ service.delict()!.label }}</strong>
              <span class="workbench__kind">{{ service.delict()!.kindLabel }}</span>
            </div>
            <div class="workbench__actions">
              <button mat-stroked-button type="button" (click)="service.changeDelict()">
                <mat-icon aria-hidden="true">swap_horiz</mat-icon>
                Delikt wechseln
              </button>
              <button mat-stroked-button type="button" (click)="service.restart()">
                <mat-icon aria-hidden="true">restart_alt</mat-icon>
                Neu starten
              </button>
            </div>
          </div>

          <app-delict-glossary />

          @switch (service.stage()) {
            @case ('TATBESTAND') {
              <app-delict-stage-tatbestand />
            }
            @case ('RECHTFERTIGUNG') {
              <app-delict-stage-rechtswidrigkeit />
            }
            @case ('SCHULD') {
              <app-delict-stage-schuld />
            }
            @case ('ERGEBNIS') {
              @if (service.assessment(); as assessment) {
                <section class="result" aria-labelledby="result-title">
                  <header class="result__head" [class]="'result__head result__head--' + toneFor(assessment.outcome)">
                    <span class="result__eyebrow">Gesamtauswertung</span>
                    <h2 id="result-title">{{ assessment.headline }}</h2>
                    <p>
                      {{ assessment.base ? 'Geprüfter Eintrag' : 'Ermitteltes Delikt' }}:
                      <strong>{{ assessment.delict.label }}</strong>
                      ({{ assessment.delict.paragraph }})
                    </p>
                  </header>

                  <table class="result__table">
                    <caption class="sr-only">
                      Prüfungsergebnis je Stufe
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Prüfungsstufe</th>
                        <th scope="col">Ergebnis</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (row of resultRows(); track row.label) {
                        <tr>
                          <th scope="row">{{ row.label }}</th>
                          <td [class]="'cell cell--' + row.tone">{{ row.value }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>

                  <div class="result__block">
                    <h3>Begründung</h3>
                    @for (reason of assessment.reasons; track reason) {
                      <p>{{ reason }}</p>
                    }
                    @if (assessment.candidates.length > 0) {
                      <p>
                        Ebenfalls erfüllt:
                        @for (candidate of assessment.candidates; track candidate.delict.id) {
                          <span class="chip chip--soft"
                            >{{ candidate.delict.paragraph }} {{ candidate.delict.label }}</span
                          >
                        }
                      </p>
                    }
                  </div>

                  @if (service.protocol().length > 0) {
                    <div class="result__block">
                      <app-delict-protocol [stages]="service.protocol()" />
                    </div>
                  }

                  @if (assessment.notes.length > 0) {
                    <div class="result__block result__block--notes">
                      <h3>Hinweise</h3>
                      @for (note of assessment.notes; track note) {
                        <p>{{ note }}</p>
                      }
                    </div>
                  }

                  @if (service.caseDefinition()) {
                    <app-delict-case-solution />
                  }

                  <p class="disclaimer">
                    Diese Prüfung ist eine Lernhilfe für die Sachkundeprüfung nach § 34a GewO. Sie
                    trifft keine verbindliche rechtliche Einzelfallentscheidung; maßgeblich sind der
                    tatsächliche Sachverhalt und die geltende Gesetzesfassung.
                  </p>

                  <div class="actions">
                    <button mat-stroked-button type="button" (click)="service.back()">
                      <mat-icon aria-hidden="true">arrow_back</mat-icon>
                      Zurück zur letzten Stufe
                    </button>
                    <button mat-stroked-button type="button" (click)="service.restart()">
                      <mat-icon aria-hidden="true">restart_alt</mat-icon>
                      Prüfung neu starten
                    </button>
                    <button mat-flat-button color="primary" type="button" (click)="service.changeDelict()">
                      <mat-icon aria-hidden="true">library_books</mat-icon>
                      Anderes Delikt prüfen
                    </button>
                  </div>
                </section>
              }
            }
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      .delikt-page {
        --delikt-radius: 16px;
      }
      .hero {
        background: linear-gradient(150deg, var(--delikt-navy-deep), var(--delikt-navy));
        color: var(--delikt-navy-text);
        border-radius: var(--ft-radius-xl);
        padding: clamp(1.1rem, 3vw, 1.9rem);
        display: grid;
        gap: 0.9rem;
      }
      .hero__eyebrow {
        font-size: 0.76rem;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--delikt-navy-text) 72%, transparent);
      }
      .hero h1 {
        margin: 0;
        font-size: clamp(1.6rem, 3.6vw, 2.2rem);
        line-height: 1.15;
      }
      .hero__intro {
        margin: 0;
        max-width: 720px;
        line-height: 1.6;
        color: color-mix(in srgb, var(--delikt-navy-text) 82%, transparent);
      }
      /*
       * Im laufenden Durchlauf trägt die Kopfzeile nur Stepper und Fortschritt;
       * die Einleitung steht auf der Auswahlseite.
       */
      .hero--compact {
        padding-block: clamp(0.8rem, 2vw, 1.1rem);
        gap: 0.6rem;
      }
      .hero--compact h1 {
        font-size: clamp(1.25rem, 2.4vw, 1.5rem);
      }
      .stepper {
        list-style: none;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.4rem;
        margin: 0;
        padding: 0;
      }
      .stepper li {
        display: flex;
        align-items: center;
      }
      .stepper button {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.42rem 0.75rem;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--delikt-navy-text) 26%, transparent);
        background: color-mix(in srgb, var(--delikt-navy-text) 10%, transparent);
        color: var(--delikt-navy-text);
        font: inherit;
        font-size: 0.84rem;
        font-weight: 600;
        cursor: pointer;
        transition:
          background var(--ft-motion-fast),
          border-color var(--ft-motion-fast),
          color var(--ft-motion-fast);
      }
      .stepper button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .stepper button:focus-visible {
        outline: 2px solid var(--delikt-navy-text);
        outline-offset: 2px;
      }
      .stepper__item--active button {
        background: var(--delikt-navy-text);
        color: var(--delikt-navy-deep);
        border-color: var(--delikt-navy-text);
      }
      .stepper__num {
        display: inline-grid;
        place-items: center;
        width: 1.35rem;
        height: 1.35rem;
        border-radius: 50%;
        background: color-mix(in srgb, var(--delikt-navy-text) 22%, transparent);
        font-size: 0.72rem;
      }
      .stepper__item--active .stepper__num {
        background: var(--delikt-navy-deep);
        color: var(--delikt-navy-text);
      }
      .stepper__arrow {
        color: color-mix(in srgb, var(--delikt-navy-text) 60%, transparent);
        padding-inline: 0.1rem;
      }
      .progress {
        display: flex;
        align-items: center;
        gap: 0.7rem;
      }
      .progress__bar {
        flex: 1 1 auto;
        height: 0.45rem;
        border-radius: 999px;
        background: color-mix(in srgb, var(--delikt-navy-text) 22%, transparent);
        overflow: hidden;
      }
      .progress__bar span {
        display: block;
        height: 100%;
        background: var(--ft-ok);
        transition: width var(--ft-motion);
      }
      .progress__label {
        font-size: 0.78rem;
        font-weight: 600;
        white-space: nowrap;
        color: color-mix(in srgb, var(--delikt-navy-text) 85%, transparent);
      }

      .workbench {
        background: var(--delikt-paper);
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--ft-radius-xl);
        padding: clamp(1rem, 2.4vw, 1.6rem);
        display: grid;
        gap: 1.1rem;
      }
      .workbench__bar {
        display: flex;
        flex-wrap: wrap;
        gap: 0.7rem;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 0.7rem;
        border-bottom: 1px solid var(--delikt-ice-border);
      }
      .workbench__delict {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
      }
      .workbench__delict strong {
        color: var(--delikt-heading);
      }
      .workbench__kind {
        font-size: 0.76rem;
        color: var(--ft-muted);
      }
      .workbench__actions {
        display: flex;
        gap: 0.4rem;
        flex-wrap: wrap;
      }
      .chip {
        display: inline-block;
        padding: 0.15rem 0.55rem;
        border-radius: 999px;
        background: var(--delikt-navy);
        color: var(--delikt-navy-text);
        font-size: 0.74rem;
        font-weight: 700;
      }
      .chip--soft {
        margin-left: 0.25rem;
        background: var(--delikt-ice);
        color: var(--delikt-heading);
        border: 1px solid var(--delikt-ice-border);
      }

      .result {
        display: grid;
        gap: 1rem;
      }
      .result__head {
        border-radius: var(--delikt-radius);
        padding: 1rem 1.1rem;
        border: 1px solid var(--delikt-ice-border);
        background: var(--delikt-ice);
      }
      .result__head h2 {
        margin: 0.2rem 0 0.4rem;
        font-size: clamp(1.25rem, 2.8vw, 1.6rem);
        line-height: 1.25;
      }
      .result__head p {
        margin: 0;
        color: var(--ft-muted);
      }
      .result__head--ok {
        background: var(--delikt-ok-surface);
        border-color: var(--delikt-ok-border);
      }
      .result__head--ok h2 {
        color: var(--delikt-ok-text);
      }
      .result__head--no {
        background: var(--delikt-danger-surface);
        border-color: var(--delikt-danger-border);
      }
      .result__head--no h2 {
        color: var(--delikt-danger-text);
      }
      .result__head--open {
        background: var(--delikt-amber-surface);
        border-color: var(--delikt-amber-border);
      }
      .result__head--open h2 {
        color: var(--delikt-amber);
      }
      .result__eyebrow {
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--delikt-steel);
      }
      .result__table {
        width: 100%;
        border-collapse: collapse;
        font-size: 0.9rem;
      }
      .result__table th,
      .result__table td {
        text-align: left;
        padding: 0.55rem 0.6rem;
        border-bottom: 1px solid var(--delikt-ice-border);
        vertical-align: top;
      }
      .result__table thead th {
        font-size: 0.74rem;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--delikt-steel);
      }
      .result__table tbody th {
        font-weight: 600;
        color: var(--ft-text);
      }
      .cell--ok {
        color: var(--delikt-ok-text);
        font-weight: 600;
      }
      .cell--no {
        color: var(--delikt-danger-text);
        font-weight: 600;
      }
      .cell--open {
        color: var(--delikt-amber);
        font-weight: 600;
      }
      .cell--neutral {
        color: var(--ft-muted);
      }
      .result__block h3 {
        margin: 0 0 0.35rem;
        font-size: 0.95rem;
        color: var(--delikt-heading);
      }
      .result__block p {
        margin: 0 0 0.4rem;
        line-height: 1.55;
      }
      .result__block--notes {
        background: var(--delikt-ice);
        border: 1px solid var(--delikt-ice-border);
        border-radius: var(--delikt-radius);
        padding: 0.8rem 0.9rem;
      }
      .disclaimer {
        margin: 0;
        font-size: 0.78rem;
        line-height: 1.5;
        color: var(--ft-muted);
        border-top: 1px solid var(--delikt-ice-border);
        padding-top: 0.7rem;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        justify-content: flex-end;
      }
      @media (max-width: 560px) {
        .stepper {
          gap: 0.3rem;
          flex-wrap: nowrap;
        }
        .stepper li {
          flex: 1 1 0;
          min-width: 0;
        }
        .stepper li.stepper__arrow {
          display: none;
        }
        .stepper button {
          width: 100%;
          justify-content: center;
          padding: 0.42rem 0.25rem;
          font-size: 0.72rem;
        }
        .stepper__num {
          display: none;
        }
        .stepper__label {
          line-height: 1.15;
          text-align: center;
          overflow-wrap: anywhere;
        }
        .workbench__actions {
          width: 100%;
        }
        .workbench__actions button {
          flex: 1 1 0;
          min-width: 0;
          padding-inline: 0.4rem;
          font-size: 0.78rem;
        }
        .workbench__actions button mat-icon {
          display: none;
        }
        .actions {
          justify-content: stretch;
        }
        .actions button {
          flex: 1 1 100%;
        }
      }
    `,
  ],
})
export class DeliktsaufbauComponent {
  readonly service = inject(DelictStructureService);


  readonly progressLabel = computed(() => {
    const stageLabel = (() => {
      switch (this.service.stage()) {
        case 'AUSWAHL':
          return 'Delikt auswählen';
        case 'TATBESTAND':
          return 'Stufe 1 von 3';
        case 'RECHTFERTIGUNG':
          return 'Stufe 2 von 3';
        case 'SCHULD':
          return 'Stufe 3 von 3';
        default:
          return 'Auswertung';
      }
    })();
    const progress = this.service.stageProgress();
    if (!this.service.delict() || progress.total === 0) return stageLabel;
    return `${stageLabel} · ${progress.answered} von ${progress.total} Merkmalen beantwortet`;
  });

  readonly resultRows = computed<ResultRow[]>(() => {
    const assessment = this.service.assessment();
    if (!assessment) return [];
    const rows: ResultRow[] = [];
    if (assessment.base) {
      rows.push({
        label: `Grundtatbestand: ${assessment.base.delict.label} (${assessment.base.delict.paragraph})`,
        value: this.statusText(assessment.base.status),
        tone: this.toneForStatus(assessment.base.status),
      });
      const qualification = assessment.qualificationStatus ?? assessment.evaluation.status;
      rows.push({
        label: `Zusatzmerkmal: ${assessment.delict.paragraph}`,
        value: assessment.qualificationBlocked
          ? assessment.base.status === 'OFFEN'
            ? 'Nicht geprüft – Grundtatbestand noch offen'
            : 'Nicht geprüft – Grundtatbestand nicht erfüllt'
          : this.statusText(qualification),
        tone: assessment.qualificationBlocked ? 'neutral' : this.toneForStatus(qualification),
      });
      if (assessment.extension) {
        rows.push({
          label: 'Qualifikationsstufe',
          value: assessment.extension.norm ?? assessment.extension.label,
          tone: 'neutral',
        });
      }
    } else {
      rows.push(
        {
          label: 'Objektiver Tatbestand',
          value: this.statusText(assessment.evaluation.objektiv.status),
          tone: this.toneForStatus(assessment.evaluation.objektiv.status),
        },
        {
          label: 'Subjektiver Tatbestand',
          value: this.statusText(assessment.evaluation.subjektiv.status),
          tone: this.toneForStatus(assessment.evaluation.subjektiv.status),
        },
        {
          label: 'Tatbestand',
          value: this.statusText(assessment.evaluation.status),
          tone: this.toneForStatus(assessment.evaluation.status),
        },
      );
    }

    if (assessment.wrongfulness) {
      rows.push({
        label: assessment.delict.wrongfulness!.label,
        value: this.statusText(assessment.wrongfulness.status),
        tone: this.toneForStatus(assessment.wrongfulness.status),
      });
    }

    if (assessment.justification) {
      rows.push({
        label: `${assessment.justification.ground.label} (${assessment.justification.ground.paragraph})`,
        value: this.statusText(assessment.justification.status),
        tone: this.toneForStatus(assessment.justification.status),
      });
    } else {
      rows.push({
        label: 'Rechtfertigungsgrund',
        value: 'Keiner geprüft',
        tone: 'neutral',
      });
    }

    if (assessment.evaluation.status !== 'ERFUELLT') {
      rows.push({ label: 'Rechtswidrigkeit', value: 'Nicht geprüft', tone: 'neutral' });
      rows.push({ label: 'Schuld', value: 'Nicht geprüft', tone: 'neutral' });
      return rows;
    }

    rows.push(
      assessment.wrongfulness?.status === 'NICHT_ERFUELLT'
        ? { label: 'Rechtswidrigkeit', value: 'Entfällt – nicht rechtswidrig', tone: 'ok' }
        : assessment.justification?.satisfied
          ? { label: 'Rechtswidrigkeit', value: 'Entfällt – gerechtfertigt', tone: 'ok' }
          : { label: 'Rechtswidrigkeit', value: 'Gegeben', tone: 'no' },
    );

    if (!assessment.guiltReached) {
      rows.push({ label: 'Schuld', value: 'Nicht mehr zu prüfen', tone: 'neutral' });
      return rows;
    }

    rows.push({ label: 'Schuldfähigkeit', value: this.capacityText(), tone: this.capacityTone() });
    rows.push({ label: 'Schuld', value: this.guiltText(), tone: this.guiltTone() });
    return rows;
  });

  toneFor(outcome: AssessmentOutcome): 'ok' | 'no' | 'open' {
    switch (outcome) {
      case 'STRAFBAR':
        return 'no';
      case 'KEIN_TATBESTAND':
      case 'NICHT_RECHTSWIDRIG':
      case 'GERECHTFERTIGT':
      case 'SCHULDUNFAEHIG':
      case 'ENTSCHULDIGT':
        return 'ok';
      case 'GRUNDTATBESTAND':
        return 'no';
      default:
        return 'open';
    }
  }

  private statusText(status: CheckStatus): string {
    switch (status) {
      case 'ERFUELLT':
        return 'Erfüllt';
      case 'NICHT_ERFUELLT':
        return 'Nicht erfüllt';
      default:
        return 'Offen';
    }
  }

  private toneForStatus(status: CheckStatus): 'ok' | 'no' | 'open' {
    switch (status) {
      case 'ERFUELLT':
        return 'ok';
      case 'NICHT_ERFUELLT':
        return 'no';
      default:
        return 'open';
    }
  }

  private capacityText(): string {
    const guilt = this.service.assessment()?.guilt;
    if (!guilt) return 'Offen';
    if (guilt.incapable) return 'Schuldunfähig';
    if (guilt.capacity.status === 'OFFEN') return 'Offen';
    if (guilt.diminished) return 'Vermindert (§ 21 StGB)';
    return 'Schuldfähig';
  }

  private capacityTone(): 'ok' | 'no' | 'open' {
    const guilt = this.service.assessment()?.guilt;
    if (!guilt) return 'open';
    if (guilt.incapable) return 'no';
    if (guilt.capacity.status === 'OFFEN') return 'open';
    return 'ok';
  }

  private guiltText(): string {
    const guilt = this.service.assessment()?.guilt;
    if (!guilt) return 'Offen';
    if (guilt.incapable) return 'Keine Schuld (§ 19/§ 20 StGB)';
    if (guilt.capacity.status === 'OFFEN') return 'Offen';
    if (guilt.excuse?.satisfied) return `Entschuldigt (${guilt.excuse.ground.paragraph})`;
    if (guilt.excuse && guilt.excuse.status === 'OFFEN') return 'Offen';
    return 'Schuld liegt vor';
  }

  private guiltTone(): 'ok' | 'no' | 'open' {
    const guilt = this.service.assessment()?.guilt;
    if (!guilt) return 'open';
    if (guilt.incapable || guilt.excuse?.satisfied) return 'ok';
    if (guilt.capacity.status === 'OFFEN' || guilt.excuse?.status === 'OFFEN') return 'open';
    return 'no';
  }
}
