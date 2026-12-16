import { TestBed } from '@angular/core/testing';
import { CheckAnswer } from '../models';
import { DelictStructureService } from '../services/delict-structure.service';
import { assessDelict } from './delict-structure-engine';
import { JUSTIFICATIONS, getDelict } from '../data/delict-structure.data';

/**
 * Abschlussprüfung: Regressionstests für die in Phase 7 korrigierten Punkte
 * O2 (gescheiterter Rechtfertigungsgrund), O3 (§ 239 Abs. 3–5, § 249 Abs. 2,
 * § 154 Abs. 2), O4 (Subsidiarität § 246, § 265a), O5 (§ 267 Gebrauchen) und
 * O6 (§ 250 Abs. 2 Nr. 2 requires Bandenraub).
 */
describe('Deliktsaufbau – Abschlussprüfung', () => {
  let service: DelictStructureService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(DelictStructureService);
  });

  afterEach(() => sessionStorage.clear());

  function answerDelict(delictId: string, overrides: Record<string, CheckAnswer> = {}) {
    const delict = getDelict(delictId)!;
    for (const check of delict.checks) {
      service.answerTatbestand(check.id, overrides[check.id] ?? 'JA');
    }
  }

  function answerJustification(groundId: string, overrides: Record<string, CheckAnswer> = {}) {
    const ground = JUSTIFICATIONS.find((entry) => entry.id === groundId)!;
    for (const check of ground.checks) {
      service.answerJustification(check.id, overrides[check.id] ?? 'JA');
    }
  }

  function answerGuilt() {
    for (const id of ['guilt-19', 'guilt-20-biologisch', 'guilt-20-psychologisch', 'guilt-21']) {
      service.answerGuilt(id, 'NEIN');
    }
    service.selectExcuse(null);
  }

  function hintText(delictId: string): string {
    return (getDelict(delictId)?.hints ?? []).join(' ');
  }

  describe('O2 – gescheiterter Rechtfertigungsgrund wird benannt', () => {
    it('nennt bei § 242 StGB die verneinte Voraussetzung der Notwehr', () => {
      service.selectDelict('diebstahl');
      answerDelict('diebstahl');
      service.goToStage('RECHTFERTIGUNG');
      service.selectJustification('notwehr');
      answerJustification('notwehr', { 'nw-erforderlichkeit': 'NEIN' });
      service.goToStage('SCHULD');
      answerGuilt();

      const assessment = service.assessment()!;

      expect(assessment.outcome).toBe('STRAFBAR');
      expect(assessment.reasons.join(' ')).toContain('Notwehr (§ 32 StGB) greift nicht');
      expect(assessment.reasons.join(' ')).toContain('Erforderlichkeit');
    });

    it('nennt keinen scheiternden Grund, wenn keiner ausgewählt wurde', () => {
      service.selectDelict('diebstahl');
      answerDelict('diebstahl');
      service.goToStage('RECHTFERTIGUNG');
      service.selectJustification(null);

      expect(service.assessment()!.reasons.join(' ')).not.toContain('greift nicht');
    });

    it('nennt keinen scheiternden Grund, wenn der Grund durchgreift', () => {
      service.selectDelict('diebstahl');
      answerDelict('diebstahl');
      service.goToStage('RECHTFERTIGUNG');
      service.selectJustification('notwehr');
      answerJustification('notwehr');

      const assessment = service.assessment()!;

      expect(assessment.outcome).toBe('GERECHTFERTIGT');
      expect(assessment.reasons.join(' ')).not.toContain('greift nicht');
    });

    it('nennt keine Merkmale, die für das Delikt ausgeblendet sind', () => {
      const delict = getDelict('diebstahl')!;
      const assessment = assessDelict(
        delict,
        Object.fromEntries(delict.checks.map((check) => [check.id, 'JA' as CheckAnswer])),
        {},
        'einwilligung',
        Object.fromEntries(
          JUSTIFICATIONS.find((ground) => ground.id === 'einwilligung')!.checks.map((check) => [
            check.id,
            'NEIN' as CheckAnswer,
          ]),
        ),
        {},
        null,
        {},
      );
      const reasons = assessment.reasons.join(' ');

      expect(reasons).toContain('greift nicht');
      expect(reasons).not.toContain('gute Sitten');
    });
  });

  describe('O3 – Hinweise zu Strafzumessungsregeln', () => {
    it('nennt bei jeder Norm mit Versuchsklausel den strafbaren Versuch', () => {
      const withVersuchClause = [
        'koerperverletzung',
        'gefaehrliche-koerperverletzung',
        'freiheitsberaubung',
        'diebstahl',
        'diebstahl-244',
        'unterschlagung',
        'erpressung',
        'hehlerei',
        'betrug',
        'leistungserschleichung',
        'urkundenfaelschung',
        'ausweispapier-missbrauch',
        'sachbeschaedigung',
      ];

      for (const id of withVersuchClause) {
        expect(hintText(id)).withContext(id).toContain('Versuch');
      }
    });

    it('§ 239 StGB nennt Absatz 2 bis 5', () => {
      const hints = hintText('freiheitsberaubung');

      expect(hints).toContain('Absatz 2');
      expect(hints).toContain('Absatz 3');
      expect(hints).toContain('länger als eine Woche');
      expect(hints).toContain('schwere Gesundheitsschädigung');
      expect(hints).toContain('Absatz 4');
      expect(hints).toContain('nicht unter drei Jahren');
      expect(hints).toContain('Absatz 5');
      expect(hints).toContain('sechs Monate bis fünf Jahre');
    });

    it('§ 249 StGB nennt Absatz 2', () => {
      const hints = hintText('raub');

      expect(hints).toContain('Absatz 2');
      expect(hints).toContain('sechs Monaten bis zu fünf Jahren');
    });

    it('§ 154 StGB nennt Absatz 2', () => {
      const hints = hintText('meineid');

      expect(hints).toContain('Absatz 2');
      expect(hints).toContain('sechs Monaten bis zu fünf Jahren');
    });

    it('Hinweise erreichen den Lernenden über die Auswertung', () => {
      service.selectDelict('freiheitsberaubung');
      answerDelict('freiheitsberaubung');
      service.goToStage('RECHTFERTIGUNG');
      service.selectJustification(null);
      service.goToStage('ERGEBNIS');

      expect(service.assessment()!.notes.join(' ')).toContain('Absatz 3');
    });
  });

  describe('O4 – Subsidiaritätsklauseln', () => {
    it('§ 246 StGB nennt die Subsidiarität und die Absätze 2 und 3', () => {
      const hints = hintText('unterschlagung');

      expect(hints).toContain('Subsidiaritätsklausel');
      expect(hints).toContain('schwererer Strafe');
      expect(hints).toContain('§ 242 StGB');
      expect(hints).toContain('anvertraut');
      expect(hints).toContain('Absatz 3');
    });

    it('§ 265a StGB nennt die Subsidiarität gegenüber § 263 StGB', () => {
      const hints = hintText('leistungserschleichung');

      expect(hints).toContain('Subsidiarität');
      expect(hints).toContain('schwererer Strafe');
      expect(hints).toContain('§ 263 StGB');
    });
  });

  describe('O5 – § 267 StGB: Gebrauchen setzt eine Urkunde voraus', () => {
    it('verknüpft das Gebrauchen mit der Urkunde', () => {
      const check = getDelict('urkundenfaelschung')!.checks.find((entry) => entry.id === 'obj-gebrauch')!;

      expect(check.requires).toEqual(['obj-urkunde']);
      expect(check.explanation).toContain('unechte');
      expect(check.explanation).toContain('verfälschte');
    });

    it('meldet den Widerspruch, wenn das Gebrauchen ohne Urkunde bejaht wird', () => {
      service.selectDelict('urkundenfaelschung');
      answerDelict('urkundenfaelschung', { 'obj-urkunde': 'NEIN', 'obj-gebrauch': 'JA' });

      const notes = service.assessment()!.notes.join(' ');

      expect(notes).toContain('Widersprüchliche Angaben');
      expect(notes).toContain('Gebrauch zur Täuschung im Rechtsverkehr');
    });
  });

  describe('O6 – § 250 Abs. 2 Nr. 2 StGB setzt den Bandenraub voraus', () => {
    it('verknüpft den Bandenraub mit Waffe mit Absatz 1 Nr. 2', () => {
      const check = getDelict('raub-250')!.checks.find((entry) => entry.id === 'qual-250-bande-waffe')!;

      expect(check.requires).toEqual(['qual-250-bande']);
    });

    it('meldet den Widerspruch, wenn Absatz 2 Nr. 2 ohne Bandenraub bejaht wird', () => {
      service.selectDelict('raub-250');
      answerDelict('raub-250', { 'qual-250-bande': 'NEIN', 'qual-250-bande-waffe': 'JA' });

      const notes = service.assessment()!.notes.join(' ');

      expect(notes).toContain('Widersprüchliche Angaben');
      expect(notes).toContain('Bandenraub mit Waffe');
    });

    it('wertet Absatz 2 Nr. 2 ohne Bandenraub nicht als erfüllt', () => {
      service.selectDelict('raub-250');
      answerDelict('raub-250', {
        'qual-250-bande': 'NEIN',
        'qual-250-bande-waffe': 'JA',
        'qual-250-waffe-verwendet': 'NEIN',
        'qual-250-misshandlung': 'NEIN',
        'qual-250-todesgefahr': 'NEIN',
        'qual-250-waffe-bei-sich': 'NEIN',
        'qual-250-werkzeug': 'NEIN',
        'qual-250-gesundheitsgefahr': 'NEIN',
      });

      expect(service.assessment()!.outcome).toBe('GRUNDTATBESTAND');
    });
  });
});
