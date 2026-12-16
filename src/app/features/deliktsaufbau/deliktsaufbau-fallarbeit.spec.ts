import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { DeliktsaufbauComponent } from './deliktsaufbau.component';
import { DelictStructureService, clearStoredDelictRun } from '../../core/services/delict-structure.service';

/**
 * Fallarbeit der Seite „Deliktsaufbau“: Fallauswahl nach Niveau, vorgegebenes
 * bzw. selbst gesuchtes Delikt, Zuordnung der Tatsachen, Falllösung und
 * Fallakte bei mehreren Taten.
 */
describe('DeliktsaufbauComponent – Fallarbeit', () => {
  let fixture: ComponentFixture<DeliktsaufbauComponent>;
  let host: HTMLElement;
  let service: DelictStructureService;

  beforeEach(async () => {
    clearStoredDelictRun();
    await TestBed.configureTestingModule({
      imports: [DeliktsaufbauComponent],
      providers: [provideNoopAnimations(), provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(DeliktsaufbauComponent);
    service = TestBed.inject(DelictStructureService);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => clearStoredDelictRun());

  function text(): string {
    return (host.textContent ?? '').replace(/\s+/g, ' ');
  }

  function click(label: string): void {
    const button = Array.from(host.querySelectorAll<HTMLButtonElement>('button')).find((candidate) =>
      (candidate.textContent ?? '').replace(/\s+/g, ' ').trim().includes(label),
    );
    if (!button) throw new Error(`Button nicht gefunden: ${label}`);
    button.click();
    fixture.detectChanges();
  }

  function startCase(title: string): void {
    const card = Array.from(host.querySelectorAll<HTMLElement>('app-delict-case-list .case')).find(
      (candidate) => (candidate.textContent ?? '').includes(title),
    );
    if (!card) throw new Error(`Fall nicht gefunden: ${title}`);
    const button = card.querySelector('button');
    if (!button) throw new Error(`Startknopf fehlt: ${title}`);
    button.click();
    fixture.detectChanges();
  }

  function answerAll(choice: 'Ja' | 'Nein' | 'Nicht bekannt'): void {
    // Nach jeder Antwort neu suchen und rendern: Zusatzmerkmale werden erst
    // klickbar, wenn der Grundtatbestand erfüllt ist.
    for (let guard = 0; guard < 40; guard++) {
      const target = Array.from(host.querySelectorAll<HTMLElement>('app-decision-node'))
        .filter((node) => !node.querySelector('.answer--selected'))
        .map((node) => ({
          node,
          button: Array.from(node.querySelectorAll<HTMLButtonElement>('button')).find(
            (candidate) => (candidate.textContent ?? '').trim() === choice,
          ),
        }))
        .find((entry) => entry.button && !entry.button.disabled);
      if (!target?.button) return;
      target.button.click();
      fixture.detectChanges();
    }
  }

  function finishCase(): void {
    click('Weiter zur Rechtswidrigkeit');
    click('Kein Rechtfertigungsgrund');
    click('Weiter zur Schuld');
    answerAll('Nein');
    click('Kein Entschuldigungsgrund');
    click('Ergebnis ansehen');
  }

  it('zeigt die Fälle nach Niveau und startet Niveau 1 mit vorgegebenem Delikt', () => {
    expect(host.querySelectorAll('app-delict-case-list .level').length).toBe(3);
    expect(host.querySelectorAll('app-delict-case-list .case').length).toBe(6);
    expect(text()).toContain('Geführte Falllösung');

    startCase('Flasche im Supermarkt');

    expect(service.delictId()).toBe('diebstahl');
    expect(text()).toContain('Niveau 1');
    expect(text()).toContain('Straftatbestand vorgegeben: § 242 StGB – Diebstahl.');
    expect(text()).toContain('Ein Kunde steckt in einem Supermarkt eine Flasche Spirituosen');
    expect(host.querySelectorAll('app-delict-fact-choice').length).toBeGreaterThan(0);
  });

  it('lässt den Straftatbestand auf Niveau 2 selbst suchen', () => {
    startCase('Verändertes Attest');

    expect(service.delictId()).toBeNull();
    expect(text()).toContain('Wählen Sie den Straftatbestand, der den Sachverhalt erfasst.');
    // Der Fall verrät den erwarteten Straftatbestand vor der Lösung nicht.
    expect(host.querySelector('app-delict-case-banner')?.textContent).not.toContain('§ 267');
    expect(host.querySelectorAll('button.delict').length).toBe(31);
  });

  it('wertet die Zuordnung der Tatsachen erst nach der Antwort aus', () => {
    startCase('Flasche im Supermarkt');
    const block = host.querySelector<HTMLElement>('app-delict-fact-choice')!;
    const chips = Array.from(block.querySelectorAll<HTMLButtonElement>('.fact'));

    expect(chips.length).toBe(6);
    expect(block.querySelector('.facts__result')).toBeNull();

    chips[0].click();
    fixture.detectChanges();
    chips[1].click();
    fixture.detectChanges();
    const node = host.querySelector<HTMLElement>('app-decision-node')!;
    Array.from(node.querySelectorAll<HTMLButtonElement>('button'))
      .find((candidate) => (candidate.textContent ?? '').trim() === 'Ja')!
      .click();
    fixture.detectChanges();

    expect(block.querySelector('.facts__result')?.textContent).toContain(
      'Alle 2 entscheidenden Tatsachen zugeordnet.',
    );
    expect(service.factAnswers()['obj-fremde-sache']).toEqual(['f1', 'f2']);
  });

  it('zeigt die Falllösung erst mit dem Ergebnis', () => {
    startCase('Flasche im Supermarkt');
    expect(host.querySelector('app-delict-case-solution')).toBeNull();

    answerAll('Ja');
    finishCase();

    const solution = host.querySelector('app-delict-case-solution')!;
    expect(solution).toBeTruthy();
    expect(solution.textContent).toContain('Falllösung: Flasche im Supermarkt');
    expect(solution.textContent).toContain('Erwartet: § 242 StGB – Diebstahl');
    expect(solution.textContent).toContain('Die Flasche ist eine fremde bewegliche Sache.');
    expect(solution.textContent).toContain('Der Markt schließt um 20:00 Uhr.');
    expect(solution.textContent).toContain('Typische Fehler');
    expect(solution.textContent).toContain('Diebstahl mit Betrug verwechseln');
  });

  it('nennt bei abweichendem Delikt das erwartete Delikt, ohne die Prüfung abzuwerten', () => {
    startCase('Verändertes Attest');
    click('Betrug');
    answerAll('Ja');
    finishCase();

    const solution = host.querySelector('app-delict-case-solution')!;
    expect(solution.textContent).toContain('Erwartet: § 267 StGB – Urkundenfälschung');
    expect(solution.textContent).toContain('Der Fall ist auf § 267 StGB – Urkundenfälschung angelegt');
    expect(solution.textContent).toContain('Ihre Prüfung bleibt vollständig');
    expect(solution.textContent).not.toContain('falsch gewählt');
  });

  it('führt bei zwei Taten eine Fallakte und öffnet die nächste Tat', () => {
    startCase('Flasche und Handy vor der Diskothek');
    expect(text()).toContain('Dieser Fall enthält 2 Taten.');

    click('Gefährliche Körperverletzung');
    expect(service.delictId()).toBe('gefaehrliche-koerperverletzung');
    answerAll('Ja');
    expect(service.tatbestandFulfilled()).toBe(true);
    finishCase();

    const solution = host.querySelector('app-delict-case-solution')!;
    expect(solution.textContent).toContain('Fallakte');
    expect(solution.textContent).toContain('Noch nicht geprüft: § 242 StGB – Diebstahl');

    click('Nächste Tat prüfen');
    expect(service.stage()).toBe('AUSWAHL');
    expect(service.delictId()).toBeNull();
    expect(service.caseDefinition()?.id).toBe('fall-disko-flasche');
  });


  it('sperrt bei einer Qualifikation nur die Zusatzmerkmale, nicht den Grundtatbestand', () => {
    service.startCase('fall-disko-flasche');
    service.selectDelict('gefaehrliche-koerperverletzung');
    fixture.detectChanges();

    const node = (label: string) =>
      Array.from(host.querySelectorAll<HTMLElement>('app-decision-node')).find((element) =>
        (element.textContent ?? '').includes(label),
      )!;

    const base = node('Körperliche Misshandlung');
    const qual = node('Waffe oder gefährliches Werkzeug');
    expect(base.querySelectorAll('.node__answers button[disabled]').length).toBe(0);
    expect(qual.querySelectorAll('.node__answers button[disabled]').length).toBe(3);

    answerAll('Ja');
    expect(qual.querySelectorAll('.node__answers button[disabled]').length).toBe(0);
    expect(service.tatbestandFulfilled()).toBe(true);
  });

  it('lässt den Fall verlassen und kehrt zur Fallauswahl zurück', () => {
    startCase('Flasche im Supermarkt');
    click('Fall verlassen');

    expect(service.caseDefinition()).toBeUndefined();
    expect(service.delictId()).toBeNull();
    expect(host.querySelector('app-delict-case-list')).toBeTruthy();
    expect(host.querySelector('app-delict-case-banner')).toBeNull();
  });
});
