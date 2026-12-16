/**
 * Fachbegriffe der Lernseite „Deliktsaufbau“.
 *
 * Die Erklärungen geben ausschließlich die Begriffe wieder, die in den
 * Prüfmerkmalen des Katalogs verwendet werden. Sie ergänzen keine Normen und
 * ersetzen keinen Gesetzestext.
 */
export interface GlossaryTerm {
  term: string;
  explanation: string;
}

export const DELICT_GLOSSARY: readonly GlossaryTerm[] = [
  {
    term: 'Tatbestand',
    explanation:
      'Die gesetzlich beschriebenen Voraussetzungen einer Straftat: objektiv das äußere Verhalten mit seinen Folgen, subjektiv der Vorsatz oder die Fahrlässigkeit.',
  },
  {
    term: 'Vorsatz',
    explanation:
      'Der Täter kennt die objektiven Merkmale und nimmt ihre Verwirklichung mindestens billigend in Kauf (§ 15 StGB).',
  },
  {
    term: 'Gewahrsam',
    explanation:
      'Die tatsächliche Sachherrschaft mit Herrschaftswillen. Wegnahme ist der Bruch fremden und die Begründung neuen Gewahrsams.',
  },
  {
    term: 'Zueignung',
    explanation:
      'Die dauerhafte Entziehung des Sachwerts aus dem Vermögen des Berechtigten und seine Zuführung an sich oder einen Dritten.',
  },
  {
    term: 'Vermögensverfügung',
    explanation:
      'Jedes Handeln, Dulden oder Unterlassen des Getäuschten, das unmittelbar eine Vermögensminderung bei ihm bewirkt.',
  },
  {
    term: 'Stoffgleichheit',
    explanation:
      'Der erstrebte Vermögensvorteil entspricht dem beim Opfer eingetretenen Schaden; er ist seine Kehrseite.',
  },
  {
    term: 'Rechtswidrigkeit',
    explanation:
      'Die Tat ist rechtswidrig, wenn kein Rechtfertigungsgrund eingreift. Der Tatbestand sagt noch nichts über die Rechtswidrigkeit aus.',
  },
  {
    term: 'Rechtfertigungsgrund',
    explanation:
      'Gesetzlich anerkannte Ausnahme, die ein tatbestandsmäßiges Verhalten erlaubt, z. B. Notwehr (§ 32 StGB) oder rechtfertigender Notstand (§ 34 StGB).',
  },
  {
    term: 'Schuld',
    explanation:
      'Die Vorwerfbarkeit der Tat. Sie setzt Schuldfähigkeit voraus und entfällt, wenn ein Entschuldigungsgrund eingreift.',
  },
  {
    term: 'Schuldfähigkeit',
    explanation:
      'Fähigkeit, das Unrecht der Tat einzusehen und danach zu handeln. § 19 und § 20 StGB schließen die Schuld aus, § 21 StGB mindert sie nur.',
  },
  {
    term: 'Entschuldigungsgrund',
    explanation:
      'Grund, der die Schuld beseitigt, ohne die Tat zu erlauben, z. B. Notwehrexzess (§ 33 StGB) oder entschuldigender Notstand (§ 35 StGB).',
  },
  {
    term: 'Regelbeispiel und Qualifikation',
    explanation:
      'Ein Regelbeispiel benennt einen besonders schweren Fall derselben Tat (§ 243 StGB), eine Qualifikation ist ein eigener Tatbestand mit höherem Strafrahmen (§ 244 StGB).',
  },
  {
    term: 'Subsidiarität',
    explanation:
      'Eine Vorschrift tritt zurück, wenn ein anderes Gesetz dieselbe Tat mit schwererer Strafe bedroht – so steht § 246 StGB hinter dem Diebstahl zurück.',
  },
  {
    term: 'Versuch',
    explanation:
      'Der Täter setzt unmittelbar zur Tatbestandsverwirklichung an, ohne dass der Erfolg eintritt; strafbar ist der Versuch nur, wenn das Gesetz es bestimmt (§§ 22, 23 StGB).',
  },
];
