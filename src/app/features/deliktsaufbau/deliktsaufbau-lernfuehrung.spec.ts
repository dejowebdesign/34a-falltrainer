import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { DeliktsaufbauComponent } from './deliktsaufbau.component';
import { DelictStructureService, clearStoredDelictRun } from '../../core/services/delict-structure.service';

/**
 * Didaktische Lernführung der Seite „Deliktsaufbau“: Rückmeldung je Antwort,
 * Fortschritt innerhalb der Stufe, Fachbegriffe, Prüfprotokoll und der
 * Umgang mit offenen Ergebnissen.
 */
describe('DeliktsaufbauComponent – Lernführung', () => {
  let fixture: ComponentFixture<DeliktsaufbauComponent>;
  let host: HTMLElement;
  let service: DelictStructureService;

  beforeEach(async () => {
    clearStoredDelictRun();
    await TestBed.configureTestingModule({
      imports: [DeliktsaufbauComponent],
      providers: [provideNoopAnimations()],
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

  function nodes(): HTMLElement[] {
    return Array.from(host.querySelectorAll<HTMLElement>('app-decision-node'));
  }

  function answer(node: HTMLElement, choice: 'Ja' | 'Nein' | 'Nicht bekannt'): void {
    const button = Array.from(node.querySelectorAll<HTMLButtonElement>('button')).find(
      (candidate) => (candidate.textContent ?? '').trim() === choice,
    );
    if (!button) throw new Error(`Antwort nicht gefunden: ${choice}`);
    button.click();
    fixture.detectChanges();
  }

  function answerAll(choice: 'Ja' | 'Nein' | 'Nicht bekannt'): void {
    for (const node of nodes()) answer(node, choice);
  }

  function click(label: string): void {
    const button = Array.from(host.querySelectorAll<HTMLButtonElement>('button')).find((candidate) =>
      (candidate.textContent ?? '').replace(/\s+/g, ' ').trim().includes(label),
    );
    if (!button) throw new Error(`Button nicht gefunden: ${label}`);
    button.click();
    fixture.detectChanges();
  }

  function select(paragraph: string): void {
    const button = Array.from(host.querySelectorAll<HTMLButtonElement>('button.delict')).find((candidate) =>
      (candidate.textContent ?? '').includes(paragraph),
    );
    if (!button) throw new Error(`Delikt nicht gefunden: ${paragraph}`);
    button.click();
    fixture.detectChanges();
  }

  function feedbackOf(index: number): string {
    return (nodes()[index].querySelector('.node__feedback')?.textContent ?? '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  it('beschreibt die Folge einer Antwort unmittelbar am Merkmal', () => {
    select('§ 242 StGB');
    answer(nodes()[0], 'Nein');

    expect(feedbackOf(0)).toContain('Damit ist der Tatbestand nicht erfüllt.');
    expect(feedbackOf(0)).toContain('Noch offen in dieser Stufe: 4 Merkmale.');

    answer(nodes()[0], 'Ja');
    expect(feedbackOf(0)).toContain('Merkmal liegt vor.');
  });

  it('wertet „Nicht bekannt“ als offen, nicht als Strafbarkeit oder Straflosigkeit', () => {
    select('§ 242 StGB');
    answer(nodes()[0], 'Nicht bekannt');

    expect(feedbackOf(0)).toContain('bleibt offen');
    expect(feedbackOf(0)).toContain('weder Strafbarkeit noch Straflosigkeit');

    answerAll('Nicht bekannt');
    click('Ergebnis ansehen');

    expect(service.stage()).toBe('ERGEBNIS');
    expect(text()).toContain('Prüfung nicht abschließend möglich');
    expect(text()).toContain('noch unbekannt');
    expect(text()).not.toContain('grundsätzlich gegeben');
    expect(text()).not.toContain('Keine Strafbarkeit');
    expect(text()).not.toContain('Schuld liegt vor');
  });

  it('zeigt den Fortschritt innerhalb der Stufe', () => {
    select('§ 242 StGB');

    expect(text()).toContain('0 von 5 Merkmalen beantwortet');
    answer(nodes()[0], 'Ja');
    expect(text()).toContain('1 von 5 Merkmalen beantwortet');
    expect(host.querySelector('.progress__label')?.textContent).toContain('Stufe 1 von 3');

    answerAll('Ja');
    expect(text()).toContain('5 von 5 Merkmalen beantwortet');
  });

  it('erklärt Alternativen einer ODER-Gruppe', () => {
    service.selectDelict('freiheitsberaubung');
    fixture.detectChanges();

    const labels = service
      .delict()!
      .checks.filter((check) => check.group === 'freiheitsentziehung')
      .map((check) => check.label);
    const groupNodes = nodes().filter((node) =>
      labels.some((label) => (node.textContent ?? '').includes(label)),
    );
    expect(groupNodes.length).toBeGreaterThan(1);

    answer(groupNodes[0], 'Ja');
    expect(feedbackOf(nodes().indexOf(groupNodes[0]))).toContain('Gruppe ist damit erfüllt');

    answer(groupNodes[1], 'Nein');
    expect(feedbackOf(nodes().indexOf(groupNodes[1]))).toContain(
      'über eine andere Alternative bereits erfüllt',
    );
  });

  it('kennzeichnet Zusatz- und Ausschlussmerkmale in der Rückmeldung', () => {
    service.selectDelict('schwere-koerperverletzung');
    fixture.detectChanges();

    const optionalNode = nodes().find((node) =>
      (node.textContent ?? '').includes('Absichtliches oder wissentliches Verursachen'),
    )!;
    answer(optionalNode, 'Nein');
    expect(
      (optionalNode.querySelector('.node__feedback')?.textContent ?? '').replace(/\s+/g, ' '),
    ).toContain('Zusatzmerkmal verneint');
  });

  it('sperrt Zusatzmerkmale, solange der Grundtatbestand nicht erfüllt ist', () => {
    service.selectDelict('raub-250');
    fixture.detectChanges();

    const qualificationLabels = service
      .delict()!
      .checks.filter((check) => check.id.startsWith('qual-250-'))
      .map((check) => check.label);
    const qualificationNodes = (): HTMLElement[] =>
      nodes().filter((node) =>
        qualificationLabels.includes(
          (node.querySelector('.node__title h4')?.textContent ?? '').trim(),
        ),
      );
    const disabledAnswers = (): number =>
      qualificationNodes()
        .flatMap((node) => Array.from(node.querySelectorAll('button')))
        .filter((button) => button.disabled).length;

    expect(qualificationNodes().length).toBeGreaterThan(0);
    expect(disabledAnswers()).toBeGreaterThan(0);

    for (const check of service.delict()!.checks) {
      if (!check.id.startsWith('qual-250-')) service.answerTatbestand(check.id, 'JA');
    }
    fixture.detectChanges();

    expect(disabledAnswers()).toBe(0);
  });

  it('erklärt die Fachbegriffe des Katalogs', () => {
    select('§ 242 StGB');
    const glossary = host.querySelector('details.glossary');
    expect(glossary).withContext('Glossar fehlt').toBeTruthy();
    const content = (glossary!.textContent ?? '').replace(/\s+/g, ' ');
    for (const term of ['Gewahrsam', 'Zueignung', 'Stoffgleichheit', 'Rechtswidrigkeit', 'Subsidiarität']) {
      expect(content).withContext(`Begriff fehlt: ${term}`).toContain(term);
    }
  });

  it('nennt die unbekannten Voraussetzungen des Rechtfertigungsgrundes', () => {
    select('§ 242 StGB');
    answerAll('Ja');
    click('Weiter zur Rechtswidrigkeit');
    click('Notwehr');

    answer(nodes()[0], 'Nicht bekannt');
    click('Ergebnis ansehen');

    expect(service.assessment()?.outcome).toBe('OFFEN');
    expect(text()).toContain('Prüfung nicht abschließend möglich');
    expect(text()).toContain('Unbekannt sind:');
  });

  it('meldet eine verneinte Schuldunfähigkeit ohne Schuldbehauptung', () => {
    select('§ 223 StGB');
    answerAll('Ja');
    click('Weiter zur Rechtswidrigkeit');
    click('Kein Rechtfertigungsgrund');
    click('Weiter zur Schuld');

    const capacityNodes = nodes();
    answer(capacityNodes[0], 'Nein');
    expect(feedbackOf(0)).toContain('Schuldunfähigkeit nach § 19 StGB nicht belegt');
    expect(feedbackOf(0)).not.toContain('Tatbestand');
  });

  it('behält die Antworten beim erneuten Anklicken desselben Grundes', () => {
    select('§ 242 StGB');
    answerAll('Ja');
    click('Weiter zur Rechtswidrigkeit');
    click('Notwehr');
    answer(nodes()[0], 'Ja');

    const pressed = (): number =>
      nodes().filter((node) => node.querySelector('[aria-pressed="true"]')).length;
    const before = pressed();
    expect(before).toBeGreaterThan(0);

    click('Notwehr');
    expect(pressed()).toBe(before);
  });

  it('zeigt im Ergebnis das Protokoll der eigenen Angaben', () => {
    select('§ 242 StGB');
    answerAll('Ja');
    click('Weiter zur Rechtswidrigkeit');
    click('Kein Rechtfertigungsgrund');
    click('Weiter zur Schuld');
    answerAll('Nein');
    click('Kein Entschuldigungsgrund');
    click('Ergebnis ansehen');

    const protocol = host.querySelector('details.protocol');
    expect(protocol).withContext('Protokoll fehlt').toBeTruthy();
    const content = (protocol!.textContent ?? '').replace(/\s+/g, ' ');
    expect(content).toContain('Ihre Angaben im Überblick');
    expect(content).toContain('I. Tatbestand');
    expect(content).toContain('Fremde bewegliche Sache');
    expect(content).toContain('III. Schuld');
  });
});
