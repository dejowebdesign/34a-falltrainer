import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DelictFactChoiceComponent } from './delict-fact-choice.component';
import { DelictCaseFact } from '../../core/models';

const FACTS: DelictCaseFact[] = [
  { id: 'f1', text: 'Der Kunde steckt die Flasche in die Jackentasche.', relevant: true },
  { id: 'f2', text: 'Die Flasche gehört dem Markt und steht zum Verkauf.', relevant: true },
  { id: 'f3', text: 'Der Kunde trägt eine rote Jacke.', relevant: false },
];

describe('DelictFactChoiceComponent', () => {
  let fixture: ComponentFixture<DelictFactChoiceComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [DelictFactChoiceComponent] }).compileComponents();
    fixture = TestBed.createComponent(DelictFactChoiceComponent);
    host = fixture.nativeElement as HTMLElement;
    fixture.componentRef.setInput('facts', FACTS);
    fixture.componentRef.setInput('relevantIds', ['f1', 'f2']);
    fixture.componentRef.setInput('selected', []);
    fixture.detectChanges();
  });

  function chips(): HTMLButtonElement[] {
    return Array.from(host.querySelectorAll<HTMLButtonElement>('.fact'));
  }

  it('zeigt alle Tatsachen des Falls ohne vorzeitige Auswertung', () => {
    expect(chips().length).toBe(3);
    expect(host.querySelector('.facts__result')).toBeNull();
    expect(host.querySelectorAll('.fact--key').length).toBe(0);
    expect(chips()[0].getAttribute('aria-pressed')).toBe('false');
  });

  it('meldet die Auswahl als neue Liste', () => {
    const emitted: string[][] = [];
    fixture.componentInstance.selectionChange.subscribe((value) => emitted.push(value));

    chips()[0].click();
    expect(emitted).toEqual([['f1']]);

    fixture.componentRef.setInput('selected', ['f1']);
    fixture.detectChanges();
    chips()[0].click();
    expect(emitted[1]).toEqual([]);
  });

  it('markiert nach der Antwort entscheidende und falsche Tatsachen', () => {
    fixture.componentRef.setInput('selected', ['f1', 'f3']);
    fixture.componentRef.setInput('evaluated', true);
    fixture.detectChanges();

    expect(host.querySelectorAll('.fact--key').length).toBe(2);
    expect(host.querySelectorAll('.fact--miss').length).toBe(1);
    expect(host.querySelector('.facts__result')?.textContent).toContain(
      '1 von 2 entscheidenden Tatsachen zugeordnet.',
    );
    expect(host.querySelector('.facts__result')?.textContent).toContain(
      'Eine entscheidende Tatsache fehlt noch.',
    );
    expect(host.querySelector('.facts__result')?.textContent).toContain(
      '1 gewählte Tatsache ist nicht entscheidend.',
    );
  });

  it('bestätigt eine vollständige Zuordnung', () => {
    fixture.componentRef.setInput('selected', ['f1', 'f2']);
    fixture.componentRef.setInput('evaluated', true);
    fixture.detectChanges();

    expect(host.querySelector('.facts__result')?.textContent).toContain(
      'Alle 2 entscheidenden Tatsachen zugeordnet.',
    );
    expect(host.querySelector('.facts__result--partial')).toBeNull();
  });

  it('sperrt die Zuordnung, solange das Merkmal nicht prüfbar ist', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    expect(chips().every((chip) => chip.disabled)).toBe(true);
  });
});
