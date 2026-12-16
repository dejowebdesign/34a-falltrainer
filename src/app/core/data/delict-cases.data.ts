import { CaseLevel, CaseLevelInfo, DelictCase } from '../models';

/**
 * Fallarbeit im Deliktsaufbau.
 *
 * Die Fälle sind Seed-Daten und verweisen ausschließlich auf Straftatbestände
 * und Prüfmerkmale aus `delict-structure.data.ts`. Sie sind bewusst kurz: Der
 * Sachverhalt enthält die Tatsachen, die für die Prüfung entscheidend sind,
 * und einige, die es nicht sind.
 *
 * Jede Lösung nennt die Antworten, die zu dem dokumentierten Ergebnis führen;
 * `delict-cases.data.spec.ts` prüft das gegen die Prüfungslogik. Rechtsgrundlage
 * der Fälle sind ausschließlich die Normen des Katalogs.
 */

export const CASE_LEVELS: Record<CaseLevel, CaseLevelInfo> = {
  1: {
    label: 'Niveau 1 – Geführte Falllösung',
    short: 'Geführt',
    description:
      'Der Straftatbestand ist vorgegeben. Sie prüfen Merkmal für Merkmal und erhalten zu jeder Antwort eine Rückmeldung.',
  },
  2: {
    label: 'Niveau 2 – Selbstständige Fallprüfung',
    short: 'Selbstständig',
    description:
      'Sie erkennen den Straftatbestand selbst, ordnen die entscheidenden Tatsachen zu und prüfen die drei Stufen eigenständig.',
  },
  3: {
    label: 'Niveau 3 – Komplexe Fallkonstellationen',
    short: 'Komplex',
    description:
      'Mehrere Taten, ähnliche Straftatbestände und nicht entscheidende Tatsachen sind auseinanderzuhalten.',
  },
};

const marktDiebstahl: DelictCase = {
  id: 'fall-markt-diebstahl',
  level: 1,
  title: 'Flasche im Supermarkt',
  learningGoal:
    'Die fünf Merkmale des Diebstahls in der richtigen Reihenfolge prüfen und entscheidende von unerheblichen Tatsachen trennen.',
  situation:
    'Ein Kunde steckt in einem Supermarkt eine Flasche Spirituosen in die Jackentasche, geht an der Kasse vorbei, ohne zu bezahlen, und will den Markt verlassen. Die Sicherheitskraft hält ihn am Ausgang an.',
  facts: [
    { id: 'f1', text: 'Der Kunde steckt die Flasche in die Jackentasche.', relevant: true },
    {
      id: 'f2',
      text: 'Die Flasche gehört dem Markt und steht zum Verkauf.',
      relevant: true,
    },
    {
      id: 'f3',
      text: 'Der Kunde geht an der Kasse vorbei, ohne zu bezahlen.',
      relevant: true,
    },
    {
      id: 'f4',
      text: 'Er will den Markt mit der Flasche verlassen und sie behalten.',
      relevant: true,
    },
    {
      id: 'f5',
      text: 'Der Markt schließt um 20:00 Uhr.',
      relevant: false,
      note: 'Der Zeitpunkt ändert am Tatbestand nichts.',
    },
    {
      id: 'f6',
      text: 'Der Kunde trägt eine rote Jacke.',
      relevant: false,
      note: 'Äußere Merkmale der Person sind für die Prüfung ohne Bedeutung.',
    },
  ],
  delictIds: ['diebstahl'],
  givenDelict: true,
  factLinks: [
    { checkId: 'obj-fremde-sache', factIds: ['f1', 'f2'] },
    { checkId: 'obj-wegnahme', factIds: ['f3'] },
    { checkId: 'subj-zueignungsabsicht', factIds: ['f4'] },
  ],
  solutions: [
    {
      delictId: 'diebstahl',
      tatbestandAnswers: {
        'obj-fremde-sache': 'JA',
        'obj-wegnahme': 'JA',
        'subj-vorsatz': 'JA',
        'subj-zueignungsabsicht': 'JA',
        'subj-zueignung-rechtswidrig': 'JA',
      },
      guiltAnswers: {
        'guilt-19': 'NEIN',
        'guilt-20-biologisch': 'NEIN',
        'guilt-20-psychologisch': 'NEIN',
        'guilt-21': 'NEIN',
      },
      expectedOutcome: 'STRAFBAR',
      reasoning:
        'Die Flasche ist eine fremde bewegliche Sache. Mit dem Passieren der Kasse ohne Bezahlung bricht der Kunde den Gewahrsam des Marktes und begründet eigenen Gewahrsam. Er handelt vorsätzlich und will die Flasche dauerhaft für sich behalten; ein Recht zur Zueignung hat er nicht. Rechtswidrigkeit und Schuld sind nicht ausgeschlossen.',
    },
  ],
  typicalMistakes: [
    'Den Diebstahl mit Betrug verwechseln: Es gibt keine Täuschung und keine Vermögensverfügung, sondern eine Wegnahme.',
    'Zueignungsabsicht mit Bereicherungsabsicht gleichsetzen – der Diebstahl verlangt keine Bereicherung.',
    'Den Wert der Sache als Tatbestandsmerkmal behandeln; er ist keines.',
  ],
  scenarioId: 'ladendiebstahl',
};

const rempelei: DelictCase = {
  id: 'fall-rempelei',
  level: 1,
  title: 'Faustschlag im Gastraum',
  learningGoal:
    'Die Alternativen der Körperverletzung unterscheiden: Körperliche Misshandlung oder Gesundheitsschädigung – eine genügt.',
  situation:
    'In einem Gastraum schlägt ein Gast einem anderen unvermittelt mit der Faust ins Gesicht. Der Getroffene hat kurz Schmerzen; eine Verletzung entsteht nicht.',
  facts: [
    { id: 'f1', text: 'Der Gast schlägt mit der Faust zu.', relevant: true },
    { id: 'f2', text: 'Der Schlag trifft den anderen im Gesicht.', relevant: true },
    {
      id: 'f3',
      text: 'Der Getroffene hat kurz Schmerzen; eine Verletzung entsteht nicht.',
      relevant: true,
    },
    {
      id: 'f4',
      text: 'Der Getroffene hatte den Gast zuvor lautstark beleidigt.',
      relevant: false,
      note: 'Der Anlass erklärt die Tat, beseitigt aber weder Tatbestand noch Schuld. Eine Beleidigung ist keine Rechtfertigung für einen Schlag.',
    },
    {
      id: 'f5',
      text: 'Der Gastraum war an diesem Abend voll besetzt.',
      relevant: false,
      note: 'Für die Prüfung der Körperverletzung ohne Bedeutung.',
    },
  ],
  delictIds: ['koerperverletzung'],
  givenDelict: true,
  factLinks: [
    { checkId: 'kv-misshandlung', factIds: ['f1', 'f2'] },
    { checkId: 'kv-gesundheitsschaedigung', factIds: ['f3'] },
  ],
  solutions: [
    {
      delictId: 'koerperverletzung',
      tatbestandAnswers: {
        'kv-misshandlung': 'JA',
        'kv-gesundheitsschaedigung': 'NEIN',
        'subj-vorsatz': 'JA',
      },
      guiltAnswers: {
        'guilt-19': 'NEIN',
        'guilt-20-biologisch': 'NEIN',
        'guilt-20-psychologisch': 'NEIN',
        'guilt-21': 'NEIN',
      },
      expectedOutcome: 'STRAFBAR',
      reasoning:
        'Der Faustschlag ist eine üble, unangemessene Behandlung und beeinträchtigt das körperliche Wohlbefinden; damit liegt eine körperliche Misshandlung vor. Eine Gesundheitsschädigung ist nicht festzustellen, weil keine Verletzung entstanden ist. Innerhalb der Alternative genügt ein Merkmal, sodass der Tatbestand erfüllt ist. Der Gast handelte vorsätzlich.',
    },
  ],
  typicalMistakes: [
    'Annehmen, körperliche Misshandlung und Gesundheitsschädigung müssten beide vorliegen.',
    'Eine Beleidigung des Opfers als Rechtfertigung ansehen.',
  ],
  scenarioId: 'koerperlicher-angriff',
};

const attestFaelschung: DelictCase = {
  id: 'fall-attest-faelschung',
  level: 2,
  title: 'Verändertes Attest',
  learningGoal:
    'Aus einem Sachverhalt den passenden Straftatbestand ableiten und die Urkundenfälschung von Betrug und Diebstahl abgrenzen.',
  situation:
    'Ein Arbeitnehmer verändert auf der Arbeitsunfähigkeitsbescheinigung eines Kollegen das Datum, sodass sie zwei weitere Wochen umfasst, und legt sie seinem Arbeitgeber vor, um weiter Lohn zu erhalten.',
  facts: [
    {
      id: 'f1',
      text: 'Die Bescheinigung trägt Datum und Unterschrift des Arztes und ist für den Arbeitgeber bestimmt.',
      relevant: true,
    },
    { id: 'f2', text: 'Der Arbeitnehmer ändert das Datum der Bescheinigung.', relevant: true },
    {
      id: 'f3',
      text: 'Er legt die veränderte Bescheinigung dem Arbeitgeber vor.',
      relevant: true,
    },
    {
      id: 'f4',
      text: 'Er will damit den Eindruck erwecken, er sei länger arbeitsunfähig.',
      relevant: true,
    },
    {
      id: 'f5',
      text: 'Der Arbeitgeber zweifelt ohnehin an der Krankheit.',
      relevant: false,
      note: 'Zweifel des Arbeitgebers ändern nichts daran, dass die veränderte Urkunde gebraucht wurde.',
    },
    {
      id: 'f6',
      text: 'Der Kollege ist mit der Veränderung nicht einverstanden.',
      relevant: false,
      note: 'Die fehlende Zustimmung ist für die Urkundenfälschung nicht entscheidend; geschützt ist das Vertrauen des Rechtsverkehrs.',
    },
  ],
  delictIds: ['urkundenfaelschung'],
  givenDelict: false,
  factLinks: [
    { checkId: 'obj-urkunde', factIds: ['f1'] },
    { checkId: 'obj-verfaelscht', factIds: ['f2'] },
    { checkId: 'obj-gebrauch', factIds: ['f3'] },
  ],
  solutions: [
    {
      delictId: 'urkundenfaelschung',
      tatbestandAnswers: {
        'obj-urkunde': 'JA',
        'obj-unecht': 'NEIN',
        'obj-verfaelscht': 'JA',
        'obj-gebrauch': 'JA',
        'subj-taeuschungsabsicht': 'JA',
        'subj-vorsatz': 'JA',
      },
      guiltAnswers: {
        'guilt-19': 'NEIN',
        'guilt-20-biologisch': 'NEIN',
        'guilt-20-psychologisch': 'NEIN',
        'guilt-21': 'NEIN',
      },
      expectedOutcome: 'STRAFBAR',
      reasoning:
        'Die Arbeitsunfähigkeitsbescheinigung ist eine Urkunde, weil sie die Erklärung des Arztes verkörpert und im Rechtsverkehr Beweis erbringt. Der Arbeitnehmer verändert eine echte Urkunde und gebraucht sie anschließend zur Täuschung im Rechtsverkehr. Damit ist die Urkundenfälschung erfüllt.',
    },
  ],
  typicalMistakes: [
    'Auf Betrug prüfen, weil ein Vermögensvorteil erstrebt wird – der Sachverhalt trägt die Urkundenfälschung, der Vermögensschaden ist nicht dargestellt.',
    'Auf Diebstahl prüfen, obwohl keine Sache weggenommen wird.',
    'Die veränderte Bescheinigung als „unechte“ Urkunde einordnen; verändert wird eine echte Urkunde.',
  ],
};

const hausverbot: DelictCase = {
  id: 'fall-hausverbot',
  level: 2,
  title: 'Hausverbot missachtet',
  learningGoal:
    'Den Hausfriedensbruch erkennen und die beiden Begehungsformen Eindringen und Verweilen unterscheiden.',
  situation:
    'Gegen einen Mann besteht ein schriftliches Hausverbot für eine Filiale. Er betritt die Filiale erneut und setzt sich, nachdem die Sicherheitskraft ihn zum Gehen aufgefordert hat, in den Wartebereich.',
  facts: [
    { id: 'f1', text: 'Gegen den Mann besteht ein wirksames Hausverbot.', relevant: true },
    {
      id: 'f2',
      text: 'Die Filiale ist ein für den Publikumsverkehr geöffneter Geschäftsraum.',
      relevant: true,
    },
    { id: 'f3', text: 'Er betritt die Filiale trotz des Verbots.', relevant: true },
    {
      id: 'f4',
      text: 'Auf die Aufforderung der Sicherheitskraft verlässt er die Filiale nicht.',
      relevant: true,
    },
    {
      id: 'f5',
      text: 'Er trägt ein Paket bei sich.',
      relevant: false,
      note: 'Der Inhalt des Pakets ist für den Hausfriedensbruch ohne Bedeutung.',
    },
    {
      id: 'f6',
      text: 'Die Filiale liegt in einem Einkaufszentrum.',
      relevant: false,
      note: 'Die Lage ändert nichts an der Eigenschaft als geschützter Raum.',
    },
  ],
  delictIds: ['hausfriedensbruch'],
  givenDelict: false,
  factLinks: [
    { checkId: 'obj-geschuetzter-raum', factIds: ['f2'] },
    { checkId: 'obj-eindringen', factIds: ['f3'] },
    { checkId: 'obj-verweilen', factIds: ['f4'] },
  ],
  solutions: [
    {
      delictId: 'hausfriedensbruch',
      tatbestandAnswers: {
        'obj-geschuetzter-raum': 'JA',
        'obj-eindringen': 'JA',
        'obj-verweilen': 'JA',
        'subj-vorsatz': 'JA',
      },
      guiltAnswers: {
        'guilt-19': 'NEIN',
        'guilt-20-biologisch': 'NEIN',
        'guilt-20-psychologisch': 'NEIN',
        'guilt-21': 'NEIN',
      },
      expectedOutcome: 'STRAFBAR',
      reasoning:
        'Die Filiale ist ein geschützter Raum, weil der Betreiber über den Zutritt bestimmt. Der Mann betritt sie gegen das Hausverbot und bleibt trotz Aufforderung. Beide Begehungsformen sind erfüllt; eine genügt. Er handelt vorsätzlich.',
    },
  ],
  typicalMistakes: [
    'Nach einer Sache suchen und deshalb Diebstahl prüfen.',
    'Annehmen, ein Hausverbot müsse von der Polizei ausgesprochen oder ausgeschildert sein.',
    'Die Aufforderung zum Gehen als Tatbestandsmerkmal des Eindringens ansehen – sie gehört zum Verweilen.',
  ],
  scenarioId: 'hausverbot',
};

const diskoFlasche: DelictCase = {
  id: 'fall-disko-flasche',
  level: 3,
  title: 'Flasche und Handy vor der Diskothek',
  learningGoal:
    'Zwei Taten auseinanderhalten, die Qualifikation der gefährlichen Körperverletzung statt des Grunddelikts prüfen und einen Raub ablehnen, wenn die Gewalt nicht der Wegnahme dient.',
  situation:
    'Vor einer Diskothek schlägt ein Mann einem anderen mit einer Glasflasche auf den Kopf; es entsteht eine stark blutende Kopfwunde. Als der Verletzte am Boden sitzt, nimmt der Mann ihm das Mobiltelefon aus der Hand und geht davon.',
  facts: [
    { id: 'f1', text: 'Er schlägt mit einer Glasflasche auf den Kopf des anderen.', relevant: true },
    {
      id: 'f2',
      text: 'Die Flasche ist aus Glas und zerbricht beim Schlag.',
      relevant: true,
    },
    { id: 'f3', text: 'Es entsteht eine stark blutende Kopfwunde.', relevant: true },
    {
      id: 'f4',
      text: 'Er nimmt das Mobiltelefon an sich und geht davon.',
      relevant: true,
    },
    { id: 'f5', text: 'Das Mobiltelefon gehört dem Verletzten.', relevant: true },
    {
      id: 'f6',
      text: 'Der Schlag erfolgte zuerst; erst danach nahm er das Telefon an sich.',
      relevant: true,
      note: 'Die Gewalt diente nicht der Wegnahme. Deshalb ist der Raub nicht zu prüfen; Körperverletzung und Diebstahl stehen nebeneinander.',
    },
    {
      id: 'f7',
      text: 'Die Diskothek war an diesem Abend ausverkauft.',
      relevant: false,
      note: 'Für beide Taten ohne Bedeutung.',
    },
  ],
  delictIds: ['gefaehrliche-koerperverletzung', 'diebstahl'],
  givenDelict: false,
  factLinks: [
    { checkId: 'kv-misshandlung', factIds: ['f1', 'f3'] },
    { checkId: 'qual-224-waffe', factIds: ['f1', 'f2'] },
    { checkId: 'obj-fremde-sache', factIds: ['f5'] },
    { checkId: 'obj-wegnahme', factIds: ['f4'] },
  ],
  solutions: [
    {
      delictId: 'gefaehrliche-koerperverletzung',
      tatbestandAnswers: {
        'kv-misshandlung': 'JA',
        'kv-gesundheitsschaedigung': 'NEIN',
        'qual-224-gift': 'NEIN',
        'qual-224-waffe': 'JA',
        'qual-224-ueberfall': 'NEIN',
        'qual-224-gemeinschaftlich': 'NEIN',
        'qual-224-lebensgefahr': 'NEIN',
        'subj-vorsatz': 'JA',
      },
      guiltAnswers: {
        'guilt-19': 'NEIN',
        'guilt-20-biologisch': 'NEIN',
        'guilt-20-psychologisch': 'NEIN',
        'guilt-21': 'NEIN',
      },
      expectedOutcome: 'STRAFBAR',
      reasoning:
        'Der Schlag mit einer Glasflasche auf den Kopf ist eine körperliche Misshandlung und zugleich eine gefährliche Körperverletzung, weil die Flasche als gefährliches Werkzeug verwendet wird. Geprüft wird deshalb § 224 StGB, nicht nur das Grunddelikt des § 223 StGB.',
    },
    {
      delictId: 'diebstahl',
      tatbestandAnswers: {
        'obj-fremde-sache': 'JA',
        'obj-wegnahme': 'JA',
        'subj-vorsatz': 'JA',
        'subj-zueignungsabsicht': 'JA',
        'subj-zueignung-rechtswidrig': 'JA',
      },
      guiltAnswers: {
        'guilt-19': 'NEIN',
        'guilt-20-biologisch': 'NEIN',
        'guilt-20-psychologisch': 'NEIN',
        'guilt-21': 'NEIN',
      },
      expectedOutcome: 'STRAFBAR',
      reasoning:
        'Das Mobiltelefon ist eine fremde bewegliche Sache. Mit dem Nehmen bricht er den Gewahrsam des Verletzten und begründet eigenen; er will das Gerät behalten. Ein Raub liegt nicht vor, weil die Gewalt vor der Wegnahme lag und nicht zu ihr gehörte.',
    },
  ],
  typicalMistakes: [
    'Beim Grunddelikt § 223 StGB stehen bleiben und die Qualifikation des § 224 StGB übersehen.',
    'Raub prüfen, obwohl zwischen Gewalt und Wegnahme kein finaler Zusammenhang besteht.',
    'Aus zwei Taten eine einzige machen – Körperverletzung und Diebstahl sind getrennt zu prüfen.',
  ],
};

const notwehrexzess: DelictCase = {
  id: 'fall-notwehrexzess',
  level: 3,
  title: 'Schlag nach beendetem Angriff',
  learningGoal:
    'Notwehr und Notwehrexzess auseinanderhalten und erkennen, dass eine beendete Notwehrlage weder § 32 noch § 33 StGB trägt.',
  situation:
    'In einer Bar schubst ein Gast einen anderen. Der Geschubste schlägt zurück, der Angreifer weicht zurück und will die Bar verlassen. Der Geschubste läuft ihm nach und schlägt ihm von hinten mit der Faust ins Gesicht; es entsteht eine Platzwunde. Zu prüfen ist dieser zweite Schlag.',
  facts: [
    {
      id: 'f1',
      text: 'Der zweite Schlag erfolgte, als der Angreifer bereits zurückwich und die Bar verlassen wollte.',
      relevant: true,
    },
    { id: 'f2', text: 'Der Schlag traf das Gesicht und führte zu einer Platzwunde.', relevant: true },
    {
      id: 'f3',
      text: 'Der Geschubste handelte aus Wut über den vorangegangenen Schubs.',
      relevant: true,
      note: 'Wut ist keine Verwirrung, Furcht oder Schrecken im Sinne des § 33 StGB.',
    },
    {
      id: 'f4',
      text: 'Zwischen dem Schubs und dem zweiten Schlag lagen nur wenige Sekunden.',
      relevant: false,
      note: 'Entscheidend ist nicht die Zeit, sondern dass der Angriff beendet war.',
    },
    {
      id: 'f5',
      text: 'Die Bar war gut besucht.',
      relevant: false,
      note: 'Für die Prüfung ohne Bedeutung.',
    },
  ],
  delictIds: ['koerperverletzung'],
  givenDelict: false,
  factLinks: [
    { checkId: 'kv-misshandlung', factIds: ['f1', 'f2'] },
    { checkId: 'subj-vorsatz', factIds: ['f3'] },
  ],
  solutions: [
    {
      delictId: 'koerperverletzung',
      tatbestandAnswers: {
        'kv-misshandlung': 'JA',
        'kv-gesundheitsschaedigung': 'JA',
        'subj-vorsatz': 'JA',
      },
      justificationId: 'notwehr',
      justificationAnswers: {
        'nw-angriff-gegenwaertig': 'NEIN',
        'nw-angriff-rechtswidrig': 'JA',
        'nw-verteidigung': 'JA',
        'nw-erforderlichkeit': 'NEIN',
        'nw-gebotenheit': 'NEIN',
      },
      guiltAnswers: {
        'guilt-19': 'NEIN',
        'guilt-20-biologisch': 'NEIN',
        'guilt-20-psychologisch': 'NEIN',
        'guilt-21': 'NEIN',
      },
      excuseId: 'notwehrexzess',
      excuseAnswers: {
        'nx-notwehrlage': 'NEIN',
        'nx-grenzueberschreitung': 'JA',
        'nx-verwirrung': 'NEIN',
      },
      expectedOutcome: 'STRAFBAR',
      reasoning:
        'Der zweite Schlag führte zu einer Platzwunde und damit zu einer Gesundheitsschädigung; der Tatbestand des § 223 StGB ist erfüllt. Notwehr scheitert, weil der Angriff beendet war und kein gegenwärtiger Angriff mehr vorlag. Auch § 33 StGB greift nicht: Es fehlt bereits die Notwehrlage, und der Täter handelte aus Wut, nicht aus Verwirrung, Furcht oder Schrecken. Die Tat ist deshalb strafbar.',
    },
  ],
  typicalMistakes: [
    'Den ersten, gerechtfertigten Schlag auf den zweiten übertragen.',
    '§ 33 StGB schon dann annehmen, wenn der Täter die Grenze überschreitet – erforderlich ist zusätzlich ein asthenischer Affekt.',
    'Die Beendigung des Angriffs mit der Dauer der Auseinandersetzung verwechseln.',
  ],
};

export const DELICT_CASES: readonly DelictCase[] = [
  marktDiebstahl,
  rempelei,
  attestFaelschung,
  hausverbot,
  diskoFlasche,
  notwehrexzess,
];

export function getDelictCase(id: string | null | undefined): DelictCase | undefined {
  if (!id) return undefined;
  return DELICT_CASES.find((entry) => entry.id === id);
}

/** Fälle eines Niveaus, in der Reihenfolge der Datei. */
export function casesByLevel(level: CaseLevel): readonly DelictCase[] {
  return DELICT_CASES.filter((entry) => entry.level === level);
}

/** Musterlösung eines Falls für ein Delikt. */
export function caseSolutionFor(
  delictCase: DelictCase,
  delictId: string | null | undefined,
): DelictCase['solutions'][number] | undefined {
  if (!delictId) return undefined;
  return delictCase.solutions.find((entry) => entry.delictId === delictId);
}
