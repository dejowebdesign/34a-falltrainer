import {
  CheckGroup,
  DelictCheck,
  DelictDefinition,
  ExcuseGround,
  GuiltCheck,
  JustificationGround,
} from '../models';

/**
 * Deliktstoff der Lernseite „Deliktsaufbau“.
 *
 * Inhaltliche Grenze ist der DIHK-Rahmenstoffplan für die Sachkundeprüfung im
 * Bewachungsgewerbe. Die Merkmale folgen der geltenden Gesetzesfassung; der
 * Wortlaut der Normen stammt aus `legal-norms.data.ts` (Knowledge Base
 * V5.3.1), soweit dort vorhanden.
 */

type CheckInput = Omit<DelictCheck, 'level'>;

const obj = (check: CheckInput): DelictCheck => ({ ...check, level: 'OBJEKTIV' });
const subj = (check: CheckInput): DelictCheck => ({ ...check, level: 'SUBJEKTIV' });

const vorsatz: DelictCheck = subj({
  id: 'subj-vorsatz',
  label: 'Vorsatz',
  question: 'Handelte der Täter vorsätzlich?',
  explanation:
    'Vorsatz liegt vor, wenn der Täter die objektiven Merkmale kennt und ihre Verwirklichung mindestens billigend in Kauf nimmt (§ 15 StGB).',
  norm: '§ 15 StGB',
});

const vorsatzKv: DelictCheck = subj({
  id: 'subj-vorsatz',
  label: 'Vorsatz hinsichtlich der Körperverletzung',
  question: 'Handelte der Täter hinsichtlich der Körperverletzung vorsätzlich?',
  explanation:
    'Der Vorsatz muss die Körperverletzung (§ 223 StGB) umfassen. Die schwere Folge nach § 226 StGB braucht nach § 18 StGB nur fahrlässig verursacht zu sein.',
  norm: '§ 15 StGB',
});

const fahrlaessigkeit: DelictCheck = subj({
  id: 'subj-fahrlaessigkeit',
  label: 'Fahrlässigkeit',
  question: 'Handelte der Täter fahrlässig?',
  explanation:
    'Fahrlässig handelt, wer die im Verkehr erforderliche Sorgfalt außer Acht lässt und den Erfolg bei pflichtgemäßer Sorgfalt vorhersehen und vermeiden könnte. Vorsatz ist dann gerade nicht erforderlich.',
  norm: '§ 15 StGB',
});

const diebstahlObjektiv: DelictCheck[] = [
  obj({
    id: 'obj-fremde-sache',
    label: 'Fremde bewegliche Sache',
    question: 'Handelt es sich um eine fremde bewegliche Sache?',
    explanation:
      'Fremd ist eine Sache, die (auch) im Eigentum eines anderen steht; beweglich ist sie, wenn sie fortgeschafft werden kann.',
    norm: '§ 242 Abs. 1 StGB',
  }),
  obj({
    id: 'obj-wegnahme',
    label: 'Wegnahme',
    question: 'Wurde die Sache weggenommen?',
    explanation:
      'Wegnahme ist der Bruch fremden und die Begründung neuen, nicht notwendig eigenen Gewahrsams.',
    norm: '§ 242 Abs. 1 StGB',
  }),
];

const diebstahlSubjektiv: DelictCheck[] = [
  vorsatz,
  subj({
    id: 'subj-zueignungsabsicht',
    label: 'Zueignungsabsicht',
    question: 'Wollte der Täter die Sache sich oder einem Dritten zueignen?',
    explanation:
      'Zueignungsabsicht verlangt die Absicht, den Sachwert dem Vermögen des Berechtigten dauerhaft zu entziehen und sich oder einem Dritten zuzuführen.',
    norm: '§ 242 Abs. 1 StGB',
  }),
  subj({
    id: 'subj-zueignung-rechtswidrig',
    label: 'Rechtswidrigkeit der Zueignung',
    question: 'War die beabsichtigte Zueignung rechtswidrig?',
    explanation:
      'Die Zueignung ist rechtswidrig, wenn der Täter keinen fälligen Anspruch auf die Sache hat – bei eigener Sache fehlt es bereits am Tatbestand.',
    norm: '§ 242 Abs. 1 StGB',
  }),
];

const noetigungsmittel: DelictCheck = obj({
  id: 'obj-noetigungsmittel',
  label: 'Nötigungsmittel',
  question: 'Wurde Gewalt gegen eine Person oder eine Drohung mit gegenwärtiger Gefahr für Leib oder Leben eingesetzt?',
  explanation:
    'Gewalt ist die körperlich wirkende Zwangswirkung; die Drohung muss eine gegenwärtige Gefahr für Leib oder Leben ankündigen. Drohungen mit anderen Übeln genügen bei § 249 StGB nicht.',
  norm: '§ 249 Abs. 1 StGB',
});

const finalzusammenhang: DelictCheck = obj({
  id: 'obj-finalzusammenhang',
  label: 'Finaler Zusammenhang',
  question: 'Diente das Nötigungsmittel gerade dazu, die Wegnahme zu ermöglichen?',
  explanation:
    'Zwischen Nötigungsmittel und Wegnahme muss ein finaler Zusammenhang bestehen: Die Gewalt oder Drohung muss das Mittel sein, um die Sache wegzunehmen.',
  norm: '§ 249 Abs. 1 StGB',
});

const diebstahl: DelictDefinition = {
  id: 'diebstahl',
  label: 'Diebstahl',
  paragraph: '§ 242 StGB',
  officialTitle: 'Diebstahl',
  normId: 'stgb-242',
  family: 'DIEBSTAHL',
  kind: 'GRUNDDELIKT',
  kindLabel: 'Grunddelikt',
  kindExplanation:
    '§ 242 StGB ist der Grundtatbestand. Alle weiteren Diebstahlsformen bauen auf diesen Merkmalen auf.',
  topic: 'Diebstahl und Unterschlagung',
  examNote: 'Kernwissen: Wegnahme fremder Sachen mit Zueignungsabsicht – häufigster Fall im Sicherheitsdienst.',
  hints: ['Absatz 2: Der Versuch ist strafbar.'],
  checks: [...diebstahlObjektiv, ...diebstahlSubjektiv],
  negligence: {
    available: false,
    note: 'Der Diebstahl ist ein reines Vorsatzdelikt; eine fahrlässige Begehungsform ist nicht mit Strafe bedroht.',
  },
  normTextSource: 'KB',
};

const diebstahl243: DelictDefinition = {
  id: 'diebstahl-243',
  label: 'Besonders schwerer Fall des Diebstahls',
  paragraph: '§ 243 StGB',
  officialTitle: 'Besonders schwerer Fall des Diebstahls',
  normId: 'stgb-243',
  family: 'DIEBSTAHL',
  kind: 'REGELBEISPIEL',
  kindLabel: 'Regelbeispiel – keine Qualifikation',
  kindExplanation:
    '§ 243 StGB ist kein eigenständiger Straftatbestand, sondern ein Regelbeispiel für einen besonders schweren Fall des Diebstahls. Es wird innerhalb des § 242 StGB geprüft; die Strafdrohung wird angehoben, der Tatbestand bleibt der Diebstahl.',
  topic: 'Diebstahl und Unterschlagung',
  examNote:
    'Prüfungsrelevant: Einbruchdiebstahl, besonders gesicherte Sachen und der Diebstahl unter Ausnutzung einer Hilflosigkeit. Wichtig ist die Abgrenzung zur Qualifikation nach § 244 StGB.',
  baseDelictId: 'diebstahl',
  hints: [
    'Liegt ein besonders schwerer Fall vor, wird der Diebstahl nach § 243 Abs. 1 Satz 1 StGB mit Freiheitsstrafe von drei Monaten bis zu zehn Jahren bestraft.',
    'Nach § 243 Abs. 2 StGB ist ein besonders schwerer Fall bei einer geringwertigen Sache ausgeschlossen; das gilt nicht für Nr. 7 (Waffen, Kriegswaffen, Sprengstoff).',
    '§ 243 StGB besteht aus Absatz 1 (Strafrahmen und Regelbeispiele) und Absatz 2 (Ausschluss bei geringwertiger Sache); weitere Absätze gibt es nicht.',
  ],
  groups: [
    {
      id: 'rb-243',
      label: 'Regelbeispiel nach § 243 Abs. 1 StGB',
      note: 'Mindestens eines der sieben Regelbeispiele muss vorliegen. Es handelt sich um eine Strafzumessungsregel, nicht um einen eigenen Tatbestand.',
      paths: [
        { ids: ['rb-243-einbruch'], excludedBy: ['rb-243-nicht-geringwertig'] },
        { ids: ['rb-243-behaeltnis'], excludedBy: ['rb-243-nicht-geringwertig'] },
        { ids: ['rb-243-gewerbsmaessig'], excludedBy: ['rb-243-nicht-geringwertig'] },
        { ids: ['rb-243-religioes'], excludedBy: ['rb-243-nicht-geringwertig'] },
        { ids: ['rb-243-bedeutung'], excludedBy: ['rb-243-nicht-geringwertig'] },
        { ids: ['rb-243-hilflosigkeit'], excludedBy: ['rb-243-nicht-geringwertig'] },
        { ids: ['rb-243-waffe'] },
      ],
    },
  ],
  checks: [
    ...diebstahlObjektiv,
    obj({
      id: 'rb-243-einbruch',
      label: 'Einbruch, Einsteigen, falscher Schlüssel oder Verborgenhalten',
      question:
        'Ist der Täter zur Ausführung in ein Gebäude, einen Dienst- oder Geschäftsraum oder einen anderen umschlossenen Raum eingebrochen, eingestiegen, mit einem falschen Schlüssel eingedrungen oder hat er sich dort verborgen gehalten?',
      explanation:
        'Regelbeispiel des § 243 Abs. 1 Nr. 1 StGB: Das Eindringen in einen umschlossenen Raum erhöht die Gefahr für das Eigentum.',
      norm: '§ 243 Abs. 1 Nr. 1 StGB',
      group: 'rb-243',
    }),
    obj({
      id: 'rb-243-behaeltnis',
      label: 'Verschlossenes Behältnis oder besondere Sicherung',
      question: 'Wurde die Sache aus einem verschlossenen Behältnis oder einer besonders gegen Wegnahme gesicherten Vorrichtung gestohlen?',
      explanation: 'Regelbeispiel des § 243 Abs. 1 Nr. 2 StGB.',
      norm: '§ 243 Abs. 1 Nr. 2 StGB',
      group: 'rb-243',
    }),
    obj({
      id: 'rb-243-gewerbsmaessig',
      label: 'Gewerbsmäßiger Diebstahl',
      question: 'Handelte der Täter gewerbsmäßig, also in der Absicht, sich aus wiederholten Diebstählen eine fortlaufende Einnahme zu verschaffen?',
      explanation: 'Regelbeispiel des § 243 Abs. 1 Nr. 3 StGB.',
      norm: '§ 243 Abs. 1 Nr. 3 StGB',
      group: 'rb-243',
    }),
    obj({
      id: 'rb-243-religioes',
      label: 'Sache aus einem Religionsraum',
      question: 'Wurde eine dem Gottesdienst gewidmete oder der religiösen Verehrung dienende Sache aus einer Kirche oder einem Religionsraum gestohlen?',
      explanation: 'Regelbeispiel des § 243 Abs. 1 Nr. 4 StGB.',
      norm: '§ 243 Abs. 1 Nr. 4 StGB',
      group: 'rb-243',
    }),
    obj({
      id: 'rb-243-bedeutung',
      label: 'Sache von Bedeutung in öffentlicher Sammlung oder Ausstellung',
      question:
        'Wurde eine Sache von Bedeutung für Wissenschaft, Kunst, Geschichte oder die technische Entwicklung gestohlen, die sich in einer allgemein zugänglichen Sammlung befindet oder öffentlich ausgestellt ist?',
      explanation:
        'Regelbeispiel des § 243 Abs. 1 Nr. 5 StGB: Erfasst sind Sachen von Bedeutung, die der Allgemeinheit in einer Sammlung oder Ausstellung zugänglich sind.',
      norm: '§ 243 Abs. 1 Nr. 5 StGB',
      group: 'rb-243',
    }),
    obj({
      id: 'rb-243-hilflosigkeit',
      label: 'Ausnutzen von Hilflosigkeit, Unglücksfall oder gemeiner Gefahr',
      question:
        'Hat der Täter gestohlen, indem er die Hilflosigkeit einer anderen Person, einen Unglücksfall oder eine gemeine Gefahr ausnutzte?',
      explanation:
        'Regelbeispiel des § 243 Abs. 1 Nr. 6 StGB: Die besondere Schutzbedürftigkeit der betroffenen Person erhöht den Unrechtsgehalt.',
      norm: '§ 243 Abs. 1 Nr. 6 StGB',
      group: 'rb-243',
    }),
    obj({
      id: 'rb-243-waffe',
      label: 'Diebstahl von Waffen, Kriegswaffen oder Sprengstoff',
      question:
        'Wurde eine erlaubnispflichtige Handfeuerwaffe, ein Maschinengewehr, eine Maschinenpistole, ein voll- oder halbautomatisches Gewehr, eine Sprengstoff enthaltende Kriegswaffe oder Sprengstoff gestohlen?',
      explanation:
        'Regelbeispiel des § 243 Abs. 1 Nr. 7 StGB: Für diese Gegenstände gilt der Ausschluss nach Absatz 2 nicht.',
      norm: '§ 243 Abs. 1 Nr. 7 StGB',
      group: 'rb-243',
    }),
    obj({
      id: 'rb-243-nicht-geringwertig',
      label: 'Keine geringwertige Sache (nur Nr. 1 bis 6)',
      question:
        'Bezieht sich die Tat auf eine Sache, die nicht geringwertig ist (Wert über der Geringwertigkeitsgrenze)?',
      explanation:
        'Nach § 243 Abs. 2 StGB ist ein besonders schwerer Fall in den Fällen des Absatzes 1 Satz 2 Nr. 1 bis 6 ausgeschlossen, wenn sich die Tat auf eine geringwertige Sache bezieht. Für Nr. 7 gilt der Ausschluss nicht.',
      norm: '§ 243 Abs. 2 StGB',
      hint: 'Diese Prüfung ist kein eigenes Tatbestandsmerkmal: Sie schließt nur die Regelbeispiele Nr. 1 bis 6 aus.',
    }),
    ...diebstahlSubjektiv,
  ],
  negligence: {
    available: false,
    note: '§ 243 StGB setzt einen vorsätzlichen Diebstahl voraus; eine fahrlässige Begehung ist nicht strafbar.',
  },
  normTextSource: 'KB',
};

const diebstahl244: DelictDefinition = {
  id: 'diebstahl-244',
  label: 'Diebstahl mit Waffen; Bandendiebstahl; Wohnungseinbruchdiebstahl',
  paragraph: '§ 244 StGB',
  officialTitle: 'Diebstahl mit Waffen; Bandendiebstahl; Wohnungseinbruchdiebstahl',
  family: 'DIEBSTAHL',
  kind: 'QUALIFIKATION',
  kindLabel: 'Qualifikation',
  kindExplanation:
    '§ 244 StGB enthält eigenständige Qualifikationen des Diebstahls: Sie erhöhen den Strafrahmen des § 242 StGB, weil eine zusätzliche Gefahr hinzutritt.',
  topic: 'Diebstahl und Unterschlagung',
  examNote:
    'Prüfungsrelevant: Waffe oder gefährliches Werkzeug muss nur bei sich geführt werden – ein Einsatz ist nicht erforderlich.',
  baseDelictId: 'diebstahl',
  hints: [
    'Absatz 1 Nr. 1 Buchst. a und b sowie Nr. 2 und Nr. 3 sind Alternativen; eine von ihnen genügt.',
    'Absatz 2: Der Versuch ist strafbar. Absatz 3: In minder schweren Fällen des Absatzes 1 Nr. 1 bis 3 beträgt die Strafe drei Monate bis fünf Jahre. Beides ist nicht als eigenes Merkmal abgebildet.',
    'Absatz 4: Betrifft der Wohnungseinbruchdiebstahl nach Absatz 1 Nr. 3 eine dauerhaft genutzte Privatwohnung, beträgt die Strafe ein Jahr bis zehn Jahre. Die Abgrenzung zu Absatz 1 Nr. 3 ist eine Strafzumessungsfrage und deshalb nicht als eigenes Prüfmerkmal abgebildet.',
    'Der Wortlaut des § 244 StGB ist in der Knowledge Base nicht enthalten; die Gliederung folgt der amtlichen Gesetzesfassung.',
  ],
  groups: [
    {
      id: 'qual-244',
      label: 'Qualifikationsmerkmal nach § 244 Abs. 1 StGB',
      note: 'Mindestens eine der gesetzlichen Varianten muss vorliegen. Die Qualifikation tritt neben den Grundtatbestand nach § 242 StGB.',
    },
  ],
  checks: [
    ...diebstahlObjektiv,
    obj({
      id: 'qual-244-waffe',
      label: 'Waffe oder gefährliches Werkzeug bei sich geführt',
      question: 'Führte der Täter oder ein anderer Beteiligter bei dem Diebstahl eine Waffe oder ein anderes gefährliches Werkzeug bei sich?',
      explanation:
        '§ 244 Abs. 1 Nr. 1 Buchst. a StGB: Das Bei-sich-Führen genügt; auf einen Einsatz kommt es nicht an.',
      norm: '§ 244 Abs. 1 Nr. 1 Buchst. a StGB',
      group: 'qual-244',
    }),
    obj({
      id: 'qual-244-werkzeug',
      label: 'Werkzeug oder Mittel zur Überwindung von Widerstand',
      question: 'Führte der Täter ein Werkzeug oder Mittel bei sich, um Widerstand durch Gewalt oder Drohung zu überwinden?',
      explanation: '§ 244 Abs. 1 Nr. 1 Buchst. b StGB.',
      norm: '§ 244 Abs. 1 Nr. 1 Buchst. b StGB',
      group: 'qual-244',
    }),
    obj({
      id: 'qual-244-bande',
      label: 'Bandenmitglied unter Mitwirkung eines anderen Bandenmitglieds',
      question: 'Stahl der Täter als Mitglied einer Bande, die sich zur fortgesetzten Begehung von Raub oder Diebstahl verbunden hat, unter Mitwirkung eines anderen Bandenmitglieds?',
      explanation: '§ 244 Abs. 1 Nr. 2 StGB.',
      norm: '§ 244 Abs. 1 Nr. 2 StGB',
      group: 'qual-244',
    }),
    obj({
      id: 'qual-244-wohnung',
      label: 'Wohnungseinbruchdiebstahl',
      question:
        'Ist der Täter zur Ausführung der Tat in eine Wohnung eingebrochen, eingestiegen, mit einem falschen Schlüssel oder einem anderen nicht zur ordnungsmäßigen Öffnung bestimmten Werkzeug eingedrungen oder hat er sich in der Wohnung verborgen gehalten?',
      explanation:
        '§ 244 Abs. 1 Nr. 3 StGB: Erfasst sind vier Begehungsweisen – Einbrechen, Einsteigen, Eindringen mit falschem Schlüssel oder anderem nicht zur ordnungsmäßigen Öffnung bestimmten Werkzeug und das Verborgenhalten in der Wohnung. Handelt es sich um eine dauerhaft genutzte Privatwohnung, gilt nach § 244 Abs. 4 StGB der Strafrahmen von einem Jahr bis zehn Jahren.',
      norm: '§ 244 Abs. 1 Nr. 3 StGB',
      group: 'qual-244',
    }),
    ...diebstahlSubjektiv,
  ],
  negligence: {
    available: false,
    note: 'Die Qualifikation setzt einen vorsätzlichen Diebstahl voraus; eine fahrlässige Begehung ist nicht strafbar.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const unterschlagung: DelictDefinition = {
  id: 'unterschlagung',
  label: 'Unterschlagung',
  paragraph: '§ 246 StGB',
  officialTitle: 'Unterschlagung',
  family: 'DIEBSTAHL',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 246 StGB ist gegenüber dem Diebstahl subsidiär: Fehlt es an einer Wegnahme, kommt Unterschlagung in Betracht.',
  topic: 'Diebstahl und Unterschlagung',
  examNote: 'Abgrenzung zum Diebstahl: Zueignung ohne Wegnahme, etwa bei gefundenen oder anvertrauten Sachen.',
  hints: [
    'Absatz 1 enthält eine Subsidiaritätsklausel: Die Strafe ist aus anderen Vorschriften mit schwererer Strafe zu entnehmen, wenn die Tat dort mit schwererer Strafe bedroht ist. § 246 StGB tritt deshalb hinter dem Diebstahl (§ 242 StGB) zurück.',
    'Absatz 2: Ist die Sache dem Täter anvertraut, beträgt die Strafe Freiheitsstrafe bis zu fünf Jahren oder Geldstrafe.',
    'Absatz 3: Der Versuch ist strafbar.',
  ],
  checks: [
    obj({
      id: 'obj-fremde-sache',
      label: 'Fremde bewegliche Sache',
      question: 'Handelt es sich um eine fremde bewegliche Sache?',
      explanation: 'Fremd ist eine Sache, die (auch) im Eigentum eines anderen steht.',
      norm: '§ 246 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-zueignung',
      label: 'Zueignung',
      question: 'Hat sich der Täter die Sache oder ihren Wert zugeeignet?',
      explanation:
        'Zueignung ist die Anmaßung einer eigentümerähnlichen Verfügungsmacht über die Sache.',
      norm: '§ 246 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-zueignung-rechtswidrig',
      label: 'Rechtswidrige Zueignung',
      question: 'War die Zueignung rechtswidrig?',
      explanation: 'Rechtswidrig ist die Zueignung ohne fälligen Anspruch auf die Sache.',
      norm: '§ 246 Abs. 1 StGB',
    }),
    subj({
      id: 'subj-vorsatz',
      label: 'Vorsatz',
      question: 'Handelte der Täter vorsätzlich?',
      explanation: 'Der Täter muss die Zueignung fremder Sachen mindestens billigend in Kauf nehmen.',
      norm: '§ 15 StGB',
    }),
    subj({
      id: 'subj-zueignungsvorsatz',
      label: 'Vorsatz rechtswidriger Zueignung',
      question: 'Wollte der Täter die Sache rechtswidrig zueignen?',
      explanation: '§ 246 StGB verlangt Vorsatz bezüglich der rechtswidrigen Zueignung.',
      norm: '§ 246 Abs. 1 StGB',
    }),
  ],
  negligence: {
    available: false,
    note: 'Die Unterschlagung ist ein Vorsatzdelikt; fahrlässige Begehung ist nicht strafbar.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const diebstahl248a: DelictDefinition = {
  id: 'diebstahl-248a',
  label: 'Diebstahl und Unterschlagung geringwertiger Sachen',
  paragraph: '§ 248a StGB',
  officialTitle: 'Diebstahl und Unterschlagung geringwertiger Sachen',
  family: 'DIEBSTAHL',
  kind: 'STRAFVERFOLGUNG',
  kindLabel: 'Strafverfolgungsregelung – kein eigener Tatbestand',
  kindExplanation:
    '§ 248a StGB ist keine Privilegierung und keine eigene Strafnorm: Die Norm regelt die Strafverfolgung (Antragsdelikt) für Diebstahl und Unterschlagung geringwertiger Sachen. Der Strafrahmen der §§ 242, 246 StGB bleibt unverändert.',
  topic: 'Diebstahl und Unterschlagung',
  examNote: 'Prüfungsrelevant: Bagatellgrenze und Antragserfordernis – die Tat bleibt Diebstahl oder Unterschlagung.',
  baseDelictId: 'diebstahl',
  normId: 'stgb-248a',
  checks: [
    ...diebstahlObjektiv,
    obj({
      id: 'obj-geringwertig',
      label: 'Geringwertige Sache',
      question: 'Handelt es sich um eine geringwertige Sache?',
      explanation:
        'Geringwertig ist eine Sache, deren Wert nach der Verkehrsanschauung klein ist (Richtwert: bis etwa 50 Euro).',
      norm: '§ 248a StGB',
    }),
    ...diebstahlSubjektiv,
  ],
  negligence: {
    available: false,
    note: '§ 248a StGB setzt einen vorsätzlichen Diebstahl oder eine vorsätzliche Unterschlagung voraus.',
  },
  hints: [
    'Die Regel gilt auch für die Unterschlagung nach § 246 StGB. Geprüft wird hier der Diebstahlsfall.',
  ],
  normTextSource: 'KB',
};

const raub: DelictDefinition = {
  id: 'raub',
  label: 'Raub',
  paragraph: '§ 249 StGB',
  officialTitle: 'Raub',
  normId: 'stgb-249',
  family: 'RAUB',
  kind: 'GRUNDDELIKT',
  kindLabel: 'Grunddelikt',
  kindExplanation:
    '§ 249 StGB verbindet Diebstahl und Nötigung: Die Wegnahme wird mit Gewalt oder qualifizierter Drohung erzwungen.',
  topic: 'Raub, räuberischer Diebstahl und Erpressung',
  examNote: 'Kernwissen: Raub ist Diebstahl mit Nötigungsmittel – beides muss final verknüpft sein.',
  hints: [
    'Absatz 2: In minder schweren Fällen beträgt die Strafe Freiheitsstrafe von sechs Monaten bis zu fünf Jahren. Die Regel ist nicht als eigenes Prüfmerkmal abgebildet.',
  ],
  checks: [
    obj({
      id: 'obj-fremde-sache',
      label: 'Fremde bewegliche Sache',
      question: 'Handelt es sich um eine fremde bewegliche Sache?',
      explanation: 'Wie beim Diebstahl muss die Sache fremd und beweglich sein.',
      norm: '§ 249 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-wegnahme',
      label: 'Wegnahme',
      question: 'Wurde die Sache weggenommen?',
      explanation: 'Wegnahme ist der Bruch fremden und die Begründung neuen Gewahrsams.',
      norm: '§ 249 Abs. 1 StGB',
    }),
    noetigungsmittel,
    finalzusammenhang,
    ...diebstahlSubjektiv,
  ],
  negligence: {
    available: false,
    note: 'Der Raub ist ein Vorsatzdelikt; eine fahrlässige Begehungsform ist nicht strafbar.',
  },
  normTextSource: 'KB',
};

const raub250: DelictDefinition = {
  id: 'raub-250',
  label: 'Schwerer Raub',
  paragraph: '§ 250 StGB',
  officialTitle: 'Schwerer Raub',
  family: 'RAUB',
  kind: 'QUALIFIKATION',
  kindLabel: 'Qualifikation',
  kindExplanation:
    '§ 250 StGB enthält Qualifikationen des Raubes. Absatz 1 erhöht die Mindeststrafe auf drei Jahre, Absatz 2 auf fünf Jahre.',
  topic: 'Raub, räuberischer Diebstahl und Erpressung',
  examNote:
    'Prüfungsrelevant: Waffe oder gefährliches Werkzeug, Bandenraub und die Gefahr schwerer Gesundheitsschädigung. Absatz 1 und Absatz 2 sind getrennt zu prüfen.',
  baseDelictId: 'raub',
  hints: [
    'Absatz 1 (Nr. 1 Buchst. a bis c und Nr. 2) und Absatz 2 (Nr. 1 bis 3) werden getrennt geprüft. Beide Absätze setzen einen Raub nach § 249 StGB voraus.',
    'Absatz 2 Nr. 2 setzt den Bandenraub nach Absatz 1 Nr. 2 voraus und verlangt eine Waffe; ein anderes gefährliches Werkzeug genügt dort nicht.',
    'Absatz 3 (minder schwerer Fall: Freiheitsstrafe von einem Jahr bis zu zehn Jahren) ist eine Strafzumessungsregel und nicht gesondert abgebildet.',
    'Der Wortlaut des § 250 StGB ist in der Knowledge Base nicht enthalten; die Gliederung folgt der amtlichen Gesetzesfassung.',
  ],
  groups: [
    {
      id: 'qual-250-abs1',
      setId: 'qual-250',
      norm: '§ 250 Abs. 1 StGB',
      label: 'Qualifikation nach § 250 Abs. 1 StGB',
      note: 'Mindestens eine Variante des Absatzes 1 muss vorliegen (Freiheitsstrafe nicht unter drei Jahren).',
    },
    {
      id: 'qual-250-abs2',
      setId: 'qual-250',
      norm: '§ 250 Abs. 2 StGB',
      label: 'Qualifikation nach § 250 Abs. 2 StGB',
      note: 'Mindestens eine Variante des Absatzes 2 muss vorliegen (Freiheitsstrafe nicht unter fünf Jahren).',
      paths: [
        { ids: ['qual-250-waffe-verwendet'] },
        { ids: ['qual-250-bande', 'qual-250-bande-waffe'] },
        { ids: ['qual-250-misshandlung'] },
        { ids: ['qual-250-todesgefahr'] },
      ],
    },
  ],
  checks: [
    obj({
      id: 'obj-fremde-sache',
      label: 'Fremde bewegliche Sache',
      question: 'Handelt es sich um eine fremde bewegliche Sache?',
      explanation: 'Grundvoraussetzung des Raubes nach § 249 StGB.',
      norm: '§ 249 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-wegnahme',
      label: 'Wegnahme',
      question: 'Wurde die Sache weggenommen?',
      explanation: 'Wegnahme ist der Bruch fremden und die Begründung neuen Gewahrsams.',
      norm: '§ 249 Abs. 1 StGB',
    }),
    noetigungsmittel,
    finalzusammenhang,
    obj({
      id: 'qual-250-waffe-bei-sich',
      label: 'Waffe oder gefährliches Werkzeug bei sich geführt',
      question:
        'Führte der Täter oder ein anderer Beteiligter am Raub eine Waffe oder ein anderes gefährliches Werkzeug bei sich?',
      explanation: '§ 250 Abs. 1 Nr. 1 Buchst. a StGB – Mindeststrafe drei Jahre.',
      norm: '§ 250 Abs. 1 Nr. 1 Buchst. a StGB',
      group: 'qual-250-abs1',
    }),
    obj({
      id: 'qual-250-werkzeug',
      label: 'Sonstiges Werkzeug oder Mittel zur Überwindung von Widerstand',
      question:
        'Führte der Täter oder ein anderer Beteiligter am Raub sonst ein Werkzeug oder Mittel bei sich, um den Widerstand einer anderen Person durch Gewalt oder Drohung mit Gewalt zu verhindern oder zu überwinden?',
      explanation:
        '§ 250 Abs. 1 Nr. 1 Buchst. b StGB: Das Werkzeug oder Mittel muss nicht gefährlich sein; es muss aber zum Überwinden von Widerstand mitgeführt werden.',
      norm: '§ 250 Abs. 1 Nr. 1 Buchst. b StGB',
      group: 'qual-250-abs1',
    }),
    obj({
      id: 'qual-250-gesundheitsgefahr',
      label: 'Gefahr einer schweren Gesundheitsschädigung',
      question:
        'Wurde eine andere Person durch die Tat in die Gefahr einer schweren Gesundheitsschädigung gebracht?',
      explanation:
        '§ 250 Abs. 1 Nr. 1 Buchst. c StGB: Es genügt die konkrete Gefahr; ein Erfolg muss nicht eingetreten sein.',
      norm: '§ 250 Abs. 1 Nr. 1 Buchst. c StGB',
      group: 'qual-250-abs1',
    }),
    obj({
      id: 'qual-250-bande',
      label: 'Bandenraub',
      question:
        'Beging der Täter den Raub als Mitglied einer Bande, die sich zur fortgesetzten Begehung von Raub oder Diebstahl verbunden hat, unter Mitwirkung eines anderen Bandenmitglieds?',
      explanation: '§ 250 Abs. 1 Nr. 2 StGB.',
      norm: '§ 250 Abs. 1 Nr. 2 StGB',
      group: 'qual-250-abs1',
    }),
    obj({
      id: 'qual-250-waffe-verwendet',
      label: 'Waffe oder gefährliches Werkzeug verwendet',
      question: 'Wurde bei der Tat eine Waffe oder ein anderes gefährliches Werkzeug verwendet?',
      explanation:
        '§ 250 Abs. 2 Nr. 1 StGB – Mindeststrafe fünf Jahre. Das Verwenden ist mehr als das Bei-sich-Führen nach Absatz 1 Nr. 1 Buchst. a.',
      norm: '§ 250 Abs. 2 Nr. 1 StGB',
      group: 'qual-250-abs2',
    }),
    obj({
      id: 'qual-250-bande-waffe',
      label: 'Bandenraub mit Waffe',
      question:
        'Führte im Fall des Bandenraubs nach Absatz 1 Nr. 2 der Täter oder ein anderer Beteiligter eine Waffe bei sich?',
      explanation:
        '§ 250 Abs. 2 Nr. 2 StGB: Erfasst nur den Bandenraub nach Absatz 1 Nr. 2, bei dem eine Waffe (nicht bloß ein gefährliches Werkzeug) bei sich geführt wird.',
      norm: '§ 250 Abs. 2 Nr. 2 StGB',
      group: 'qual-250-abs2',
      requires: ['qual-250-bande'],
    }),
    obj({
      id: 'qual-250-misshandlung',
      label: 'Körperlich schwere Misshandlung',
      question: 'Wurde eine andere Person bei der Tat körperlich schwer misshandelt?',
      explanation: '§ 250 Abs. 2 Nr. 3 Buchst. a StGB.',
      norm: '§ 250 Abs. 2 Nr. 3 Buchst. a StGB',
      group: 'qual-250-abs2',
    }),
    obj({
      id: 'qual-250-todesgefahr',
      label: 'Gefahr des Todes',
      question: 'Wurde eine andere Person durch die Tat in die Gefahr des Todes gebracht?',
      explanation: '§ 250 Abs. 2 Nr. 3 Buchst. b StGB.',
      norm: '§ 250 Abs. 2 Nr. 3 Buchst. b StGB',
      group: 'qual-250-abs2',
    }),
    ...diebstahlSubjektiv,
  ],
  negligence: {
    available: false,
    note: 'Die Qualifikation setzt einen vorsätzlichen Raub voraus.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const raeuberischerDiebstahl: DelictDefinition = {
  id: 'raeuberischer-diebstahl',
  label: 'Räuberischer Diebstahl',
  paragraph: '§ 252 StGB',
  officialTitle: 'Räuberischer Diebstahl',
  normId: 'stgb-252',
  family: 'RAUB',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 252 StGB ist kein Raub: Der Diebstahl ist bereits vollendet, wenn der Täter bei der Tat auf frischer Tat betroffen wird und dann Gewalt oder Drohungen einsetzt, um die Beute zu behalten.',
  topic: 'Raub, räuberischer Diebstahl und Erpressung',
  examNote:
    'Kernwissen: Abgrenzung zu § 249 StGB – die Nötigung dient hier der Beutesicherung, nicht der Wegnahme.',
  checks: [
    obj({
      id: 'obj-vollendeter-diebstahl',
      label: 'Vollendeter Diebstahl',
      question: 'Ist der Diebstahl nach § 242 StGB bereits vollendet?',
      explanation:
        'Nach herrschender Auffassung setzt § 252 StGB einen vollendeten Diebstahl voraus; bei nur versuchtem Diebstahl kommt § 252 StGB nicht in Betracht.',
      norm: '§ 252 StGB',
    }),
    obj({
      id: 'obj-frische-tat',
      label: 'Auf frischer Tat betroffen',
      question: 'Wurde der Täter bei der Tat auf frischer Tat betroffen?',
      explanation:
        '„Auf frischer Tat betroffen“ ist der Täter, der noch am Tatort oder in unmittelbarem Zusammenhang mit der Tat gestellt wird.',
      norm: '§ 252 StGB',
    }),
    obj({
      id: 'obj-noetigungsmittel',
      label: 'Gewalt oder qualifizierte Drohung',
      question: 'Verübte der Täter gegen eine Person Gewalt oder wandte er Drohungen mit gegenwärtiger Gefahr für Leib oder Leben an?',
      explanation: 'Wie bei § 249 StGB genügen nur Gewalt oder Drohungen mit Gefahr für Leib oder Leben.',
      norm: '§ 252 StGB',
      requires: ['obj-vollendeter-diebstahl'],
    }),
    subj({
      id: 'subj-vorsatz',
      label: 'Vorsatz',
      question: 'Handelte der Täter vorsätzlich?',
      explanation: 'Der Täter muss die Umstände der Tat und der Nötigung kennen.',
      norm: '§ 15 StGB',
    }),
    subj({
      id: 'subj-besitzerhaltungsabsicht',
      label: 'Absicht der Besitzerhaltung',
      question: 'Wollte der Täter sich im Besitz des gestohlenen Gutes erhalten?',
      explanation:
        '§ 252 StGB verlangt die Absicht, sich im Besitz des gestohlenen Gutes zu erhalten. Fehlt dieser Zusammenhang, kommt eher Raub oder Nötigung in Betracht.',
      norm: '§ 252 StGB',
    }),
  ],
  negligence: {
    available: false,
    note: '§ 252 StGB ist ein Vorsatzdelikt; eine fahrlässige Begehungsform ist nicht strafbar.',
  },
  normTextSource: 'KB',
};

const erpressung: DelictDefinition = {
  id: 'erpressung',
  label: 'Erpressung',
  paragraph: '§ 253 StGB',
  officialTitle: 'Erpressung',
  normId: 'stgb-253',
  family: 'RAUB',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 253 StGB ist die Nötigung zu einer vermögensschädigenden Verfügung mit Bereicherungsabsicht – ohne Wegnahme.',
  topic: 'Raub, räuberischer Diebstahl und Erpressung',
  examNote: 'Abgrenzung zum Raub: Bei der Erpressung gibt das Opfer die Sache freiwillig heraus.',
  hints: [
    'Der Versuch ist nach § 253 Abs. 3 StGB strafbar. § 253 Abs. 4 StGB erhöht in besonders schweren Fällen (gewerbsmäßiges Handeln oder Handeln als Mitglied einer Bande) die Strafe auf mindestens ein Jahr; die Regel ist nicht gesondert abgebildet.',
  ],
  checks: [
    obj({
      id: 'obj-noetigungsmittel',
      label: 'Nötigungsmittel',
      question: 'Wurde Gewalt angewandt oder mit einem empfindlichen Übel gedroht?',
      explanation:
        'Bei § 253 StGB genügt jede Drohung mit einem empfindlichen Übel; anders als bei § 249 StGB ist keine Gefahr für Leib oder Leben nötig.',
      norm: '§ 253 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-noetigungserfolg',
      label: 'Handlung, Duldung oder Unterlassung',
      question: 'Wurde das Opfer zu einer Handlung, Duldung oder Unterlassung genötigt?',
      explanation: 'Der Nötigungserfolg besteht in einem bestimmten Verhalten des Opfers.',
      norm: '§ 253 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-vermoegensnachteil',
      label: 'Vermögensnachteil',
      question: 'Ist dem Vermögen des Genötigten oder eines anderen ein Nachteil zugefügt worden?',
      explanation: 'Der Nachteil kann in einer Vermögensminderung oder einer konkreten Vermögensgefährdung liegen.',
      norm: '§ 253 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-stoffgleichheit',
      label: 'Stoffgleichheit von Nachteil und Bereicherung',
      question: 'Entspricht der angestrebte Vermögensvorteil dem zugefügten Nachteil?',
      explanation:
        'Nach herrschender Lehre müssen Nachteil und Bereicherung stoffgleich sein; sonst kommt eher Betrug oder Nötigung in Betracht.',
      norm: '§ 253 Abs. 1 StGB',
    }),
    subj({
      id: 'subj-bereicherungsabsicht',
      label: 'Absicht rechtswidriger Bereicherung',
      question: 'Handelte der Täter in der Absicht, sich oder einen Dritten unrechtmäßig zu bereichern?',
      explanation: 'Die Bereicherungsabsicht muss auf einen Vermögensvorteil ohne Rechtsgrund gerichtet sein.',
      norm: '§ 253 Abs. 1 StGB',
    }),
    vorsatz,
  ],
  wrongfulness: {
    label: 'Verwerflichkeit der Erpressung (§ 253 Abs. 2 StGB)',
    checks: [
      obj({
        id: 'wr-253-verwerflichkeit',
        label: 'Verwerflichkeit von Mittel und Zweck',
        question:
          'Ist die Anwendung der Gewalt oder die Androhung des Übels zu dem angestrebten Zweck als verwerflich anzusehen?',
        explanation:
          'Nach § 253 Abs. 2 StGB ist die Tat rechtswidrig, wenn Mittel und Zweck verwerflich sind. Ist das zu verneinen, fehlt es an der Rechtswidrigkeit der Erpressung.',
        norm: '§ 253 Abs. 2 StGB',
      }),
    ],
  },
  negligence: {
    available: false,
    note: 'Die Erpressung ist ein Vorsatzdelikt.',
  },
  normTextSource: 'KB',
};

const kvObjektiv: DelictCheck[] = [
  obj({
    id: 'kv-misshandlung',
    label: 'Körperliche Misshandlung',
    question: 'Wurde die andere Person körperlich misshandelt?',
    explanation:
      'Körperliche Misshandlung ist jede üble, unangemessene Behandlung, die das körperliche Wohlbefinden nicht nur unerheblich beeinträchtigt.',
    norm: '§ 223 Abs. 1 StGB',
    group: 'kv-form',
  }),
  obj({
    id: 'kv-gesundheitsschaedigung',
    label: 'Gesundheitsschädigung',
    question: 'Wurde die Gesundheit der anderen Person geschädigt?',
    explanation:
      'Gesundheitsschädigung ist das Hervorrufen oder Steigern eines krankhaften körperlichen oder seelischen Zustands.',
    norm: '§ 223 Abs. 1 StGB',
    group: 'kv-form',
  }),
];

const kvGroups: CheckGroup[] = [
  {
    id: 'kv-form',
    label: 'Körperliche Misshandlung oder Gesundheitsschädigung',
    note: 'Eine der beiden Alternativen genügt; beide können auch zusammen vorliegen.',
  },
];

const koerperverletzung: DelictDefinition = {
  id: 'koerperverletzung',
  label: 'Körperverletzung',
  paragraph: '§ 223 StGB',
  officialTitle: 'Körperverletzung',
  normId: 'stgb-223',
  family: 'KOERPERVERLETZUNG',
  kind: 'GRUNDDELIKT',
  kindLabel: 'Grunddelikt',
  kindExplanation:
    '§ 223 StGB ist der Grundtatbestand der Körperverletzungsdelikte; die §§ 224 und 226 StGB bauen darauf auf.',
  topic: 'Körperverletzungsdelikte',
  examNote: 'Kernwissen: Misshandlung oder Gesundheitsschädigung – der Vorsatz muss beide Elemente umfassen.',
  hints: ['Absatz 2: Der Versuch ist strafbar.'],
  checks: [...kvObjektiv, vorsatz],
  groups: kvGroups,
  negligence: {
    available: true,
    norm: '§ 229 StGB',
    note: '§ 223 StGB verlangt Vorsatz. Die fahrlässige Begehung ist in der eigenständigen Norm § 229 StGB unter Strafe gestellt.',
  },
  normTextSource: 'KB',
};

const gefaehrlicheKoerperverletzung: DelictDefinition = {
  id: 'gefaehrliche-koerperverletzung',
  label: 'Gefährliche Körperverletzung',
  paragraph: '§ 224 StGB',
  officialTitle: 'Gefährliche Körperverletzung',
  normId: 'stgb-224',
  family: 'KOERPERVERLETZUNG',
  kind: 'QUALIFIKATION',
  kindLabel: 'Qualifikation',
  kindExplanation:
    '§ 224 StGB ist eine Qualifikation zu § 223 StGB: Zur Körperverletzung muss eine gesetzlich bestimmte gefährliche Begehungsweise hinzutreten.',
  topic: 'Körperverletzungsdelikte',
  examNote: 'Prüfungsrelevant: Waffe, gefährliches Werkzeug, hinterlistiger Überfall, gemeinschaftliche Begehung, lebensgefährdende Behandlung.',
  hints: [
    'Absatz 2: Der Versuch ist strafbar.',
    'Die minder schweren Fälle des Absatzes 1 (drei Monate bis fünf Jahre) sind eine Strafzumessungsregel und nicht als eigenes Prüfmerkmal abgebildet.',
  ],
  baseDelictId: 'koerperverletzung',
  groups: [
    ...kvGroups,
    {
      id: 'qual-224',
      label: 'Begehungsweise nach § 224 Abs. 1 StGB',
      note: 'Mindestens eine der fünf gesetzlichen Begehungsweisen muss hinzutreten.',
    },
  ],
  checks: [
    ...kvObjektiv,
    obj({
      id: 'qual-224-gift',
      label: 'Gift oder gesundheitsschädlicher Stoff',
      question: 'Wurde die Körperverletzung durch Beibringung von Gift oder anderen gesundheitsschädlichen Stoffen begangen?',
      explanation: '§ 224 Abs. 1 Nr. 1 StGB.',
      norm: '§ 224 Abs. 1 Nr. 1 StGB',
      group: 'qual-224',
    }),
    obj({
      id: 'qual-224-waffe',
      label: 'Waffe oder gefährliches Werkzeug',
      question: 'Wurde die Körperverletzung mittels einer Waffe oder eines anderen gefährlichen Werkzeugs begangen?',
      explanation:
        '§ 224 Abs. 1 Nr. 2 StGB; ein gefährliches Werkzeug ist ein Gegenstand, der nach Art und Benutzung geeignet ist, erhebliche Verletzungen zuzufügen.',
      norm: '§ 224 Abs. 1 Nr. 2 StGB',
      group: 'qual-224',
    }),
    obj({
      id: 'qual-224-ueberfall',
      label: 'Hinterlistiger Überfall',
      question: 'Wurde die Körperverletzung mittels eines hinterlistigen Überfalls begangen?',
      explanation: '§ 224 Abs. 1 Nr. 3 StGB.',
      norm: '§ 224 Abs. 1 Nr. 3 StGB',
      group: 'qual-224',
    }),
    obj({
      id: 'qual-224-gemeinschaftlich',
      label: 'Gemeinschaftliche Begehung',
      question: 'Wurde die Körperverletzung mit einem anderen Beteiligten gemeinschaftlich begangen?',
      explanation: '§ 224 Abs. 1 Nr. 4 StGB.',
      norm: '§ 224 Abs. 1 Nr. 4 StGB',
      group: 'qual-224',
    }),
    obj({
      id: 'qual-224-lebensgefahr',
      label: 'Das Leben gefährdende Behandlung',
      question: 'Wurde die Körperverletzung mittels einer das Leben gefährdenden Behandlung begangen?',
      explanation: '§ 224 Abs. 1 Nr. 5 StGB.',
      norm: '§ 224 Abs. 1 Nr. 5 StGB',
      group: 'qual-224',
    }),
    vorsatz,
  ],
  negligence: {
    available: true,
    norm: '§ 229 StGB',
    note: '§ 224 StGB verlangt Vorsatz. Eine fahrlässige Begehung kommt nur über die eigenständige Norm § 229 StGB in Betracht.',
  },
  normTextSource: 'KB',
};

const schwereKoerperverletzung: DelictDefinition = {
  id: 'schwere-koerperverletzung',
  label: 'Schwere Körperverletzung',
  paragraph: '§ 226 StGB',
  officialTitle: 'Schwere Körperverletzung',
  normId: 'stgb-226',
  family: 'KOERPERVERLETZUNG',
  kind: 'QUALIFIKATION',
  kindLabel: 'Erfolgsqualifikation',
  kindExplanation:
    '§ 226 StGB setzt eine Körperverletzung und eine gesetzlich bestimmte schwere Folge voraus. Bezüglich der schweren Folge genügt Fahrlässigkeit (§ 18 StGB).',
  topic: 'Körperverletzungsdelikte',
  examNote: 'Prüfungsrelevant: Verlust von Sehvermögen, Gehör, Sprechvermögen oder Fortpflanzungsfähigkeit, Verlust wichtiger Glieder, Siechtum, Lähmung.',
  baseDelictId: 'koerperverletzung',
  hints: [
    'Minder schwere Fälle sind nach § 226 Abs. 3 StGB zu prüfen: bei Absatz 1 Freiheitsstrafe von sechs Monaten bis zu fünf Jahren, bei Absatz 2 von einem Jahr bis zu zehn Jahren. Die Regel ist nicht gesondert abgebildet.',
  ],
  groups: [
    ...kvGroups,
    {
      id: 'folge-226',
      label: 'Schwere Folge nach § 226 Abs. 1 StGB',
      note: 'Mindestens eine der gesetzlichen schweren Folgen muss eingetreten sein.',
    },
  ],
  checks: [
    ...kvObjektiv,
    obj({
      id: 'folge-226-sinnes',
      label: 'Verlust von Sehvermögen, Gehör, Sprechvermögen oder Fortpflanzungsfähigkeit',
      question:
        'Hat die verletzte Person das Sehvermögen auf einem Auge oder beiden Augen, das Gehör, das Sprechvermögen oder die Fortpflanzungsfähigkeit verloren?',
      explanation: '§ 226 Abs. 1 Nr. 1 StGB.',
      norm: '§ 226 Abs. 1 Nr. 1 StGB',
      group: 'folge-226',
    }),
    obj({
      id: 'folge-226-glied',
      label: 'Verlust oder dauernde Gebrauchsunfähigkeit eines wichtigen Gliedes',
      question: 'Hat die verletzte Person ein wichtiges Glied des Körpers verloren oder kann sie es dauernd nicht mehr gebrauchen?',
      explanation: '§ 226 Abs. 1 Nr. 2 StGB.',
      norm: '§ 226 Abs. 1 Nr. 2 StGB',
      group: 'folge-226',
    }),
    obj({
      id: 'folge-226-entstellung',
      label: 'Erhebliche dauernde Entstellung, Siechtum, Lähmung oder geistige Beeinträchtigung',
      question: 'Ist die verletzte Person in erheblicher Weise dauernd entstellt oder in Siechtum, Lähmung oder geistige Krankheit oder Behinderung verfallen?',
      explanation: '§ 226 Abs. 1 Nr. 3 StGB.',
      norm: '§ 226 Abs. 1 Nr. 3 StGB',
      group: 'folge-226',
    }),
    vorsatzKv,
    subj({
      id: 'subj-fahrlaessigkeit-folge',
      label: 'Fahrlässigkeit bezüglich der schweren Folge',
      question: 'War die schwere Folge für den Täter wenigstens fahrlässig verursacht?',
      explanation:
        'Nach § 18 StGB genügt für die schwere Folge Fahrlässigkeit; die Körperverletzung selbst muss vorsätzlich begangen sein.',
      norm: '§ 18 StGB',
    }),
    subj({
      id: 'subj-absicht-folge',
      label: 'Absichtliches oder wissentliches Verursachen der schweren Folge',
      question: 'Hat der Täter die schwere Folge absichtlich oder wissentlich verursacht?',
      explanation:
        '§ 226 Abs. 2 StGB erhöht die Mindeststrafe auf drei Jahre, wenn der Täter die schwere Folge absichtlich oder wissentlich herbeiführt. Das Merkmal ist ein Zusatzmerkmal: Wird es verneint, bleibt es bei Absatz 1.',
      norm: '§ 226 Abs. 2 StGB',
      optional: true,
    }),
  ],
  negligence: {
    available: true,
    norm: '§ 229 StGB',
    note: 'Die fahrlässige Körperverletzung bleibt § 229 StGB; § 226 StGB setzt eine vorsätzliche Körperverletzung voraus.',
  },
  normTextSource: 'KB',
};

const fahrlaessigeKoerperverletzung: DelictDefinition = {
  id: 'fahrlaessige-koerperverletzung',
  label: 'Fahrlässige Körperverletzung',
  paragraph: '§ 229 StGB',
  officialTitle: 'Fahrlässige Körperverletzung',
  family: 'KOERPERVERLETZUNG',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 229 StGB ist die eigenständige fahrlässige Strafnorm (§ 15 StGB): Vorsatz ist nicht erforderlich.',
  topic: 'Körperverletzungsdelikte',
  examNote: 'Prüfungsrelevant: Sorgfaltspflichtverletzung und Vorhersehbarkeit – typisch für Einsätze im Sicherheitsdienst.',
  checks: [
    obj({
      id: 'obj-kv-erfolg',
      label: 'Körperverletzungserfolg',
      question: 'Ist eine Körperverletzung im Sinne des § 223 StGB eingetreten?',
      explanation: 'Der Erfolg kann in einer körperlichen Misshandlung oder einer Gesundheitsschädigung liegen.',
      norm: '§ 229 StGB',
    }),
    obj({
      id: 'obj-sorgfaltspflicht',
      label: 'Verletzung der erforderlichen Sorgfalt',
      question: 'Hat der Täter die im Verkehr erforderliche Sorgfalt außer Acht gelassen?',
      explanation: 'Maßstab ist die Sorgfalt eines besonnenen und gewissenhaften Menschen im jeweiligen Lebensbereich.',
      norm: '§ 229 StGB',
    }),
    obj({
      id: 'obj-vorhersehbarkeit',
      label: 'Vorhersehbarkeit und Vermeidbarkeit',
      question: 'War der Erfolg für den Täter bei pflichtgemäßer Sorgfalt vorhersehbar und vermeidbar?',
      explanation: 'Nur ein vorhersehbarer und bei gehöriger Sorgfalt vermeidbarer Erfolg ist zurechenbar.',
      norm: '§ 229 StGB',
    }),
    fahrlaessigkeit,
  ],
  negligence: {
    available: false,
    note: '§ 229 StGB ist selbst die fahrlässige Begehungsform; vorsätzliches Handeln wird über § 223 StGB geprüft.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const hausfriedensbruch: DelictDefinition = {
  id: 'hausfriedensbruch',
  label: 'Hausfriedensbruch',
  paragraph: '§ 123 StGB',
  officialTitle: 'Hausfriedensbruch',
  normId: 'stgb-123',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 123 StGB schützt das Hausrecht. Die Tat wird nur auf Antrag verfolgt (§ 123 Abs. 2 StGB).',
  topic: 'Straftaten gegen die öffentliche Ordnung',
  examNote: 'Kernwissen: Eindringen oder trotz Aufforderung nicht verlassen – zentrale Norm im Sicherheitsdienst.',
  checks: [
    obj({
      id: 'obj-geschuetzter-raum',
      label: 'Geschützter Raum',
      question: 'Handelt es sich um eine Wohnung, Geschäftsräume, befriedetes Besitztum oder abgeschlossene Räume des öffentlichen Dienstes oder Verkehrs?',
      explanation: '§ 123 Abs. 1 StGB zählt die geschützten Räume abschließend auf.',
      norm: '§ 123 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-eindringen',
      label: 'Eindringen',
      question: 'Ist der Täter widerrechtlich in den Raum eingedrungen?',
      explanation:
        'Eindringen ist das Betreten gegen den Willen des Berechtigten. Ein Einverständnis des Berechtigten schließt den Tatbestand aus und ist deshalb hier – nicht erst auf der Rechtfertigungsebene – zu prüfen.',
      norm: '§ 123 Abs. 1 StGB',
      group: 'verhalten-123',
    }),
    obj({
      id: 'obj-verweilen',
      label: 'Trotz Aufforderung nicht entfernt',
      question: 'Hat sich der Täter trotz Aufforderung des Berechtigten nicht entfernt?',
      explanation: 'Auch das Verweilen ohne Befugnis trotz Aufforderung erfüllt den Tatbestand.',
      norm: '§ 123 Abs. 1 StGB',
      group: 'verhalten-123',
    }),
    vorsatz,
  ],
  groups: [
    {
      id: 'verhalten-123',
      label: 'Eindringen oder Verweilen',
      note: 'Beide Alternativen stehen selbstständig nebeneinander; eine genügt.',
    },
  ],
  negligence: {
    available: false,
    note: '§ 123 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'KB',
};

const amtsanmassung: DelictDefinition = {
  id: 'amtsanmassung',
  label: 'Amtsanmaßung',
  paragraph: '§ 132 StGB',
  officialTitle: 'Amtsanmaßung',
  normId: 'stgb-132',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 132 StGB erfasst die unbefugte Ausübung eines öffentlichen Amtes oder die Vornahme einer nur kraft Amtes zulässigen Handlung – typisch für „falsche Polizisten“.',
  topic: 'Straftaten gegen die öffentliche Ordnung',
  examNote: 'Prüfungsrelevant: Sicherheitskräfte dürfen keine hoheitlichen Amtshandlungen vortäuschen.',
  checks: [
    obj({
      id: 'obj-unbefugt',
      label: 'Unbefugtes Handeln',
      question: 'Handelte der Täter ohne die erforderliche Bestellung oder Ermächtigung?',
      explanation: 'Unbefugt ist, wer nicht wirksam zum Amtsträger bestellt oder zur Handlung ermächtigt ist.',
      norm: '§ 132 StGB',
    }),
    obj({
      id: 'obj-amtsausuebung',
      label: 'Ausübung eines öffentlichen Amtes',
      question: 'Hat sich der Täter mit der Ausübung eines öffentlichen Amtes befasst oder eine nur kraft Amtes zulässige Handlung vorgenommen?',
      explanation:
        'Die Alternative „Handlung, welche nur kraft eines öffentlichen Amtes vorgenommen werden darf“ erfasst auch einzelne Amtshandlungen ohne umfassende Amtsausübung.',
      norm: '§ 132 StGB',
      group: 'amtshandlung',
    }),
    obj({
      id: 'obj-amtshandlung-einzeln',
      label: 'Einzelne Amtshandlung vorgenommen',
      question: 'Hat der Täter eine konkrete Handlung vorgenommen, die nur Amtsträger vornehmen dürfen?',
      explanation: 'Beispiel: eine erkennungsdienstliche Behandlung oder eine Beschlagnahme anordnen.',
      norm: '§ 132 StGB',
      group: 'amtshandlung',
    }),
    vorsatz,
  ],
  groups: [
    {
      id: 'amtshandlung',
      label: 'Amtsausübung oder Amtshandlung',
      note: 'Beide Alternativen des § 132 StGB stehen nebeneinander; eine genügt.',
    },
  ],
  negligence: {
    available: false,
    note: '§ 132 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'KB',
};

const titelmissbrauch: DelictDefinition = {
  id: 'titelmissbrauch',
  label: 'Missbrauch von Titeln, Berufsbezeichnungen und Abzeichen',
  paragraph: '§ 132a StGB',
  officialTitle: 'Mißbrauch von Titeln, Berufsbezeichnungen und Abzeichen',
  normId: 'stgb-132a',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 132a StGB erfasst das unbefugte Führen geschützter Bezeichnungen und Würden sowie das Tragen von Uniformen, Amtskleidungen und Amtsabzeichen; nach Absatz 2 stehen verwechselbar ähnliche Bezeichnungen gleich.',
  topic: 'Straftaten gegen die öffentliche Ordnung',
  examNote:
    'Prüfungsrelevant: Kein Führen von Amtsbezeichnungen oder Uniformen ohne Befugnis. Auch verwechselbar ähnliche Bezeichnungen sind erfasst.',
  hints: [
    '§ 132a Abs. 3 StGB (kirchliche Amtsbezeichnungen) und Abs. 4 StGB (Einziehung) sind nicht gesondert abgebildet.',
  ],
  checks: [
    obj({
      id: 'obj-unbefugt',
      label: 'Unbefugtes Führen oder Tragen',
      question: 'War der Täter zum Führen der Bezeichnung oder zum Tragen der Kleidung nicht befugt?',
      explanation: 'Unbefugt ist, wer keine Verleihung oder Erlaubnis besitzt.',
      norm: '§ 132a Abs. 1 StGB',
    }),
    obj({
      id: 'obj-bezeichnung-amt',
      label: 'Amts- oder Dienstbezeichnung, akademischer Grad, Titel oder öffentliche Würde',
      question:
        'Hat der Täter eine inländische oder ausländische Amts- oder Dienstbezeichnung, einen akademischen Grad, einen Titel oder eine öffentliche Würde geführt?',
      explanation: '§ 132a Abs. 1 Nr. 1 StGB.',
      norm: '§ 132a Abs. 1 Nr. 1 StGB',
      group: 'titel-form',
    }),
    obj({
      id: 'obj-bezeichnung-beruf',
      label: 'Geschützte Berufsbezeichnung',
      question:
        'Hat der Täter eine der gesetzlich geschützten Berufsbezeichnungen geführt (z. B. Arzt, Rechtsanwalt, Steuerberater)?',
      explanation:
        '§ 132a Abs. 1 Nr. 2 StGB nennt die geschützten Berufsbezeichnungen abschließend.',
      norm: '§ 132a Abs. 1 Nr. 2 StGB',
      group: 'titel-form',
    }),
    obj({
      id: 'obj-bezeichnung-sachverstaendiger',
      label: 'Bezeichnung als öffentlich bestellter Sachverständiger',
      question: 'Hat der Täter die Bezeichnung „öffentlich bestellter Sachverständiger“ geführt?',
      explanation: '§ 132a Abs. 1 Nr. 3 StGB.',
      norm: '§ 132a Abs. 1 Nr. 3 StGB',
      group: 'titel-form',
    }),
    obj({
      id: 'obj-uniform',
      label: 'Uniform, Amtskleidung oder Amtsabzeichen',
      question: 'Hat der Täter eine inländische oder ausländische Uniform, Amtskleidung oder ein Amtsabzeichen getragen?',
      explanation: '§ 132a Abs. 1 Nr. 4 StGB.',
      norm: '§ 132a Abs. 1 Nr. 4 StGB',
      group: 'titel-form',
    }),
    obj({
      id: 'obj-verwechselbar',
      label: 'Zum Verwechseln ähnliche Bezeichnung',
      question:
        'Handelte es sich um eine Bezeichnung, einen Titel, eine Würde, eine Uniform, eine Amtskleidung oder ein Amtsabzeichen, das den geschützten Bezeichnungen zum Verwechseln ähnlich ist?',
      explanation: '§ 132a Abs. 2 StGB stellt verwechselbar ähnliche Bezeichnungen den geschützten gleich.',
      norm: '§ 132a Abs. 2 StGB',
      group: 'titel-form',
    }),
    vorsatz,
  ],
  groups: [
    {
      id: 'titel-form',
      label: 'Geschützte Bezeichnung, Uniform oder Abzeichen',
      note: 'Eine der Varianten des § 132a Abs. 1 StGB genügt; nach Absatz 2 stehen verwechselbar ähnliche Bezeichnungen gleich.',
    },
  ],
  negligence: {
    available: false,
    note: '§ 132a StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'KB',
};

const falscheAussage: DelictDefinition = {
  id: 'falsche-aussage',
  label: 'Falsche uneidliche Aussage',
  paragraph: '§ 153 StGB',
  officialTitle: 'Falsche uneidliche Aussage',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 153 StGB erfasst die uneidliche Falschaussage als Zeuge oder Sachverständiger vor Gericht oder einer zur eidlichen Vernehmung zuständigen Stelle.',
  topic: 'Falsche uneidliche Aussage, Meineid und falsche Verdächtigung',
  examNote: 'Prüfungsrelevant: Aussagepflichten und die Gefahr, durch falsche Angaben selbst strafbar zu werden.',
  checks: [
    obj({
      id: 'obj-aussage',
      label: 'Aussage als Zeuge oder Sachverständiger',
      question: 'Hat der Täter als Zeuge oder Sachverständiger ausgesagt?',
      explanation: 'Nur Zeugen und Sachverständige können Täter des § 153 StGB sein.',
      norm: '§ 153 StGB',
    }),
    obj({
      id: 'obj-zustaendige-stelle',
      label: 'Gericht oder zuständige Stelle',
      question: 'Erfolgte die Aussage vor Gericht oder vor einer zur eidlichen Vernehmung von Zeugen oder Sachverständigen zuständigen Stelle?',
      explanation: '§ 153 StGB erfasst nur Aussagen vor den genannten Stellen.',
      norm: '§ 153 StGB',
    }),
    obj({
      id: 'obj-uneidlich',
      label: 'Uneidliche Aussage',
      question: 'Wurde die Aussage uneidlich gemacht?',
      explanation: 'Die beschworene Falschaussage ist in § 154 StGB (Meineid) geregelt.',
      norm: '§ 153 StGB',
    }),
    obj({
      id: 'obj-falsch',
      label: 'Objektiv falsche Aussage',
      question: 'War die Aussage objektiv unwahr?',
      explanation: 'Maßgeblich ist die objektive Unrichtigkeit der Aussage zur Sache.',
      norm: '§ 153 StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 153 StGB ist ein Vorsatzdelikt; fahrlässige Falschaussagen sind nicht strafbar.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const meineid: DelictDefinition = {
  id: 'meineid',
  label: 'Meineid',
  paragraph: '§ 154 StGB',
  officialTitle: 'Meineid',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 154 StGB erfasst die falsche Aussage unter Eid oder eidesgleicher Bekräftigung.',
  topic: 'Falsche uneidliche Aussage, Meineid und falsche Verdächtigung',
  examNote: 'Prüfungsrelevant: Abgrenzung zu § 153 StGB – entscheidend ist die Beeidigung.',
  hints: [
    'Absatz 2: In minder schweren Fällen beträgt die Strafe Freiheitsstrafe von sechs Monaten bis zu fünf Jahren.',
    'Die falsche eidesgleiche Bekräftigung ist in § 155 StGB geregelt und nicht Gegenstand dieser Prüfung.',
  ],
  checks: [
    obj({
      id: 'obj-eid',
      label: 'Falscher Schwur',
      question: 'Hat der Täter einen Eid falsch geschworen?',
      explanation: 'Ohne Eid kommt nur § 153 StGB in Betracht; die eidesgleiche Bekräftigung ist in § 155 StGB geregelt.',
      norm: '§ 154 StGB',
    }),
    obj({
      id: 'obj-zustaendige-stelle',
      label: 'Gericht oder zuständige Stelle',
      question: 'Erfolgte der Schwur vor Gericht oder vor einer anderen zur Abnahme von Eiden zuständigen Stelle?',
      explanation: '§ 154 StGB erfasst nur die dort abgelegten Eide.',
      norm: '§ 154 StGB',
    }),
    obj({
      id: 'obj-falsch',
      label: 'Falsche Aussage',
      question: 'War die beeidete Aussage objektiv unwahr?',
      explanation: 'Die Aussage muss objektiv falsch sein.',
      norm: '§ 154 StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 154 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const falscheVerdaechtigung: DelictDefinition = {
  id: 'falsche-verdaechtigung',
  label: 'Falsche Verdächtigung',
  paragraph: '§ 164 StGB',
  officialTitle: 'Falsche Verdächtigung',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 164 StGB erfasst die Verdächtigung eines anderen wider besseres Wissen in der Absicht, ein behördliches Verfahren herbeizuführen.',
  topic: 'Falsche uneidliche Aussage, Meineid und falsche Verdächtigung',
  examNote:
    'Prüfungsrelevant: Anzeigen dürfen nicht bewusst falsch erstattet werden. § 164 Abs. 2 StGB erfasst auch sonstige Behauptungen tatsächlicher Art.',
  hints: [
    '§ 164 Abs. 2 StGB (sonstige Behauptung tatsächlicher Art) und Abs. 3 StGB (Verdächtigung zur Erlangung einer Strafmilderung) sind nicht gesondert abgebildet.',
  ],
  checks: [
    obj({
      id: 'obj-verdaechtigung',
      label: 'Verdächtigung eines anderen',
      question: 'Hat der Täter einen anderen einer rechtswidrigen Tat oder einer Dienstpflichtverletzung verdächtigt?',
      explanation: 'Die Verdächtigung muss sich gegen eine bestimmte Person richten.',
      norm: '§ 164 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-stelle',
      label: 'Bei einer Behörde oder öffentlich',
      question: 'Erfolgte die Verdächtigung bei einer Behörde, einem zuständigen Amtsträger oder öffentlich?',
      explanation: '§ 164 Abs. 1 StGB nennt Behörde, zuständigen Amtsträger und die Öffentlichkeit.',
      norm: '§ 164 Abs. 1 StGB',
    }),
    subj({
      id: 'subj-wider-besseres-wissen',
      label: 'Wider besseres Wissen',
      question: 'Wusste der Täter sicher, dass die Behauptung unwahr ist?',
      explanation:
        '„Wider besseres Wissen“ ist ein subjektives Merkmal: Der Täter muss die Unwahrheit kennen; bedingter Vorsatz genügt nicht.',
      norm: '§ 164 Abs. 1 StGB',
    }),
    subj({
      id: 'subj-absicht-verfahren',
      label: 'Absicht, ein behördliches Verfahren herbeizuführen',
      question: 'Handelte der Täter in der Absicht, ein behördliches Verfahren oder andere behördliche Maßnahmen herbeizuführen oder fortdauern zu lassen?',
      explanation: 'Diese Absicht ist über den Vorsatz hinaus erforderlich.',
      norm: '§ 164 Abs. 1 StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 164 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const beleidigung: DelictDefinition = {
  id: 'beleidigung',
  label: 'Beleidigung',
  paragraph: '§ 185 StGB',
  officialTitle: 'Beleidigung',
  normId: 'stgb-185',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 185 StGB schützt die Ehre. Ob eine Äußerung herabwürdigend ist, ergibt sich aus dem Sinn der Äußerung, nicht aus einzelnen Worten.',
  topic: 'Beleidigung',
  examNote: 'Prüfungsrelevant: Deeskalation statt Gegenbeleidigung; § 193 StGB ist gesondert zu prüfen.',
  checks: [
    obj({
      id: 'obj-kundgabe',
      label: 'Kundgabe von Missachtung oder Nichtachtung',
      question: 'Hat der Täter gegenüber einem anderen Missachtung oder Nichtachtung zum Ausdruck gebracht?',
      explanation: 'Beleidigung ist die Kundgabe der Missachtung oder Nichtachtung der Person.',
      norm: '§ 185 StGB',
    }),
    obj({
      id: 'obj-gegenueber',
      label: 'Gegenüber einem anderen Menschen',
      question: 'Richtete sich die Äußerung gegen einen anderen Menschen?',
      explanation: 'Sachen oder Institutionen können nicht beleidigt werden; möglich ist aber die Beleidigung von Personenmehrheiten.',
      norm: '§ 185 StGB',
    }),
    obj({
      id: 'obj-wahrnehmbar',
      label: 'Wahrnehmbarkeit nach außen',
      question: 'Ist die Äußerung nach außen wahrnehmbar geworden?',
      explanation: 'Eine nur innerlich gedachte Missachtung genügt nicht.',
      norm: '§ 185 StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 185 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'KB',
};

const freiheitsberaubung: DelictDefinition = {
  id: 'freiheitsberaubung',
  label: 'Freiheitsberaubung',
  paragraph: '§ 239 StGB',
  officialTitle: 'Freiheitsberaubung',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 239 StGB schützt die Bewegungsfreiheit. Für Sicherheitskräfte ist die Abgrenzung zu zulässigen Festhalterechten zentral.',
  topic: 'Straftaten gegen die persönliche Freiheit',
  examNote: 'Prüfungsrelevant: Festhalten ohne Rechtsgrundlage ist Freiheitsberaubung; § 127 StPO ist gesondert zu prüfen.',
  hints: [
    'Absatz 2: Der Versuch ist strafbar.',
    'Absatz 3: Auf Freiheitsstrafe von einem Jahr bis zu zehn Jahren ist zu erkennen, wenn der Täter das Opfer länger als eine Woche der Freiheit beraubt (Nr. 1) oder durch die Tat oder eine während der Tat begangene Handlung eine schwere Gesundheitsschädigung des Opfers verursacht (Nr. 2). Beides ist eine Strafzumessungsregel und nicht als eigenes Prüfmerkmal abgebildet.',
    'Absatz 4: Verursacht der Täter den Tod des Opfers, ist die Strafe Freiheitsstrafe nicht unter drei Jahren. Absatz 5 regelt die minder schweren Fälle: bei Absatz 3 sechs Monate bis fünf Jahre, bei Absatz 4 ein Jahr bis zehn Jahre.',
  ],
  checks: [
    obj({
      id: 'obj-mensch',
      label: 'Mensch',
      question: 'War die betroffene Person ein Mensch?',
      explanation: '§ 239 StGB schützt jeden lebenden Menschen.',
      norm: '§ 239 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-einsperren',
      label: 'Einsperren',
      question: 'Wurde die Person in einem Raum eingesperrt?',
      explanation: 'Einsperren ist das Festhalten in einem umschlossenen Raum.',
      norm: '§ 239 Abs. 1 StGB',
      group: 'freiheitsentziehung',
    }),
    obj({
      id: 'obj-berauben',
      label: 'Auf andere Weise der Freiheit beraubt',
      question: 'Wurde die Person auf andere Weise ihrer Bewegungsfreiheit beraubt?',
      explanation: 'Auch Fesseln oder Festhalten kann eine Freiheitsberaubung sein.',
      norm: '§ 239 Abs. 1 StGB',
      group: 'freiheitsentziehung',
    }),
    obj({
      id: 'obj-dauer',
      label: 'Nicht nur unerhebliche Dauer',
      question: 'Dauerte die Freiheitsentziehung nicht nur ganz unerheblich?',
      explanation:
        'Nach herrschender Auffassung ist eine nur ganz unerhebliche Dauer nicht tatbestandsmäßig; die Bewertung ist im Einzelfall vorzunehmen.',
      norm: '§ 239 Abs. 1 StGB',
    }),
    vorsatz,
  ],
  groups: [
    {
      id: 'freiheitsentziehung',
      label: 'Einsperren oder sonstige Freiheitsberaubung',
      note: 'Beide Alternativen stehen nebeneinander; eine genügt.',
    },
  ],
  negligence: {
    available: false,
    note: '§ 239 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const noetigung: DelictDefinition = {
  id: 'noetigung',
  label: 'Nötigung',
  paragraph: '§ 240 StGB',
  officialTitle: 'Nötigung',
  normId: 'stgb-240',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 240 StGB erfasst die Nötigung mit Gewalt oder Drohung mit einem empfindlichen Übel; die Rechtswidrigkeit folgt aus der Verwerflichkeit (Abs. 2).',
  topic: 'Straftaten gegen die persönliche Freiheit',
  examNote: 'Prüfungsrelevant: Auch Drohungen mit einer Anzeige können ein empfindliches Übel sein.',
  hints: [
    '§ 240 Abs. 4 StGB erhöht in besonders schweren Fällen den Strafrahmen auf sechs Monate bis fünf Jahre. Ein besonders schwerer Fall liegt in der Regel vor, wenn der Täter eine Schwangere zum Schwangerschaftsabbruch nötigt oder seine Befugnisse oder seine Stellung als Amtsträger missbraucht. Die Regel ist nicht gesondert abgebildet.',
  ],
  checks: [
    obj({
      id: 'obj-noetigungsmittel',
      label: 'Gewalt oder Drohung mit empfindlichem Übel',
      question: 'Wurde Gewalt angewandt oder mit einem empfindlichen Übel gedroht?',
      explanation: 'Ein empfindliches Übel ist eine Drohung, die den Adressaten ernstlich unter Druck setzt.',
      norm: '§ 240 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-noetigungserfolg',
      label: 'Handlung, Duldung oder Unterlassung',
      question: 'Wurde der Mensch zu einer Handlung, Duldung oder Unterlassung genötigt?',
      explanation: 'Der Nötigungserfolg muss tatsächlich eingetreten sein.',
      norm: '§ 240 Abs. 1 StGB',
    }),
    vorsatz,
  ],
  wrongfulness: {
    label: 'Verwerflichkeit der Nötigung (§ 240 Abs. 2 StGB)',
    checks: [
      obj({
        id: 'wr-240-verwerflichkeit',
        label: 'Verwerflichkeit von Mittel und Zweck',
        question:
          'Ist die Anwendung der Gewalt oder die Androhung des Übels zu dem angestrebten Zweck als verwerflich anzusehen?',
        explanation:
          'Nach § 240 Abs. 2 StGB ist die Tat rechtswidrig, wenn das Mittel zu dem angestrebten Zweck verwerflich ist. Ist das zu verneinen, fehlt es an der Rechtswidrigkeit der Nötigung.',
        norm: '§ 240 Abs. 2 StGB',
      }),
    ],
  },
  negligence: {
    available: false,
    note: '§ 240 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'KB',
};

const beguenstigung: DelictDefinition = {
  id: 'beguenstigung',
  label: 'Begünstigung',
  paragraph: '§ 257 StGB',
  officialTitle: 'Begünstigung',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 257 StGB erfasst die Hilfeleistung zugunsten eines Täters einer rechtswidrigen Tat, um ihm die Vorteile der Tat zu sichern.',
  topic: 'Begünstigung und Hehlerei',
  examNote:
    'Prüfungsrelevant: Abgrenzung zur Strafvereitelung (§ 258 StGB) und zur Hehlerei. Wer an der Vortat beteiligt ist, bleibt nach § 257 Abs. 3 StGB straflos.',
  hints: [
    'Absatz 2 begrenzt die Strafe auf die für die Vortat angedrohte Strafe; Absatz 4 regelt die Verfolgung als Antragsdelikt, wenn auch die Vortat nur auf Antrag verfolgt werden könnte. Beides ist nicht als eigenes Prüfmerkmal abgebildet. Der Wortlaut des § 257 StGB ist in der Knowledge Base nicht enthalten; die Merkmale folgen der geltenden Gesetzesfassung.',
  ],
  checks: [
    obj({
      id: 'obj-vortat',
      label: 'Rechtswidrige Vortat eines anderen',
      question: 'Hat ein anderer eine rechtswidrige Tat begangen?',
      explanation: 'Die Vortat muss rechtswidrig sein; Schuld ist nicht erforderlich.',
      norm: '§ 257 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-hilfe',
      label: 'Hilfeleisten',
      question: 'Hat der Täter dem anderen Hilfe geleistet?',
      explanation: 'Jede unterstützende Handlung genügt.',
      norm: '§ 257 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-nicht-beteiligter',
      label: 'Keine Beteiligung an der Vortat',
      question: 'War der Täter nicht selbst als Täter oder Teilnehmer an der Vortat beteiligt?',
      explanation:
        'Nach § 257 Abs. 3 StGB wird wegen Begünstigung nicht bestraft, wer wegen Beteiligung an der Vortat strafbar ist (straflose Selbstbegünstigung).',
      norm: '§ 257 Abs. 3 StGB',
    }),
    subj({
      id: 'subj-absicht-vorteilssicherung',
      label: 'Absicht der Vorteilssicherung',
      question: 'Handelte der Täter in der Absicht, dem anderen die Vorteile der Tat zu sichern?',
      explanation: 'Diese Absicht ist über den Vorsatz hinaus erforderlich.',
      norm: '§ 257 Abs. 1 StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 257 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const hehlerei: DelictDefinition = {
  id: 'hehlerei',
  label: 'Hehlerei',
  paragraph: '§ 259 StGB',
  officialTitle: 'Hehlerei',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 259 StGB erfasst das Verschaffen, Absetzen oder Absetzenhelfen einer Sache aus einer Vermögensstraftat in Bereicherungsabsicht.',
  topic: 'Begünstigung und Hehlerei',
  examNote: 'Prüfungsrelevant: Ankauf auffällig günstiger Ware – Herkunft und Preis prüfen.',
  hints: [
    'Absatz 2: Die §§ 247 und 248a StGB gelten sinngemäß. Absatz 3: Der Versuch ist strafbar. Beides ist nicht als eigenes Prüfmerkmal abgebildet.',
  ],
  checks: [
    obj({
      id: 'obj-vortat',
      label: 'Vortat gegen fremdes Vermögen',
      question: 'Stammt die Sache aus einem Diebstahl oder einer anderen gegen fremdes Vermögen gerichteten rechtswidrigen Tat?',
      explanation: 'Die Vortat muss eine Vermögensstraftat sein.',
      norm: '§ 259 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-sache',
      label: 'Sache aus der Vortat',
      question: 'Handelt es sich um die durch die Vortat erlangte Sache?',
      explanation: 'Erfasst sind die durch die Vortat erlangten Sachen.',
      norm: '§ 259 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-ankaufen',
      label: 'Ankaufen, sich verschaffen, Absetzen oder Absetzenhelfen',
      question: 'Hat der Täter die Sache angekauft, sich oder einem Dritten verschafft, abgesetzt oder beim Absetzen geholfen?',
      explanation: '§ 259 Abs. 1 StGB nennt diese Tathandlungen.',
      norm: '§ 259 Abs. 1 StGB',
    }),
    subj({
      id: 'subj-bereicherungsabsicht',
      label: 'Bereicherungsabsicht',
      question: 'Handelte der Täter, um sich oder einen Dritten zu bereichern?',
      explanation: 'Die Absicht muss auf einen Vermögensvorteil gerichtet sein.',
      norm: '§ 259 Abs. 1 StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 259 StGB ist ein Vorsatzdelikt; leichtfertiges Verhalten genügt nicht.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const betrug: DelictDefinition = {
  id: 'betrug',
  label: 'Betrug',
  paragraph: '§ 263 StGB',
  officialTitle: 'Betrug',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 263 StGB setzt eine Täuschung über Tatsachen, einen Irrtum, eine Vermögensverfügung und einen Vermögensschaden voraus („Täuschung – Irrtum – Verfügung – Schaden“).',
  topic: 'Betrug',
  examNote: 'Kernwissen: Die Prüfung folgt der Vier-Stationen-Kette; bloße Meinungsäußerungen täuschen nicht.',
  hints: [
    'Absatz 2: Der Versuch ist strafbar. Absatz 3 (besonders schwerer Fall: sechs Monate bis zehn Jahre, etwa bei Gewerbsmäßigkeit, Bandenbetrug oder Vermögensverlust großen Ausmaßes) und Absatz 5 (Bandenbetrug) sind Strafzumessungsregeln und nicht als eigene Prüfmerkmale abgebildet.',
  ],
  checks: [
    obj({
      id: 'obj-taeuschung',
      label: 'Täuschung über Tatsachen',
      question: 'Hat der Täter über Tatsachen getäuscht (Vorspiegelung falscher oder Entstellung/Unterdrückung wahrer Tatsachen)?',
      explanation: 'Tatsachen sind objektiv feststellbare Umstände; Werturteile genügen nicht.',
      norm: '§ 263 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-irrtum',
      label: 'Irrtum',
      question: 'Wurde beim Getäuschten ein Irrtum erregt oder unterhalten?',
      explanation: 'Der Irrtum ist die Fehlvorstellung über die Tatsachen.',
      norm: '§ 263 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-verfuegung',
      label: 'Vermögensverfügung',
      question: 'Hat der Getäuschte eine Vermögensverfügung getroffen?',
      explanation: 'Die Verfügung muss durch den Irrtum veranlasst sein.',
      norm: '§ 263 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-schaden',
      label: 'Vermögensschaden',
      question: 'Ist ein Vermögensschaden eingetreten?',
      explanation: 'Der Schaden ist der negative Unterschied zwischen dem Vermögen vor und nach der Verfügung.',
      norm: '§ 263 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-stoffgleichheit',
      label: 'Stoffgleichheit',
      question: 'Entspricht der erstrebte Vermögensvorteil dem beim Getäuschten eingetretenen Schaden?',
      explanation:
        'Nach herrschender Lehre müssen Vorteil und Schaden stoffgleich sein; sonst kommt eine andere Vermögensstraftat in Betracht.',
      norm: '§ 263 Abs. 1 StGB',
    }),
    subj({
      id: 'subj-bereicherungsabsicht',
      label: 'Absicht rechtswidriger Bereicherung',
      question: 'Handelte der Täter in der Absicht, sich oder einem Dritten einen rechtswidrigen Vermögensvorteil zu verschaffen?',
      explanation: 'Die Bereicherung muss rechtswidrig und stoffgleich sein.',
      norm: '§ 263 Abs. 1 StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 263 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const leistungserschleichung: DelictDefinition = {
  id: 'leistungserschleichung',
  label: 'Erschleichen von Leistungen',
  paragraph: '§ 265a StGB',
  officialTitle: 'Erschleichen von Leistungen',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 265a StGB erfasst das Erschleichen bestimmter Leistungen in der Absicht, das Entgelt nicht zu entrichten – der klassische „Schwarzfahren“-Tatbestand.',
  topic: 'Erschleichen von Leistungen',
  examNote: 'Prüfungsrelevant: Abgrenzung zum Betrug – § 265a StGB erfasst nur die gesetzlich genannten Leistungen.',
  hints: [
    'Absatz 1 enthält eine Subsidiaritätsklausel: Ist die Tat in anderen Vorschriften mit schwererer Strafe bedroht, ist die Strafe dort zu entnehmen. § 265a StGB tritt deshalb hinter dem Betrug nach § 263 StGB zurück, der eine schwerere Strafe androht.',
    'Absatz 2: Der Versuch ist strafbar. Nach Absatz 3 gelten die §§ 247 und 248a StGB entsprechend.',
  ],
  checks: [
    obj({
      id: 'obj-leistung',
      label: 'Leistung nach dem Katalog des § 265a Abs. 1 StGB (Automat, Telekommunikationsnetz, Beförderung, Zutritt)',
      question: 'Handelt es sich um die Leistung eines Automaten, die Leistung eines öffentlichen Zwecken dienenden Telekommunikationsnetzes, die Beförderung durch ein Verkehrsmittel oder den Zutritt zu einer Veranstaltung oder Einrichtung?',
      explanation: 'Der Katalog des § 265a Abs. 1 StGB ist abschließend.',
      norm: '§ 265a Abs. 1 StGB',
    }),
    obj({
      id: 'obj-erschleichen',
      label: 'Erschleichen der Leistung',
      question: 'Hat sich der Täter die Leistung erschlichen, ohne das Entgelt zu entrichten?',
      explanation: 'Erschleichen setzt voraus, dass der Täter die Leistung erlangt, ohne die Gegenleistung zu erbringen.',
      norm: '§ 265a Abs. 1 StGB',
    }),
    subj({
      id: 'subj-absicht-nicht-entrichten',
      label: 'Absicht, das Entgelt nicht zu entrichten',
      question: 'Handelte der Täter in der Absicht, das Entgelt nicht zu entrichten?',
      explanation: 'Diese Absicht ist über den Vorsatz hinaus erforderlich.',
      norm: '§ 265a Abs. 1 StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 265a StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const urkundenfaelschung: DelictDefinition = {
  id: 'urkundenfaelschung',
  label: 'Urkundenfälschung',
  paragraph: '§ 267 StGB',
  officialTitle: 'Urkundenfälschung',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 267 StGB erfasst das Herstellen unechter oder das Verfälschen echter Urkunden sowie deren Gebrauch zur Täuschung im Rechtsverkehr.',
  topic: 'Urkundenfälschung',
  examNote: 'Prüfungsrelevant: Echtheit einer Urkunde – nicht der Inhalt, sondern der Aussteller ist maßgeblich.',
  hints: [
    'Absatz 2: Der Versuch ist strafbar. Absatz 3 (besonders schwerer Fall: sechs Monate bis zehn Jahre) und Absatz 4 (Bandenurkundenfälschung) sind Strafzumessungsregeln und nicht als eigene Prüfmerkmale abgebildet.',
  ],
  checks: [
    obj({
      id: 'obj-urkunde',
      label: 'Urkunde',
      question: 'Handelt es sich um eine Urkunde (verkörperte Gedankenerklärung mit Aussteller und Beweisfunktion)?',
      explanation: 'Eine Urkunde muss den Aussteller erkennen lassen und zum Beweis im Rechtsverkehr geeignet sein.',
      norm: '§ 267 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-unecht',
      label: 'Unechte Urkunde hergestellt',
      question: 'Hat der Täter eine unechte Urkunde hergestellt (scheinbarer Aussteller)?',
      explanation: 'Unecht ist eine Urkunde, deren Aussteller nicht mit dem scheinbaren Aussteller übereinstimmt.',
      norm: '§ 267 Abs. 1 StGB',
      group: 'urkunden-form',
    }),
    obj({
      id: 'obj-verfaelscht',
      label: 'Echte Urkunde verfälscht',
      question: 'Hat der Täter eine echte Urkunde verfälscht?',
      explanation: 'Verfälschung ist die nachträgliche inhaltliche Änderung einer echten Urkunde.',
      norm: '§ 267 Abs. 1 StGB',
      group: 'urkunden-form',
    }),
    obj({
      id: 'obj-gebrauch',
      label: 'Gebrauch zur Täuschung im Rechtsverkehr',
      question: 'Hat der Täter eine unechte oder verfälschte Urkunde zur Täuschung im Rechtsverkehr gebraucht?',
      explanation:
        'Gebraucht werden kann nur eine unechte oder eine verfälschte Urkunde. Der Gebrauch einer echten, aber inhaltlich unwahren Urkunde erfüllt § 267 Abs. 1 StGB nicht.',
      norm: '§ 267 Abs. 1 StGB',
      group: 'urkunden-form',
      requires: ['obj-urkunde'],
    }),
    subj({
      id: 'subj-taeuschungsabsicht',
      label: 'Absicht der Täuschung im Rechtsverkehr',
      question: 'Handelte der Täter in der Absicht, im Rechtsverkehr zu täuschen?',
      explanation: 'Die Täuschungsabsicht muss sich auf den Rechtsverkehr beziehen.',
      norm: '§ 267 Abs. 1 StGB',
    }),
    vorsatz,
  ],
  groups: [
    {
      id: 'urkunden-form',
      label: 'Herstellen, Verfälschen oder Gebrauchen',
      note: 'Die Begehungsformen des § 267 Abs. 1 StGB stehen nebeneinander; eine genügt.',
    },
  ],
  negligence: {
    available: false,
    note: '§ 267 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const ausweispapierMissbrauch: DelictDefinition = {
  id: 'ausweispapier-missbrauch',
  label: 'Missbrauch von Ausweispapieren',
  paragraph: '§ 281 StGB',
  officialTitle: 'Mißbrauch von Ausweispapieren',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 281 StGB erfasst den Gebrauch eines für einen anderen ausgestellten Ausweispapiers zur Täuschung im Rechtsverkehr.',
  topic: 'Missbrauch von Ausweispapieren',
  examNote: 'Prüfungsrelevant: Ausweiskontrolle im Sicherheitsdienst – fremde Ausweise dürfen nicht verwendet werden.',
  groups: [
    {
      id: 'ausweis-form',
      label: 'Gebrauch oder Überlassen zur Täuschung im Rechtsverkehr',
      note: '§ 281 Abs. 1 StGB nennt zwei Tathandlungen; eine genügt.',
    },
  ],
  checks: [
    obj({
      id: 'obj-ausweispapier',
      label: 'Ausweispapier',
      question: 'Handelt es sich um ein Ausweispapier (Personalausweis, Pass, Führerschein oder vergleichbares Dokument)?',
      explanation: 'Ausweispapiere sind Dokumente, die die Identität belegen.',
      norm: '§ 281 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-fuer-anderen',
      label: 'Nicht für den Handelnden ausgestellt',
      question: 'War das Ausweispapier für einen anderen ausgestellt?',
      explanation: '§ 281 StGB schützt die Zuordnung des Ausweises zu seinem Inhaber.',
      norm: '§ 281 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-gebrauch',
      label: 'Gebrauch des Ausweispapiers',
      question: 'Hat der Täter das für einen anderen ausgestellte Ausweispapier zur Täuschung im Rechtsverkehr gebraucht?',
      explanation: 'Gebrauch ist jedes Verwenden gegenüber Dritten zur Täuschung im Rechtsverkehr.',
      norm: '§ 281 Abs. 1 StGB',
      group: 'ausweis-form',
      requires: ['obj-ausweispapier'],
    }),
    obj({
      id: 'obj-ueberlassen',
      label: 'Überlassen an einen anderen',
      question: 'Hat der Täter einem anderen ein Ausweispapier überlassen, das nicht für diesen ausgestellt ist?',
      explanation: 'Die zweite Tathandlung des § 281 Abs. 1 StGB erfasst auch das Überlassen zur Täuschung.',
      norm: '§ 281 Abs. 1 StGB',
      group: 'ausweis-form',
      requires: ['obj-ausweispapier'],
    }),
    subj({
      id: 'subj-taeuschungsabsicht',
      label: 'Absicht der Täuschung im Rechtsverkehr',
      question:
        'Handelte der Täter, um im Rechtsverkehr zu täuschen – beim Überlassen: sollte der andere das Papier dazu gebrauchen?',
      explanation:
        'Beim Gebrauch muss der Täter selbst zur Täuschung im Rechtsverkehr handeln; beim Überlassen genügt es, dass der Empfänger das Papier dazu gebrauchen will.',
      norm: '§ 281 Abs. 1 StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 281 StGB ist ein Vorsatzdelikt.',
  },
  hints: [
    'Nach § 281 Abs. 1 Satz 2 StGB ist der Versuch strafbar. Die Gleichstellung weiterer Dokumente regelt Absatz 2; die Prüfung ist auf die Grundvariante des Absatzes 1 beschränkt.',
  ],
  normTextSource: 'GESETZESFASSUNG',
};

const sachbeschaedigung: DelictDefinition = {
  id: 'sachbeschaedigung',
  label: 'Sachbeschädigung',
  paragraph: '§ 303 StGB',
  officialTitle: 'Sachbeschädigung',
  normId: 'stgb-303',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 303 StGB schützt das Eigentum an Sachen; auch die nicht nur unerhebliche Veränderung des Erscheinungsbilds ist erfasst (Abs. 2).',
  topic: 'Sachbeschädigung',
  examNote: 'Prüfungsrelevant: Beschädigung, Zerstörung und Veränderung des Erscheinungsbilds.',
  hints: ['Absatz 3: Der Versuch ist strafbar.'],
  checks: [
    obj({
      id: 'obj-fremde-sache',
      label: 'Fremde Sache',
      question: 'Handelt es sich um eine fremde Sache?',
      explanation:
        'Die Sache muss im Eigentum eines anderen stehen. Eine Einwilligung des Berechtigten wird auf der Ebene der Rechtswidrigkeit geprüft.',
      norm: '§ 303 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-beschaedigen',
      label: 'Beschädigen',
      question: 'Wurde die Sache beschädigt?',
      explanation: 'Beschädigung ist die nicht unerhebliche Einwirkung auf die Substanz.',
      norm: '§ 303 Abs. 1 StGB',
      group: 'sach-form',
    }),
    obj({
      id: 'obj-zerstoeren',
      label: 'Zerstören',
      question: 'Wurde die Sache zerstört?',
      explanation: 'Zerstörung ist die Aufhebung der Brauchbarkeit durch Substanzvernichtung.',
      norm: '§ 303 Abs. 1 StGB',
      group: 'sach-form',
    }),
    obj({
      id: 'obj-erscheinungsbild',
      label: 'Erscheinungsbild verändert',
      question: 'Wurde das Erscheinungsbild der Sache unbefugt nicht nur unerheblich und nicht nur vorübergehend verändert?',
      explanation: '§ 303 Abs. 2 StGB erfasst die Veränderung des Erscheinungsbilds.',
      norm: '§ 303 Abs. 2 StGB',
      group: 'sach-form',
    }),
    vorsatz,
  ],
  groups: [
    {
      id: 'sach-form',
      label: 'Beschädigen, Zerstören oder Erscheinungsbild verändern',
      note: 'Die Begehungsformen stehen nebeneinander; eine genügt.',
    },
  ],
  negligence: {
    available: false,
    note: '§ 303 StGB ist ein Vorsatzdelikt.',
  },
  normTextSource: 'KB',
};

const brandstiftung: DelictDefinition = {
  id: 'brandstiftung',
  label: 'Brandstiftung',
  paragraph: '§ 306 StGB',
  officialTitle: 'Brandstiftung',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 306 StGB erfasst das Inbrandsetzen oder Zerstören fremder Gebäude, Betriebsstätten und Fahrzeuge durch Brandlegung.',
  topic: 'Gemeingefährliche Straftaten und unterlassene Hilfeleistung',
  examNote: 'Prüfungsrelevant: Brandschutz und die Pflicht, Gefahren unverzüglich zu melden.',
  hints: [
    'Absatz 2: In minder schweren Fällen beträgt die Strafe Freiheitsstrafe von sechs Monaten bis zu fünf Jahren.',
  ],
  groups: [
    {
      id: 'brandobjekt',
      label: 'Tatobjekt nach § 306 Abs. 1 StGB',
      note: 'Mindestens eines der gesetzlich genannten Objekte muss betroffen sein.',
    },
  ],
  checks: [
    obj({
      id: 'obj-gebaeude',
      label: 'Gebäude oder Hütte',
      question: 'Handelt es sich um ein Gebäude oder eine Hütte?',
      explanation: '§ 306 Abs. 1 Nr. 1 StGB.',
      norm: '§ 306 Abs. 1 Nr. 1 StGB',
      group: 'brandobjekt',
    }),
    obj({
      id: 'obj-betriebsstaette',
      label: 'Betriebsstätte oder technische Einrichtung',
      question: 'Handelt es sich um eine Betriebsstätte oder eine technische Einrichtung, namentlich eine Maschine?',
      explanation: '§ 306 Abs. 1 Nr. 2 StGB.',
      norm: '§ 306 Abs. 1 Nr. 2 StGB',
      group: 'brandobjekt',
    }),
    obj({
      id: 'obj-warenlager',
      label: 'Warenlager oder Warenvorräte',
      question: 'Handelt es sich um ein Warenlager oder Warenvorräte?',
      explanation: '§ 306 Abs. 1 Nr. 3 StGB.',
      norm: '§ 306 Abs. 1 Nr. 3 StGB',
      group: 'brandobjekt',
    }),
    obj({
      id: 'obj-fahrzeug',
      label: 'Kraftfahrzeug, Schienen-, Luft- oder Wasserfahrzeug',
      question: 'Handelt es sich um ein Kraftfahrzeug oder ein Schienen-, Luft- oder Wasserfahrzeug?',
      explanation: '§ 306 Abs. 1 Nr. 4 StGB.',
      norm: '§ 306 Abs. 1 Nr. 4 StGB',
      group: 'brandobjekt',
    }),
    obj({
      id: 'obj-wald',
      label: 'Wald, Heide oder Moor',
      question: 'Handelt es sich um einen Wald, eine Heide oder ein Moor?',
      explanation: '§ 306 Abs. 1 Nr. 5 StGB.',
      norm: '§ 306 Abs. 1 Nr. 5 StGB',
      group: 'brandobjekt',
    }),
    obj({
      id: 'obj-landwirtschaft',
      label: 'Land-, ernährungs- oder forstwirtschaftliche Anlage oder Erzeugnisse',
      question: 'Handelt es sich um eine land-, ernährungs- oder forstwirtschaftliche Anlage oder um entsprechende Erzeugnisse?',
      explanation: '§ 306 Abs. 1 Nr. 6 StGB.',
      norm: '§ 306 Abs. 1 Nr. 6 StGB',
      group: 'brandobjekt',
    }),
    obj({
      id: 'obj-inbrandsetzen',
      label: 'Inbrandsetzen oder Zerstören durch Brandlegung',
      question: 'Wurde das Objekt in Brand gesetzt oder durch Brandlegung ganz oder teilweise zerstört?',
      explanation: 'Inbrandsetzen verlangt, dass ein brandfähiger Teil so brennt, dass der Brand weiter um sich greifen kann.',
      norm: '§ 306 Abs. 1 StGB',
    }),
    obj({
      id: 'obj-fremd',
      label: 'Fremdheit',
      question: 'Stand das Objekt im Eigentum eines anderen?',
      explanation: 'Eigene Sachen sind vom Grundtatbestand nicht erfasst.',
      norm: '§ 306 Abs. 1 StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 306 StGB ist ein Vorsatzdelikt; die fahrlässige Brandstiftung ist in § 306d StGB geregelt und hier nicht Gegenstand.',
  },
  normTextSource: 'GESETZESFASSUNG',
};

const unterlasseneHilfeleistung: DelictDefinition = {
  id: 'unterlassene-hilfeleistung',
  label: 'Unterlassene Hilfeleistung',
  paragraph: '§ 323c StGB',
  officialTitle: 'Unterlassene Hilfeleistung; Behinderung von hilfeleistenden Personen',
  family: 'SONSTIGE',
  kind: 'EIGENSTAENDIG',
  kindLabel: 'Eigenständiger Tatbestand',
  kindExplanation:
    '§ 323c StGB verpflichtet zur zumutbaren Hilfe bei Unglücksfällen, gemeiner Gefahr oder Not.',
  topic: 'Gemeingefährliche Straftaten und unterlassene Hilfeleistung',
  examNote: 'Prüfungsrelevant: Erste Hilfe ist Pflicht, soweit sie zumutbar ist – Eigensicherung bleibt zulässig.',
  checks: [
    obj({
      id: 'obj-ungluecksfall',
      label: 'Unglücksfall, gemeine Gefahr oder Not',
      question: 'Lag ein Unglücksfall, eine gemeine Gefahr oder eine Notlage vor?',
      explanation: 'Ein Unglücksfall ist ein plötzliches Ereignis mit erheblicher Gefahr für Menschen oder Sachen.',
      norm: '§ 323c StGB',
    }),
    obj({
      id: 'obj-hilfe-erforderlich',
      label: 'Hilfe erforderlich',
      question: 'War Hilfe objektiv erforderlich?',
      explanation: 'Erforderlich ist Hilfe, wenn sie die Gefahr abwenden oder mildern kann.',
      norm: '§ 323c StGB',
    }),
    obj({
      id: 'obj-zumutbar',
      label: 'Zumutbarkeit',
      question: 'War die Hilfe zumutbar, insbesondere ohne erhebliche eigene Gefahr und ohne Verletzung anderer wichtiger Pflichten?',
      explanation: 'Unzumutbarkeit kann sich aus eigener Gefahr oder vorrangigen Pflichten ergeben.',
      norm: '§ 323c StGB',
    }),
    obj({
      id: 'obj-keine-hilfe',
      label: 'Keine Hilfe geleistet',
      question: 'Hat der Täter die erforderliche und zumutbare Hilfe nicht geleistet?',
      explanation: 'Auch das Unterlassen trotz Kenntnis erfüllt den Tatbestand.',
      norm: '§ 323c StGB',
    }),
    vorsatz,
  ],
  negligence: {
    available: false,
    note: '§ 323c StGB ist ein Vorsatzdelikt; die Hilfe muss bewusst unterlassen werden.',
  },
  hints: [
    'Die im amtlichen Titel genannte Behinderung von Hilfeleistenden ist nicht Gegenstand dieser Prüfung.',
  ],
  normTextSource: 'GESETZESFASSUNG',
};

export const DELICTS: readonly DelictDefinition[] = [
  diebstahl,
  diebstahl243,
  diebstahl244,
  unterschlagung,
  diebstahl248a,
  raub,
  raub250,
  raeuberischerDiebstahl,
  erpressung,
  koerperverletzung,
  gefaehrlicheKoerperverletzung,
  schwereKoerperverletzung,
  fahrlaessigeKoerperverletzung,
  hausfriedensbruch,
  amtsanmassung,
  titelmissbrauch,
  falscheAussage,
  meineid,
  falscheVerdaechtigung,
  beleidigung,
  freiheitsberaubung,
  noetigung,
  beguenstigung,
  hehlerei,
  betrug,
  leistungserschleichung,
  urkundenfaelschung,
  ausweispapierMissbrauch,
  sachbeschaedigung,
  brandstiftung,
  unterlasseneHilfeleistung,
];

const notwehr: JustificationGround = {
  id: 'notwehr',
  label: 'Notwehr',
  paragraph: '§ 32 StGB',
  normId: 'stgb-32',
  summary: 'Verteidigung, die erforderlich ist, um einen gegenwärtigen rechtswidrigen Angriff abzuwenden.',
  checks: [
    obj({
      id: 'nw-angriff-gegenwaertig',
      label: 'Gegenwärtiger Angriff',
      question: 'Lag ein gegenwärtiger Angriff vor?',
      explanation:
        'Gegenwärtig ist ein Angriff, der unmittelbar bevorsteht, gerade stattfindet oder noch andauert. Eine bereits beendete Tat rechtfertigt keine Notwehr mehr.',
      norm: '§ 32 Abs. 2 StGB',
    }),
    obj({
      id: 'nw-angriff-rechtswidrig',
      label: 'Rechtswidriger Angriff',
      question: 'War der Angriff rechtswidrig?',
      explanation:
        'Rechtswidrig ist ein Angriff, der nicht durch eine eigene Rechtfertigungslage gedeckt ist. Gegen rechtmäßiges Verhalten gibt es keine Notwehr.',
      norm: '§ 32 Abs. 2 StGB',
    }),
    obj({
      id: 'nw-verteidigung',
      label: 'Verteidigungshandlung (auch Nothilfe)',
      question:
        'Diente die Handlung der Verteidigung gegen den Angriff – für sich selbst oder für einen anderen (Nothilfe)?',
      explanation:
        'Die Handlung muss sich gegen den Angreifer richten und subjektiv zur Abwehr bestimmt sein. § 32 Abs. 2 StGB erlaubt die Verteidigung auch zugunsten eines anderen (Nothilfe).',
      norm: '§ 32 Abs. 2 StGB',
    }),
    obj({
      id: 'nw-erforderlichkeit',
      label: 'Erforderlichkeit',
      question: 'War die Verteidigungshandlung erforderlich?',
      explanation:
        'Erforderlich ist das mildeste Mittel, das den Angriff sofort und sicher abwendet. Bloße Angriffsprovokation oder ein Nachsetzen nach Beendigung des Angriffs sind nicht erforderlich.',
      norm: '§ 32 Abs. 2 StGB',
    }),
    obj({
      id: 'nw-gebotenheit',
      label: 'Gebotenheit',
      question: 'War die Verteidigung im konkreten Fall geboten?',
      explanation:
        'Die Erforderlichkeit kann ausnahmsweise durch die Gebotenheit begrenzt sein, etwa bei Bagatellangriffen, engen persönlichen Beziehungen oder offensichtlicher Schuldunfähigkeit des Angreifers.',
      norm: '§ 32 Abs. 1 StGB',
    }),
  ],
  notes: [
    'Nimmt der Täter einen Angriff nur irrtümlich an (Putativnotwehr), liegt keine Notwehrlage vor. Diese Konstellation ist gesondert zu prüfen und ist kein Fall des § 33 StGB.',
    'Die Notwehr rechtfertigt die Tat; die Überschreitung der Notwehr ist erst auf der Schuldebene (§ 33 StGB) zu prüfen.',
  ],
  normTextSource: 'KB',
};

const rechtfertigenderNotstand: JustificationGround = {
  id: 'rechtfertigender-notstand',
  label: 'Rechtfertigender Notstand',
  paragraph: '§ 34 StGB',
  normId: 'stgb-34',
  summary: 'Tat zur Abwendung einer gegenwärtigen, nicht anders abwendbaren Gefahr bei überwiegendem Schutzinteresse.',
  checks: [
    obj({
      id: 'ns-gefahr',
      label: 'Gegenwärtige Gefahr',
      question: 'Lag eine gegenwärtige Gefahr für ein Rechtsgut vor?',
      explanation:
        'Gefahr ist die drohende Verletzung eines Rechtsguts; gegenwärtig ist sie, wenn sie bei ungehindertem Ablauf alsbald eintritt.',
      norm: '§ 34 StGB',
    }),
    obj({
      id: 'ns-nicht-anders-abwendbar',
      label: 'Nicht anders abwendbar',
      question: 'War die Gefahr nicht anders abwendbar?',
      explanation: 'Zumutbare Ausweichmöglichkeiten und mildere Mittel sind vorrangig zu nutzen.',
      norm: '§ 34 StGB',
    }),
    obj({
      id: 'ns-gefahrenabwehr',
      label: 'Geeignete und erforderliche Gefahrenabwehr',
      question: 'War die Tat geeignet und erforderlich, um die Gefahr abzuwenden?',
      explanation: 'Die Handlung muss die Gefahr tatsächlich abwenden können und das mildeste geeignete Mittel sein.',
      norm: '§ 34 StGB',
    }),
    obj({
      id: 'ns-interessenabwaegung',
      label: 'Interessenabwägung',
      question: 'Überwiegt das geschützte Interesse das beeinträchtigte wesentlich?',
      explanation:
        'Abzuwägen sind die betroffenen Rechtsgüter und der Grad der Gefahren. Das geschützte Interesse muss das beeinträchtigte wesentlich überwiegen.',
      norm: '§ 34 StGB',
    }),
    obj({
      id: 'ns-angemessenheit',
      label: 'Angemessenheit',
      question: 'War die Tat ein angemessenes Mittel zur Gefahrenabwehr?',
      explanation:
        'Die Tat muss angemessen sein; das gilt nicht, wenn der Täter die Gefahr selbst herbeigeführt hat oder die Gefahr zu tragen verpflichtet ist.',
      norm: '§ 34 StGB',
    }),
  ],
  notes: [
    'Der rechtfertigende Notstand erlaubt den Eingriff auch in fremde Rechtsgüter, wenn das Schutzinteresse wesentlich überwiegt. Die reine Interessenabwägung ersetzt keine Prüfung der Erforderlichkeit.',
  ],
  normTextSource: 'KB',
};

const einwilligung: JustificationGround = {
  id: 'einwilligung',
  label: 'Rechtfertigende Einwilligung',
  paragraph: '§ 228 StGB',
  summary: 'Einverständnis des Betroffenen mit der Rechtsgutsverletzung.',
  checks: [
    obj({
      id: 'ew-einwilligungsfaehig',
      label: 'Einwilligungsfähigkeit',
      question: 'War die betroffene Person einwilligungsfähig?',
      explanation:
        'Einwilligungsfähig ist, wer die Tragweite der Einwilligung erfassen und seinen Willen danach bilden kann.',
      norm: '§ 228 StGB',
    }),
    obj({
      id: 'ew-aufklaerung',
      label: 'Kenntnis von Bedeutung und Tragweite',
      question: 'Kannte die Person die Bedeutung und Tragweite der Handlung?',
      explanation: 'Eine Einwilligung ohne Kenntnis der wesentlichen Umstände ist unwirksam.',
      norm: '§ 228 StGB',
    }),
    obj({
      id: 'ew-freiwillig',
      label: 'Freiwilligkeit',
      question: 'Erfolgte die Einwilligung freiwillig und ohne Täuschung, Drohung oder Zwang?',
      explanation: 'Eine erzwungene oder durch Täuschung erschlichene Einwilligung rechtfertigt nicht.',
      norm: '§ 228 StGB',
    }),
    obj({
      id: 'ew-umfang',
      label: 'Handlung im Rahmen der Einwilligung',
      question: 'Bewegte sich die Handlung im Rahmen der erteilten Einwilligung?',
      explanation: 'Die Einwilligung deckt nur das, was von ihr umfasst ist; Erweiterungen sind nicht gedeckt.',
      norm: '§ 228 StGB',
    }),
    obj({
      id: 'ew-gute-sitten',
      label: 'Vereinbarkeit mit den guten Sitten (nur Körperverletzung)',
      question: 'Ist die Tat trotz Einwilligung mit den guten Sitten vereinbar?',
      explanation:
        'Nach § 228 Satz 1 StGB handelt bei einer Körperverletzung mit Einwilligung nur derjenige rechtswidrig, der gegen die guten Sitten verstößt. Ist die Tat sittenwidrig, ist die Einwilligung zu verneinen. Bei den übrigen Delikten ist diese Prüfung nicht erforderlich.',
      norm: '§ 228 Satz 1 StGB',
      onlyForDelicts: [
        'koerperverletzung',
        'gefaehrliche-koerperverletzung',
        'schwere-koerperverletzung',
        'fahrlaessige-koerperverletzung',
      ],
    }),
  ],
  appliesToDelicts: [
    'koerperverletzung',
    'gefaehrliche-koerperverletzung',
    'schwere-koerperverletzung',
    'fahrlaessige-koerperverletzung',
    'freiheitsberaubung',
    'sachbeschaedigung',
    'beleidigung',
  ],
  notes: [
    'Die Anforderungen an eine wirksame Einwilligung (Einwilligungsfähigkeit, Kenntnis von Bedeutung und Tragweite, Freiwilligkeit, Umfang) sind in § 228 StGB nicht geregelt, sondern gewohnheitsrechtlich entwickelt. § 228 StGB zieht nur die Grenze: Bei Körperverletzungen rechtfertigt die Einwilligung nicht, wenn die Tat gegen die guten Sitten verstößt.',
    'Die Einwilligung wirkt erst auf der Ebene der Rechtswidrigkeit. Ein Einverständnis, das bereits den Tatbestand ausschließt (etwa bei § 123, § 242 oder § 303 StGB), wird dort geprüft und hier nicht zusätzlich abgefragt.',
  ],
  normTextSource: 'GESETZESFASSUNG',
};

const wahrnehmungBerechtigterInteressen: JustificationGround = {
  id: 'wahrnehmung-berechtigter-interessen',
  label: 'Wahrnehmung berechtigter Interessen',
  paragraph: '§ 193 StGB',
  summary: 'Sonderregel für Äußerungen zur Wahrnehmung berechtigter Interessen, insbesondere bei § 185 StGB.',
  appliesToDelicts: ['beleidigung'],
  checks: [
    obj({
      id: 'bi-berechtigtes-interesse',
      label: 'Berechtigtes Interesse',
      question: 'Verfolgte der Täter ein berechtigtes eigenes oder fremdes Interesse?',
      explanation:
        'Ein berechtigtes Interesse kann etwa die Verteidigung gegen eine ungerechtfertigte Anschuldigung oder die Information über Missstände sein.',
      norm: '§ 193 StGB',
    }),
    obj({
      id: 'bi-erforderlichkeit',
      label: 'Erforderlichkeit der Äußerung',
      question: 'War die Äußerung zur Wahrnehmung des Interesses erforderlich?',
      explanation: 'Je nach Anlass und Adressat ist zu prüfen, ob die Äußerung in Form und Inhalt erforderlich war.',
      norm: '§ 193 StGB',
    }),
    obj({
      id: 'bi-abwaegung',
      label: 'Abwägung mit dem Ehrschutz',
      question: 'Überwiegt das berechtigte Interesse den Ehrschutz des Betroffenen?',
      explanation:
        'Bei § 193 StGB sind Anlass, Form und Inhalt der Äußerung gegen den Ehrschutz abzuwägen; Schmähkritik ist nicht gedeckt.',
      norm: '§ 193 StGB',
    }),
  ],
  notes: [
    '§ 193 StGB ist eine Sonderregel zu § 185 StGB. Dogmatisch wird sie teils als Rechtfertigungsgrund, teils als Tatbestandsausschluss eingeordnet; hier wird sie auf der Ebene der Rechtswidrigkeit geprüft.',
  ],
  normTextSource: 'GESETZESFASSUNG',
};

export const JUSTIFICATIONS: readonly JustificationGround[] = [
  notwehr,
  rechtfertigenderNotstand,
  einwilligung,
  wahrnehmungBerechtigterInteressen,
];

const notwehrexzess: ExcuseGround = {
  id: 'notwehrexzess',
  label: 'Notwehrexzess',
  paragraph: '§ 33 StGB',
  normId: 'stgb-33',
  summary: 'Überschreitung der Notwehrgrenzen aus Verwirrung, Furcht oder Schrecken.',
  checks: [
    obj({
      id: 'nx-notwehrlage',
      label: 'Notwehrlage',
      question: 'Lag eine tatsächliche Notwehrlage vor?',
      explanation:
        '§ 33 StGB setzt eine wirkliche Notwehrlage voraus. Bei nur vermeintlicher Notwehr (Putativnotwehr) ist die Konstellation gesondert zu prüfen.',
      norm: '§ 33 StGB',
    }),
    obj({
      id: 'nx-grenzueberschreitung',
      label: 'Überschreitung der Notwehrgrenzen',
      question: 'Wurden die Grenzen der erforderlichen Verteidigung überschritten?',
      explanation: 'Erforderlich ist das mildeste geeignete Mittel; ein darüber hinausgehendes Handeln überschreitet die Grenzen.',
      norm: '§ 33 StGB',
    }),
    obj({
      id: 'nx-verwirrung',
      label: 'Verwirrung, Furcht oder Schrecken',
      question: 'Handelte der Täter aus Verwirrung, Furcht oder Schrecken?',
      explanation:
        'Diese asthenischen Affekte müssen die Ursache der Grenzüberschreitung sein; kalkulierte Rache oder Wut genügen nicht.',
      norm: '§ 33 StGB',
    }),
  ],
  notes: [
    '§ 33 StGB ist ein Entschuldigungsgrund und gehört zur Schuld, nicht zur Rechtswidrigkeit.',
    'Putativnotwehr ist kein Fall des § 33 StGB: Dort fehlt es bereits an einer Notwehrlage.',
  ],
  normTextSource: 'KB',
};

const entschuldigenderNotstand: ExcuseGround = {
  id: 'entschuldigender-notstand',
  label: 'Entschuldigender Notstand',
  paragraph: '§ 35 StGB',
  normId: 'stgb-35',
  summary: 'Tat zur Abwendung einer Gefahr für Leben, Leib oder Freiheit nahestehender Personen.',
  checks: [
    obj({
      id: 'en-gefahr',
      label: 'Gegenwärtige, nicht anders abwendbare Gefahr',
      question: 'Lag eine gegenwärtige, nicht anders abwendbare Gefahr vor?',
      explanation: 'Die Gefahr muss unmittelbar drohen und mit zumutbaren Mitteln nicht anders abwendbar sein.',
      norm: '§ 35 Abs. 1 StGB',
    }),
    obj({
      id: 'en-rechtsgut',
      label: 'Gefahr für Leben, Leib oder Freiheit',
      question: 'Betraf die Gefahr Leben, Leib oder Freiheit?',
      explanation:
        '§ 35 StGB erfasst nur diese Rechtsgüter; bei Gefahren für Sachen oder Vermögen kommt allenfalls § 34 StGB in Betracht.',
      norm: '§ 35 Abs. 1 StGB',
    }),
    obj({
      id: 'en-nahestehende-person',
      label: 'Gefahr für sich oder nahestehende Person',
      question: 'Betraf die Gefahr den Täter selbst, einen Angehörigen oder eine andere ihm nahestehende Person?',
      explanation: 'Die Gefahr muss eine der genannten Personen treffen.',
      norm: '§ 35 Abs. 1 StGB',
    }),
    obj({
      id: 'en-gefahrenabwehr',
      label: 'Handeln zur Gefahrenabwehr',
      question: 'Handelte der Täter, um die Gefahr abzuwenden?',
      explanation: 'Die Tat muss subjektiv der Gefahrenabwehr dienen.',
      norm: '§ 35 Abs. 1 StGB',
    }),
    obj({
      id: 'en-zumutbarkeit',
      label: 'Unzumutbarkeit des Hinnehmens',
      question: 'War dem Täter das Hinnehmen der Gefahr nicht zuzumuten?',
      explanation:
        'Nach § 35 Abs. 1 Satz 2 StGB ist die Entschuldigung ausgeschlossen, wenn dem Täter die Gefahr zuzumuten ist, etwa aufgrund eines besonderen Rechtsverhältnisses (z. B. Soldaten, Polizeibeamte).',
      norm: '§ 35 Abs. 1 Satz 2 StGB',
    }),
  ],
  notes: [
    '§ 35 StGB entschuldigt die Tat; sie bleibt rechtswidrig. Rechtfertigungs- und Entschuldigungsebene dürfen nicht vermischt werden.',
    'Nimmt der Täter die entschuldigenden Umstände nur irrig an, regelt § 35 Abs. 2 StGB die Bestrafung; das ist kein Fall des § 33 StGB.',
  ],
  normTextSource: 'KB',
};

export const EXCUSES: readonly ExcuseGround[] = [notwehrexzess, entschuldigenderNotstand];

export const GUILT_CHECKS: readonly GuiltCheck[] = [
  {
    id: 'guilt-19',
    label: 'Kind unter 14 Jahren',
    question: 'War der Täter bei Begehung der Tat noch nicht 14 Jahre alt?',
    explanation:
      'Wer bei Begehung der Tat noch nicht vierzehn Jahre alt ist, ist schuldunfähig (§ 19 StGB). Eine Strafbarkeit scheidet dann aus.',
    norm: '§ 19 StGB',
    effect: 'SCHULDUNFAEHIG',
    normTextSource: 'GESETZESFASSUNG',
  },
  {
    id: 'guilt-20-biologisch',
    label: 'Seelische Störung nach § 20 StGB',
    question:
      'Lag eine krankhafte seelische Störung, eine tiefgreifende Bewusstseinsstörung, eine Intelligenzminderung oder eine schwere andere seelische Störung vor?',
    explanation:
      '§ 20 StGB verlangt zunächst einen der genannten biologischen Befunde. Eine psychische Erkrankung allein genügt noch nicht.',
    norm: '§ 20 StGB',
    effect: 'OHNE_AUSWIRKUNG',
    normTextSource: 'GESETZESFASSUNG',
  },
  {
    id: 'guilt-20-psychologisch',
    label: 'Aufgehobene Einsichts- oder Steuerungsfähigkeit',
    question:
      'War der Täter deshalb unfähig, das Unrecht der Tat einzusehen oder nach dieser Einsicht zu handeln?',
    explanation:
      'Erst wenn der biologische Befund die Einsichts- oder Steuerungsfähigkeit aufhebt, ist der Täter schuldunfähig. Beide Voraussetzungen müssen zusammen vorliegen.',
    norm: '§ 20 StGB',
    effect: 'SCHULDUNFAEHIG',
    normTextSource: 'GESETZESFASSUNG',
  },
  {
    id: 'guilt-21',
    label: 'Verminderte Schuldfähigkeit',
    question:
      'War die Einsichts- oder Steuerungsfähigkeit aus einem Grund des § 20 StGB erheblich vermindert?',
    explanation:
      'Bei § 21 StGB bleibt die Schuld bestehen; die Strafe kann gemildert werden (§ 49 Abs. 1 StGB). Verminderte Schuldfähigkeit ist keine Schuldunfähigkeit.',
    norm: '§ 21 StGB',
    effect: 'VERMINDERT',
    normTextSource: 'GESETZESFASSUNG',
  },
];

export const DELICT_BY_ID: ReadonlyMap<string, DelictDefinition> = new Map(
  DELICTS.map((delict) => [delict.id, delict]),
);

export function getDelict(id: string | null | undefined): DelictDefinition | undefined {
  return id ? DELICT_BY_ID.get(id) : undefined;
}

export function getJustification(id: string | null | undefined): JustificationGround | undefined {
  return id ? JUSTIFICATIONS.find((ground) => ground.id === id) : undefined;
}

export function getExcuse(id: string | null | undefined): ExcuseGround | undefined {
  return id ? EXCUSES.find((ground) => ground.id === id) : undefined;
}

/** Delikte einer Familie – Grundlage für die Kandidatenanzeige. */
export function delictsOfFamily(family: DelictDefinition['family']): DelictDefinition[] {
  return DELICTS.filter((delict) => delict.family === family);
}


