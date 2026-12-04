import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ThematicTaskGroup } from '../../core/models/thematic-task.model';
import { ThematicTaskService } from '../../core/services/thematic-task.service';

interface TextPart {
  text?: string;
  gapIndex?: number;
}

@Component({
  selector: 'app-aufgaben-nach-themengebieten',
  imports: [FormsModule, MatButtonModule, MatIconModule],
  template: `
    <div class="ft-container ft-page thematic-tasks">
      <header class="ft-page-head">
        <span class="ft-eyebrow">Lernbereich</span>
        <h1>Aufgaben nach Themengebieten</h1>
        <p>Wählen Sie ein Sachgebiet und bearbeiten Sie die Aufgaben in Ihrem eigenen Tempo.</p>
      </header>

      @if (!tasks.activeCategory()) {
        <section class="ft-section" aria-labelledby="subjects-title">
          <div class="ft-section-head">
            <h2 id="subjects-title">Sachgebiete</h2>
            <p>Zehn Themengebiete mit Aufgaben, Auswertung und lokal gespeichertem Fortschritt.</p>
          </div>
          <div class="subject-grid">
            @for (category of tasks.categories; track category.id) {
              <button
                class="ft-card ft-card--interactive subject-card"
                type="button"
                (click)="openCategory(category)"
                [attr.aria-label]="
                  category.name + ', ' + category.groups.length + ' Aufgabengruppen'
                "
              >
                <span class="subject-card__icon" aria-hidden="true">
                  <mat-icon>school</mat-icon>
                </span>
                <span class="subject-card__content">
                  <strong>{{ category.name }}</strong>
                  <small>{{ category.groups.length }} Aufgabengruppen</small>
                </span>
                <mat-icon class="subject-card__arrow" aria-hidden="true">arrow_forward</mat-icon>
              </button>
            }
          </div>
        </section>
      } @else if (!selectedGroup()) {
        <nav class="breadcrumbs" aria-label="Brotkrumennavigation">
          <button mat-button type="button" (click)="backToSubjects()">Sachgebiete</button>
          <mat-icon aria-hidden="true">chevron_right</mat-icon>
          <span aria-current="page">{{ tasks.activeCategory()?.name }}</span>
        </nav>
        <section class="ft-section" aria-labelledby="groups-title">
          <div class="ft-section-head">
            <h2 id="groups-title">{{ tasks.activeCategory()?.name }}</h2>
            <p>
              Wählen Sie eine Aufgabengruppe. Ihr Fortschritt und Punktestand gelten nur für dieses
              Sachgebiet.
            </p>
          </div>
          <div class="progress-card ft-card ft-card--glass" aria-label="Fortschritt im Sachgebiet">
            <div class="progress-card__line">
              <strong
                >{{ tasks.summary().completedGroups }} von {{ tasks.summary().totalGroups }} Gruppen
                bearbeitet</strong
              >
              <span>{{ tasks.summary().points }} / {{ tasks.summary().maxPoints }} Punkte</span>
            </div>
            <div
              class="progress-track"
              role="progressbar"
              aria-label="Bearbeitete Aufgabengruppen"
              [attr.aria-valuenow]="tasks.summary().completedGroups"
              [attr.aria-valuemin]="0"
              [attr.aria-valuemax]="tasks.summary().totalGroups"
            >
              <span [style.width.%]="completionPercent()"></span>
            </div>
          </div>
          <div class="group-grid">
            @for (group of tasks.activeCategory()?.groups ?? []; track group.id; let i = $index) {
              <button
                class="ft-card ft-card--interactive group-card"
                type="button"
                (click)="openGroup(group)"
              >
                <span class="group-card__number">{{ i + 1 }}</span>
                <span class="group-card__body">
                  <small>{{ group.group }} · {{ typeLabel(group.type) }}</small>
                  <strong>{{ group.title }}</strong>
                  <span
                    >{{
                      group.type === 'lueckentext' ? group.gaps?.length : group.items?.length
                    }}
                    Aufgaben</span
                  >
                </span>
                @if (tasks.groupProgress(group).checked) {
                  <span class="group-card__score">{{ tasks.score(group) }} P.</span>
                  <mat-icon class="complete-icon" aria-label="Bearbeitet">check_circle</mat-icon>
                } @else {
                  <mat-icon class="group-card__arrow" aria-hidden="true">arrow_forward</mat-icon>
                }
              </button>
            }
          </div>
        </section>
      } @else {
        <nav class="breadcrumbs" aria-label="Brotkrumennavigation">
          <button mat-button type="button" (click)="backToSubjects()">Sachgebiete</button>
          <mat-icon aria-hidden="true">chevron_right</mat-icon>
          <button mat-button type="button" (click)="backToGroups()">
            {{ tasks.activeCategory()?.name }}
          </button>
          <mat-icon aria-hidden="true">chevron_right</mat-icon>
          <span aria-current="page">{{ selectedGroup()?.title }}</span>
        </nav>
        <section class="ft-section task-section" aria-labelledby="task-title">
          @if (selectedGroup(); as group) {
            <div class="task-heading">
              <div>
                <span class="ft-eyebrow">{{ group.group }} · {{ typeLabel(group.type) }}</span>
                <h2 id="task-title">{{ group.title }}</h2>
                <p>{{ group.intro }}</p>
              </div>
              <span class="task-score" aria-label="Punkte für diese Gruppe">
                <mat-icon aria-hidden="true">stars</mat-icon>
                {{ tasks.score(group) }} / {{ questionCount(group) }} Punkte
              </span>
            </div>

            @if (group.type === 'zuordnung' || group.type === 'auswahl') {
              @for (item of group.items ?? []; track $index; let i = $index) {
                <article
                  class="ft-card question-card"
                  [class.answer-correct]="isCorrect(group, i)"
                  [class.answer-wrong]="isWrong(group, i)"
                >
                  <h3>{{ i + 1 }}. {{ item.prompt }}</h3>
                  @if (group.type === 'zuordnung') {
                    <label class="answer-select">
                      <span class="sr-only">Kategorie für Aufgabe {{ i + 1 }}</span>
                      <select
                        [ngModel]="answerAt(group, i)"
                        (ngModelChange)="setAnswer(group, i, $event)"
                        [disabled]="tasks.groupProgress(group).checked"
                      >
                        <option [ngValue]="undefined">Auswählen …</option>
                        @for (
                          category of group.categories ?? [];
                          track $index;
                          let optionIndex = $index
                        ) {
                          <option [ngValue]="optionIndex">{{ category }}</option>
                        }
                      </select>
                    </label>
                  } @else {
                    <div class="choice-list">
                      @for (option of item.options ?? []; track $index; let optionIndex = $index) {
                        <label
                          class="choice-option"
                          [class.is-selected]="answerAt(group, i) === optionIndex"
                          [class.is-correct]="
                            tasks.groupProgress(group).checked && item.correctIndex === optionIndex
                          "
                          [class.is-wrong]="
                            tasks.groupProgress(group).checked &&
                            answerAt(group, i) === optionIndex &&
                            item.correctIndex !== optionIndex
                          "
                        >
                          <input
                            type="radio"
                            [name]="group.id + '-' + i"
                            [value]="optionIndex"
                            [ngModel]="answerAt(group, i)"
                            (ngModelChange)="setAnswer(group, i, $event)"
                            [disabled]="tasks.groupProgress(group).checked"
                          />
                          <span>{{ option }}</span>
                        </label>
                      }
                    </div>
                  }
                  @if (tasks.groupProgress(group).checked) {
                    <div class="explanation" [class.explanation--correct]="!isWrong(group, i)">
                      <strong>{{
                        isWrong(group, i)
                          ? 'Richtige Lösung: ' + correctAnswer(group, i)
                          : 'Richtig.'
                      }}</strong>
                      <span>{{ item.explanation }}</span>
                    </div>
                  }
                </article>
              }
            } @else if (group.type === 'lueckentext') {
              <article class="ft-card question-card fill-card">
                <div class="fill-text">
                  @for (part of textParts(group); track $index) {
                    @if (part.gapIndex !== undefined) {
                      <select
                        class="gap-select"
                        [ngModel]="answerAt(group, part.gapIndex)"
                        (ngModelChange)="setAnswer(group, part.gapIndex!, $event)"
                        [disabled]="tasks.groupProgress(group).checked"
                        [attr.aria-label]="'Lücke ' + (part.gapIndex + 1)"
                      >
                        <option [ngValue]="undefined">…</option>
                        @for (
                          option of group.gaps?.[part.gapIndex]?.options ?? [];
                          track $index;
                          let optionIndex = $index
                        ) {
                          <option [ngValue]="optionIndex">{{ option }}</option>
                        }
                      </select>
                    } @else {
                      {{ part.text }}
                    }
                  }
                </div>
                @if (tasks.groupProgress(group).checked) {
                  <div class="explanation">
                    <strong>Richtige Lösung: {{ correctGapAnswers(group) }}</strong>
                    @if (group.explanation) {
                      <span>{{ group.explanation }}</span>
                    }
                  </div>
                }
              </article>
            } @else {
              <div class="order-list" aria-label="Elemente in die richtige Reihenfolge bringen">
                @for (
                  itemIndex of tasks.groupProgress(group).order;
                  track itemIndex;
                  let position = $index
                ) {
                  <article
                    class="ft-card order-row"
                    [class.answer-correct]="
                      tasks.groupProgress(group).checked && itemIndex === position
                    "
                    [class.answer-wrong]="
                      tasks.groupProgress(group).checked && itemIndex !== position
                    "
                  >
                    <span class="order-row__position">{{ position + 1 }}</span>
                    <div class="order-row__content">
                      <strong>{{ group.items?.[itemIndex]?.text }}</strong>
                      @if (tasks.groupProgress(group).checked) {
                        <span class="explanation">{{ group.items?.[itemIndex]?.explanation }}</span>
                      }
                    </div>
                    @if (!tasks.groupProgress(group).checked) {
                      <div class="order-controls">
                        <button
                          mat-icon-button
                          type="button"
                          [disabled]="position === 0"
                          (click)="moveOrder(group, position, -1)"
                          [attr.aria-label]="'Nach oben: ' + group.items?.[itemIndex]?.text"
                        >
                          <mat-icon>arrow_upward</mat-icon>
                        </button>
                        <button
                          mat-icon-button
                          type="button"
                          [disabled]="position === tasks.groupProgress(group).order.length - 1"
                          (click)="moveOrder(group, position, 1)"
                          [attr.aria-label]="'Nach unten: ' + group.items?.[itemIndex]?.text"
                        >
                          <mat-icon>arrow_downward</mat-icon>
                        </button>
                      </div>
                    }
                  </article>
                }
              </div>
            }

            @if (tasks.groupProgress(group).checked) {
              <div class="result-banner ft-card ft-card--glass" role="status" aria-live="polite">
                <mat-icon aria-hidden="true">{{
                  tasks.score(group) === questionCount(group) ? 'task_alt' : 'fact_check'
                }}</mat-icon>
                <strong>{{ tasks.score(group) }} von {{ questionCount(group) }} Punkten</strong>
                <span>Sie können die Aufgabengruppe erneut bearbeiten.</span>
              </div>
            }
            <div class="task-actions">
              @if (!tasks.groupProgress(group).checked) {
                <button
                  mat-flat-button
                  color="primary"
                  type="button"
                  (click)="check(group)"
                  [disabled]="!tasks.isReady(group)"
                >
                  <mat-icon>done</mat-icon> Antworten überprüfen
                </button>
              } @else {
                <button mat-stroked-button type="button" (click)="retry(group)">
                  <mat-icon>replay</mat-icon> Erneut bearbeiten
                </button>
              }
              <button mat-button type="button" (click)="backToGroups()">
                Zurück zu den Aufgabengruppen
              </button>
            </div>
          }
        </section>
      }
    </div>
  `,
  styles: [
    `
      .subject-grid,
      .group-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
        gap: 1rem;
      }
      .subject-card,
      .group-card {
        display: flex;
        align-items: center;
        gap: 1rem;
        width: 100%;
        text-align: left;
        color: var(--ft-text);
      }
      .subject-card {
        min-height: 100px;
      }
      .subject-card__icon {
        display: grid;
        place-items: center;
        width: 3rem;
        height: 3rem;
        flex: 0 0 3rem;
        border-radius: 50%;
        color: var(--ft-primary);
        background: var(--ft-primary-soft);
      }
      .subject-card__content,
      .group-card__body {
        display: grid;
        gap: 0.3rem;
        min-width: 0;
        flex: 1;
      }
      .subject-card__content strong,
      .group-card__body strong {
        font-size: 1.05rem;
      }
      .subject-card small,
      .group-card__body small,
      .group-card__body > span {
        color: var(--ft-muted);
      }
      .subject-card__arrow,
      .group-card__arrow {
        color: var(--ft-secondary);
      }
      .breadcrumbs {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem;
        margin: 0 0 1rem;
        color: var(--ft-muted);
      }
      .breadcrumbs mat-icon {
        color: var(--ft-muted);
      }
      .progress-card {
        display: grid;
        gap: 0.75rem;
        margin-bottom: 1rem;
        padding: 1rem 1.2rem;
      }
      .progress-card__line {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 0.5rem;
      }
      .progress-track {
        height: 0.55rem;
        overflow: hidden;
        border-radius: 999px;
        background: var(--ft-surface-3);
      }
      .progress-track span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: var(--ft-accent);
        transition: width var(--ft-motion);
      }
      .group-card {
        min-height: 112px;
      }
      .group-card__number {
        display: grid;
        place-items: center;
        align-self: flex-start;
        width: 2rem;
        height: 2rem;
        flex: 0 0 2rem;
        border-radius: 50%;
        background: var(--ft-surface-3);
        color: var(--ft-primary-strong);
        font-weight: 700;
      }
      .group-card__score {
        color: var(--ft-ok-text);
        font-weight: 700;
        white-space: nowrap;
      }
      .complete-icon {
        color: var(--ft-ok);
      }
      .task-section {
        display: grid;
        gap: 1rem;
      }
      .task-heading {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
      }
      .task-heading h2 {
        margin: 0.25rem 0;
      }
      .task-heading p {
        margin: 0.3rem 0 0;
        color: var(--ft-muted);
      }
      .task-score {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.55rem 0.8rem;
        border-radius: var(--ft-radius);
        background: var(--ft-surface-2);
        white-space: nowrap;
      }
      .task-score mat-icon {
        color: var(--ft-warn);
      }
      .question-card {
        display: grid;
        gap: 0.85rem;
        padding: 1.1rem 1.25rem;
      }
      .question-card h3 {
        margin: 0;
        font-size: 1rem;
        line-height: 1.5;
      }
      .answer-select select,
      .gap-select {
        max-width: 100%;
        min-height: 2.75rem;
        padding: 0.55rem 0.75rem;
        border: 1px solid var(--ft-border-strong);
        border-radius: var(--ft-radius-sm);
        color: var(--ft-text);
        background: var(--ft-surface);
        font: inherit;
      }
      .answer-select select {
        width: min(100%, 38rem);
      }
      .choice-list {
        display: grid;
        gap: 0.5rem;
      }
      .choice-option {
        display: flex;
        align-items: flex-start;
        gap: 0.65rem;
        padding: 0.75rem 0.85rem;
        border: 1px solid var(--ft-border);
        border-radius: var(--ft-radius);
        cursor: pointer;
        transition:
          background-color var(--ft-motion-fast),
          border-color var(--ft-motion-fast);
      }
      .choice-option input {
        margin-top: 0.25rem;
        accent-color: var(--ft-primary);
      }
      .choice-option.is-selected {
        border-color: var(--ft-primary);
        background: var(--ft-primary-soft);
      }
      .choice-option.is-correct,
      .answer-correct {
        border-color: var(--ft-ok-border);
        background: var(--ft-ok-surface);
      }
      .choice-option.is-wrong,
      .answer-wrong {
        border-color: var(--ft-danger-border);
        background: var(--ft-danger-surface);
      }
      .explanation {
        display: grid;
        gap: 0.25rem;
        margin-top: 0.5rem;
        padding: 0.7rem 0.85rem;
        border-radius: var(--ft-radius-sm);
        color: var(--ft-muted);
        background: var(--ft-surface-2);
        font-size: 0.94rem;
      }
      .explanation strong {
        color: var(--ft-text);
      }
      .explanation--correct {
        border-inline-start: 3px solid var(--ft-ok);
      }
      .fill-card {
        display: grid;
        gap: 1rem;
      }
      .fill-text {
        line-height: 2.8;
      }
      .gap-select {
        display: inline-block;
        margin: 0 0.2rem;
        vertical-align: middle;
      }
      .order-list {
        display: grid;
        gap: 0.65rem;
      }
      .order-row {
        display: flex;
        align-items: center;
        gap: 0.8rem;
        padding: 0.75rem 1rem;
      }
      .order-row__position {
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        flex: 0 0 2rem;
        border-radius: 50%;
        background: var(--ft-primary-soft);
        color: var(--ft-primary-strong);
        font-weight: 700;
      }
      .order-row__content {
        display: grid;
        gap: 0.2rem;
        flex: 1;
        min-width: 0;
      }
      .order-row__content .explanation {
        margin-top: 0.3rem;
      }
      .order-controls {
        display: flex;
        flex-direction: column;
      }
      .result-banner {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.6rem;
        padding: 1rem;
      }
      .result-banner mat-icon {
        color: var(--ft-ok);
      }
      .result-banner span {
        color: var(--ft-muted);
      }
      .task-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
      @media (max-width: 640px) {
        .task-heading {
          display: grid;
        }
        .task-score {
          justify-self: start;
        }
        .question-card {
          padding: 0.9rem;
        }
        .fill-text {
          line-height: 2.4;
        }
        .order-row {
          align-items: flex-start;
          padding: 0.7rem;
        }
        .order-controls {
          margin-inline-start: auto;
        }
        .task-actions {
          align-items: stretch;
        }
        .task-actions button {
          width: 100%;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .progress-track span,
        .choice-option {
          transition: none;
        }
      }
    `,
  ],
})
export class AufgabenNachThemengebietenComponent {
  readonly tasks = inject(ThematicTaskService);
  readonly selectedGroupId = signal<string | null>(null);
  readonly selectedGroup = computed(() => {
    const id = this.selectedGroupId();
    return this.tasks.activeCategory()?.groups.find((group) => group.id === id);
  });
  readonly completionPercent = computed(() => {
    const { completedGroups, totalGroups } = this.tasks.summary();
    return totalGroups ? (completedGroups / totalGroups) * 100 : 0;
  });

  openCategory(category: (typeof this.tasks.categories)[number]): void {
    this.tasks.openCategory(category);
  }
  openGroup(group: ThematicTaskGroup): void {
    this.selectedGroupId.set(group.id);
  }
  backToSubjects(): void {
    this.selectedGroupId.set(null);
    this.tasks.closeCategory();
  }
  backToGroups(): void {
    this.selectedGroupId.set(null);
  }
  typeLabel(type: ThematicTaskGroup['type']): string {
    return {
      zuordnung: 'Zuordnung',
      auswahl: 'Auswahl',
      lueckentext: 'Lückentext',
      reihenfolge: 'Reihenfolge',
    }[type];
  }
  questionCount(group: ThematicTaskGroup): number {
    return group.type === 'lueckentext' ? (group.gaps?.length ?? 0) : (group.items?.length ?? 0);
  }
  answerAt(group: ThematicTaskGroup, index: number): number | undefined {
    const answer = this.tasks.groupProgress(group).answers[index];
    return answer === null ? undefined : answer;
  }
  setAnswer(group: ThematicTaskGroup, index: number, value: number | undefined): void {
    this.tasks.setAnswer(group, index, value === undefined ? undefined : Number(value));
  }
  moveOrder(group: ThematicTaskGroup, from: number, delta: -1 | 1): void {
    this.tasks.moveOrder(group, from, delta);
  }
  check(group: ThematicTaskGroup): void {
    this.tasks.check(group);
  }
  retry(group: ThematicTaskGroup): void {
    this.tasks.retry(group);
  }
  isCorrect(group: ThematicTaskGroup, index: number): boolean {
    if (!this.tasks.groupProgress(group).checked) return false;
    return this.answerAt(group, index) === group.items?.[index]?.correctIndex;
  }
  isWrong(group: ThematicTaskGroup, index: number): boolean {
    return this.tasks.groupProgress(group).checked && !this.isCorrect(group, index);
  }
  correctAnswer(group: ThematicTaskGroup, index: number): string {
    const item = group.items?.[index];
    return group.type === 'zuordnung'
      ? (group.categories?.[item?.correctIndex ?? -1] ?? '')
      : (item?.options?.[item.correctIndex ?? -1] ?? '');
  }
  textParts(group: ThematicTaskGroup): TextPart[] {
    const text = group.textTemplate ?? '';
    return text
      .split(/\{(\d+)\}/)
      .map((part, index) => (index % 2 ? { gapIndex: Number(part) } : { text: part }));
  }
  correctGapAnswers(group: ThematicTaskGroup): string {
    return (group.gaps ?? []).map((gap) => gap.options[gap.correctIndex]).join(', ');
  }
}
