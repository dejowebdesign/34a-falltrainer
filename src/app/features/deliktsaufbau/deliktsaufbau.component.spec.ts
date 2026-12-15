import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { DeliktsaufbauComponent } from './deliktsaufbau.component';
import { DelictStructureService, clearStoredDelictRun } from '../../core/services/delict-structure.service';

describe('DeliktsaufbauComponent', () => {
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

  function buttons(): HTMLButtonElement[] {
    return Array.from(host.querySelectorAll('button'));
  }

  function button(label: string): HTMLButtonElement {
    const found = buttons().find((candidate) =>
      (candidate.textContent ?? '').replace(/\s+/g, ' ').trim().includes(label),
    );
    if (!found) throw new Error(`Button nicht gefunden: ${label}`);
    return found;
  }

  function click(label: string): void {
    button(label).click();
    fixture.detectChanges();
  }

  function selectDelict(paragraph: string): void {
    const found = buttons().find((candidate) => (candidate.textContent ?? '').includes(paragraph));
    if (!found) throw new Error(`Delikt nicht gefunden: ${paragraph}`);
    found.click();
    fixture.detectChanges();
  }

  function answerOpenNodes(choice: 'Ja' | 'Nein'): void {
    for (let i = 0; i < 40; i++) {
      const nodes = Array.from(host.querySelectorAll('app-decision-node'));
      const open = nodes.find((node) => !node.querySelector('[aria-pressed="true"]'));
      if (!open) return;
      const target = Array.from(open.querySelectorAll('button')).find(
        (candidate) => (candidate.textContent ?? '').trim() === choice,
      );
      if (!target) throw new Error('Antwortbutton fehlt');
      target.click();
      fixture.detectChanges();
    }
    throw new Error('Zu viele Prüfknoten');
  }

  it('zeigt die datengetriebene Deliktauswahl', () => {
    const pickerButtons = Array.from(host.querySelectorAll('.delict'));
    expect(pickerButtons.length).toBe(service.delicts.length);
    const text = host.textContent ?? '';
    expect(text).toContain('§ 242 StGB');
    expect(text).toContain('§ 250 StGB');
    expect(text).toContain('Regelbeispiel – keine Qualifikation');
  });

  it('startet nach der Deliktauswahl die Stufe I', () => {
    selectDelict('§ 242 StGB');

    expect(service.stage()).toBe('TATBESTAND');
    expect(host.textContent).toContain('I. Tatbestand');
    expect(host.textContent).toContain('Objektiver Tatbestand');
    expect(host.textContent).toContain('Subjektiver Tatbestand');
    expect(host.querySelectorAll('app-decision-node').length).toBe(5);
    expect(host.textContent).toContain('Stufe 1 von 3');
  });

  it('führt mit vollständigen Angaben bis zur Strafbarkeit', () => {
    selectDelict('§ 242 StGB');
    answerOpenNodes('Ja');
    click('Weiter zur Rechtswidrigkeit');

    expect(service.stage()).toBe('RECHTFERTIGUNG');
    click('Kein Rechtfertigungsgrund');
    click('Weiter zur Schuld');

    expect(service.stage()).toBe('SCHULD');
    answerOpenNodes('Nein');
    click('Kein Entschuldigungsgrund');
    click('Ergebnis ansehen');

    expect(service.stage()).toBe('ERGEBNIS');
    const text = (host.textContent ?? '').replace(/\s+/g, ' ');
    expect(text).toContain('Strafbarkeit nach § 242 StGB grundsätzlich gegeben');
    expect(text).toContain('Ermitteltes Delikt');
    expect(text).toContain('Schuld liegt vor');
    expect(text).toContain('Lernhilfe');
  });

  it('erkennt eine vollständige Notwehr als Rechtfertigung', () => {
    selectDelict('§ 223 StGB');
    answerOpenNodes('Ja');
    click('Weiter zur Rechtswidrigkeit');
    click('Notwehr');
    answerOpenNodes('Ja');
    click('Ergebnis ansehen');

    const text = (host.textContent ?? '').replace(/\s+/g, ' ');
    expect(text).toContain('Keine Strafbarkeit wegen gerechtfertigten Handelns');
    expect(text).toContain('Nicht mehr zu prüfen');
  });

  it('erkennt Schuldunfähigkeit nach § 20 StGB', () => {
    selectDelict('§ 223 StGB');
    answerOpenNodes('Ja');
    click('Weiter zur Rechtswidrigkeit');
    click('Kein Rechtfertigungsgrund');
    click('Weiter zur Schuld');

    const nodes = Array.from(host.querySelectorAll('app-decision-node'));
    const answer = (index: number, choice: string): void => {
      const target = Array.from(nodes[index].querySelectorAll('button')).find(
        (candidate) => (candidate.textContent ?? '').trim() === choice,
      );
      target?.click();
      fixture.detectChanges();
    };
    answer(0, 'Nein');
    answer(1, 'Ja');
    answer(2, 'Ja');
    click('Ergebnis ansehen');

    const text = (host.textContent ?? '').replace(/\s+/g, ' ');
    expect(text).toContain('Keine Strafbarkeit wegen Schuldunfähigkeit');
    expect(text).toContain('§ 20 StGB');
  });

  it('setzt spätere Stufen zurück, wenn Stufe I geändert wird', () => {
    selectDelict('§ 242 StGB');
    answerOpenNodes('Ja');
    click('Weiter zur Rechtswidrigkeit');
    click('Kein Rechtfertigungsgrund');
    click('Weiter zur Schuld');
    answerOpenNodes('Nein');
    click('Kein Entschuldigungsgrund');

    click('I');
    expect(service.stage()).toBe('TATBESTAND');

    const firstNode = host.querySelector('app-decision-node')!;
    const noButton = Array.from(firstNode.querySelectorAll('button')).find(
      (candidate) => (candidate.textContent ?? '').trim() === 'Nein',
    )!;
    noButton.click();
    fixture.detectChanges();

    expect(service.justificationChosen()).toBe(false);
    expect(service.excuseChosen()).toBe(false);
    expect(service.canOpenSchuld()).toBe(false);
    expect(host.textContent).toContain('Tatbestand nicht erfüllt');
  });

  it('erlaubt die Rückkehr zu früheren Stufen über die Fortschrittsanzeige', () => {
    selectDelict('§ 223 StGB');
    answerOpenNodes('Ja');
    click('Weiter zur Rechtswidrigkeit');
    click('Kein Rechtfertigungsgrund');
    click('Weiter zur Schuld');

    expect(service.stage()).toBe('SCHULD');
    click('II');
    expect(service.stage()).toBe('RECHTFERTIGUNG');
    click('I');
    expect(service.stage()).toBe('TATBESTAND');
  });

  it('prüft die Verwerflichkeit der Nötigung vor der Schuldstufe (§ 240 StGB)', () => {
    selectDelict('§ 240 StGB');
    answerOpenNodes('Ja');
    click('Weiter zur Rechtswidrigkeit');

    const text = (): string => (host.textContent ?? '').replace(/\s+/g, ' ');
    expect(text()).toContain('Verwerflichkeit der Nötigung');
    expect(service.canOpenSchuld()).toBe(false);

    const verwerflichkeit = Array.from(host.querySelectorAll('app-decision-node')).find((node) =>
      (node.textContent ?? '').includes('Verwerflichkeit'),
    )!;
    const nein = Array.from(verwerflichkeit.querySelectorAll('button')).find(
      (candidate) => (candidate.textContent ?? '').trim() === 'Nein',
    )!;
    nein.click();
    fixture.detectChanges();

    expect(service.wrongfulnessDenied()).toBe(true);
    expect(text()).toContain('nicht rechtswidrig');
    click('Ergebnis ansehen');

    expect(service.stage()).toBe('ERGEBNIS');
    expect(text()).toContain('Tatbestand erfüllt, aber nicht rechtswidrig');
  });

  it('zeigt bei § 243 StGB den Grundtatbestand, wenn kein Regelbeispiel vorliegt', () => {
    service.selectDelict('diebstahl-243');
    for (const check of service.delict()!.checks) {
      const isRegelbeispiel = check.id.startsWith('rb-243-');
      const answer = isRegelbeispiel
        ? check.id === 'rb-243-nicht-geringwertig'
          ? 'JA'
          : 'NEIN'
        : 'JA';
      service.answerTatbestand(check.id, answer);
    }
    fixture.detectChanges();

    expect(service.tatbestand()?.status).toBe('NICHT_ERFUELLT');
    expect(service.canOpenResult()).toBe(true);
    click('Ergebnis ansehen');

    const text = (host.textContent ?? '').replace(/\s+/g, ' ');
    expect(text).toContain('Grundtatbestand erfüllt');
    expect(text).toContain('Grundtatbestand: Diebstahl (§ 242 StGB)');
    expect(text).toContain('Geprüfter Eintrag');
  });

  it('nennt bei § 250 StGB die erfüllte Qualifikationsstufe', () => {
    service.selectDelict('raub-250');
    for (const check of service.delict()!.checks) {
      const isQualifikation = check.id.startsWith('qual-250-');
      const answer = isQualifikation
        ? check.id === 'qual-250-waffe-verwendet'
          ? 'JA'
          : 'NEIN'
        : 'JA';
      service.answerTatbestand(check.id, answer);
    }
    service.selectJustification(null);
    service.answerGuilt('guilt-19', 'NEIN');
    service.answerGuilt('guilt-20-biologisch', 'NEIN');
    service.answerGuilt('guilt-20-psychologisch', 'NEIN');
    service.answerGuilt('guilt-21', 'NEIN');
    service.selectExcuse(null);
    service.goToStage('ERGEBNIS');
    fixture.detectChanges();

    const text = (host.textContent ?? '').replace(/\s+/g, ' ');
    expect(text).toContain('Qualifikationsstufe');
    expect(text).toContain('§ 250 Abs. 2 StGB');
  });

  it('kennzeichnet § 226 Abs. 2 StGB als Zusatzmerkmal ohne Pflichtcharakter', () => {
    service.selectDelict('schwere-koerperverletzung');
    fixture.detectChanges();

    const badge = Array.from(host.querySelectorAll('.node__badge')).find((element) =>
      (element.textContent ?? '').includes('Zusatzmerkmal'),
    );
    expect(badge).withContext('Badge für das Zusatzmerkmal fehlt').toBeTruthy();

    service.answerTatbestand('subj-absicht-folge', 'NEIN');
    fixture.detectChanges();

    const node = Array.from(host.querySelectorAll('app-decision-node')).find((element) =>
      (element.textContent ?? '').includes('subj-absicht-folge'),
    );
    const optionalNode = Array.from(host.querySelectorAll('app-decision-node')).find((element) =>
      (element.textContent ?? '').includes('Absichtliches oder wissentliches Verursachen'),
    );
    expect(optionalNode).toBeTruthy();
    expect(optionalNode!.querySelector('.node--no')).withContext('Fehlermarkierung').toBeNull();
    expect(node ?? optionalNode!.querySelector('.node--info')).toBeTruthy();
  });

  it('zeigt bei § 243 StGB kein erfülltes Regelbeispiel ohne Diebstahl', () => {
    service.selectDelict('diebstahl-243');
    for (const check of service.delict()!.checks) {
      const answer = check.id === 'rb-243-einbruch' ? 'JA' : 'NEIN';
      service.answerTatbestand(check.id, answer);
    }
    fixture.detectChanges();

    const groupState = host.querySelector('.group__state')?.textContent ?? '';
    expect(groupState).toContain('Grundtatbestand');

    const regelbeispiel = Array.from(host.querySelectorAll('app-decision-node')).find((element) =>
      (element.textContent ?? '').includes('Einbruch, Einsteigen'),
    )!;
    expect(regelbeispiel.textContent).toContain('Nicht geprüft – Grundtatbestand fehlt');
    expect(regelbeispiel.querySelector('.node--ok')).withContext('Grüner Haken').toBeNull();

    click('Ergebnis ansehen');
    const text = (host.textContent ?? '').replace(/\s+/g, ' ');
    expect(text).toContain('Zusatzmerkmal: § 243 StGB');
    expect(text).toContain('Nicht geprüft – Grundtatbestand nicht erfüllt');
    expect(text).not.toContain('Zusatzmerkmal: § 243 StGB Erfüllt');
    expect(text).toContain('setzen einen erfüllten Diebstahl');
  });

  it('kennzeichnet § 243 Abs. 2 StGB als Ausschlussmerkmal', () => {
    service.selectDelict('diebstahl-243');
    fixture.detectChanges();

    const badge = Array.from(host.querySelectorAll('.node__badge')).find((element) =>
      (element.textContent ?? '').includes('Ausschlussmerkmal'),
    );
    expect(badge).withContext('Badge für das Ausschlussmerkmal fehlt').toBeTruthy();
  });

  it('stellt die Prüfungsbereiche passend zur Viewportbreite dar', () => {
    selectDelict('§ 242 StGB');
    const split = host.querySelector<HTMLElement>('.split');
    expect(split).toBeTruthy();
    const columns = getComputedStyle(split!).gridTemplateColumns
      .split(' ')
      .filter((track) => track.length > 0);
    if (window.innerWidth < 900) {
      expect(columns.length).toBe(1);
    } else {
      expect(columns.length).toBe(2);
    }
  });
});
