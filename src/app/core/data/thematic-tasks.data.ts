import { ThematicTaskCategory } from '../models/thematic-task.model';

/** Originalgetreue strukturierte Aufgabeninhalte aus der bereitgestellten Quelle. */
export const THEMATIC_TASK_CATEGORIES: ThematicTaskCategory[] = [
  {
    id: 'umgang-mit-menschen',
    name: 'Umgang mit Menschen',
    groups: [
      {
        id: 'ma',
        title: 'Maslow: Bedürfnispyramide',
        intro: 'Welcher Stufe der Pyramide nach Maslow gehört das Bedürfnis an?',
        group: 'Grundlagen: Motive',
        type: 'zuordnung',
        categories: [
          'Körperliche Bedürfnisse',
          'Sicherheit',
          'Soziale Bedürfnisse',
          'Anerkennung und Wertschätzung',
          'Selbstverwirklichung',
        ],
        items: [
          {
            prompt: 'Ein Besucher steht bei 30 Grad in der Schlange und hat Durst.',
            correctIndex: 0,
            explanation: 'Essen, Trinken, Schlaf: unterste Stufe.',
          },
          {
            prompt: 'Ein Mitarbeiter sorgt sich um seinen Arbeitsplatz.',
            correctIndex: 1,
            explanation: 'Schutz, Ordnung, Arbeitsplatz: Sicherheit.',
          },
          {
            prompt: 'Ein Gast will bei seiner Gruppe bleiben und drängelt deshalb nach vorn.',
            correctIndex: 2,
            explanation: 'Kontakt und Zugehörigkeit: soziale Bedürfnisse.',
          },
          {
            prompt: 'Ein Gast will ernst genommen werden und Respekt erfahren.',
            correctIndex: 3,
            explanation: 'Respekt, Status, Erfolg: Anerkennung.',
          },
          {
            prompt: 'Eine Mitarbeiterin will eigene Ziele verfolgen, die für sie Sinn haben.',
            correctIndex: 4,
            explanation: 'Eigene Ziele und Sinn: Selbstverwirklichung, ein Wachstumsbedürfnis.',
          },
          {
            prompt: 'Nach einer Nachtschicht ist der Kollege übermüdet und gereizt.',
            correctIndex: 0,
            explanation: 'Schlaf gehört zu den körperlichen Bedürfnissen.',
          },
          {
            prompt:
              'Eine Besucherin will wissen, wo der Notausgang ist, damit sie sich geschützt fühlt.',
            correctIndex: 1,
            explanation: 'Schutz und Ordnung: Sicherheit.',
          },
        ],
      },
      {
        id: 'mb',
        title: 'Bedürfnis, Motiv, Motivation, Verhalten',
        intro: 'Welcher Begriff passt zur Beschreibung?',
        group: 'Grundlagen: Motive',
        type: 'zuordnung',
        categories: ['Bedürfnis', 'Motiv', 'Motivation', 'Verhalten', 'Rückschluss (Hypothese)'],
        items: [
          {
            prompt: 'Das Empfinden eines Mangels mit dem Wunsch, ihn zu beseitigen.',
            correctIndex: 0,
            explanation: 'Das ist die Definition des Bedürfnisses.',
          },
          {
            prompt: 'Der innere, dauerhafte Beweggrund für ein bestimmtes Verhalten.',
            correctIndex: 1,
            explanation: 'Motive sind überdauernd und nicht sichtbar.',
          },
          {
            prompt:
              'Der Zustand, in dem ein Motiv aktiviert ist und das Verhalten auf ein Ziel ausrichtet.',
            correctIndex: 2,
            explanation: 'Motivation ist der aktuelle Antrieb.',
          },
          {
            prompt: 'Alles, was ein Mensch tut und was von außen beobachtbar ist.',
            correctIndex: 3,
            explanation: 'Nur Verhalten ist sicher beobachtbar.',
          },
          {
            prompt: 'Der Schritt vom beobachteten Verhalten auf einen vermuteten inneren Grund.',
            correctIndex: 4,
            explanation: 'Eine Annahme, keine Tatsache.',
          },
          {
            prompt: 'Ein Gast hat seit Stunden nichts getrunken und leidet unter Durst.',
            correctIndex: 0,
            explanation: 'Es fehlt etwas: Bedürfnis.',
          },
          {
            prompt: 'Ein Mitarbeiter strebt immer nach Anerkennung, in jeder Lage.',
            correctIndex: 1,
            explanation: 'Dauerhaft und in der Person: Motiv.',
          },
        ],
      },
      {
        id: 'ie',
        title: 'Intrinsisch oder extrinsisch',
        intro: 'Aus welcher Quelle kommt die Motivation?',
        group: 'Grundlagen: Motive',
        type: 'zuordnung',
        categories: [
          'intrinsisch (aus der Tätigkeit selbst)',
          'extrinsisch (durch Folgen von außen)',
        ],
        items: [
          {
            prompt: 'Ein Kollege kontrolliert Fluchtwege genau, weil er es für wichtig hält.',
            correctIndex: 0,
            explanation: 'Der Sinn liegt in der Aufgabe selbst.',
          },
          {
            prompt: 'Ein Kollege kontrolliert nur, wenn der Objektleiter mitgeht.',
            correctIndex: 1,
            explanation: 'Ohne äußeren Anreiz endet das Verhalten.',
          },
          {
            prompt: 'Eine Mitarbeiterin arbeitet gern, weil sie die Aufgabe interessant findet.',
            correctIndex: 0,
            explanation: 'Interesse ist ein innerer Antrieb.',
          },
          {
            prompt: 'Ein Mitarbeiter arbeitet wegen der Prämie mehr.',
            correctIndex: 1,
            explanation: 'Lohn und Prämie sind äußere Anreize.',
          },
          {
            prompt: 'Jemand strengt sich an, um eine Strafe zu vermeiden.',
            correctIndex: 1,
            explanation: 'Strafe und Druck sind extrinsisch.',
          },
          {
            prompt: 'Jemand übt Deeskalation, weil er sich darin verbessern will.',
            correctIndex: 0,
            explanation: 'Der Antrieb kommt aus dem eigenen Interesse.',
          },
        ],
      },
      {
        id: 'mf',
        title: 'Motivformen',
        intro: 'Ordne zu: primär oder sekundär?',
        group: 'Grundlagen: Motive',
        type: 'zuordnung',
        categories: ['primäres Motiv (angeboren)', 'sekundäres Motiv (erworben)'],
        items: [
          {
            prompt: 'Hunger',
            correctIndex: 0,
            explanation: 'Angeboren und lebenswichtig.',
          },
          {
            prompt: 'Streben nach Status und Luxus',
            correctIndex: 1,
            explanation: 'Wird durch Umfeld und Kultur erworben.',
          },
          {
            prompt: 'Durst',
            correctIndex: 0,
            explanation: 'Angeboren.',
          },
          {
            prompt: 'Streben nach Macht',
            correctIndex: 1,
            explanation: 'Erworben und veränderbar.',
          },
          {
            prompt: 'Schlaf',
            correctIndex: 0,
            explanation: 'Angeboren und lebenswichtig.',
          },
          {
            prompt: 'Ein Dieb stiehlt Markenkleidung statt Lebensmittel.',
            correctIndex: 1,
            explanation: 'Status und Geltung, also ein sekundäres Motiv.',
          },
        ],
      },
      {
        id: 'vg',
        title: 'Verstands-, Gefühls- und Triebmotive',
        intro: 'Welche Quelle steuert das Verhalten?',
        group: 'Grundlagen: Motive',
        type: 'zuordnung',
        categories: ['Verstandesmotiv', 'Gefühlsmotiv', 'Triebmotiv'],
        items: [
          {
            prompt: 'Streben nach Geld und Karriere durch Planung',
            correctIndex: 0,
            explanation: 'Aus Denken, Wissen und Planen.',
          },
          {
            prompt: 'Neid und Hass',
            correctIndex: 1,
            explanation: 'Aus Emotionen.',
          },
          {
            prompt: 'Fluchtreflex nach dem Ertappen',
            correctIndex: 2,
            explanation: 'Angeboren und der Selbsterhaltung dienend.',
          },
          {
            prompt: 'Hilfsbereitschaft aus Liebe oder Freundschaft',
            correctIndex: 1,
            explanation: 'Gefühlsmotive führen auch zu Freundschaft.',
          },
          {
            prompt: 'Hunger und Durst',
            correctIndex: 2,
            explanation: 'Triebe sind angeboren.',
          },
          {
            prompt: 'Ein Mitarbeiter überlegt, welche Weiterbildung ihm langfristig nützt.',
            correctIndex: 0,
            explanation: 'Verstand: Nutzen abwägen.',
          },
        ],
      },
      {
        id: 'mm',
        title: 'Motivationsmethoden und -mittel',
        intro: 'Welche Methode steckt hinter dem Mittel?',
        group: 'Grundlagen: Motive',
        type: 'zuordnung',
        categories: ['Anerkennung', 'Ziele setzen', 'Anteilnahme', 'Interesse zeigen', 'Druck'],
        items: [
          {
            prompt: 'Lob und Prämie',
            correctIndex: 0,
            explanation: 'Anerkennung wirkt dauerhaft.',
          },
          {
            prompt: 'Prüfungen, Abschlüsse und Erfolge als Ziel',
            correctIndex: 1,
            explanation: 'Ziele setzen.',
          },
          {
            prompt: 'Aktives Zuhören und Zuwendung',
            correctIndex: 2,
            explanation: 'Anteilnahme.',
          },
          {
            prompt: 'Fragen stellen und um Rat bitten',
            correctIndex: 3,
            explanation: 'Interesse zeigen.',
          },
          {
            prompt: 'Zeitdruck und Geldabzug',
            correctIndex: 4,
            explanation: 'Druck wirkt schnell, erzeugt aber Widerstand.',
          },
          {
            prompt: '„Das haben Sie ruhig gelöst, ich habe das gesehen.“',
            correctIndex: 0,
            explanation: 'Konkrete Anerkennung.',
          },
        ],
      },
      {
        id: 'sw',
        title: 'Selbstwertgefühl',
        intro: 'Welches Selbstwertgefühl beschreibt das Verhalten?',
        group: 'Person und Auftreten',
        type: 'zuordnung',
        categories: ['übersteigert', 'gesund (positiv)', 'minderwertig (schwach)'],
        items: [
          {
            prompt: 'Provoziert, sucht Machtproben, verträgt keine Kritik.',
            correctIndex: 0,
            explanation: 'Überheblichkeit ist oft eine Maske.',
          },
          {
            prompt: 'Ruhig und klar, kann Nein sagen und Fehler zugeben.',
            correctIndex: 1,
            explanation: 'Muss nichts beweisen.',
          },
          {
            prompt: 'Entschuldigt sich ständig und vermeidet Konflikte.',
            correctIndex: 2,
            explanation: 'Unsicherheit zeigt sich im Rückzug.',
          },
          {
            prompt: 'Gebeugte Haltung, hängende Schultern, vermeidet Augenkontakt.',
            correctIndex: 2,
            explanation: 'Typische Körpersprache bei schwachem Selbstwert.',
          },
          {
            prompt: 'Sucht Fehler bei anderen und belehrt.',
            correctIndex: 0,
            explanation: 'Typisch für übersteigertes Selbstwertgefühl.',
          },
          {
            prompt: 'Gibt einen Fehler zu und hält trotzdem die Entscheidung.',
            correctIndex: 1,
            explanation: 'Positiv heißt nicht nachgiebig.',
          },
        ],
      },
      {
        id: 'sb',
        title: 'Selbstwert, Selbstbewusstsein, Selbstvertrauen, Selbstsicherheit',
        intro: 'Ordne die Beschreibung dem Begriff zu.',
        group: 'Person und Auftreten',
        type: 'zuordnung',
        categories: [
          'Selbstwertgefühl',
          'Selbstbewusstsein',
          'Selbstvertrauen',
          'Selbstsicherheit',
        ],
        items: [
          {
            prompt: 'Gefühlsmäßige Bewertung der eigenen Person: Wie viel bin ich mir wert?',
            correctIndex: 0,
            explanation: 'Ein Gefühl, keine Fähigkeit.',
          },
          {
            prompt: 'Das Wissen über die eigenen Stärken, Grenzen und Wirkungen.',
            correctIndex: 1,
            explanation: 'Wörtlich: sich seiner selbst bewusst sein.',
          },
          {
            prompt: 'Die Erwartung, eine bestimmte Aufgabe aus eigener Kraft zu bewältigen.',
            correctIndex: 2,
            explanation: 'Aufgabenbezogen.',
          },
          {
            prompt: 'Das sichtbare Verhalten: ruhig, klar und angemessen auftreten.',
            correctIndex: 3,
            explanation: 'Zeigt sich in Haltung, Stimme, Blick und Sprache.',
          },
          {
            prompt: 'Ein Kollege weiß, dass er unter Zeitdruck ungeduldig wird, und plant dagegen.',
            correctIndex: 1,
            explanation: 'Er kennt seine Reizpunkte.',
          },
          {
            prompt:
              'Nach geübten Gesprächen geht die Mitarbeiterin ruhig auf einen lauten Gast zu.',
            correctIndex: 3,
            explanation: 'Sichtbares, ruhiges Verhalten.',
          },
        ],
      },
      {
        id: 'au',
        title: 'Selbstsicher, aggressiv oder unsicher?',
        intro: 'Wie tritt die Person auf?',
        group: 'Person und Auftreten',
        type: 'zuordnung',
        categories: ['selbstsicher', 'aggressiv', 'unsicher'],
        items: [
          {
            prompt: '„Ich kann Sie ohne Ticket nicht hineinlassen. Die Kasse ist dort drüben.“',
            correctIndex: 0,
            explanation: 'Klare Grenze, ruhiger Ton, Lösung dazu.',
          },
          {
            prompt: '„Das geht nicht, Ende der Diskussion!“',
            correctIndex: 1,
            explanation: 'Setzt sich auf Kosten des anderen durch.',
          },
          {
            prompt: '„Tut mir leid, ich darf leider nicht, eigentlich...“',
            correctIndex: 2,
            explanation: 'Entschuldigend und ausweichend.',
          },
          {
            prompt: '„Hier bestimme ich, wer reinkommt, und du heute nicht.“',
            correctIndex: 1,
            explanation: 'Befehlend und herausfordernd.',
          },
          {
            prompt: 'Aufrecht stehen, Hände sichtbar, ruhiger und eher tiefer Ton.',
            correctIndex: 0,
            explanation: 'So wirkt selbstsicheres Verhalten.',
          },
          {
            prompt: 'Leise sprechen, zu Boden schauen, jede Anweisung als Frage.',
            correctIndex: 2,
            explanation: 'Gäste diskutieren dann doppelt so lange.',
          },
        ],
      },
      {
        id: 'wv',
        title: 'Wahrnehmung: Selbstbild und Fremdbild',
        intro: 'Was ist beschrieben?',
        group: 'Wahrnehmung',
        type: 'zuordnung',
        categories: ['Selbstbild', 'Fremdbild', 'Projektion', 'selbsterfüllende Prophezeiung'],
        items: [
          {
            prompt: '„Ich wollte doch freundlich sein.“',
            correctIndex: 0,
            explanation: 'Das Selbstbild stützt sich auf Absichten.',
          },
          {
            prompt: '„Sie haben mich unterbrochen und die Arme verschränkt.“',
            correctIndex: 1,
            explanation: 'Das Fremdbild stützt sich auf beobachtetes Verhalten.',
          },
          {
            prompt:
              'Ein Mitarbeiter mit privatem Streit liest in jede Rückfrage einen Angriff hinein.',
            correctIndex: 2,
            explanation: 'Eigenes wird bei anderen vermutet.',
          },
          {
            prompt:
              'Der Kollege rechnet mit Ärger, spricht die Gruppe streng an, und sie reagieren patzig.',
            correctIndex: 3,
            explanation: 'Die Erwartung verändert das Verhalten, bis sie eintrifft.',
          },
          {
            prompt: 'Ich halte mich selbst für ruhig und höflich.',
            correctIndex: 0,
            explanation: 'Vorstellung von sich selbst.',
          },
          {
            prompt: 'Wer selbst schummeln würde, wittert überall Betrug.',
            correctIndex: 2,
            explanation: 'Projektion.',
          },
        ],
      },
      {
        id: 'bv',
        title: 'Beobachtung oder Deutung?',
        intro: 'Gehört die Aussage als Beobachtung in den Bericht oder ist sie eine Deutung?',
        group: 'Wahrnehmung',
        type: 'zuordnung',
        categories: ['Beobachtung (Verhalten)', 'Deutung (Rückschluss)'],
        items: [
          {
            prompt: 'Er ballte beide Fäuste und ging zweimal auf mich zu.',
            correctIndex: 0,
            explanation: 'Beobachtbar und prüfbar.',
          },
          {
            prompt: 'Er war aggressiv.',
            correctIndex: 1,
            explanation: 'Ein Urteil über die Person.',
          },
          {
            prompt: 'Sie schaut mich nicht an, also lügt sie.',
            correctIndex: 1,
            explanation: 'Rückschluss: Schüchternheit oder Sprachbarriere sind auch möglich.',
          },
          {
            prompt: 'Der Mann hielt sich 20 Minuten vor dem Nebeneingang auf.',
            correctIndex: 0,
            explanation: 'Konkret und überprüfbar.',
          },
          {
            prompt: 'Der Mann verhielt sich verdächtig.',
            correctIndex: 1,
            explanation: 'Bewertung, kein Fakt.',
          },
          {
            prompt: 'Er sprach deutlich lauter als die Umstehenden.',
            correctIndex: 0,
            explanation: 'Beschreibt, was eine Kamera auch aufzeichnen würde.',
          },
        ],
      },
      {
        id: 'wf',
        title: 'Wahrnehmung und Urteil',
        intro: 'Welcher Wahrnehmungseffekt steckt im Beispiel?',
        group: 'Wahrnehmung',
        type: 'zuordnung',
        categories: ['Halo-Effekt', 'Vorurteil', 'erster Eindruck', 'selektive Wahrnehmung'],
        items: [
          {
            prompt:
              'Ein Besucher ist gepflegt und freundlich, deshalb halte ich ihn automatisch auch für ehrlich und kompetent.',
            correctIndex: 0,
            explanation: 'Ein Merkmal strahlt auf das ganze Urteil ab: Halo-Effekt.',
          },
          {
            prompt:
              '„Jugendliche in Gruppen machen immer Ärger.“ Ich glaube das, bevor ich jemanden kennengelernt habe.',
            correctIndex: 1,
            explanation: 'Ein festes Urteil ohne Prüfung im Einzelfall ist ein Vorurteil.',
          },
          {
            prompt:
              'Die Person wirkte in den ersten Sekunden unsicher. Dieses Bild bleibt mir im Kopf.',
            correctIndex: 2,
            explanation: 'Der erste Eindruck prägt das Urteil stark.',
          },
          {
            prompt:
              'Ich achte nur auf den Rucksack und übersehe, dass die Person die Tür festhält.',
            correctIndex: 3,
            explanation: 'Wir nehmen vor allem wahr, worauf wir achten.',
          },
          {
            prompt: 'Wer eine Uniform trägt, wirkt auf mich sofort kompetent.',
            correctIndex: 0,
            explanation: 'Das auffällige Merkmal (Uniform) färbt das Gesamtbild: Halo-Effekt.',
          },
          {
            prompt: 'Ich erwarte Streit und sehe deshalb jede Handbewegung als Angriff.',
            correctIndex: 3,
            explanation: 'Erwartung lenkt die Wahrnehmung: selektiv.',
          },
        ],
      },
      {
        id: 'jo',
        title: 'Johari-Fenster',
        intro: 'Welcher Bereich des Johari-Fensters ist gemeint?',
        group: 'Wahrnehmung',
        type: 'zuordnung',
        categories: [
          'Öffentlich (mir und anderen bekannt)',
          'Blinder Fleck (nur anderen bekannt)',
          'Verborgen (nur mir bekannt)',
          'Unbekannt (niemandem bekannt)',
        ],
        items: [
          {
            prompt: 'Mein Name und mein Beruf, den alle kennen.',
            correctIndex: 0,
            explanation: 'Was ich und andere wissen, ist der öffentliche Bereich.',
          },
          {
            prompt:
              'Ich schnaufe beim Treppensteigen laut und merke es nicht. Den Kollegen fällt es auf.',
            correctIndex: 1,
            explanation: 'Andere sehen es, ich nicht: blinder Fleck.',
          },
          {
            prompt: 'Ich habe Angst vor Hunden und erzähle es niemandem.',
            correctIndex: 2,
            explanation: 'Nur ich weiß es und halte es zurück: Verborgen.',
          },
          {
            prompt: 'Eine Begabung, von der weder ich noch andere etwas ahnen.',
            correctIndex: 3,
            explanation: 'Keiner weiß davon: Unbekannt.',
          },
          {
            prompt: 'Ich trage Uniform und bin vom Sicherheitsdienst.',
            correctIndex: 0,
            explanation: 'Offensichtlich und allen bekannt.',
          },
          {
            prompt:
              'Meine Kollegin merkt, dass ich bei Kritik schnell laut werde. Mir ist das nicht bewusst.',
            correctIndex: 1,
            explanation: 'Blinder Fleck: durch Feedback kann er kleiner werden.',
          },
        ],
      },
      {
        id: 'ei',
        title: 'Eisbergmodell der Kommunikation',
        intro: 'Liegt es über oder unter der Wasserlinie?',
        group: 'Kommunikation',
        type: 'zuordnung',
        categories: ['Sachebene (sichtbar, ca. 20 %)', 'Beziehungsebene (unsichtbar, ca. 80 %)'],
        items: [
          {
            prompt: 'Zahlen, Daten, Fakten',
            correctIndex: 0,
            explanation: 'Klar sichtbar.',
          },
          {
            prompt: 'Gefühle und Stimmungen',
            correctIndex: 1,
            explanation: 'Unsichtbar, aber wirksam.',
          },
          {
            prompt: 'Regeln und Anweisungen',
            correctIndex: 0,
            explanation: 'Sachebene.',
          },
          {
            prompt: 'Respekt und Gesichtswahrung',
            correctIndex: 1,
            explanation: 'Beziehungsebene.',
          },
          {
            prompt: 'Argumente',
            correctIndex: 0,
            explanation: 'Sachebene.',
          },
          {
            prompt: 'Vorurteile und Ängste',
            correctIndex: 1,
            explanation: 'Beziehungsebene.',
          },
          {
            prompt: 'Sympathie und Ablehnung',
            correctIndex: 1,
            explanation: 'Beziehungsebene.',
          },
        ],
      },
      {
        id: 'km',
        title: 'Kommunikationsmittel',
        intro:
          'Ordne jedes Beispiel dem passenden Kommunikationsmittel zu. In der Sachkunde gibt es vier.',
        group: 'Kommunikation',
        type: 'zuordnung',
        categories: ['verbal', 'paraverbal', 'nonverbal', 'extraverbal'],
        items: [
          {
            prompt: 'Die Wortwahl: „Bitte“ statt „Hey, du!“',
            correctIndex: 0,
            explanation: 'Verbal ist der Inhalt: Wörter und Sätze.',
          },
          {
            prompt: 'Die Lautstärke der Stimme',
            correctIndex: 1,
            explanation: 'Paraverbal ist das Wie des Sprechens: Lautstärke, Tempo, Betonung.',
          },
          {
            prompt: 'Die verschränkten Arme',
            correctIndex: 2,
            explanation: 'Nonverbal sind Körpersprache, Mimik und Gestik.',
          },
          {
            prompt: 'Das Sprechtempo',
            correctIndex: 1,
            explanation: 'Tempo gehört zur Stimme, also paraverbal.',
          },
          {
            prompt: 'Der Blickkontakt',
            correctIndex: 2,
            explanation: 'Blick und Mimik sind nonverbal.',
          },
          {
            prompt: 'Der Satz „Bitte verlassen Sie das Gelände.“',
            correctIndex: 0,
            explanation: 'Der Wortlaut ist verbal.',
          },
          {
            prompt: 'Die Betonung einzelner Wörter',
            correctIndex: 1,
            explanation: 'Betonung ist paraverbal.',
          },
          {
            prompt: 'Das Zeigen mit dem Finger zum Ausgang',
            correctIndex: 2,
            explanation: 'Gestik ist nonverbal.',
          },
          {
            prompt: 'Saubere Dienstkleidung und gepflegtes Äußeres',
            correctIndex: 3,
            explanation:
              'Extraverbal ist das Drumherum: Kleidung, Erscheinung, Größe, Umgebung, sogar Geruch.',
          },
          {
            prompt: 'Der Tonfall: freundlich oder scharf',
            correctIndex: 1,
            explanation: 'Tonfall gehört zur Art des Sprechens: paraverbal.',
          },
        ],
      },
      {
        id: 'fs',
        title: 'Fehlerquellen: Senden oder Empfangen?',
        intro: 'Wo liegt die Fehlerquelle?',
        group: 'Kommunikation',
        type: 'zuordnung',
        categories: ['beim Senden', 'beim Empfangen'],
        items: [
          {
            prompt: 'Ungenaue Aussagen und Schachtelsätze',
            correctIndex: 0,
            explanation: 'Der Sender formuliert unklar.',
          },
          {
            prompt: 'Ständiges Unterbrechen',
            correctIndex: 1,
            explanation: 'Der Empfänger nimmt nicht auf.',
          },
          {
            prompt: 'Monotone Redeweise und schlechte Aussprache',
            correctIndex: 0,
            explanation: 'Übertragungsfehler beim Sender.',
          },
          {
            prompt: 'Ablenkung durch Handy oder Lärm',
            correctIndex: 1,
            explanation: 'Der Empfänger ist nicht aufnahmebereit.',
          },
          {
            prompt: 'Fachbegriffe, die der andere nicht kennt',
            correctIndex: 0,
            explanation: 'Der Sender wählt eine ungeeignete Verschlüsselung.',
          },
          {
            prompt: 'Vorurteile gegenüber dem Sender und Ärger',
            correctIndex: 1,
            explanation: 'Innere Filter beim Empfänger.',
          },
        ],
      },
      {
        id: 'vs',
        title: 'Verständnis sichern',
        intro: 'Welcher Weg, Verständnis zu sichern, ist beschrieben?',
        group: 'Kommunikation',
        type: 'zuordnung',
        categories: ['Nachfragen', 'Wiederholen', 'Meinung erbitten', 'Spiegeln lassen'],
        items: [
          {
            prompt: '„Haben Sie das verstanden?“',
            correctIndex: 0,
            explanation: 'Nachfragen, ob die Information angekommen ist.',
          },
          {
            prompt: 'Die Information noch einmal sagen.',
            correctIndex: 1,
            explanation: 'Wiederholen.',
          },
          {
            prompt: '„Was halten Sie davon?“',
            correctIndex: 2,
            explanation: 'Eine begründete Meinung erbitten.',
          },
          {
            prompt: '„Sagen Sie mir bitte kurz, wie Sie jetzt vorgehen.“',
            correctIndex: 3,
            explanation: 'Der andere erklärt mit eigenen Worten, was er verstanden hat.',
          },
          {
            prompt: 'Im Funk wichtige Angaben wiederholen lassen.',
            correctIndex: 3,
            explanation: 'Entspricht dem Spiegeln.',
          },
        ],
      },
      {
        id: 'l1',
        title: 'Lückentext: Kommunikation',
        intro: 'Wähle die passenden Wörter.',
        group: 'Kommunikation',
        type: 'lueckentext',
        textTemplate:
          'Bei der Kommunikation verschlüsselt der {0} die Nachricht. Der {1} entschlüsselt sie. Wenn beide die Nachricht unterschiedlich verstehen, entsteht ein {2}. Wer die gehörte Aussage mit eigenen Worten wiedergibt, übt {3} Zuhören.',
        gaps: [
          {
            options: ['Sender', 'Empfänger', 'Zuhörer'],
            correctIndex: 0,
          },
          {
            options: ['Sender', 'Empfänger', 'Chef'],
            correctIndex: 1,
          },
          {
            options: ['Missverständnis', 'Beweis', 'Vertrag'],
            correctIndex: 0,
          },
          {
            options: ['aktives', 'passives', 'lautes'],
            correctIndex: 0,
          },
        ],
        explanation:
          'Sender kodiert, Empfänger dekodiert. Unterschiedliche Deutungen führen zu Missverständnissen. Aktives Zuhören gibt das Gehörte wieder.',
      },
      {
        id: 'l2',
        title: 'Lückentext: Vier Seiten',
        intro: 'Wähle die passenden Wörter.',
        group: 'Kommunikation',
        type: 'lueckentext',
        textTemplate:
          'Die vier Seiten einer Nachricht sind: {0}, Selbstoffenbarung, Beziehung und {1}. Mit der Seite der {2} sagt der Sprecher, was er von mir hält. Mit dem {1} möchte er, dass ich etwas tue oder lasse.',
        gaps: [
          {
            options: ['Sachinhalt', 'Rechtsinhalt', 'Gefühl'],
            correctIndex: 0,
          },
          {
            options: ['Appell', 'Auftrag', 'Beweis'],
            correctIndex: 0,
          },
          {
            options: ['Beziehung', 'Selbstoffenbarung', 'Sache'],
            correctIndex: 0,
          },
        ],
        explanation: 'Die Seiten heißen Sachinhalt, Selbstoffenbarung, Beziehung und Appell.',
      },
      {
        id: 'fa',
        title: 'Fragearten',
        intro: 'Welche Frageart ist der Beispielsatz?',
        group: 'Gespräch',
        type: 'zuordnung',
        categories: [
          'offene Frage',
          'geschlossene Frage',
          'Alternativfrage',
          'Suggestivfrage',
          'rhetorische Frage',
          'Kontrollfrage (Rückfrage)',
          'Kettenfrage',
          'Gegenfrage',
        ],
        items: [
          {
            prompt: '„Was ist passiert?“',
            correctIndex: 0,
            explanation:
              'Offene Fragen beginnen mit einem Fragewort und lassen freie Antworten zu.',
          },
          {
            prompt: '„Haben Sie den Mann gesehen?“',
            correctIndex: 1,
            explanation: 'Geschlossene Fragen werden mit Ja oder Nein beantwortet.',
          },
          {
            prompt: '„Kommen Sie freiwillig mit oder soll ich Hilfe holen?“',
            correctIndex: 2,
            explanation: 'Alternativfragen geben zwei Möglichkeiten vor.',
          },
          {
            prompt: '„Sie haben doch sicher auch gesehen, dass er zuerst geschlagen hat?“',
            correctIndex: 3,
            explanation: 'Suggestivfragen legen die gewünschte Antwort nahe.',
          },
          {
            prompt: '„Wer soll das denn bezahlen?“ (ohne Antwort zu erwarten)',
            correctIndex: 4,
            explanation: 'Rhetorische Fragen erwarten keine Antwort.',
          },
          {
            prompt: '„Wie ging es weiter?“',
            correctIndex: 0,
            explanation: 'Wie, Wer, Was, Wo, Wann: offene Fragen (W-Fragen).',
          },
          {
            prompt: '„Waren Sie am Samstag im Objekt?“',
            correctIndex: 1,
            explanation: 'Antwort: Ja oder Nein, also geschlossen.',
          },
          {
            prompt: '„Verstehe ich richtig, dass Sie die Tasche nur kurz abgestellt haben?“',
            correctIndex: 5,
            explanation: 'Die Kontrollfrage sichert das Verständnis.',
          },
          {
            prompt: '„Wo waren Sie, wer war dabei und was haben Sie gesehen?“',
            correctIndex: 6,
            explanation: 'Mehrere Fragen auf einmal überfordern: Kettenfrage.',
          },
          {
            prompt: '„Warum wollen Sie das wissen?“ als Antwort auf eine Frage',
            correctIndex: 7,
            explanation: 'Die Frage wird zurückgegeben: Gegenfrage.',
          },
        ],
      },
      {
        id: 'of',
        title: 'Offene Fragearten',
        intro: 'Welche offene Frageart ist es?',
        group: 'Gespräch',
        type: 'zuordnung',
        categories: [
          'Meinungsfrage',
          'Wissensfrage',
          'Problemfrage',
          'Nutzenfrage',
          'Denkanstoßfrage',
          'Auswirkungsfrage',
          'Entscheidungsfrage',
        ],
        items: [
          {
            prompt: '„Wie sehen Sie das?“',
            correctIndex: 0,
            explanation: 'Fragt nach der Meinung.',
          },
          {
            prompt: '„Was ist genau passiert?“',
            correctIndex: 1,
            explanation: 'Fragt nach Wissen und Fakten.',
          },
          {
            prompt: '„Was funktioniert nicht?“',
            correctIndex: 2,
            explanation: 'Fragt nach dem Problem.',
          },
          {
            prompt: '„Was hätten Sie davon?“',
            correctIndex: 3,
            explanation: 'Fragt nach dem Nutzen.',
          },
          {
            prompt: '„Was wäre, wenn hier ein Rettungswagen durchmüsste?“',
            correctIndex: 4,
            explanation: 'Regt zum Nachdenken an.',
          },
          {
            prompt: '„Was passiert, wenn das so bleibt?“',
            correctIndex: 5,
            explanation: 'Fragt nach den Folgen.',
          },
          {
            prompt: '„Wie wollen Sie vorgehen?“',
            correctIndex: 6,
            explanation: 'Führt zur Entscheidung.',
          },
        ],
      },
      {
        id: 'ki',
        title: 'Killerphrasen oder gute Gesprächsregel?',
        intro: 'Ist es eine Killerphrase oder eine gute Gesprächsregel?',
        group: 'Gespräch',
        type: 'zuordnung',
        categories: ['Killerphrase', 'gute Gesprächsregel'],
        items: [
          {
            prompt: '„Das haben wir immer so gemacht.“',
            correctIndex: 0,
            explanation: 'Beendet das Gespräch ohne Argument.',
          },
          {
            prompt: 'Den anderen ausreden lassen.',
            correctIndex: 1,
            explanation: 'Grundregel.',
          },
          {
            prompt: '„Dafür sind Sie zu jung.“',
            correctIndex: 0,
            explanation: 'Wertet die Person ab.',
          },
          {
            prompt: 'In kurzen Sätzen sprechen und Fachjargon vermeiden.',
            correctIndex: 1,
            explanation: 'Verständlich sprechen.',
          },
          {
            prompt: '„Das ist hier nun mal so.“',
            correctIndex: 0,
            explanation: 'Ein Totschlagsatz.',
          },
          {
            prompt: 'Bei Widerspruch zuerst nach dem Grund fragen.',
            correctIndex: 1,
            explanation: 'Verhalten statt Person ansprechen.',
          },
        ],
      },
      {
        id: 'az',
        title: 'Aktives Zuhören',
        intro: 'Welche Technik des aktiven Zuhörens wird angewendet?',
        group: 'Gespräch',
        type: 'zuordnung',
        categories: [
          'Paraphrasieren (mit eigenen Worten wiedergeben)',
          'Nachfragen',
          'Gefühle ansprechen (Verbalisieren)',
          'Zuhörsignale geben',
        ],
        items: [
          {
            prompt: '„Wenn ich Sie richtig verstehe, wurden Sie zweimal weggeschickt.“',
            correctIndex: 0,
            explanation: 'Das Gehörte wird mit eigenen Worten zurückgegeben.',
          },
          {
            prompt: '„Was genau meinen Sie mit „unfreundlich“?“',
            correctIndex: 1,
            explanation: 'Nachfragen klärt Unklares.',
          },
          {
            prompt: '„Das hat Sie wütend gemacht.“',
            correctIndex: 2,
            explanation: 'Das Gefühl des Gegenübers wird benannt.',
          },
          {
            prompt: 'Nicken, Blickkontakt halten und „Mhm“ sagen.',
            correctIndex: 3,
            explanation: 'Zuhörsignale zeigen Aufmerksamkeit.',
          },
          {
            prompt: '„Sie sagen, die Schlange sei seit einer Stunde so lang?“',
            correctIndex: 0,
            explanation: 'Wiedergabe des Gehörten: Paraphrasieren.',
          },
          {
            prompt: '„Wie ging es danach weiter?“',
            correctIndex: 1,
            explanation: 'Offene Nachfrage.',
          },
          {
            prompt: '„Das enttäuscht Sie sicher.“',
            correctIndex: 2,
            explanation: 'Gefühl wird ausgesprochen.',
          },
        ],
      },
      {
        id: 'ic',
        title: 'Du-Botschaft in Ich-Botschaft',
        intro: 'Welche Formulierung ist die beste Ich-Botschaft?',
        group: 'Gespräch',
        type: 'auswahl',
        items: [
          {
            prompt:
              'Ein Kollege kommt zum dritten Mal zu spät zur Übergabe. Du-Botschaft: „Du bist immer unpünktlich!“',
            options: [
              '„Du bist echt unzuverlässig.“',
              '„Du kommst schon wieder zu spät, typisch!“',
              '„Du hast heute um 6:20 Uhr übernommen statt um 6 Uhr. Ich musste so lange warten und habe Sorge um die Übergabe. Bitte komm pünktlich.“',
              '„Alle meckern schon über dich.“',
            ],
            correctIndex: 2,
            explanation: 'Beobachtung, Wirkung, Wunsch: so geht eine Ich-Botschaft.',
          },
          {
            prompt:
              'Ein Gast stellt seine Tasche im Fluchtweg ab. Du-Botschaft: „Sie blockieren hier alles!“',
            options: [
              '„Die Tasche steht im Fluchtweg. Das behindert im Notfall die Räumung. Bitte stellen Sie sie dort an die Wand.“',
              '„Sie sind rücksichtslos.“',
              '„Machen Sie sofort Platz, sonst gibt es Ärger.“',
              '„Wer hat Ihnen das erlaubt?“',
            ],
            correctIndex: 0,
            explanation: 'Sachlich beschreiben, Wirkung nennen, Wunsch äußern.',
          },
          {
            prompt:
              'Ein Mitarbeiter schreibt den Bericht unvollständig. Du-Botschaft: „Du schreibst nie vernünftig!“',
            options: [
              '„Du bist faul.“',
              '„Im Bericht fehlt die Uhrzeit. Ohne sie kann ich ihn nicht weitergeben. Bitte ergänze sie bis heute Mittag.“',
              '„Das kann ja nicht dein Ernst sein.“',
              '„Dir muss man alles dreimal sagen.“',
            ],
            correctIndex: 1,
            explanation: 'Konkretes Beispiel, Wirkung, Wunsch.',
          },
          {
            prompt:
              'Ein Besucher spricht Sie laut und fordernd an. Welche Reaktion ist am ehesten deeskalierend?',
            options: [
              'Ebenfalls laut werden, um sich durchzusetzen.',
              '„Beruhigen Sie sich mal!“',
              'Ruhig bleiben und sagen: „Ich verstehe, dass Sie verärgert sind. Erklären Sie mir bitte, worum es geht.“',
              'Wegsehen und nicht reagieren.',
            ],
            correctIndex: 2,
            explanation: 'Gefühl ernst nehmen und Gesprächsangebot machen.',
          },
        ],
      },
      {
        id: 'ib',
        title: 'Ich-Botschaft aufbauen',
        intro: 'Eine gute Ich-Botschaft hat drei Teile. Ordne sie.',
        group: 'Gespräch',
        type: 'reihenfolge',
        items: [
          {
            text: 'Beobachtung: „Die Eingangstür war offen.“',
            explanation: 'Zuerst das Beobachtbare ohne Bewertung.',
          },
          {
            text: 'Wirkung: „Das macht mir Sorgen, weil Unbefugte hereinkommen könnten.“',
            explanation: 'Danach sage ich, wie es auf mich wirkt.',
          },
          {
            text: 'Wunsch: „Bitte schließ sie künftig nach dem Durchgang.“',
            explanation: 'Zum Schluss ein konkreter Wunsch.',
          },
        ],
      },
      {
        id: 'gs',
        title: 'Kundengespräch: Ablauf',
        intro: 'Bringe den Ablauf eines Kundengesprächs in die richtige Reihenfolge.',
        group: 'Gespräch',
        type: 'reihenfolge',
        items: [
          {
            text: 'Freundlich begrüßen und vorstellen',
            explanation: 'Der erste Eindruck zählt.',
          },
          {
            text: 'Anliegen erfragen und aktiv zuhören',
            explanation: 'Erst verstehen, dann handeln.',
          },
          {
            text: 'Information geben oder Lösung anbieten',
            explanation: 'Auf das Anliegen eingehen.',
          },
          {
            text: 'Das Ergebnis kurz zusammenfassen',
            explanation: 'So gibt es keine Missverständnisse.',
          },
          {
            text: 'Höflich verabschieden',
            explanation: 'Ein positiver Abschluss.',
          },
        ],
      },
      {
        id: 'dz',
        title: 'Distanzzonen',
        intro: 'Welche Distanzzone passt zur Situation?',
        group: 'Nonverbal und Distanz',
        type: 'zuordnung',
        categories: [
          'Intimzone (0 bis 0,5 m)',
          'private Zone (0,5 bis 1,2 m)',
          'gesellschaftliche Zone (1,2 bis 3,6 m)',
          'öffentliche Zone (über 3,6 m)',
        ],
        items: [
          {
            prompt: 'Zwei Verliebte umarmen sich.',
            correctIndex: 0,
            explanation: 'Nur sehr vertraute Menschen dürfen in die Intimzone.',
          },
          {
            prompt: 'Zwei gute Bekannte unterhalten sich am Stehtisch.',
            correctIndex: 1,
            explanation: 'Gespräche unter Bekannten finden in der privaten Zone statt.',
          },
          {
            prompt:
              'Ein Mitarbeiter am Empfang spricht mit einem fremden Besucher über den Tresen.',
            correctIndex: 2,
            explanation: 'Fremde und geschäftliche Kontakte laufen in der gesellschaftlichen Zone.',
          },
          {
            prompt: 'Ein Redner spricht auf einer Bühne vor Publikum.',
            correctIndex: 3,
            explanation: 'Reden vor vielen Menschen finden in der öffentlichen Zone statt.',
          },
          {
            prompt: 'Eine Mutter nimmt ihr weinendes Kind in den Arm.',
            correctIndex: 0,
            explanation: 'Körperkontakt unter engen Vertrauten ist Intimzone.',
          },
          {
            prompt:
              'Ein Sicherheitsmitarbeiter spricht einen Gast im Dienst an, Abstand etwa 2 Meter.',
            correctIndex: 2,
            explanation: 'Dienstliche Ansprache findet in der gesellschaftlichen Zone statt.',
          },
        ],
      },
      {
        id: 'ws',
        title: 'Warnsignale eines Angriffs',
        intro: 'Ist es ein typisches Warnsignal?',
        group: 'Nonverbal und Distanz',
        type: 'zuordnung',
        categories: ['Warnsignal', 'kein typisches Warnsignal'],
        items: [
          {
            prompt: 'Angespannter Kiefer, geballte Fäuste, hochgezogene Schultern',
            correctIndex: 0,
            explanation: 'Steigende Anspannung.',
          },
          {
            prompt: 'Offene Hände und ruhige Atmung',
            correctIndex: 1,
            explanation: 'Das ist ein entspanntes Signal.',
          },
          {
            prompt: 'Abstand wird ohne Grund verkürzt',
            correctIndex: 0,
            explanation: 'Typisches Vorzeichen.',
          },
          {
            prompt: 'Jacke, Brille oder Getränk werden abgelegt',
            correctIndex: 0,
            explanation: 'Er macht sich bereit.',
          },
          {
            prompt: 'Plötzliche Ruhe nach starker Erregung',
            correctIndex: 0,
            explanation: 'Ein besonders ernstes Zeichen.',
          },
          {
            prompt: 'Zugewandter Blick, Lächeln und Nicken',
            correctIndex: 1,
            explanation: 'Offenheit.',
          },
          {
            prompt: 'Sprache wird lauter und schneller, die Sätze kürzer',
            correctIndex: 0,
            explanation: 'Typisch vor einem Angriff.',
          },
        ],
      },
      {
        id: 'nv',
        title: 'Körpersprache deuten',
        intro: 'Welche Haltung des Gegenübers ist dort am wahrscheinlichsten?',
        group: 'Nonverbal und Distanz',
        type: 'zuordnung',
        categories: ['Anspannung / Aggression', 'Unsicherheit', 'Offenheit / Entspannung'],
        items: [
          {
            prompt: 'Geballte Fäuste, zusammengebissene Zähne, Schritt nach vorn',
            correctIndex: 0,
            explanation: 'Typische Signale von Anspannung und Aggression.',
          },
          {
            prompt: 'Blick weicht aus, Hände nesteln, Schritt zurück',
            correctIndex: 1,
            explanation: 'Zeichen von Unsicherheit.',
          },
          {
            prompt: 'Offene Hände, ruhige Atmung, zugewandter Körper',
            correctIndex: 2,
            explanation: 'Offene, entspannte Haltung.',
          },
          {
            prompt: 'Laute Stimme, aufgerichteter Oberkörper, starrer Blick',
            correctIndex: 0,
            explanation: 'Starke Anspannung, möglicherweise Drohgebärde.',
          },
          {
            prompt: 'Stockende Sprache, hochgezogene Schultern',
            correctIndex: 1,
            explanation: 'Unsicherheit.',
          },
          {
            prompt: 'Lächeln, Kopfnicken, zugewandter Blick',
            correctIndex: 2,
            explanation: 'Offenheit.',
          },
        ],
      },
      {
        id: 'dr',
        title: 'Deeskalation: Kann das helfen?',
        intro: 'Ist es deeskalierend oder eskalierend?',
        group: 'Stress, Aggression und Konflikt',
        type: 'zuordnung',
        categories: ['deeskalierend', 'eskalierend'],
        items: [
          {
            prompt: 'Langsam, leise und mit tieferem Ton sprechen',
            correctIndex: 0,
            explanation: 'Ruhe überträgt sich.',
          },
          {
            prompt: 'Dem anderen vor Zuschauern das Gesicht nehmen',
            correctIndex: 1,
            explanation: 'Niemand gibt vor Publikum nach.',
          },
          {
            prompt: 'Ausreden lassen und das Gefühl benennen',
            correctIndex: 0,
            explanation: 'Zuhören und Spiegeln.',
          },
          {
            prompt: 'Näher herantreten, um Stärke zu zeigen',
            correctIndex: 1,
            explanation: 'Zu geringer Abstand wird als Bedrohung erlebt.',
          },
          {
            prompt: 'Eine echte Wahlmöglichkeit anbieten',
            correctIndex: 0,
            explanation: 'Der andere behält sein Gesicht.',
          },
          {
            prompt: '„Beruhigen Sie sich mal!“',
            correctIndex: 1,
            explanation: 'Wertet den anderen ab.',
          },
          {
            prompt: 'Zuschauer räumlich trennen',
            correctIndex: 0,
            explanation: 'Das Publikum fehlt, der Druck sinkt.',
          },
        ],
      },
      {
        id: 'dk',
        title: 'Deeskalation: Reihenfolge',
        intro: 'Bringe die Schritte in eine sinnvolle Reihenfolge. Nutze die Pfeile.',
        group: 'Stress, Aggression und Konflikt',
        type: 'reihenfolge',
        items: [
          {
            text: 'Ruhe bewahren und Sicherheitsabstand einnehmen',
            explanation: 'Zuerst die eigene Sicherheit und Ruhe.',
          },
          {
            text: 'Person ruhig ansprechen und sich als Sicherheitsmitarbeiter zu erkennen geben',
            explanation: 'Klarer, ruhiger Einstieg ins Gespräch.',
          },
          {
            text: 'Aktiv zuhören und das Anliegen ernst nehmen',
            explanation: 'Gefühle und Anliegen ernst nehmen entspannt die Lage.',
          },
          {
            text: 'Mit einer Ich-Botschaft sagen, was ich beobachte und was ich möchte',
            explanation: 'Klare Ansage ohne Vorwurf.',
          },
          {
            text: 'Lösung oder Alternative anbieten',
            explanation: 'Dem Gegenüber einen Ausweg bieten.',
          },
          {
            text: 'Bei weiterer Eskalation Hilfe oder Polizei rufen und Abstand halten',
            explanation: 'Wenn nichts hilft: Hilfe holen, keine Alleingänge.',
          },
        ],
      },
      {
        id: 'ko',
        title: 'Konfliktarten und -ursachen',
        intro: 'Um welche Art von Konflikt handelt es sich?',
        group: 'Stress, Aggression und Konflikt',
        type: 'zuordnung',
        categories: [
          'Sachkonflikt',
          'Beziehungskonflikt',
          'Verteilungskonflikt',
          'Wertekonflikt',
          'Rollenkonflikt',
        ],
        items: [
          {
            prompt: 'Zwei Kollegen streiten, welche Route für den Kontrollgang besser ist.',
            correctIndex: 0,
            explanation: 'Es geht um die Sache, nicht um die Person.',
          },
          {
            prompt:
              'Zwei Kollegen reden nicht mehr miteinander, weil sie sich gegenseitig nicht leiden können.',
            correctIndex: 1,
            explanation: 'Das Problem liegt in der Beziehung.',
          },
          {
            prompt: 'Beide Teams wollen denselben Pausenraum zur gleichen Zeit nutzen.',
            correctIndex: 2,
            explanation: 'Knappe Ressourcen: Verteilungskonflikt.',
          },
          {
            prompt:
              'Ein Mitarbeiter hält Pünktlichkeit für unwichtig, der andere für eine Frage des Respekts.',
            correctIndex: 3,
            explanation: 'Unterschiedliche Überzeugungen: Wertekonflikt.',
          },
          {
            prompt: 'Wer bekommt die begehrten Wochenendschichten?',
            correctIndex: 2,
            explanation: 'Verteilung einer begrenzten Sache.',
          },
          {
            prompt: 'Zwei Mitarbeiter streiten, wie ein Bericht aufgebaut sein soll.',
            correctIndex: 0,
            explanation: 'Sachlicher Streit über das „Wie“.',
          },
          {
            prompt:
              'Der Chef verlangt schnelle Abfertigung am Einlass, die Dienstanweisung verlangt gründliche Kontrolle. Die Mitarbeiterin steckt dazwischen.',
            correctIndex: 4,
            explanation: 'Widersprüchliche Erwartungen an dieselbe Person: Rollenkonflikt.',
          },
        ],
      },
      {
        id: 'kl',
        title: 'Konfliktlösungsmöglichkeiten',
        intro: 'Welche Möglichkeit ist beschrieben?',
        group: 'Stress, Aggression und Konflikt',
        type: 'zuordnung',
        categories: [
          'Konfliktprävention',
          'Kompromiss',
          'Konfliktaustragung',
          'Konfliktverschiebung',
        ],
        items: [
          {
            prompt: 'Vorbeugende Maßnahmen, damit der Konflikt gar nicht ausbricht.',
            correctIndex: 0,
            explanation: 'Entschärfen, bevor es knallt.',
          },
          {
            prompt: 'Beide geben etwas auf und finden einen gemeinsamen Nenner.',
            correctIndex: 1,
            explanation: 'Gegenseitige Zugeständnisse.',
          },
          {
            prompt: 'Klärung auf konstruktiver Ebene mit Perspektivwechsel und klaren Regeln.',
            correctIndex: 2,
            explanation: 'Konstruktiv austragen.',
          },
          {
            prompt: 'Zwei streitende Gäste werden getrennt und die Klärung folgt später in Ruhe.',
            correctIndex: 3,
            explanation: 'Zeitgewinn, Emotionen abkühlen lassen.',
          },
          {
            prompt: 'Der Gast trinkt an der Bar aus und bekommt seinen Platz reserviert.',
            correctIndex: 1,
            explanation: 'Beide haben etwas gewonnen und etwas aufgegeben.',
          },
          {
            prompt:
              'Vor einer Großveranstaltung wird der Ablauf des Einlasses mit allen Kollegen durchgesprochen.',
            correctIndex: 0,
            explanation: 'Vorbeugen.',
          },
        ],
      },
      {
        id: 'fr',
        title: 'Reaktionen auf Frustration',
        intro: 'Welche Reaktion auf Frustration ist beschrieben?',
        group: 'Stress, Aggression und Konflikt',
        type: 'zuordnung',
        categories: [
          'Aggression',
          'Resignation',
          'Regression',
          'Rationalisierung',
          'Kompensation',
          'Flucht',
        ],
        items: [
          {
            prompt: 'Ein Gast wird laut und beschimpft die Mitarbeiter.',
            correctIndex: 0,
            explanation: 'Angreifen.',
          },
          {
            prompt: 'Ein Gast geht kommentarlos, innerlich hat er aufgegeben.',
            correctIndex: 1,
            explanation: 'Aufgeben.',
          },
          {
            prompt: 'Ein Gast reagiert trotzig wie ein Kind.',
            correctIndex: 2,
            explanation: 'Kindliches Verhalten.',
          },
          {
            prompt: 'Ein Gast sagt: „War eh zu teuer.“',
            correctIndex: 3,
            explanation: 'Sich die Sache schönreden.',
          },
          {
            prompt: 'Ein Gast kauft sich zum Ausgleich etwas anderes.',
            correctIndex: 4,
            explanation: 'Ersatzbefriedigung.',
          },
          {
            prompt: 'Ein Gast zieht sich zurück und vermeidet jedes Gespräch.',
            correctIndex: 5,
            explanation: 'Rückzug und Vermeidung.',
          },
        ],
      },
      {
        id: 'ag',
        title: 'Arten der Aggression',
        intro: 'Welche Art der Aggression ist beschrieben?',
        group: 'Stress, Aggression und Konflikt',
        type: 'zuordnung',
        categories: [
          'äußere Aggression',
          'innere Aggression',
          'Aggressionsverschiebung',
          'affektive Aggression',
          'instrumentelle Aggression',
        ],
        items: [
          {
            prompt: 'Beschimpfen, Drohen und Sachen zerstören',
            correctIndex: 0,
            explanation: 'Offen nach außen.',
          },
          {
            prompt: 'Grübeln, Rückzug, Schweigen und Selbstvorwürfe',
            correctIndex: 1,
            explanation: 'Nach innen gerichtet und schwer erkennbar.',
          },
          {
            prompt:
              'Der Mitarbeiter wird vom Chef heruntergeputzt und schnauzt danach den Gast an.',
            correctIndex: 2,
            explanation: 'Ein Ersatzobjekt, weil der Chef unerreichbar ist.',
          },
          {
            prompt: 'Spontaner Wutausbruch',
            correctIndex: 3,
            explanation: 'Spontan aus Wut.',
          },
          {
            prompt: 'Kühl geplant, um ein Ziel zu erreichen',
            correctIndex: 4,
            explanation: 'Instrumentell: Aggression als Mittel.',
          },
          {
            prompt: 'Ein Gast tritt gegen den Mülleimer.',
            correctIndex: 0,
            explanation: 'Sachen zerstören ist äußere Aggression.',
          },
        ],
      },
      {
        id: 'st',
        title: 'Stress',
        intro: 'Ordne zu: Stressor, körperliche Reaktion oder Bewältigung?',
        group: 'Stress, Aggression und Konflikt',
        type: 'zuordnung',
        categories: ['Stressor (Auslöser)', 'körperliche Stressreaktion', 'Stressbewältigung'],
        items: [
          {
            prompt: 'Lärm und Zeitdruck im Dienst',
            correctIndex: 0,
            explanation: 'Auslöser von außen.',
          },
          {
            prompt: 'Herzklopfen und schnelle Atmung',
            correctIndex: 1,
            explanation: 'Der Körper stellt sich auf Kampf oder Flucht ein.',
          },
          {
            prompt: 'Tief durchatmen und kurz Abstand nehmen',
            correctIndex: 2,
            explanation: 'Aktive Bewältigung.',
          },
          {
            prompt: 'Ein aggressiver Gast',
            correctIndex: 0,
            explanation: 'Auslöser.',
          },
          {
            prompt: 'Schwitzen und Muskelanspannung',
            correctIndex: 1,
            explanation: 'Körperliche Reaktion.',
          },
          {
            prompt: 'Regelmäßige Pausen und Sport',
            correctIndex: 2,
            explanation: 'Langfristige Bewältigung.',
          },
          {
            prompt: 'Nachtschicht und Schlafmangel',
            correctIndex: 0,
            explanation: 'Belastende Bedingungen als Auslöser.',
          },
        ],
      },
      {
        id: 'es',
        title: 'Eustress oder Distress',
        intro: 'Welche Art von Stress liegt vor?',
        group: 'Stress, Aggression und Konflikt',
        type: 'zuordnung',
        categories: ['Eustress (positive Anspannung)', 'Distress (negative Überforderung)'],
        items: [
          {
            prompt:
              'Vor der Großveranstaltung ist die Anspannung hoch und schärft die Aufmerksamkeit.',
            correctIndex: 0,
            explanation: 'Wach und leistungsfähig.',
          },
          {
            prompt: 'Acht Wochen ohne freies Wochenende bei dauerhafter Belastung.',
            correctIndex: 1,
            explanation: 'Dauerbelastung ohne Erholung.',
          },
          {
            prompt: 'Schlafstörungen, Reizbarkeit, Zynismus',
            correctIndex: 1,
            explanation: 'Warnzeichen für Distress.',
          },
          {
            prompt: 'Zeitlich begrenzte Anspannung, danach Erholung',
            correctIndex: 0,
            explanation: 'Eustress wird von Erholung abgelöst.',
          },
          {
            prompt: 'Der Kollege fühlt sich hilflos und kommt nicht mehr hinterher.',
            correctIndex: 1,
            explanation: 'Hilflosigkeit macht Stress schädlich.',
          },
          {
            prompt: 'Mittleres Erregungsniveau mit Pausen',
            correctIndex: 0,
            explanation: 'Das ist optimal.',
          },
        ],
      },
      {
        id: 'sa',
        title: 'Stressbewältigung: drei Ansätze',
        intro: 'Welcher Ansatz der Stressbewältigung ist beschrieben?',
        group: 'Stress, Aggression und Konflikt',
        type: 'zuordnung',
        categories: [
          'instrumentell (Ursache ändern)',
          'mental (Bewertung ändern)',
          'regenerativ (Ausgleich schaffen)',
        ],
        items: [
          {
            prompt: 'Aufgaben priorisieren und Hilfe holen',
            correctIndex: 0,
            explanation: 'Die Ursache wird verändert.',
          },
          {
            prompt: 'Nicht alles persönlich nehmen und Grübeln unterbrechen',
            correctIndex: 1,
            explanation: 'Die Bewertung ändert sich.',
          },
          {
            prompt: 'Schlaf, Bewegung und echte Pausen',
            correctIndex: 2,
            explanation: 'Ausgleich schaffen.',
          },
          {
            prompt: 'Den Dienstplan anpassen oder Nein sagen',
            correctIndex: 0,
            explanation: 'Ursache verändern.',
          },
          {
            prompt: 'Realistische Ansprüche setzen und Perspektive wechseln',
            correctIndex: 1,
            explanation: 'Mentale Strategie.',
          },
          {
            prompt: 'Klare Trennung von Dienst und Freizeit',
            correctIndex: 2,
            explanation: 'Regeneration.',
          },
        ],
      },
      {
        id: 'si',
        title: 'Situationen: Was tun?',
        intro: 'Wähle die beste Reaktion.',
        group: 'Stress, Aggression und Konflikt',
        type: 'auswahl',
        items: [
          {
            prompt:
              'Ein angetrunkener Gast pöbelt in der Warteschlange und kommt auf Sie zu. Was tun Sie zuerst?',
            options: [
              'Ihn an der Schulter packen und nach draußen schieben.',
              'Sicherheitsabstand einhalten, ruhig sprechen und sich zu erkennen geben.',
              'Ihn anschreien, dass er sofort still sein soll.',
              'Weglaufen und die Kollegen nicht informieren.',
            ],
            correctIndex: 1,
            explanation:
              'Abstand, Ruhe und klare Ansprache. Körperkontakt nur im Notfall und rechtlich begründet.',
          },
          {
            prompt:
              'Ein Kunde beschwert sich lautstark an der Kasse über eine Wartezeit. Welche Reaktion passt?',
            options: [
              '„Dafür kann ich nichts.“',
              'Aktiv zuhören: „Sie mussten lange warten, das ärgert Sie. Ich schaue, was ich tun kann.“',
              'Den Kunden ignorieren, bis er leiser wird.',
              'Ihm sofort Hausverbot erteilen.',
            ],
            correctIndex: 1,
            explanation: 'Aktives Zuhören nimmt Druck aus der Situation.',
          },
          {
            prompt:
              'Zwei Gäste beginnen zu streiten. Sie sind allein im Dienst. Was ist am sinnvollsten?',
            options: [
              'Mit einem Gast gegen den anderen Partei ergreifen.',
              'Dazwischengehen und beide festhalten.',
              'Ruhig ansprechen, Abstand halten, Verstärkung oder Polizei rufen, wenn es eskaliert.',
              'Das Gelände verlassen.',
            ],
            correctIndex: 2,
            explanation: 'Eigensicherung zuerst, Deeskalation, notfalls Hilfe holen.',
          },
          {
            prompt:
              'Ein Gast zeigt Ihnen die geballte Faust, sagt aber „Ich bin ganz ruhig.“ Was erkennen Sie?',
            options: [
              'Der Widerspruch zwischen Wort und Körpersprache zeigt, dass er angespannt ist.',
              'Es gibt keinen Grund zur Vorsicht, er sagt es ja selbst.',
              'Nur Worte zählen.',
              'Er macht einen Scherz.',
            ],
            correctIndex: 0,
            explanation:
              'Verbale und nonverbale Signale vergleichen: die Körpersprache verrät die Anspannung.',
          },
        ],
      },
      {
        id: 'l4',
        title: 'Lückentext: Zehn Deeskalationsregeln',
        intro: 'Wähle die passenden Wörter.',
        group: 'Stress, Aggression und Konflikt',
        type: 'lueckentext',
        textTemplate:
          'Die Regeln lauten unter anderem: 1. {0} bewahren. 2. {1} beachten. 3. Lage beurteilen. 4. Eskalationsgrund beseitigen. 5. räumliche {2} anstreben. 6. {3} halten. 7. aktiv {4}. 8. Selbstbeherrschung bewahren. 9. konfliktlösende Botschaften senden. 10. {5} sichern.',
        gaps: [
          {
            options: ['Ruhe', 'Eile', 'Distanz'],
            correctIndex: 0,
          },
          {
            options: ['Eigensicherung', 'Dienstplan', 'Hausrecht'],
            correctIndex: 0,
          },
          {
            options: ['Verschiebung', 'Abkürzung', 'Verzögerung'],
            correctIndex: 0,
          },
          {
            options: ['Abstand', 'Tempo', 'Kontakt'],
            correctIndex: 0,
          },
          {
            options: ['zuhören', 'reden', 'schweigen'],
            correctIndex: 0,
          },
          {
            options: ['Verständnis', 'Beweise', 'Zeugen'],
            correctIndex: 0,
          },
        ],
        explanation: 'Ruhe, Eigensicherung, Verschiebung, Abstand, zuhören, Verständnis.',
      },
      {
        id: 'l3',
        title: 'Lückentext: Deeskalation und Eigensicherung',
        intro: 'Wähle die passenden Wörter.',
        group: 'Stress, Aggression und Konflikt',
        type: 'lueckentext',
        textTemplate:
          'Bei einem aggressiven Gast halte ich zuerst {0}. Ich spreche {1} und deutlich. Ich nehme die Sorgen des Gegenübers {2}. Wenn alles nichts hilft, hole ich {3}.',
        gaps: [
          {
            options: ['Sicherheitsabstand', 'Körperkontakt', 'Streit'],
            correctIndex: 0,
          },
          {
            options: ['ruhig', 'laut', 'schnell'],
            correctIndex: 0,
          },
          {
            options: ['ernst', 'nicht ernst', 'nur teilweise'],
            correctIndex: 0,
          },
          {
            options: ['Hilfe', 'Beweise', 'Sekt'],
            correctIndex: 0,
          },
        ],
        explanation: 'Abstand, Ruhe, ernst nehmen, notfalls Hilfe holen.',
      },
      {
        id: 'hg',
        title: 'Geeignet oder ungeeignet?',
        intro: 'Welche Haltung eignet sich für Sicherheitsmitarbeiter?',
        group: 'Person und Auftreten',
        type: 'zuordnung',
        categories: ['geeignet', 'ungeeignet'],
        items: [
          {
            prompt: 'ruhig und sachlich',
            correctIndex: 0,
            explanation: 'Gegenmodell zur Eskalation.',
          },
          {
            prompt: 'arrogant und herablassend',
            correctIndex: 1,
            explanation: 'Erzeugt Widerstand.',
          },
          {
            prompt: 'respektvoll und aufmerksam',
            correctIndex: 0,
            explanation: 'Grundhaltung.',
          },
          {
            prompt: 'rechthaberisch und unhöflich',
            correctIndex: 1,
            explanation: 'Macht aus einer klärbaren Lage einen Konflikt.',
          },
          {
            prompt: 'selbstbeherrscht',
            correctIndex: 0,
            explanation: 'Haltung auch bei Provokation bewahren.',
          },
          {
            prompt: 'unbeherrscht und rein emotional',
            correctIndex: 1,
            explanation: 'Kann zu Gewalt und rechtlichen Folgen führen.',
          },
          {
            prompt: 'alles persönlich nehmen',
            correctIndex: 1,
            explanation: 'Führt zur Eskalation.',
          },
        ],
      },
      {
        id: 'fb',
        title: 'Feedback geben',
        intro: 'Ist das Feedback konstruktiv oder nicht konstruktiv?',
        group: 'Führung',
        type: 'zuordnung',
        categories: ['konstruktiv', 'nicht konstruktiv'],
        items: [
          {
            prompt:
              '„Mir ist aufgefallen, dass der Bericht ohne Uhrzeit war. Bitte ergänze sie künftig.“',
            correctIndex: 0,
            explanation: 'Konkret, beschreibend, mit Wunsch.',
          },
          {
            prompt: '„Du machst immer alles falsch.“',
            correctIndex: 1,
            explanation: 'Pauschal und verletzend.',
          },
          {
            prompt: '„Das hast du gut gelöst, weil du ruhig geblieben bist.“',
            correctIndex: 0,
            explanation: 'Konkret und wertschätzend.',
          },
          {
            prompt: '„Typisch für dich!“',
            correctIndex: 1,
            explanation: 'Abwertend, keine konkrete Beobachtung.',
          },
          {
            prompt:
              '„Ich habe gesehen, dass du den Gast sofort angesprochen hast. Das hat die Lage beruhigt.“',
            correctIndex: 0,
            explanation: 'Beobachtung mit Wirkung.',
          },
          {
            prompt: 'Kritik vor allen anderen laut aussprechen.',
            correctIndex: 1,
            explanation: 'Kritik gehört unter vier Augen.',
          },
        ],
      },
      {
        id: 'ga',
        title: 'Gut oder schlecht formuliert?',
        intro: 'Ist die Rückmeldung oder das Ziel gut formuliert?',
        group: 'Führung',
        type: 'zuordnung',
        categories: ['gut', 'schlecht'],
        items: [
          {
            prompt:
              '„Ab dem 1. des Monats liegt jeder Objektbericht bis zum Folgetag 8 Uhr digital vor.“',
            correctIndex: 0,
            explanation: 'Konkret, messbar und terminiert.',
          },
          {
            prompt: '„Schreiben Sie bessere Berichte.“',
            correctIndex: 1,
            explanation: 'Nicht konkret und nicht messbar.',
          },
          {
            prompt: 'Kritik vor dem ganzen Team: „Immer dasselbe mit Ihnen!“',
            correctIndex: 1,
            explanation: 'Zu spät, vor Publikum, pauschal.',
          },
          {
            prompt: 'Kritik unter vier Augen mit Terminen und einer Frage nach der Ursache',
            correctIndex: 0,
            explanation: 'So gelingt Kritik.',
          },
          {
            prompt: '„Die Einweisung der Neuen haben Sie ruhig und strukturiert gemacht.“',
            correctIndex: 0,
            explanation: 'Konkrete, ehrliche Anerkennung.',
          },
          {
            prompt: 'Ein Lob als Einleitung, um danach Kritik anzuhängen',
            correctIndex: 1,
            explanation: 'Entwertet künftiges Lob.',
          },
        ],
      },
      {
        id: 'gh',
        title: 'Grundhaltung: fünf Bausteine',
        intro: 'Welchem Baustein der Grundhaltung gehört das Verhalten an?',
        group: 'Person und Auftreten',
        type: 'zuordnung',
        categories: [
          'Körperhaltung und Auftreten',
          'Kommunikation',
          'Distanz und Grenzen',
          'Aufmerksamkeit',
          'Selbstbeherrschung',
        ],
        items: [
          {
            prompt: 'Aufrecht stehen unter leichter Spannung',
            correctIndex: 0,
            explanation: 'Auftreten.',
          },
          {
            prompt: 'Siezen und höflich bleiben',
            correctIndex: 1,
            explanation: 'Freundlich und respektvoll.',
          },
          {
            prompt: 'Zwei Armlängen Abstand halten und Grenzen klar setzen',
            correctIndex: 2,
            explanation: 'Distanz und Grenzen.',
          },
          {
            prompt: 'Blickkontakt halten und das Umfeld beobachten',
            correctIndex: 3,
            explanation: 'Aufmerksam bleiben.',
          },
          {
            prompt: 'Bei Provokation im gleichen ruhigen Ton antworten',
            correctIndex: 4,
            explanation: 'Eigene Aggression kontrollieren.',
          },
          {
            prompt: 'Angemessene Sprache wählen',
            correctIndex: 1,
            explanation: 'Gehört zur Kommunikation.',
          },
        ],
      },
      {
        id: 'zg',
        title: 'Besondere Personengruppen',
        intro: 'Auf welche Gruppe passt der Umgang?',
        group: 'Besondere Personengruppen',
        type: 'zuordnung',
        categories: [
          'Betrunkene',
          'Menschen unter Drogeneinfluss',
          'Jugendliche',
          'Senioren',
          'Menschen mit Behinderung',
        ],
        items: [
          {
            prompt:
              'Nicht diskutieren und dreimal derselbe ruhige Satz: „Heute nicht mehr. Ich rufe Ihnen ein Taxi.“',
            correctIndex: 0,
            explanation: 'Argumente greifen kaum.',
          },
          {
            prompt:
              'Jede eigene Bewegung ankündigen und Reize wie Lärm und Gedränge herunterfahren.',
            correctIndex: 1,
            explanation: 'Verhalten ist schlechter vorhersehbar.',
          },
          {
            prompt: 'Einzeln und beiseite ansprechen, nie vor der Gruppe bloßstellen.',
            correctIndex: 2,
            explanation: 'Vor Publikum muss ein Jugendlicher standhalten.',
          },
          {
            prompt: 'Ausreichend Zeit lassen und an Pflichtbewusstsein und Ordnung anknüpfen.',
            correctIndex: 3,
            explanation: 'Respektvoll und zuvorkommend.',
          },
          {
            prompt: 'Immer die Person selbst ansprechen, nie die Begleitung.',
            correctIndex: 4,
            explanation: 'Normal und direkt.',
          },
          {
            prompt: 'Bei Blindheit den eigenen Arm anbieten und den Führhund nicht ablenken.',
            correctIndex: 4,
            explanation: 'Hilfe anbieten und Antwort abwarten.',
          },
        ],
      },
      {
        id: 'un',
        title: 'Unterzuckerung oder Trunkenheit?',
        intro: 'Was gilt?',
        group: 'Besondere Personengruppen',
        type: 'zuordnung',
        categories: ['richtig', 'falsch'],
        items: [
          {
            prompt:
              'Unterzuckerung, Schlaganfall, Epilepsie und Medikamente können wie Trunkenheit wirken.',
            correctIndex: 0,
            explanation: 'Deshalb nie diagnostizieren.',
          },
          {
            prompt: 'Wer schwankt und undeutlich spricht, ist sicher betrunken.',
            correctIndex: 1,
            explanation: 'Es kann auch ein medizinischer Notfall sein.',
          },
          {
            prompt:
              'Bei kaum ansprechbaren Personen oder flacher, geräuschvoller Atmung ist der Notruf 112 richtig.',
            correctIndex: 0,
            explanation: 'Eine Alkoholvergiftung ist lebensgefährlich.',
          },
          {
            prompt:
              'Bei Verwirrtheit, Lähmungen oder hängendem Mundwinkel genügt ein Platzverweis.',
            correctIndex: 1,
            explanation: 'Hier gilt Notruf 112.',
          },
          {
            prompt: 'Mit Betrunkenen soll man ausführlich über die Hausordnung diskutieren.',
            correctIndex: 1,
            explanation: 'Logik greift kaum.',
          },
          {
            prompt: 'Bei einem stark Angetrunkenen den Heimweg organisieren ist sinnvoll.',
            correctIndex: 0,
            explanation: 'Praktische Hilfe statt Diskussion.',
          },
        ],
      },
      {
        id: 'ik',
        title: 'Interkulturelles und Vorurteile',
        intro: 'Wähle die beste Haltung.',
        group: 'Besondere Personengruppen',
        type: 'auswahl',
        items: [
          {
            prompt: 'Ein Besucher spricht kaum Deutsch. Wie reagieren Sie?',
            options: [
              'Lauter und schneller sprechen.',
              'Langsam, deutlich, mit einfachen Sätzen und Gesten helfen.',
              'Ihn wegschicken.',
              'Auf Deutsch weitersprechen und ignorieren, dass er nichts versteht.',
            ],
            correctIndex: 1,
            explanation: 'Einfach, deutlich, geduldig.',
          },
          {
            prompt: 'Ein Kollege sagt: „Menschen aus Land X sind alle gleich.“ Was ist das?',
            options: [
              'Ein Stereotyp bzw. Vorurteil.',
              'Eine geprüfte Tatsache.',
              'Ein Kompliment.',
              'Eine Dienstanweisung.',
            ],
            correctIndex: 0,
            explanation: 'Pauschale Urteile über Gruppen sind Vorurteile.',
          },
          {
            prompt: 'Wie behandeln Sie alle Personen im Dienst?',
            options: [
              'Je nach Herkunft unterschiedlich.',
              'Nach Sympathie.',
              'Höflich, fair und gleichbehandelnd.',
              'Nur Wichtige freundlich.',
            ],
            correctIndex: 2,
            explanation: 'Gleichbehandlung und Respekt gehören zum Dienst.',
          },
        ],
      },
      {
        id: 'gm',
        title: 'Menge, Masse, akute Masse',
        intro: 'Welche Form der Ansammlung ist es?',
        group: 'Eigensicherung und Menschenmengen',
        type: 'zuordnung',
        categories: ['Menschenmenge', 'Menschenmasse', 'akute Masse'],
        items: [
          {
            prompt: 'Die ruhige Warteschlange vor einer Attraktion.',
            correctIndex: 0,
            explanation: 'Viele Personen, ruhig und übersichtlich.',
          },
          {
            prompt: 'Beim Showact drängen alle nach vorn.',
            correctIndex: 1,
            explanation: 'Gedränge, aber keine Panik.',
          },
          {
            prompt: 'Nach einem Feueralarm bewegt sich alles in eine Richtung, Menschen stolpern.',
            correctIndex: 2,
            explanation: 'Druck und Lebensgefahr.',
          },
          {
            prompt: 'Viele Personen verteilen sich ruhig auf dem Gelände.',
            correctIndex: 0,
            explanation: 'Menschenmenge.',
          },
          {
            prompt: 'Die Menge verdichtet sich und richtet sich auf ein gemeinsames Ereignis aus.',
            correctIndex: 1,
            explanation: 'Menschenmasse.',
          },
          {
            prompt: 'Jemand ruft „Feuer!“ und alle laufen zum selben Ausgang.',
            correctIndex: 2,
            explanation: 'Akute Masse.',
          },
        ],
      },
      {
        id: 'ge',
        title: 'Effekte in großen Gruppen',
        intro: 'Welcher Effekt wirkt?',
        group: 'Eigensicherung und Menschenmengen',
        type: 'zuordnung',
        categories: ['Anonymität', 'Enthemmung', 'Nachahmung'],
        items: [
          {
            prompt: 'Der Einzelne fühlt sich nicht verantwortlich.',
            correctIndex: 0,
            explanation: 'Je größer die Gruppe, desto stärker.',
          },
          {
            prompt: 'Man tut, was man allein nie täte.',
            correctIndex: 1,
            explanation: 'Die Hemmschwelle sinkt.',
          },
          {
            prompt: 'Bei einer Rangelei greifen plötzlich Umstehende ein.',
            correctIndex: 2,
            explanation: 'Was zwei machen, machen bald zwanzig.',
          },
          {
            prompt: 'Niemand meldet sich, weil jeder denkt, ein anderer tut es.',
            correctIndex: 0,
            explanation: 'Anonymität.',
          },
          {
            prompt: 'Zuschauer werden mutiger und lauter.',
            correctIndex: 1,
            explanation: 'Enthemmung.',
          },
          {
            prompt: 'Mehrere Personen übernehmen das Verhalten des Wortführers.',
            correctIndex: 2,
            explanation: 'Nachahmung.',
          },
        ],
      },
      {
        id: 'pv',
        title: 'Panik: vorbeugen oder im Ereignis?',
        intro: 'Wann gehört die Maßnahme hin?',
        group: 'Eigensicherung und Menschenmengen',
        type: 'zuordnung',
        categories: ['Vorbeugung (vorher)', 'im Ereignis'],
        items: [
          {
            prompt: 'Fluchtwege freihalten und Notausgänge prüfen',
            correctIndex: 0,
            explanation: 'Vor der Veranstaltung.',
          },
          {
            prompt: 'Ruhige, laute und kurze Ansagen',
            correctIndex: 1,
            explanation: 'Die Ruhe des Personals überträgt sich.',
          },
          {
            prompt: 'Besucherzahl begrenzen',
            correctIndex: 0,
            explanation: 'Wirksam gegen gefährliche Dichte.',
          },
          {
            prompt: 'Eine eindeutige Richtung vorgeben',
            correctIndex: 1,
            explanation: 'Keine Gegenströme.',
          },
          {
            prompt: 'Personal ausbilden und informieren',
            correctIndex: 0,
            explanation: 'Der beste Plan nützt nichts, wenn man ihn nicht kennt.',
          },
          {
            prompt: 'Nachströmende anhalten',
            correctIndex: 1,
            explanation: 'Druck in der Menge verringern.',
          },
          {
            prompt: 'Beschilderung und Notbeleuchtung kontrollieren',
            correctIndex: 0,
            explanation: 'Vorbeugung.',
          },
        ],
      },
      {
        id: 'kt',
        title: 'Katastrophe: Reihenfolge',
        intro: 'Bringe das Vorgehen der Sicherheitskraft in die richtige Reihenfolge.',
        group: 'Eigensicherung und Menschenmengen',
        type: 'reihenfolge',
        items: [
          {
            text: 'Eigenschutz beachten',
            explanation: 'Zuerst der eigene Schutz.',
          },
          {
            text: 'Melden an Notruf und Leitstelle',
            explanation: 'Wo? Was? Wie viele Betroffene? Welche Gefahren?',
          },
          {
            text: 'Absichern und Räumen nach Alarm- und Räumungsplan',
            explanation: 'Nach Plan handeln.',
          },
          {
            text: 'Zufahrten und Rettungswege freihalten',
            explanation: 'Damit Hilfe ankommt.',
          },
          {
            text: 'Einsatzkräfte einweisen und die Lage übergeben',
            explanation: 'Ab Eintreffen führt die Einsatzleitung.',
          },
          {
            text: 'Dokumentation und Nachbesprechung',
            explanation: 'Zum Schluss.',
          },
        ],
      },
      {
        id: 'gr',
        title: 'Gruppen und Menschenmengen',
        intro: 'Wähle die passende Reaktion.',
        group: 'Eigensicherung und Menschenmengen',
        type: 'auswahl',
        items: [
          {
            prompt: 'Eine große Gruppe wird laut und drängt zum Eingang. Was ist sinnvoll?',
            options: [
              'Gar nichts tun.',
              'Ruhig, klar und laut genug ansprechen, Ordnung herstellen und Kollegen informieren.',
              'Die Gruppe anbrüllen.',
              'Selbst in die Menge gehen.',
            ],
            correctIndex: 1,
            explanation: 'Klare Ansage, Ruhe und Unterstützung holen.',
          },
          {
            prompt: 'In einer Gruppe ist ein „Anführer“ besonders laut. Wie gehen Sie vor?',
            options: [
              'Ihn vor der Gruppe bloßstellen.',
              'Ihn ruhig und möglichst getrennt von der Gruppe ansprechen.',
              'Alle gleich streng behandeln, ohne zu sprechen.',
              'Die Gruppe ignorieren.',
            ],
            correctIndex: 1,
            explanation: 'Einzelgespräch nimmt dem Anführer das Publikum.',
          },
          {
            prompt:
              'Bei einer Veranstaltung kommt Unruhe auf, erste Personen laufen los. Was ist wichtig?',
            options: [
              'Die Ruhe bewahren, klare kurze Anweisungen geben und Fluchtwege freihalten.',
              'Selbst mitlaufen.',
              'Die Türen schließen.',
              'Mit der Menge diskutieren.',
            ],
            correctIndex: 0,
            explanation: 'Ruhe und klare Anweisungen verhindern Panik.',
          },
        ],
      },
      {
        id: 'l5',
        title: 'Lückentext: Panik und Katastrophe',
        intro: 'Wähle die passenden Wörter.',
        group: 'Eigensicherung und Menschenmengen',
        type: 'lueckentext',
        textTemplate:
          'Panik entsteht, wenn eine {0} wahrgenommen wird, der Ausweg {1} erscheint und die {2} knapp ist. Gegen Panik hilft vor allem {3}. Den Katastrophenfall stellt die zuständige {4} fest.',
        gaps: [
          {
            options: ['Gefahr', 'Pause', 'Feier'],
            correctIndex: 0,
          },
          {
            options: ['eng oder unklar', 'breit und frei', 'sicher'],
            correctIndex: 0,
          },
          {
            options: ['Zeit', 'Kasse', 'Menge'],
            correctIndex: 0,
          },
          {
            options: ['Vorbeugung', 'Strafe', 'Diskussion'],
            correctIndex: 0,
          },
          {
            options: ['Behörde', 'Sicherheitskraft', 'Zeitung'],
            correctIndex: 0,
          },
        ],
        explanation:
          'Gefahr, enger Ausweg und Zeitdruck. Vorbeugung ist das wirksamste Mittel. Die Behörde stellt die Katastrophe fest.',
      },
      {
        id: 'rf',
        title: 'Schnelltest: richtig oder falsch?',
        intro: 'Entscheide bei jeder Aussage.',
        group: 'Schnelltest',
        type: 'zuordnung',
        categories: ['richtig', 'falsch'],
        items: [
          {
            prompt:
              'Eine Nachricht hat vier Seiten: Sachinhalt, Selbstoffenbarung, Beziehung und Appell.',
            correctIndex: 0,
            explanation: 'Das ist das Vier-Seiten-Modell von Schulz von Thun.',
          },
          {
            prompt: 'Körpersprache gehört zur verbalen Kommunikation.',
            correctIndex: 1,
            explanation: 'Körpersprache ist nonverbal.',
          },
          {
            prompt: 'Eine Ich-Botschaft beschreibt Beobachtung, Wirkung und Wunsch.',
            correctIndex: 0,
            explanation: 'Ich-Botschaften klagen nicht an, sondern beschreiben.',
          },
          {
            prompt: 'Eine Du-Botschaft wirkt meist deeskalierend.',
            correctIndex: 1,
            explanation: 'Du-Botschaften wirken oft wie Vorwürfe.',
          },
          {
            prompt: 'Der Sicherheitsabstand beträgt als Richtwert etwa 1,50 m oder zwei Armlängen.',
            correctIndex: 0,
            explanation: 'Er wird je nach Lage größer.',
          },
          {
            prompt: 'Bei einem aggressiven Gast gehe ich möglichst nah heran, um Stärke zu zeigen.',
            correctIndex: 1,
            explanation: 'Zu geringer Abstand wirkt als Bedrohung.',
          },
          {
            prompt: 'Feedback ist das einzige Mittel gegen den blinden Fleck.',
            correctIndex: 0,
            explanation: 'Nur andere können mir zeigen, was ich nicht sehe.',
          },
          {
            prompt: 'Der erste Eindruck entsteht bei einer Person in etwa 10 Sekunden.',
            correctIndex: 0,
            explanation: 'Bei mehreren Personen bis zu 30 Sekunden.',
          },
          {
            prompt: 'Ein erster Eindruck ist ein Beweis.',
            correctIndex: 1,
            explanation: 'Er ist nur eine Arbeitshypothese.',
          },
          {
            prompt: 'Deeskalation bedeutet Nachgeben.',
            correctIndex: 1,
            explanation: 'Die Sachentscheidung bleibt bestehen.',
          },
          {
            prompt: 'Stress ist die Reaktion auf eine Lage, nicht die Lage selbst.',
            correctIndex: 0,
            explanation: 'Deshalb reagieren zwei Menschen verschieden.',
          },
          {
            prompt: 'Suggestivfragen eignen sich gut für neutrale Befragungen.',
            correctIndex: 1,
            explanation: 'Sie legen die Antwort in den Mund.',
          },
          {
            prompt: 'Beurteilt und dokumentiert wird nur das äußere Verhalten.',
            correctIndex: 0,
            explanation: 'Auf das innere kann man nur schließen.',
          },
          {
            prompt: 'Kritik gehört unter vier Augen, Lob darf öffentlich sein.',
            correctIndex: 0,
            explanation: 'Grundregel beim Feedback.',
          },
        ],
      },
    ],
  },
  {
    id: 'gewerberecht',
    name: 'Gewerberecht',
    groups: [
      {
        id: 'gw1',
        title: 'Erlaubnispflicht: Lückentext',
        intro: 'Setze die Wörter ein.',
        group: 'Erlaubnis und Personal',
        type: 'lueckentext',
        textTemplate:
          'Wer {0} Leben oder Eigentum {1} Personen bewachen will, braucht eine Erlaubnis nach § {2} GewO. Die bloße {3} nach § 14 GewO ersetzt sie nicht. Wer ohne Erlaubnis bewacht, begeht eine {4}.',
        gaps: [
          {
            options: ['gewerbsmäßig', 'privat', 'einmalig unentgeltlich', 'nur gelegentlich'],
            correctIndex: 0,
          },
          {
            options: ['eigener', 'verstorbener', 'fremder', 'staatlicher'],
            correctIndex: 2,
          },
          {
            options: ['34a', '34b', '35', '11b'],
            correctIndex: 0,
          },
          {
            options: ['Erlaubnis', 'Prüfung', 'Anzeige', 'Genehmigung'],
            correctIndex: 2,
          },
          {
            options: [
              'Ordnungswidrigkeit',
              'Berufspflicht',
              'Formsache ohne Folgen',
              'Anerkennung',
            ],
            correctIndex: 0,
          },
        ],
        explanation:
          '§ 34a Abs. 1 GewO: gewerbsmäßig, fremdes Leben oder Eigentum. Die Gewerbeanzeige (§ 14 GewO) ist nur eine Mitteilung. Bewachung ohne Erlaubnis ist nach § 144 GewO eine Ordnungswidrigkeit (Bußgeld bis 5.000 €).',
      },
      {
        id: 'gw2',
        title: 'Unterrichtung oder Sachkundeprüfung?',
        intro: 'Die Tätigkeit entscheidet. Welcher Nachweis ist nötig?',
        group: 'Erlaubnis und Personal',
        type: 'zuordnung',
        categories: ['Unterrichtung (40 Unterrichtsstunden)', 'Sachkundeprüfung'],
        items: [
          {
            prompt: 'Pförtner in einem Industriebetrieb',
            correctIndex: 0,
            explanation: 'Pfortendienst ohne öffentlichen Verkehr: Unterrichtung genügt.',
          },
          {
            prompt: 'Kaufhausdetektiv (Schutz vor Ladendieben)',
            correctIndex: 1,
            explanation: '§ 34a Abs. 1a Satz 2 Nr. 2 GewO: Sachkundeprüfung.',
          },
          {
            prompt: 'Türsteher im Einlassbereich einer Diskothek',
            correctIndex: 1,
            explanation: 'Nr. 3: Einlassbereich gastgewerblicher Diskotheken, Sachkundeprüfung.',
          },
          {
            prompt: 'Citystreife: Kontrollgang im öffentlichen Verkehrsraum',
            correctIndex: 1,
            explanation: 'Nr. 1: Kontrollgänge im öffentlichen Verkehrsraum, Sachkundeprüfung.',
          },
          {
            prompt: 'Werkschutz im Betrieb ohne öffentlichen Verkehr',
            correctIndex: 0,
            explanation: 'Einfacher Objektschutz: Unterrichtung genügt.',
          },
          {
            prompt: 'Leitung einer Unterkunft für Asylsuchende (in leitender Funktion)',
            correctIndex: 1,
            explanation: 'Nr. 4: Sachkundeprüfung.',
          },
          {
            prompt: 'Der Gewerbetreibende selbst',
            correctIndex: 1,
            explanation: 'Gewerbetreibende und Leitungspersonen brauchen die Sachkundeprüfung.',
          },
          {
            prompt: 'Objektschutz auf einem Firmengelände ohne öffentlichen Verkehr',
            correctIndex: 0,
            explanation: 'Unterrichtung genügt.',
          },
          {
            prompt: 'Leitung einer zugangsgeschützten Großveranstaltung',
            correctIndex: 1,
            explanation: 'Nr. 5: Sachkundeprüfung.',
          },
        ],
      },
      {
        id: 'gw3',
        title: 'Personal und Bewacherregister',
        intro: 'Wähle die richtige Antwort.',
        group: 'Erlaubnis und Personal',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wie alt muss eine Wachperson mindestens sein?',
            options: ['16 Jahre', '18 Jahre', '21 Jahre', '25 Jahre'],
            correctIndex: 1,
            explanation: '§ 16 BewachV: Mindestalter 18 Jahre (oder Abschluss nach § 8 BewachV).',
          },
          {
            prompt: 'Wann ist eine neue Wachperson im Bewacherregister anzumelden?',
            options: [
              'Innerhalb von 14 Tagen nach dem Einsatz',
              'Vor dem ersten Einsatz',
              'Nach der Probezeit',
              'Am Jahresende',
            ],
            correctIndex: 1,
            explanation: 'Vor Tätigkeitsbeginn, das Anmeldeverfahren muss abgeschlossen sein.',
          },
          {
            prompt: 'Wer ist die Registerbehörde des Bewacherregisters?',
            options: ['Die IHK', 'Die Polizei', 'Das Statistische Bundesamt', 'Das Gewerbeamt'],
            correctIndex: 2,
            explanation:
              'Registerbehörde ist das Statistische Bundesamt, entschieden wird vor Ort.',
          },
          {
            prompt: 'Wie oft wird die Zuverlässigkeit des Personals mindestens erneut geprüft?',
            options: ['Jedes Jahr', 'Alle zwei Jahre', 'Mindestens alle fünf Jahre', 'Nie'],
            correctIndex: 2,
            explanation: '§ 16 Abs. 4 BewachV: mindestens alle fünf Jahre.',
          },
          {
            prompt:
              'Wie viele Unterrichtungsstunden zu je 45 Minuten sind mindestens vorgeschrieben?',
            options: ['8', '24', '40', '120'],
            correctIndex: 2,
            explanation: 'Mindestens 40 Unterrichtsstunden bei der IHK.',
          },
          {
            prompt: 'Welche Sprachkenntnisse sind für die Unterrichtung nötig?',
            options: ['Keine', 'Niveau A1', 'Mindestens Niveau B1', 'Niveau C2'],
            correctIndex: 2,
            explanation: 'Ausreichende Deutschkenntnisse, mindestens Niveau B1.',
          },
        ],
      },
      {
        id: 'gw9',
        title: 'Der Weg zur Erlaubnis',
        intro: 'Bringe die Schritte in die richtige Reihenfolge.',
        group: 'Folgen und Ablauf',
        type: 'reihenfolge',
        items: [
          {
            text: 'Antrag bei der zuständigen Behörde stellen',
            explanation: 'Am Anfang steht der Antrag.',
          },
          {
            text: 'Behörde prüft Zuverlässigkeit, Vermögen, Sachkunde und Versicherung',
            explanation: 'Die vier Voraussetzungen werden geprüft.',
          },
          {
            text: 'Erlaubnis nach § 34a GewO wird schriftlich erteilt',
            explanation: 'Erst nach der Prüfung.',
          },
          {
            text: 'Eintrag im Bewacherregister',
            explanation: 'Die Daten werden registriert.',
          },
          {
            text: 'Die Bewachung darf beginnen',
            explanation: 'Erst jetzt ist die Tätigkeit erlaubt.',
          },
        ],
      },
      {
        id: 'gw4',
        title: 'Fristen und Zeitpunkte',
        intro: 'Ordne jeder Pflicht die richtige Frist zu.',
        group: 'Fristen und Versicherung',
        type: 'zuordnung',
        categories: [
          'vor dem ersten Einsatz',
          'innerhalb von 14 Tagen',
          'innerhalb von 6 Wochen',
          'unverzüglich',
          '3 Jahre nach Jahresende',
        ],
        items: [
          {
            prompt: 'Neue Wachperson im Bewacherregister anmelden',
            correctIndex: 0,
            explanation: 'Anmeldung vor Tätigkeitsbeginn.',
          },
          {
            prompt: 'Änderungen zu Wachpersonen melden',
            correctIndex: 1,
            explanation: 'Innerhalb von 14 Tagen nach Kenntnis.',
          },
          {
            prompt: 'Wachperson nach dem Ausscheiden abmelden',
            correctIndex: 2,
            explanation: 'Innerhalb von 6 Wochen.',
          },
          {
            prompt: 'Anzeige nach einem Waffengebrauch',
            correctIndex: 3,
            explanation: 'Unverzüglich.',
          },
          {
            prompt: 'Aufbewahrung der Buchführungsunterlagen',
            correctIndex: 4,
            explanation: 'Bis zum Schluss des dritten folgenden Kalenderjahres.',
          },
          {
            prompt: 'Dienstausweis ausstellen',
            correctIndex: 0,
            explanation: 'Spätestens vor dem ersten Einsatz.',
          },
          {
            prompt: 'Dienstanweisung gegen Empfangsbestätigung aushändigen',
            correctIndex: 0,
            explanation: 'Vor Aufnahme der Tätigkeit.',
          },
        ],
      },
      {
        id: 'gw5',
        title: 'Haftpflichtversicherung: Lückentext',
        intro: 'Setze die Zahlen und Wörter ein.',
        group: 'Fristen und Versicherung',
        type: 'lueckentext',
        textTemplate:
          'Die Haftpflichtversicherung muss vor {0} nachgewiesen werden. Die Mindestsumme für Personenschäden beträgt {1}, für Sachschäden {2} und für reine Vermögensschäden {3}. Erlischt die Versicherung, kann die {4} widerrufen werden.',
        gaps: [
          {
            options: [
              'Ablauf des ersten Jahres',
              'Ende des Monats',
              'Aufnahme der Tätigkeit',
              'der ersten Beschwerde',
            ],
            correctIndex: 2,
          },
          {
            options: ['1.000.000 €', '250.000 €', '15.000 €', '12.500 €'],
            correctIndex: 0,
          },
          {
            options: ['1.000.000 €', '15.000 €', '250.000 €', '50.000 €'],
            correctIndex: 2,
          },
          {
            options: ['12.500 €', '1.000.000 €', '250.000 €', '2 Mio. €'],
            correctIndex: 0,
          },
          {
            options: ['Unterrichtung', 'Gewerbeanzeige', 'Erlaubnis', 'Dienstkleidung'],
            correctIndex: 2,
          },
        ],
        explanation:
          '§ 14 BewachV: Personenschäden 1.000.000 €, Sachschäden 250.000 €, Abhandenkommen bewachter Sachen 15.000 €, reine Vermögensschäden 12.500 €. Ohne Versicherung fehlt eine Erlaubnisvoraussetzung.',
      },
      {
        id: 'gw6',
        title: 'Dienstausweis, Namensschild, Dienstkleidung',
        intro: 'Welche Aussage passt zu welchem Begriff?',
        group: 'Pflichten im Betrieb',
        type: 'zuordnung',
        categories: [
          'Dienstausweis, § 18 BewachV',
          'Namensschild, § 18 BewachV',
          'Dienstkleidung, § 19 BewachV',
        ],
        items: [
          {
            prompt: 'Enthält die Bewacher-ID der Wachperson und des Unternehmens',
            correctIndex: 0,
            explanation: '§ 18 Abs. 1 Nr. 5.',
          },
          {
            prompt: 'Wird nur auf Verlangen von Polizei, Zoll oder Ordnungsamt vorgezeigt',
            correctIndex: 0,
            explanation: 'Abs. 2: mitführen und auf Verlangen vorzeigen.',
          },
          {
            prompt: 'Muss für Dritte deutlich sichtbar getragen werden',
            correctIndex: 1,
            explanation: 'Das Namensschild macht die Person für jeden erkennbar.',
          },
          {
            prompt: 'Darf nicht mit Uniformen von Behörden verwechselbar sein',
            correctIndex: 2,
            explanation: '§ 19 Abs. 1: Verwechslungsverbot.',
          },
          {
            prompt: 'Fehlt beim Kaufhausdetektiv ausnahmsweise',
            correctIndex: 1,
            explanation: 'Ausnahme für den Schutz vor Ladendieben (Nr. 2).',
          },
          {
            prompt: 'Muss tragen, wer befriedetes Besitztum betreten soll',
            correctIndex: 2,
            explanation: '§ 19 Abs. 2.',
          },
          {
            prompt: 'Muss sich deutlich von amtlichen Ausweisen unterscheiden',
            correctIndex: 0,
            explanation: 'Damit keine Verwechslung entsteht.',
          },
        ],
      },
      {
        id: 'gw7',
        title: 'Dienstanweisung, Waffen, Buchführung',
        intro: 'Wähle die richtige Antwort.',
        group: 'Pflichten im Betrieb',
        type: 'auswahl',
        items: [
          {
            prompt: 'Was muss die Dienstanweisung klarstellen?',
            options: [
              'Die Wachperson hat die Befugnisse eines Polizisten',
              'Die Wachperson hat weder die Stellung noch die Befugnisse eines Polizeivollzugsbeamten',
              'Die Wachperson darf durchsuchen',
              'Die Wachperson darf Strafen verhängen',
            ],
            correctIndex: 1,
            explanation: '§ 17 Abs. 1 Satz 2 Nr. 1 BewachV.',
          },
          {
            prompt: 'Wem ist ein Waffengebrauch unverzüglich anzuzeigen?',
            options: [
              'Nur dem Kunden',
              'Der Polizeidienststelle und dem Gewerbetreibenden',
              'Nur der IHK',
              'Niemandem, wenn Notwehr vorlag',
            ],
            correctIndex: 1,
            explanation:
              '§ 17 Abs. 1 Satz 3: zuständige Polizeidienststelle und Gewerbetreibender.',
          },
          {
            prompt:
              'Entfällt die Anzeige, wenn der Waffengebrauch durch Notwehr gerechtfertigt war?',
            options: [
              'Ja, dann nicht',
              'Nein, die Pflicht besteht trotzdem',
              'Nur bei Schusswaffen',
              'Nur nachts',
            ],
            correctIndex: 1,
            explanation: 'Die Anzeige ist eine eigenständige Pflicht, sie gilt für jede Waffe.',
          },
          {
            prompt: 'Wie lange sind die Unterlagen aufzubewahren?',
            options: [
              'Ein Jahr',
              'Bis zum Schluss des dritten folgenden Kalenderjahres',
              'Zehn Jahre',
              'Gar nicht',
            ],
            correctIndex: 1,
            explanation: '§ 21 BewachV.',
          },
          {
            prompt: 'Wo sind die Unterlagen zu sammeln?',
            options: [
              'Beim Kunden',
              'In den Geschäftsräumen der Hauptniederlassung',
              'Bei der Polizei',
              'Bei der IHK',
            ],
            correctIndex: 1,
            explanation: '§ 21 BewachV: übersichtlich in der Hauptniederlassung.',
          },
        ],
      },
      {
        id: 'gw8',
        title: 'Verstoß und Folge',
        intro: 'Welche Folge gehört zu welchem Verstoß?',
        group: 'Folgen und Ablauf',
        type: 'zuordnung',
        categories: [
          'Bußgeld (§ 144 GewO, § 22 BewachV)',
          'Untersagung der Beschäftigung einer Person',
          'Gewerbeuntersagung (§ 35 GewO)',
          'Widerruf der Erlaubnis',
        ],
        items: [
          {
            prompt: 'Bewachung ohne Erlaubnis',
            correctIndex: 0,
            explanation: '§ 144 Abs. 1 Nr. 1 f GewO: Bußgeld bis 5.000 €.',
          },
          {
            prompt: 'Einsatz einer nicht im Register gemeldeten Person',
            correctIndex: 0,
            explanation: 'Ordnungswidrigkeit nach § 22 BewachV.',
          },
          {
            prompt: 'Eine Wachperson ist unzuverlässig',
            correctIndex: 1,
            explanation: 'Die Behörde kann die Beschäftigung dieser Person untersagen.',
          },
          {
            prompt: 'Ein Gewerbetreibender beschäftigt trotz Untersagung weiter',
            correctIndex: 2,
            explanation: 'Schwerer Zuverlässigkeitsmangel, Gewerbeuntersagung droht.',
          },
          {
            prompt: 'Die Haftpflichtversicherung erlischt',
            correctIndex: 3,
            explanation: 'Eine Erlaubnisvoraussetzung fehlt: Widerruf möglich.',
          },
          {
            prompt: 'Das Namensschild fehlt',
            correctIndex: 0,
            explanation: '§ 18 BewachV, Ordnungswidrigkeit.',
          },
        ],
      },
    ],
  },
  {
    id: 'datenschutz',
    name: 'Datenschutz',
    groups: [
      {
        id: 'ds1',
        title: 'Grundlagen: Lückentext',
        intro: 'Setze die Wörter ein.',
        group: 'Grundlagen und Begriffe',
        type: 'lueckentext',
        textTemplate:
          'Datenschutz schützt das Recht auf {0} Selbstbestimmung. Die {1} gilt unmittelbar in allen EU-Staaten. Für Unternehmen als nichtöffentliche Stellen gilt ergänzend das {2}. Die Verarbeitung personenbezogener Daten ist grundsätzlich {3}, es sei denn, ein Gesetz erlaubt sie oder die Person willigt ein. Das nennt man Verbot mit {4}.',
        gaps: [
          {
            options: ['wirtschaftliche', 'informationelle', 'politische', 'religiöse'],
            correctIndex: 1,
          },
          {
            options: ['BGB', 'GewO', 'StPO', 'DSGVO'],
            correctIndex: 3,
          },
          {
            options: ['LDSG', 'BDSG', 'StGB', 'WaffG'],
            correctIndex: 1,
          },
          {
            options: ['erlaubt', 'kostenlos', 'anonym', 'verboten'],
            correctIndex: 3,
          },
          {
            options: ['Zustimmungsfiktion', 'Erlaubnisvorbehalt', 'Bußgeldzwang', 'Meldepflicht'],
            correctIndex: 1,
          },
        ],
        explanation:
          'Informationelle Selbstbestimmung folgt aus Art. 2 Abs. 1 und Art. 1 Abs. 1 GG. Die DSGVO gilt unmittelbar, das BDSG ergänzt sie für Unternehmen. Es gilt das Verbot mit Erlaubnisvorbehalt.',
      },
      {
        id: 'ds2',
        title: 'Personenbezogenes Datum?',
        intro: 'Welche Angaben sind personenbezogene Daten?',
        group: 'Grundlagen und Begriffe',
        type: 'zuordnung',
        categories: ['personenbezogen', 'nicht personenbezogen'],
        items: [
          {
            prompt: 'Kfz-Kennzeichen im Wachbuch',
            correctIndex: 0,
            explanation: 'Das Kennzeichen macht den Halter bestimmbar.',
          },
          {
            prompt: 'Name und Anschrift einer GmbH',
            correctIndex: 1,
            explanation: 'Juristische Personen sind nicht geschützt, nur natürliche Personen.',
          },
          {
            prompt: 'IP-Adresse eines Besuchers',
            correctIndex: 0,
            explanation: 'Online-Kennungen identifizieren eine Person.',
          },
          {
            prompt: 'Anonyme Statistik ohne jeden Personenbezug',
            correctIndex: 1,
            explanation: 'Bei endgültig entferntem Personenbezug gilt die DSGVO nicht mehr.',
          },
          {
            prompt: 'Videoaufnahme einer Person',
            correctIndex: 0,
            explanation: 'Das Bild macht die Person identifizierbar.',
          },
          {
            prompt: 'Mitarbeiternummer',
            correctIndex: 0,
            explanation: 'Eine Kennnummer macht die Person bestimmbar.',
          },
          {
            prompt: 'Pseudonymisierte Daten mit vorhandenem Schlüssel',
            correctIndex: 0,
            explanation: 'Pseudonymisierte Daten bleiben personenbezogen.',
          },
          {
            prompt: 'Name und Mitgliederzahl eines Vereins',
            correctIndex: 1,
            explanation: 'Vereinsdaten sind keine personenbezogenen Daten.',
          },
          {
            prompt: 'Geburtsdatum eines Besuchers',
            correctIndex: 0,
            explanation: 'Es bezieht sich auf eine bestimmbare Person.',
          },
        ],
      },
      {
        id: 'ds3',
        title: 'Besondere Kategorien (Art. 9)',
        intro: 'Hier gilt ein grundsätzliches Verarbeitungsverbot. Welche Angaben gehören dazu?',
        group: 'Grundlagen und Begriffe',
        type: 'zuordnung',
        categories: ['besondere Kategorie (Art. 9 DSGVO)', 'normales personenbezogenes Datum'],
        items: [
          {
            prompt: 'Gewerkschaftszugehörigkeit',
            correctIndex: 0,
            explanation: 'In der Liste des Art. 9 Abs. 1.',
          },
          {
            prompt: 'Anschrift',
            correctIndex: 1,
            explanation: 'Normales Datum.',
          },
          {
            prompt: 'Gesundheitsdaten, zum Beispiel „vermutlich Diabetiker“',
            correctIndex: 0,
            explanation: 'Gesundheitsdaten sind besonders geschützt.',
          },
          {
            prompt: 'Religiöse Überzeugung',
            correctIndex: 0,
            explanation: 'In der Liste des Art. 9.',
          },
          {
            prompt: 'Telefonnummer',
            correctIndex: 1,
            explanation: 'Normales Datum.',
          },
          {
            prompt: 'Sexuelle Orientierung',
            correctIndex: 0,
            explanation: 'In der Liste des Art. 9.',
          },
          {
            prompt: 'Normales Videobild einer Person',
            correctIndex: 1,
            explanation:
              'Erst bei technischer Auswertung zur eindeutigen Identifizierung wird es biometrisch.',
          },
          {
            prompt: 'Gesichtserkennung zur eindeutigen Identifizierung',
            correctIndex: 0,
            explanation: 'Biometrische Daten sind besondere Kategorien.',
          },
          {
            prompt: 'Politische Meinung',
            correctIndex: 0,
            explanation: 'In der Liste des Art. 9.',
          },
          {
            prompt: 'Vor- und Nachname',
            correctIndex: 1,
            explanation: 'Normales Datum.',
          },
        ],
      },
      {
        id: 'ds4',
        title: 'Rechtsgrundlage nach Art. 6',
        intro: 'Welche Rechtsgrundlage trägt die Verarbeitung?',
        group: 'Rechtsgrundlage und Grundsätze',
        type: 'zuordnung',
        categories: [
          'Einwilligung (lit. a)',
          'Vertrag (lit. b)',
          'rechtliche Verpflichtung (lit. c)',
          'lebenswichtige Interessen (lit. d)',
          'berechtigte Interessen (lit. f)',
        ],
        items: [
          {
            prompt:
              'Ein Unternehmen speichert Unterlagen wegen der Aufbewahrungspflicht nach § 21 BewachV.',
            correctIndex: 2,
            explanation: 'Ein Gesetz zwingt zur Verarbeitung.',
          },
          {
            prompt: 'Ein Parkhausbetreiber filmt zum Schutz vor Diebstahl.',
            correctIndex: 4,
            explanation:
              'Interessenabwägung: die wichtigste Grundlage für private Sicherheitsdienste.',
          },
          {
            prompt: 'Ein Mitarbeiter erlaubt freiwillig sein Foto für die Firmenbroschüre.',
            correctIndex: 0,
            explanation: 'Freiwillig und widerrufbar: Einwilligung.',
          },
          {
            prompt: 'Ein Notarzt erhält Daten über eine bewusstlose Person.',
            correctIndex: 3,
            explanation: 'Schutz von Leben oder Gesundheit bei fehlender Einwilligungsfähigkeit.',
          },
          {
            prompt: 'Eine Wachfirma verarbeitet den Namen des Kunden zur Vertragsabwicklung.',
            correctIndex: 1,
            explanation: 'Erforderlich zur Vertragserfüllung.',
          },
          {
            prompt: 'Ein Betreiber führt eine Besucherliste, um sein Hausrecht zu sichern.',
            correctIndex: 4,
            explanation: 'Berechtigtes Interesse des Verantwortlichen.',
          },
        ],
      },
      {
        id: 'ds5',
        title: 'Welcher Grundsatz ist verletzt?',
        intro: 'Art. 5 DSGVO nennt sechs Grundsätze. Wähle den verletzten.',
        group: 'Rechtsgrundlage und Grundsätze',
        type: 'auswahl',
        items: [
          {
            prompt:
              'Die Parkhauskamera dient dem Diebstahlschutz. Der Betreiber prüft damit, wie lange die Wachleute Pause machen.',
            options: ['Zweckbindung', 'Richtigkeit', 'Speicherbegrenzung', 'Integrität'],
            correctIndex: 0,
            explanation: 'Anderer Zweck als ursprünglich: Zweckbindung.',
          },
          {
            prompt:
              'In die Besucherliste werden Geburtsdatum und Ausweisnummer eingetragen, obwohl der Zweck sie nicht verlangt.',
            options: ['Datenminimierung', 'Richtigkeit', 'Transparenz', 'Zweckbindung'],
            correctIndex: 0,
            explanation: 'Nur das Notwendige erheben: Datenminimierung.',
          },
          {
            prompt: 'Besucherdaten werden Jahre nach dem Besuch immer noch gespeichert.',
            options: ['Speicherbegrenzung', 'Datenminimierung', 'Richtigkeit', 'Zweckbindung'],
            correctIndex: 0,
            explanation: 'Speicherung nur so lange wie nötig.',
          },
          {
            prompt: 'Eine falsche Anschrift bleibt trotz Hinweis in der Datei.',
            options: ['Integrität', 'Richtigkeit', 'Speicherbegrenzung', 'Zweckbindung'],
            correctIndex: 1,
            explanation: 'Falsche Daten sind zu berichtigen oder zu löschen.',
          },
          {
            prompt: 'Die Besucherliste liegt offen auf dem Tresen.',
            options: [
              'Zweckbindung',
              'Datenminimierung',
              'Integrität und Vertraulichkeit',
              'Richtigkeit',
            ],
            correctIndex: 2,
            explanation: 'Schutz vor unbefugtem Zugriff: Integrität und Vertraulichkeit.',
          },
        ],
      },
      {
        id: 'ds7',
        title: 'Rechte der betroffenen Person',
        intro: 'Welches Recht übt die Person aus?',
        group: 'Pflichten und Rechte',
        type: 'zuordnung',
        categories: [
          'Auskunft (Art. 15)',
          'Berichtigung (Art. 16)',
          'Löschung (Art. 17)',
          'Widerspruch (Art. 21)',
          'Information (Art. 13, 14)',
        ],
        items: [
          {
            prompt: 'Ein Besucher will wissen, welche Daten über ihn gespeichert sind.',
            correctIndex: 0,
            explanation: 'Auskunftsrecht.',
          },
          {
            prompt: 'Ein Mitarbeiter lässt seine falsche Anschrift korrigieren.',
            correctIndex: 1,
            explanation: 'Unrichtige Daten sind zu berichtigen.',
          },
          {
            prompt: 'Der Zweck ist entfallen, die Daten sollen gelöscht werden.',
            correctIndex: 2,
            explanation: 'Recht auf Löschung, „Recht auf Vergessenwerden“.',
          },
          {
            prompt: 'Jemand wehrt sich ohne Begründung gegen Direktwerbung.',
            correctIndex: 3,
            explanation: 'Widerspruch gegen Direktwerbung gilt sofort.',
          },
          {
            prompt:
              'Bei der Erhebung wird ungefragt mitgeteilt, wer verarbeitet und wie lange gespeichert wird.',
            correctIndex: 4,
            explanation: 'Informationspflicht bei der Erhebung.',
          },
          {
            prompt: 'Eine Person verlangt eine Kopie der über sie gespeicherten Daten.',
            correctIndex: 0,
            explanation: 'Teil des Auskunftsrechts.',
          },
          {
            prompt: 'Jemand widerruft seine Einwilligung, die Daten sollen weg.',
            correctIndex: 2,
            explanation: 'Löschung, wenn die Einwilligung widerrufen wurde.',
          },
        ],
      },
      {
        id: 'ds6',
        title: 'Datenpanne: Lückentext',
        intro: 'Setze die Wörter und Zahlen ein.',
        group: 'Pflichten und Rechte',
        type: 'lueckentext',
        textTemplate:
          'Eine Datenschutzverletzung meldet der Verantwortliche {0}, möglichst binnen {1} Stunden nach Bekanntwerden, an die {2}. Die betroffenen Personen müssen nur benachrichtigt werden, wenn voraussichtlich ein {3} Risiko besteht. Keine Benachrichtigung ist nötig, wenn die Daten {4} waren.',
        gaps: [
          {
            options: ['nach einem Monat', 'einmal im Jahr', 'nur auf Nachfrage', 'unverzüglich'],
            correctIndex: 3,
          },
          {
            options: ['24', '72', '48', '96'],
            correctIndex: 1,
          },
          {
            options: ['Polizei', 'IHK', 'Staatsanwaltschaft', 'Aufsichtsbehörde'],
            correctIndex: 3,
          },
          {
            options: ['geringes', 'hohes', 'kein', 'jedes'],
            correctIndex: 1,
          },
          {
            options: ['offen lesbar', 'kopiert', 'ausgedruckt', 'verschlüsselt'],
            correctIndex: 3,
          },
        ],
        explanation:
          'Art. 33 DSGVO: unverzüglich, möglichst binnen 72 Stunden an die Aufsichtsbehörde. Art. 34: Benachrichtigung der Person nur bei hohem Risiko, nicht bei verschlüsselten Daten.',
      },
      {
        id: 'ds10',
        title: 'Zutritt, Zugang, Zugriff',
        intro: 'Die drei „Z“ werden gern geprüft. Ordne die Maßnahme zu.',
        group: 'Pflichten und Rechte',
        type: 'zuordnung',
        categories: [
          'Zutrittskontrolle (zum Raum)',
          'Zugangskontrolle (zum System)',
          'Zugriffskontrolle (auf einzelne Daten)',
        ],
        items: [
          {
            prompt: 'Ein Pförtner kontrolliert den Eingang.',
            correctIndex: 0,
            explanation: 'Zutritt betrifft den Raum.',
          },
          {
            prompt: 'Ein Passwort am Computer',
            correctIndex: 1,
            explanation: 'Zugang betrifft das System.',
          },
          {
            prompt: 'Nur der Personalleiter darf die Gehaltsdaten sehen.',
            correctIndex: 2,
            explanation: 'Zugriff: Berechtigung je Rolle.',
          },
          {
            prompt: 'Ein Drehkreuz am Werkstor',
            correctIndex: 0,
            explanation: 'Zutritt betrifft den Raum.',
          },
          {
            prompt: 'Eine Chipkarte zum Einloggen',
            correctIndex: 1,
            explanation: 'Zugang zum System.',
          },
          {
            prompt: 'Ein Mitarbeiter hat nur Leserechte auf die Besucherliste.',
            correctIndex: 2,
            explanation: 'Zugriff steuert, welche Daten gelesen oder geändert werden dürfen.',
          },
        ],
      },
      {
        id: 'ds8',
        title: 'Videoüberwachung',
        intro: 'Wähle die richtige Antwort.',
        group: 'Video, Aufsicht und Schnelltest',
        type: 'auswahl',
        items: [
          {
            prompt:
              'Welche Rechtsgrundlage trägt die Videoüberwachung durch ein privates Unternehmen?',
            options: ['§ 4 BDSG', 'Art. 6 Abs. 1 lit. f DSGVO', '§ 34a GewO', 'Art. 9 DSGVO'],
            correctIndex: 1,
            explanation: 'Nach dem BVerwG-Urteil von 2019 ist es Art. 6 Abs. 1 lit. f DSGVO.',
          },
          {
            prompt: 'Darf eine Kamera in einer Umkleide hängen?',
            options: [
              'Ja, mit Schild',
              'Ja, nur nachts',
              'Nein, nie zulässig',
              'Ja, mit Zustimmung des Chefs',
            ],
            correctIndex: 2,
            explanation: 'Toiletten, Umkleiden, Duschen, Sozialräume sind Tabuzonen.',
          },
          {
            prompt: 'Macht ein Hinweisschild die Kamera zulässig?',
            options: [
              'Ja, immer',
              'Nein, es erfüllt nur die Informationspflicht, die Abwägung entscheidet',
              'Ja, wenn es groß genug ist',
              'Ja, bei Gelb-Schwarz',
            ],
            correctIndex: 1,
            explanation: 'Zulässigkeit entscheidet die Interessenabwägung.',
          },
          {
            prompt: 'Was gehört auf das Schild?',
            options: [
              'Nur ein Kamerasymbol',
              'Piktogramm, Verantwortlicher, Kontakt, Zweck, Rechtsgrundlage, Speicherdauer',
              'Nur der Firmenname',
              'Die Namen der Mitarbeiter',
            ],
            correctIndex: 1,
            explanation: 'Stufe 1 der Information vor dem überwachten Bereich.',
          },
          {
            prompt: 'Ist die lückenlose Überwachung von Beschäftigten am Arbeitsplatz zulässig?',
            options: [
              'Ja, bei Sicherheitsdiensten immer',
              'Nein, sie erzeugt unzulässigen Überwachungsdruck',
              'Ja, wenn der Chef zustimmt',
              'Ja, nachts',
            ],
            correctIndex: 1,
            explanation: 'Das ist unzulässig.',
          },
        ],
      },
      {
        id: 'ds9',
        title: 'Schnelltest Datenschutz',
        intro: 'Wähle jeweils die richtige Antwort.',
        group: 'Video, Aufsicht und Schnelltest',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wer beaufsichtigt in der Regel ein privates Unternehmen beim Datenschutz?',
            options: [
              'Die Bundesbeauftragte für den Datenschutz',
              'Die Aufsichtsbehörde des Bundeslandes',
              'Die IHK',
              'Das Gewerbeamt',
            ],
            correctIndex: 1,
            explanation: 'Nach § 40 BDSG die Landesaufsichtsbehörde.',
          },
          {
            prompt: 'Wie hoch ist die obere Bußgeldstufe nach Art. 83 Abs. 5 DSGVO?',
            options: [
              'Bis 1.000 €',
              'Bis 50.000 €',
              'Bis 20 Mio. € oder 4 % des weltweiten Jahresumsatzes',
              'Bis 5 Mio. €',
            ],
            correctIndex: 2,
            explanation: 'Der höhere Betrag zählt.',
          },
          {
            prompt:
              'Ab wie vielen ständig mit Datenverarbeitung beschäftigten Personen muss ein Datenschutzbeauftragter benannt werden?',
            options: ['2', '10', '20', '100'],
            correctIndex: 2,
            explanation: '§ 38 BDSG: mindestens 20 Personen (seit 2019).',
          },
          {
            prompt: 'Innerhalb welcher Frist ist ein Auskunftsantrag zu beantworten?',
            options: [
              'Innerhalb von 24 Stunden',
              'Unverzüglich, spätestens innerhalb eines Monats',
              'Innerhalb eines Jahres',
              'Es gibt keine Frist',
            ],
            correctIndex: 1,
            explanation: 'Art. 12 DSGVO.',
          },
          {
            prompt: 'Wer haftet nach Art. 82 DSGVO gegenüber dem Betroffenen?',
            options: [
              'Die einzelne Wachperson allein',
              'Der Verantwortliche, also das Unternehmen',
              'Niemand',
              'Der Betroffene selbst',
            ],
            correctIndex: 1,
            explanation: 'Der Anspruch geht gegen das Unternehmen.',
          },
        ],
      },
    ],
  },
  {
    id: 'privatrecht-bgb',
    name: 'Privatrecht (BGB)',
    groups: [
      {
        id: 'bg1',
        title: 'Sache oder keine Sache?',
        intro: '§ 90 BGB: Sachen sind nur körperliche Gegenstände.',
        group: 'Sache, Eigentum und Besitz',
        type: 'zuordnung',
        categories: ['Sache (§ 90 BGB)', 'keine Sache'],
        items: [
          {
            prompt: 'Ein Fahrrad',
            correctIndex: 0,
            explanation: 'Körperlich und beweglich.',
          },
          {
            prompt: 'Bargeld',
            correctIndex: 0,
            explanation: 'Bewegliche Sache.',
          },
          {
            prompt: 'Eine Geldforderung',
            correctIndex: 1,
            explanation: 'Forderungen und Rechte sind nicht körperlich.',
          },
          {
            prompt: 'Strom',
            correctIndex: 1,
            explanation: 'Nicht körperlich, keine Sache.',
          },
          {
            prompt: 'Ein Grundstück',
            correctIndex: 0,
            explanation: 'Unbewegliche Sache.',
          },
          {
            prompt: 'Eine Idee oder Daten',
            correctIndex: 1,
            explanation: 'Nicht körperlich.',
          },
          {
            prompt: 'Ein Schlüssel',
            correctIndex: 0,
            explanation: 'Körperlicher Gegenstand.',
          },
        ],
      },
      {
        id: 'bg2',
        title: 'Eigentum und Besitz',
        intro: 'Eigentum: Wem gehört die Sache? Besitz: Wer hat sie gerade?',
        group: 'Sache, Eigentum und Besitz',
        type: 'zuordnung',
        categories: ['Eigentümer', 'Besitzer', 'Eigentümer und Besitzer zugleich'],
        items: [
          {
            prompt: 'Du fährst dein eigenes Auto.',
            correctIndex: 2,
            explanation: 'Du hast die rechtliche und die tatsächliche Herrschaft.',
          },
          {
            prompt: 'Die Autovermietung, die dein Mietauto besitzt',
            correctIndex: 0,
            explanation: 'Ihr gehört das Auto, du hast es nur.',
          },
          {
            prompt: 'Du als Mieter des Autos',
            correctIndex: 1,
            explanation: 'Du hast die tatsächliche Gewalt.',
          },
          {
            prompt: 'Ein Dieb mit der gestohlenen Handtasche',
            correctIndex: 1,
            explanation:
              'Auch der Dieb ist Besitzer, denn Besitz fragt nur nach der tatsächlichen Gewalt.',
          },
          {
            prompt: 'Die Werkstatt, in der dein Auto steht',
            correctIndex: 1,
            explanation: 'Sie hat die tatsächliche Gewalt.',
          },
          {
            prompt: 'Du, wenn dein Auto in der Werkstatt steht',
            correctIndex: 0,
            explanation: 'Das Auto gehört weiter dir.',
          },
        ],
      },
      {
        id: 'bg3',
        title: 'Besitzdiener und Hausrecht',
        intro: 'Wähle die richtige Antwort.',
        group: 'Besitzdiener und Hausrecht',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wer ist Besitzer des Objekts, das die Wachperson bewacht?',
            options: [
              'Die Wachperson',
              'Der Auftraggeber, die Wachperson ist Besitzdiener',
              'Das Bewachungsunternehmen allein',
              'Niemand',
            ],
            correctIndex: 1,
            explanation: '§ 855 BGB: nur der andere ist Besitzer.',
          },
          {
            prompt: 'Welche Norm gibt der Wachperson die Rechte des Besitzers aus § 859 BGB?',
            options: ['§ 90 BGB', '§ 860 BGB', '§ 903 BGB', '§ 123 StGB'],
            correctIndex: 1,
            explanation: '§ 860 BGB: der Besitzdiener darf die Rechte ausüben.',
          },
          {
            prompt:
              'Eine Wachperson verfolgt nach Dienstschluss in Zivil einen Dieb. Worauf kann sie sich stützen?',
            options: [
              'Weiter auf § 860 BGB',
              'Nur auf Jedermannsrechte, zum Beispiel § 127 StPO und § 32 StGB',
              'Auf nichts, Verfolgung ist verboten',
              'Auf § 34a GewO',
            ],
            correctIndex: 1,
            explanation: 'Außerhalb des Dienstes ist sie kein Besitzdiener mehr.',
          },
          {
            prompt: 'Was spricht ein privater Sicherheitsdienst aus?',
            options: [
              'Einen Platzverweis',
              'Einen Hausverweis',
              'Einen Haftbefehl',
              'Ein Fahrverbot',
            ],
            correctIndex: 1,
            explanation: 'Den Platzverweis spricht nur die Polizei aus.',
          },
          {
            prompt: 'Welche Straftat begeht, wer trotz Hausverweis bleibt?',
            options: [
              'Hausfriedensbruch, § 123 StGB',
              'Diebstahl, § 242 StGB',
              'Nötigung, § 240 StGB',
              'Keine',
            ],
            correctIndex: 0,
            explanation: '§ 123 StGB.',
          },
        ],
      },
      {
        id: 'bg4',
        title: 'Zutritt, Hausverweis, Hausverbot',
        intro: 'Aus dem übertragenen Hausrecht folgen drei Befugnisse.',
        group: 'Besitzdiener und Hausrecht',
        type: 'zuordnung',
        categories: ['Zutritt verweigern', 'Hausverweis', 'Hausverbot'],
        items: [
          {
            prompt: 'Eine Person wird am Eingang ohne Begründung abgewiesen.',
            correctIndex: 0,
            explanation: 'Zutritt verweigern, schon am Eingang.',
          },
          {
            prompt: 'Ein Anwesender wird aufgefordert, das Objekt zu verlassen.',
            correctIndex: 1,
            explanation: 'Das ist der Hausverweis.',
          },
          {
            prompt: 'Eine Person darf das Objekt künftig nicht mehr betreten.',
            correctIndex: 2,
            explanation: 'Das ist das Hausverbot.',
          },
          {
            prompt: 'Ein störender Besucher im Gebäude soll gehen.',
            correctIndex: 1,
            explanation: 'Hausverweis.',
          },
          {
            prompt: 'Ein Lieferant ohne Termin wird nicht eingelassen.',
            correctIndex: 0,
            explanation: 'Zutritt verweigern.',
          },
          {
            prompt: 'Ein Randalierer erhält ein Verbot für alle künftigen Besuche.',
            correctIndex: 2,
            explanation: 'Hausverbot.',
          },
        ],
      },
      {
        id: 'bg6',
        title: 'Verbotene Eigenmacht: Lückentext',
        intro: 'Setze die Wörter ein.',
        group: 'Besitzwehr und Besitzkehr',
        type: 'lueckentext',
        textTemplate:
          'Verbotene Eigenmacht liegt vor, wenn jemand dem Besitzer ohne dessen {0} den Besitz {1} oder ihn im Besitz {2}. Auf ein {3} kommt es nicht an. Erst wenn sie vorliegt, darf der Besitzer sich nach § {4} BGB wehren.',
        gaps: [
          {
            options: ['Willen', 'Wissen', 'Rat', 'Auftrag'],
            correctIndex: 0,
          },
          {
            options: ['verkauft', 'erbt', 'entzieht', 'pflegt'],
            correctIndex: 2,
          },
          {
            options: ['stört', 'heilt', 'prüft', 'schätzt'],
            correctIndex: 0,
          },
          {
            options: ['Eigentum', 'Datum', 'Verschulden', 'Gericht'],
            correctIndex: 2,
          },
          {
            options: ['859', '90', '903', '123'],
            correctIndex: 0,
          },
        ],
        explanation:
          '§ 858 BGB: Besitzentziehung oder Besitzstörung ohne den Willen des Besitzers. Verschulden ist nicht nötig. Sie löst die Rechte aus § 859 und § 860 BGB aus.',
      },
      {
        id: 'bg5',
        title: 'Besitzwehr oder Besitzkehr?',
        intro: '§ 859 BGB: Welche Lage liegt vor?',
        group: 'Besitzwehr und Besitzkehr',
        type: 'zuordnung',
        categories: [
          'Besitzwehr (Abs. 1)',
          'Besitzkehr bei beweglichen Sachen (Abs. 2)',
          'Besitzkehr bei Grundstücken (Abs. 3)',
          'kein Recht mehr, es ist zu spät',
        ],
        items: [
          {
            prompt:
              'Jemand versucht, das Vorhängeschloss am Lagertor aufzubrechen. Die Wachperson hindert ihn.',
            correctIndex: 0,
            explanation: 'Der Angriff läuft noch: Abwehr.',
          },
          {
            prompt:
              'Ein Täter rennt mit dem Werkzeugkoffer los. Die Wachperson holt ihn in ununterbrochener Verfolgung ein und nimmt ihm den Koffer ab.',
            correctIndex: 1,
            explanation: 'Weggenommene bewegliche Sache, frische Tat: Besitzkehr.',
          },
          {
            prompt:
              'Jemand dringt ins Grundstück ein. Der Besitzer setzt ihn sofort wieder vor die Tür.',
            correctIndex: 2,
            explanation: 'Grundstück: sofort nach der Entziehung.',
          },
          {
            prompt:
              'Die Wachperson erkennt zwei Tage später auf der Straße einen Dieb und will ihm Sachen abnehmen.',
            correctIndex: 3,
            explanation:
              'Nach zwei Tagen ist die Tat nicht mehr frisch, die Wegnahme wäre selbst verbotene Eigenmacht.',
          },
          {
            prompt: 'Ein Fremder will einem Gast das Fahrrad wegnehmen. Der Besitzer hält ihn ab.',
            correctIndex: 0,
            explanation: 'Abwehr eines laufenden Angriffs.',
          },
          {
            prompt:
              'Ein Dieb entwendet eine Jacke. Die Wachperson verfolgt ihn ununterbrochen und holt sie zurück.',
            correctIndex: 1,
            explanation: 'Besitzkehr bei beweglichen Sachen.',
          },
        ],
      },
      {
        id: 'bg7',
        title: 'Notwehr und Notstände im BGB',
        intro: 'Wähle die richtige Antwort.',
        group: 'Notwehr, Notstand und Selbsthilfe',
        type: 'auswahl',
        items: [
          {
            prompt: 'Ein nicht gehetzter Hund greift an, die Wachperson verletzt ihn. Welche Norm?',
            options: [
              'Notwehr, § 227 BGB',
              'Verteidigungsnotstand, § 228 BGB',
              'Angriffsnotstand, § 904 BGB',
              'Besitzkehr, § 859 BGB',
            ],
            correctIndex: 1,
            explanation: 'Tiere werden wie Sachen behandelt, die Gefahr geht vom Tier aus.',
          },
          {
            prompt: 'Ein Mensch hetzt den Hund auf die Wachperson. Welche Norm?',
            options: [
              'Notwehr, § 227 BGB und § 32 StGB',
              'Verteidigungsnotstand, § 228 BGB',
              'Angriffsnotstand, § 904 BGB',
              'Selbsthilfe, § 229 BGB',
            ],
            correctIndex: 0,
            explanation: 'Der Hund ist Werkzeug eines Menschen: menschlicher Angriff.',
          },
          {
            prompt: 'Welches Mittel darf bei Notwehr gewählt werden?',
            options: [
              'Nur das mildeste, auch wenn es unsicher ist',
              'Das sicher wirksame Mittel, die Verteidigung muss geboten sein',
              'Immer das härteste',
              'Nur Worte',
            ],
            correctIndex: 1,
            explanation: 'Bei Notwehr zählt, dass die Abwehr wirkt.',
          },
          {
            prompt: 'Wer bekommt bei § 904 BGB Ersatz?',
            options: [
              'Niemand',
              'Der Eigentümer der unbeteiligten Sache, immer',
              'Nur bei Verschulden',
              'Der Angreifer',
            ],
            correctIndex: 1,
            explanation: '§ 904 Satz 2 BGB.',
          },
          {
            prompt: 'Wann muss bei § 228 BGB Schadenersatz gezahlt werden?',
            options: [
              'Immer',
              'Nie',
              'Wenn der Handelnde die Gefahr verschuldet hat',
              'Nur bei Tieren',
            ],
            correctIndex: 2,
            explanation: '§ 228 Satz 2 BGB.',
          },
          {
            prompt: 'Was unterscheidet § 229 BGB von § 127 StPO?',
            options: [
              'Nichts',
              '§ 229 sichert einen zivilrechtlichen Anspruch, § 127 setzt eine Straftat auf frischer Tat voraus',
              '§ 229 gilt nur für die Polizei',
              '§ 127 gilt nur nachts',
            ],
            correctIndex: 1,
            explanation: 'Bei § 229 BGB muss keine Straftat vorliegen.',
          },
        ],
      },
      {
        id: 'bg8',
        title: 'Verhältnismäßigkeit prüfen',
        intro: 'Bringe die Prüfschritte in die richtige Reihenfolge.',
        group: 'Notwehr, Notstand und Selbsthilfe',
        type: 'reihenfolge',
        items: [
          {
            text: 'Zweck und Anlass des Handelns klären',
            explanation: 'Erst muss klar sein, was erreicht werden soll.',
          },
          {
            text: 'Ist das Mittel geeignet?',
            explanation: 'Es muss den Zweck überhaupt fördern können.',
          },
          {
            text: 'Ist es erforderlich: das mildeste unter den gleich wirksamen Mitteln?',
            explanation: 'Gibt es etwas Schonenderes, das genauso wirkt, muss es gewählt werden.',
          },
          {
            text: 'Ist es angemessen: der Schaden steht nicht außer Verhältnis zum Schutzgut?',
            explanation: 'Zum Schluss die Abwägung.',
          },
        ],
      },
      {
        id: 'bg9',
        title: 'Selbsthilfe und Schnelltest',
        intro: 'Wähle die richtige Antwort.',
        group: 'Notwehr, Notstand und Selbsthilfe',
        type: 'auswahl',
        items: [
          {
            prompt:
              'Ein Gast will die Tankstelle verlassen, ohne 90 Euro zu zahlen. Die Polizei braucht zwanzig Minuten. Welche Norm erlaubt das Festhalten?',
            options: ['§ 229 BGB', '§ 904 BGB', '§ 90 BGB', '§ 855 BGB'],
            correctIndex: 0,
            explanation: 'Eigener Anspruch, Hilfe nicht rechtzeitig, Gefahr der Vereitelung.',
          },
          {
            prompt: 'Welche Voraussetzung gehört nicht zu § 229 BGB?',
            options: [
              'Eigener durchsetzbarer Anspruch',
              'Obrigkeitliche Hilfe ist nicht rechtzeitig zu erlangen',
              'Es muss eine Straftat vorliegen',
              'Gefahr der Vereitelung des Anspruchs',
            ],
            correctIndex: 2,
            explanation: 'Bei § 229 BGB muss keine Straftat vorliegen.',
          },
          {
            prompt: 'Was verlangt § 230 BGB nach einer Festnahme?',
            options: [
              'Die Person unverzüglich dem Amtsgericht vorführen',
              'Sie nach Hause bringen',
              'Sie bestrafen',
              'Gar nichts',
            ],
            correctIndex: 0,
            explanation: '§ 230 Abs. 3 BGB.',
          },
          {
            prompt: 'Welche Bücher des BGB sind für den Wachdienst wichtig?',
            options: ['Familienrecht und Erbrecht', 'Buch 1, 2 und 3', 'Nur Buch 5', 'Keine'],
            correctIndex: 1,
            explanation: 'Allgemeiner Teil, Schuldrecht und Sachenrecht.',
          },
        ],
      },
    ],
  },
  {
    id: 'strafrecht',
    name: 'Strafrecht',
    groups: [
      {
        id: 'st1',
        title: 'Verbrechen oder Vergehen?',
        intro:
          'Entscheidend ist allein die Mindeststrafe des Grundtatbestands (§ 12 StGB): ab einem Jahr Freiheitsstrafe ist es ein Verbrechen.',
        group: 'Begriffe und Aufbau',
        type: 'zuordnung',
        categories: ['Verbrechen', 'Vergehen'],
        items: [
          {
            prompt: 'Raub, § 249 StGB (ab 1 Jahr)',
            correctIndex: 0,
            explanation: 'Mindeststrafe ein Jahr.',
          },
          {
            prompt: 'Diebstahl, § 242 StGB',
            correctIndex: 1,
            explanation: 'Geldstrafe oder Freiheitsstrafe: Vergehen.',
          },
          {
            prompt: 'Körperverletzung, § 223 StGB',
            correctIndex: 1,
            explanation: 'Geldstrafe möglich: Vergehen.',
          },
          {
            prompt: 'Totschlag, § 212 StGB (ab 5 Jahren)',
            correctIndex: 0,
            explanation: 'Mindeststrafe fünf Jahre.',
          },
          {
            prompt: 'Hausfriedensbruch, § 123 StGB',
            correctIndex: 1,
            explanation: 'Geldstrafe möglich: Vergehen.',
          },
          {
            prompt: 'Räuberische Erpressung, § 255 StGB',
            correctIndex: 0,
            explanation: 'Wird wie Raub bestraft, ab einem Jahr.',
          },
          {
            prompt: 'Sachbeschädigung, § 303 StGB',
            correctIndex: 1,
            explanation: 'Vergehen.',
          },
          {
            prompt: 'Besonders schwerer Fall des Diebstahls, § 243 StGB',
            correctIndex: 1,
            explanation: 'Schärfungen zählen nach § 12 Abs. 3 nicht: bleibt Vergehen.',
          },
          {
            prompt: 'Schwerer Raub, § 250 StGB (ab 3 Jahren)',
            correctIndex: 0,
            explanation: 'Verbrechen.',
          },
        ],
      },
      {
        id: 'st2',
        title: 'Deliktsaufbau: Lückentext',
        intro: 'Setze die Wörter ein.',
        group: 'Begriffe und Aufbau',
        type: 'lueckentext',
        textTemplate:
          'Eine Straftat wird in drei Stufen geprüft: Tatbestand, {0} und {1}. Ein Rechtfertigungsgrund wie die Notwehr schließt die {2} aus, die Tat ist dann {3}. Bei einem Entschuldigungsgrund bleibt die Tat {4}, nur der Vorwurf entfällt. Gegen eine solche Tat ist Notwehr {5}.',
        gaps: [
          {
            options: ['Rechtswidrigkeit', 'Verjährung', 'Zuständigkeit', 'Strafantrag'],
            correctIndex: 0,
          },
          {
            options: ['Antragsfrist', 'Zuständigkeit', 'Schuld', 'Beweislast'],
            correctIndex: 2,
          },
          {
            options: ['Rechtswidrigkeit', 'Schuld', 'Strafbarkeit des Versuchs', 'Verjährung'],
            correctIndex: 0,
          },
          {
            options: ['verjährt', 'bestraft', 'erlaubt', 'entschuldigt'],
            correctIndex: 2,
          },
          {
            options: ['rechtswidrig', 'rechtmäßig', 'gerechtfertigt', 'erlaubt'],
            correctIndex: 0,
          },
          {
            options: ['ausgeschlossen', 'strafbar', 'zulässig', 'verboten'],
            correctIndex: 2,
          },
        ],
        explanation:
          'Tatbestand, Rechtswidrigkeit, Schuld. Gerechtfertigt heißt erlaubt, dagegen gibt es keine Notwehr. Entschuldigt heißt: Die Tat bleibt rechtswidrig, Notwehr dagegen ist zulässig.',
      },
      {
        id: 'st3',
        title: 'Vorsatz oder Fahrlässigkeit?',
        intro: 'Ordne jede Einstellung des Täters zu.',
        group: 'Begriffe und Aufbau',
        type: 'zuordnung',
        categories: [
          'Absicht',
          'direkter Vorsatz',
          'bedingter Vorsatz',
          'bewusste Fahrlässigkeit',
          'unbewusste Fahrlässigkeit',
        ],
        items: [
          {
            prompt: 'Es kommt ihm gerade darauf an, dass der Schaden eintritt.',
            correctIndex: 0,
            explanation: '„Ich will es.“',
          },
          {
            prompt: 'Er weiß sicher, dass die Folge eintritt, auch wenn er sie nicht will.',
            correctIndex: 1,
            explanation: '„Ich weiß, dass es passiert.“',
          },
          {
            prompt: 'Er hält den Erfolg für möglich und nimmt ihn billigend in Kauf.',
            correctIndex: 2,
            explanation: '„Na wenn schon.“',
          },
          {
            prompt: 'Er hält den Erfolg für möglich, vertraut aber darauf, dass es gutgeht.',
            correctIndex: 3,
            explanation: 'Das ist die bewusste Fahrlässigkeit.',
          },
          {
            prompt: 'Er denkt gar nicht an die Folge, hätte sie aber erkennen können.',
            correctIndex: 4,
            explanation: 'Unbewusste Fahrlässigkeit.',
          },
          {
            prompt:
              'Er schießt in eine Menge und denkt: „Wenn jemand getroffen wird, dann eben so.“',
            correctIndex: 2,
            explanation: 'Billigend in Kauf genommen: bedingter Vorsatz.',
          },
        ],
      },
      {
        id: 'st4',
        title: 'Täter, Anstifter, Gehilfe',
        intro: 'Welche Rolle hat die Person?',
        group: 'Beteiligung und Verfolgung',
        type: 'zuordnung',
        categories: ['unmittelbarer Täter', 'Mittäter', 'Anstifter', 'Gehilfe'],
        items: [
          {
            prompt: 'Er schlägt selbst die Scheibe ein.',
            correctIndex: 0,
            explanation: 'Er begeht die Tat selbst.',
          },
          {
            prompt: 'Er sagt: „Brich dort ein.“',
            correctIndex: 2,
            explanation:
              'Er bestimmt einen anderen zur Tat: Anstiftung, gleiche Strafe wie der Täter.',
          },
          {
            prompt: 'Er reicht das Werkzeug an, mit dem der andere einbricht.',
            correctIndex: 3,
            explanation: 'Hilfe zur Tat: Beihilfe, gemildert nach § 49.',
          },
          {
            prompt: 'Zwei planen gemeinsam einen Raub und führen ihn zusammen aus.',
            correctIndex: 1,
            explanation: 'Gemeinsamer Tatplan: Mittäter.',
          },
          {
            prompt: 'Er steht Schmiere, während der andere einbricht.',
            correctIndex: 3,
            explanation: 'Das ist Beihilfe.',
          },
          {
            prompt: 'Er bringt einen anderen mit Überredung dazu, eine Tat zu begehen.',
            correctIndex: 2,
            explanation: 'Das ist Anstiftung.',
          },
        ],
      },
      {
        id: 'st5',
        title: 'Offizialdelikt oder Antragsdelikt?',
        intro: 'Beim Antragsdelikt ist ein Strafantrag nötig (Frist drei Monate ab Kenntnis).',
        group: 'Beteiligung und Verfolgung',
        type: 'zuordnung',
        categories: ['Offizialdelikt: von Amts wegen', 'Antragsdelikt: nur auf Antrag'],
        items: [
          {
            prompt: 'Diebstahl, § 242 StGB',
            correctIndex: 0,
            explanation: 'Die Staatsanwaltschaft verfolgt von Amts wegen.',
          },
          {
            prompt: 'Raub, § 249 StGB',
            correctIndex: 0,
            explanation: 'Offizialdelikt.',
          },
          {
            prompt: 'Hausfriedensbruch, § 123 StGB',
            correctIndex: 1,
            explanation: 'Antragsdelikt.',
          },
          {
            prompt: 'Beleidigung, § 185 StGB',
            correctIndex: 1,
            explanation: 'Antragsdelikt.',
          },
          {
            prompt: 'Einfache Körperverletzung, § 223 StGB',
            correctIndex: 1,
            explanation:
              'Relatives Antragsdelikt: ohne Antrag nur bei besonderem öffentlichem Interesse.',
          },
          {
            prompt: 'Sachbeschädigung, § 303 StGB',
            correctIndex: 1,
            explanation: 'Antragsdelikt (relativ).',
          },
          {
            prompt: 'Totschlag, § 212 StGB',
            correctIndex: 0,
            explanation: 'Offizialdelikt.',
          },
        ],
      },
      {
        id: 'st6',
        title: 'Welche Straftat liegt vor?',
        intro: 'Wähle den passenden Tatbestand.',
        group: 'Tatbestände und Verfahren',
        type: 'auswahl',
        items: [
          {
            prompt: 'G steckt im Laden heimlich ein Parfüm ein und geht ohne zu zahlen.',
            options: [
              'Diebstahl, § 242 StGB',
              'Raub, § 249 StGB',
              'Betrug, § 263 StGB',
              'Hehlerei, § 259 StGB',
            ],
            correctIndex: 0,
            explanation: 'Wegnahme einer fremden beweglichen Sache in Zueignungsabsicht.',
          },
          {
            prompt: 'G schlägt K mit der Faust ins Gesicht.',
            options: [
              'Nötigung, § 240 StGB',
              'Körperverletzung, § 223 StGB',
              'Bedrohung, § 241 StGB',
              'Beleidigung, § 185 StGB',
            ],
            correctIndex: 1,
            explanation: 'Körperliche Misshandlung.',
          },
          {
            prompt: 'G ruft K an: „Ich zünde dein Haus an!“',
            options: [
              'Nötigung, § 240 StGB',
              'Beleidigung, § 185 StGB',
              'Bedrohung, § 241 StGB',
              'Erpressung, § 253 StGB',
            ],
            correctIndex: 2,
            explanation: 'Bedrohung mit einem Verbrechen.',
          },
          {
            prompt: 'G sperrt einen Gast mehrere Stunden in einem Raum ein.',
            options: [
              'Freiheitsberaubung, § 239 StGB',
              'Nötigung, § 240 StGB',
              'Hausfriedensbruch, § 123 StGB',
              'Körperverletzung, § 223 StGB',
            ],
            correctIndex: 0,
            explanation: 'Entzug der Bewegungsfreiheit.',
          },
          {
            prompt: 'G gibt sich als Polizist aus und kontrolliert Passanten.',
            options: [
              'Amtsanmaßung, § 132 StGB',
              'Betrug, § 263 StGB',
              'Urkundenfälschung, § 267 StGB',
              'Nötigung, § 240 StGB',
            ],
            correctIndex: 0,
            explanation: 'Wer unbefugt eine Diensthandlung vornimmt.',
          },
          {
            prompt:
              'G behauptet gegenüber der Polizei wider besseres Wissen, K habe ihn bestohlen.',
            options: [
              'Beleidigung, § 185 StGB',
              'Falsche Verdächtigung, § 164 StGB',
              'Diebstahl, § 242 StGB',
              'Nötigung, § 240 StGB',
            ],
            correctIndex: 1,
            explanation: 'Wissentlich falsche Verdächtigung.',
          },
          {
            prompt: 'G betritt trotz Hausverbot das Betriebsgelände.',
            options: [
              'Diebstahl, § 242 StGB',
              'Sachbeschädigung, § 303 StGB',
              'Hausfriedensbruch, § 123 StGB',
              'Nötigung, § 240 StGB',
            ],
            correctIndex: 2,
            explanation: 'Widerrechtliches Eindringen in befriedetes Besitztum.',
          },
        ],
      },
      {
        id: 'st7',
        title: 'Verfahren und Verfolgbarkeit',
        intro: 'Wähle die richtige Antwort.',
        group: 'Tatbestände und Verfahren',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wer leitet das Ermittlungsverfahren?',
            options: [
              'Der Sicherheitsdienst',
              'Die Staatsanwaltschaft',
              'Der Geschädigte',
              'Die IHK',
            ],
            correctIndex: 1,
            explanation: 'Die Staatsanwaltschaft verfolgt Straftaten.',
          },
          {
            prompt: 'Welche Frist gilt für den Strafantrag?',
            options: [
              'Eine Woche',
              'Drei Monate ab Kenntnis von Tat und Täter',
              'Ein Jahr',
              'Zehn Jahre',
            ],
            correctIndex: 1,
            explanation: '§ 77b StGB.',
          },
          {
            prompt: 'Der Geschädigte sagt bei einem Diebstahl: „Lassen Sie es gut sein.“ Was gilt?',
            options: [
              'Das Verfahren endet',
              'Die Staatsanwaltschaft muss trotzdem ermitteln',
              'Die Wachperson wird bestraft',
              'Der Täter wird freigesprochen',
            ],
            correctIndex: 1,
            explanation: 'Offizialdelikt: Die Anzeige kann nicht zurückgenommen werden.',
          },
          {
            prompt:
              'Ein 13-Jähriger schlägt eine Scheibe ein. Darf die Wachperson ihn nach § 127 StPO festnehmen?',
            options: [
              'Ja, wie jeden Täter',
              'Nein, Kinder unter 14 sind schuldunfähig, es liegt keine verfolgbare Straftat vor',
              'Ja, aber nur nachts',
              'Ja, mit Erlaubnis der Eltern',
            ],
            correctIndex: 1,
            explanation: '§ 19 StGB. Abwehr nach § 859 BGB bleibt möglich.',
          },
          {
            prompt: 'Wer eine Wachperson tätlich angreift: Welche Straftat?',
            options: [
              'Widerstand gegen Vollstreckungsbeamte, § 113 StGB',
              'Körperverletzung, § 223 StGB',
              'Keine',
              'Hochverrat',
            ],
            correctIndex: 1,
            explanation:
              '§§ 113 bis 115 StGB schützen Amtsträger und Rettungskräfte, nicht private Wachpersonen.',
          },
        ],
      },
      {
        id: 'st8',
        title: 'Schnelltest Strafrecht',
        intro: 'Wähle jeweils die richtige Antwort.',
        group: 'Tatbestände und Verfahren',
        type: 'auswahl',
        items: [
          {
            prompt: 'Was ist keine Straftat, sondern eine Ordnungswidrigkeit?',
            options: ['Diebstahl', 'Falschparken', 'Hausfriedensbruch', 'Körperverletzung'],
            correctIndex: 1,
            explanation:
              'Ordnungswidrigkeiten sind leichteres Unrecht, ohne Eintrag ins Zentralregister.',
          },
          {
            prompt: 'Wann ist der Versuch strafbar?',
            options: [
              'Nie',
              'Beim Verbrechen immer, beim Vergehen nur wenn das Gesetz es bestimmt',
              'Nur bei Mord',
              'Immer',
            ],
            correctIndex: 1,
            explanation: '§ 23 Abs. 1 StGB.',
          },
          {
            prompt: 'Was verlangt § 323c StGB (unterlassene Hilfeleistung)?',
            options: [
              'Dass jeder bei Unglücksfällen zumutbare Hilfe leistet',
              'Dass nur Ärzte helfen',
              'Dass niemand eingreift',
              'Dass man sofort einen Täter festnimmt',
            ],
            correctIndex: 0,
            explanation: 'Die Pflicht trifft jedermann, gefordert ist nur zumutbare Hilfe.',
          },
          {
            prompt:
              'Eine Wachperson sieht per Kamera, wie jemand Feuer legt, und tut nichts. Wieso kann sie strafbar sein?',
            options: [
              'Gar nicht',
              'Wegen ihrer Garantenstellung für das bewachte Objekt',
              'Weil sie Polizistin ist',
              'Nur wegen Hausfriedensbruchs',
            ],
            correctIndex: 1,
            explanation: 'Wer den Schutz vertraglich übernommen hat, ist Garant.',
          },
          {
            prompt: 'Nullum crimen sine lege bedeutet:',
            options: [
              'Keine Strafe ohne Gesetz',
              'Jeder Verdacht genügt',
              'Gewohnheitsrecht reicht aus',
              'Rückwirkende Strafen sind erlaubt',
            ],
            correctIndex: 0,
            explanation: '§ 1 StGB, Art. 103 Abs. 2 GG.',
          },
        ],
      },
    ],
  },
  {
    id: 'oeffentliche-sicherheit-ordnung',
    name: 'Öffentliche Sicherheit und Ordnung',
    groups: [
      {
        id: 'ro1',
        title: 'Welches Recht gilt?',
        intro: 'Bund oder Land? Art. 31 GG: Bundesrecht bricht Landesrecht.',
        group: 'Rechtsordnung und Rechtsnorm',
        type: 'zuordnung',
        categories: ['Bundesrecht', 'Landesrecht'],
        items: [
          {
            prompt: 'StGB',
            correctIndex: 0,
            explanation: 'Strafrecht regelt der Bund.',
          },
          {
            prompt: 'Polizeigesetz eines Bundeslandes',
            correctIndex: 1,
            explanation: 'Gefahrenabwehr ist Ländersache.',
          },
          {
            prompt: 'StPO mit § 127',
            correctIndex: 0,
            explanation: 'Bundesweit gleich.',
          },
          {
            prompt: 'BGB',
            correctIndex: 0,
            explanation: 'Zivilrecht ist Bundesrecht.',
          },
          {
            prompt: 'GewO mit § 34a',
            correctIndex: 0,
            explanation: 'Gewerberecht ist Bundesrecht.',
          },
          {
            prompt: 'Befugnis zum Platzverweis auf drei Tage',
            correctIndex: 1,
            explanation: 'Steht im jeweiligen Landespolizeigesetz.',
          },
        ],
      },
      {
        id: 'ro2',
        title: 'Die Normenpyramide',
        intro: 'Bringe die Rechtsquellen vom höchsten zum niedrigsten Rang.',
        group: 'Rechtsordnung und Rechtsnorm',
        type: 'reihenfolge',
        items: [
          {
            text: 'Grundgesetz',
            explanation: 'Die Verfassung steht über allem.',
          },
          {
            text: 'Bundesgesetze (StGB, BGB, GewO)',
            explanation: 'Bundesrecht.',
          },
          {
            text: 'Landesgesetze (Polizeigesetze)',
            explanation: 'Landesrecht.',
          },
          {
            text: 'Rechtsverordnungen (zum Beispiel BewachV)',
            explanation: 'Von der Verwaltung aufgrund eines Gesetzes erlassen.',
          },
          {
            text: 'Satzungen der Gemeinden',
            explanation: 'Zum Beispiel Parkgebühren.',
          },
        ],
      },
      {
        id: 'ro3',
        title: 'Öffentliches Recht oder Privatrecht?',
        intro: 'Öffentliches Recht: Über- und Unterordnung. Privatrecht: Gleichordnung.',
        group: 'Rechtsordnung und Rechtsnorm',
        type: 'zuordnung',
        categories: ['Öffentliches Recht', 'Privatrecht'],
        items: [
          {
            prompt: 'Die Polizei erteilt einen Platzverweis.',
            correctIndex: 0,
            explanation: 'Hoheitlich, einseitig.',
          },
          {
            prompt: 'Der Bewachungsvertrag zwischen Auftraggeber und Unternehmen',
            correctIndex: 1,
            explanation: 'Vertrag unter Gleichen.',
          },
          {
            prompt: 'Strafverfahrensrecht',
            correctIndex: 0,
            explanation: 'Öffentliches Recht.',
          },
          {
            prompt: 'Ein Kaufvertrag im Supermarkt',
            correctIndex: 1,
            explanation: 'Privatrecht.',
          },
          {
            prompt: 'Polizei- und Ordnungsrecht',
            correctIndex: 0,
            explanation: 'Öffentliches Recht.',
          },
          {
            prompt: 'Mietvertrag über eine Wohnung',
            correctIndex: 1,
            explanation: 'Privatrecht.',
          },
          {
            prompt: 'Das Hausrecht des Eigentümers',
            correctIndex: 1,
            explanation: 'Privates Recht des Berechtigten, keine hoheitliche Befugnis.',
          },
        ],
      },
      {
        id: 'ro4',
        title: 'Aufbau einer Norm: Lückentext',
        intro: 'Setze die Wörter ein.',
        group: 'Rechtsordnung und Rechtsnorm',
        type: 'lueckentext',
        textTemplate:
          'Eine Rechtsnorm besteht aus {0} und Rechtsfolge. Der {1} ist das „Wenn“, die {2} das „Dann“. Fehlt auch nur ein {3}, tritt die Rechtsfolge nicht ein. Bei § 242 StGB ist die Freiheitsstrafe bis zu fünf Jahren oder Geldstrafe die {4}.',
        gaps: [
          {
            options: ['Tatbestand', 'Tatort', 'Vorsatz', 'Antrag'],
            correctIndex: 0,
          },
          {
            options: ['Tatort', 'Zeuge', 'Tatbestand', 'Antrag'],
            correctIndex: 2,
          },
          {
            options: ['Rechtsfolge', 'Rechtsquelle', 'Verjährung', 'Zuständigkeit'],
            correctIndex: 0,
          },
          {
            options: ['Datum', 'Zeuge', 'Tatbestandsmerkmal', 'Beweis'],
            correctIndex: 2,
          },
          {
            options: ['Rechtsfolge', 'Rechtsquelle', 'Verjährung', 'Zuständigkeit'],
            correctIndex: 0,
          },
        ],
        explanation:
          'Tatbestand = Wenn, Rechtsfolge = Dann. Alle Merkmale des Tatbestands müssen erfüllt sein.',
      },
      {
        id: 'ro5',
        title: 'Welches Grundrecht?',
        intro: 'Ordne die Situation dem Grundrecht zu.',
        group: 'Grundrechte',
        type: 'zuordnung',
        categories: [
          'Art. 1 GG: Menschenwürde',
          'Art. 3 GG: Gleichheit',
          'Art. 5 GG: Meinungsfreiheit',
          'Art. 10 GG: Brief- und Fernmeldegeheimnis',
          'Art. 13 GG: Wohnung',
          'Art. 14 GG: Eigentum',
        ],
        items: [
          {
            prompt: 'Ein ertappter Dieb wird vor den Kunden laut beschimpft und vorgeführt.',
            correctIndex: 0,
            explanation: 'Menschenwürde gilt auch für Täter.',
          },
          {
            prompt: 'Nur Gäste einer bestimmten Herkunft werden kontrolliert.',
            correctIndex: 1,
            explanation: 'Verstoß gegen Gleichbehandlung, auch AGG.',
          },
          {
            prompt: 'Ein Gast sagt: „Der Einlass hier ist eine Zumutung.“',
            correctIndex: 2,
            explanation: 'Zulässige Meinungsäußerung.',
          },
          {
            prompt: 'Ein gefundener, verschlossener Brief wird geöffnet.',
            correctIndex: 3,
            explanation: 'Briefgeheimnis, auch § 202 StGB.',
          },
          {
            prompt: 'Der Sicherheitsdienst schließt eigenmächtig eine Mietwohnung auf.',
            correctIndex: 4,
            explanation: 'Unverletzlichkeit der Wohnung, § 123 StGB droht.',
          },
          {
            prompt: 'Das Hausrecht und die Besitzschutzrechte haben hier ihre Wurzel.',
            correctIndex: 5,
            explanation: 'Eigentum, Art. 14 GG.',
          },
        ],
      },
      {
        id: 'ro6',
        title: 'Grundrechte und Schranken',
        intro: 'Wähle die richtige Antwort.',
        group: 'Grundrechte',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wen binden die Grundrechte unmittelbar?',
            options: [
              'Nur Private',
              'Gesetzgebung, vollziehende Gewalt und Rechtsprechung',
              'Nur die Polizei',
              'Niemanden',
            ],
            correctIndex: 1,
            explanation: 'Art. 1 Abs. 3 GG. Zwischen Privaten wirken sie mittelbar.',
          },
          {
            prompt:
              'Darf ein Sicherheitsmitarbeiter eine Tasche gegen den Willen des Besuchers durchsuchen?',
            options: [
              'Ja, kraft Hausrecht',
              'Nein, nur freiwillige Kontrolle, sonst Zutritt verweigern',
              'Ja, wenn er einen Verdacht hat',
              'Ja, nachts',
            ],
            correctIndex: 1,
            explanation:
              'Eine Durchsuchung greift in Art. 2 und 13 GG ein, Privaten ist sie verboten.',
          },
          {
            prompt: 'Welche Regel verlangt, dass ein Eingriff in Grundrechte verhältnismäßig ist?',
            options: [
              'Geeignet, erforderlich, angemessen',
              'Schnell, billig, sicher',
              'Nur schriftlich',
              'Nur nachts',
            ],
            correctIndex: 0,
            explanation: 'Das ist die Verhältnismäßigkeitsprüfung.',
          },
          {
            prompt: 'Was schützt Art. 19 Abs. 4 GG?',
            options: [
              'Die Rechtsweggarantie',
              'Das Hausrecht',
              'Die Berufsfreiheit',
              'Die Gewaltenteilung',
            ],
            correctIndex: 0,
            explanation:
              'Wer durch die öffentliche Gewalt verletzt wird, kann die Gerichte anrufen.',
          },
          {
            prompt: 'Warum darf die Berufsausübung im Bewachungsgewerbe eingeschränkt werden?',
            options: [
              'Gar nicht',
              'Durch Gesetz, wie § 34a GewO, zum Schutz der Allgemeinheit',
              'Durch den Auftraggeber',
              'Durch die Polizei im Einzelfall',
            ],
            correctIndex: 1,
            explanation: 'Art. 12 GG erlaubt Regelung durch Gesetz.',
          },
          {
            prompt:
              'Wer entscheidet über Zulässigkeit und Dauer einer Freiheitsentziehung (Art. 104 GG)?',
            options: [
              'Der Sicherheitsdienst',
              'Der Richter',
              'Der Auftraggeber',
              'Der Bürgermeister',
            ],
            correctIndex: 1,
            explanation: 'Art. 104 Abs. 2 GG.',
          },
        ],
      },
      {
        id: 'ro7',
        title: 'Die Staatsprinzipien',
        intro: 'Welcher Gedanke gehört zu welchem Prinzip?',
        group: 'Staatsaufbau und Gewaltenteilung',
        type: 'zuordnung',
        categories: ['Demokratie', 'Rechtsstaat', 'Bundesstaat (Föderalismus)', 'Republik'],
        items: [
          {
            prompt: 'Alle Staatsgewalt geht vom Volke aus.',
            correctIndex: 0,
            explanation: 'Art. 20 Abs. 2 GG.',
          },
          {
            prompt: 'Verwaltung und Polizei sind an Recht und Gesetz gebunden.',
            correctIndex: 1,
            explanation: 'Gesetzmäßigkeit der Verwaltung.',
          },
          {
            prompt: 'Bund und 16 Länder teilen sich die Staatsgewalt.',
            correctIndex: 2,
            explanation: 'Föderalismus.',
          },
          {
            prompt: 'Der Bundespräsident wird gewählt, nicht geerbt.',
            correctIndex: 3,
            explanation: 'Republik, keine Monarchie.',
          },
          {
            prompt: 'Das Festhalten darf nur bis zum Eintreffen der Polizei dauern.',
            correctIndex: 1,
            explanation: 'Verhältnismäßigkeit als Teil des Rechtsstaats.',
          },
          {
            prompt: 'Darum unterscheiden sich Polizeigesetze von Land zu Land.',
            correctIndex: 2,
            explanation: 'Die Polizei ist Ländersache.',
          },
        ],
      },
      {
        id: 'ro8',
        title: 'Gewaltenteilung',
        intro: 'Welche Gewalt ist das?',
        group: 'Staatsaufbau und Gewaltenteilung',
        type: 'zuordnung',
        categories: ['Legislative', 'Exekutive', 'Judikative'],
        items: [
          {
            prompt: 'Bundestag',
            correctIndex: 0,
            explanation: 'Macht Gesetze.',
          },
          {
            prompt: 'Ordnungsamt der Stadt',
            correctIndex: 1,
            explanation: 'Führt Gesetze aus.',
          },
          {
            prompt: 'Amtsgericht',
            correctIndex: 2,
            explanation: 'Spricht Recht.',
          },
          {
            prompt: 'Landtag',
            correctIndex: 0,
            explanation: 'Gesetzgebung der Länder.',
          },
          {
            prompt: 'Polizei',
            correctIndex: 1,
            explanation: 'Exekutive.',
          },
          {
            prompt: 'Bundesverfassungsgericht',
            correctIndex: 2,
            explanation: 'Judikative.',
          },
          {
            prompt: 'Bundesrat',
            correctIndex: 0,
            explanation: 'Wirkt an der Gesetzgebung mit.',
          },
        ],
      },
      {
        id: 'ro9',
        title: 'Staatsaufbau: Schnelltest',
        intro: 'Wähle die richtige Antwort.',
        group: 'Staatsaufbau und Gewaltenteilung',
        type: 'auswahl',
        items: [
          {
            prompt: 'Gehört ein privater Sicherheitsdienst zur Exekutive?',
            options: [
              'Ja',
              'Nein, er ist ein privates Unternehmen',
              'Nur im Dienst',
              'Nur bei Veranstaltungen',
            ],
            correctIndex: 1,
            explanation: 'Er hat keine hoheitlichen Befugnisse.',
          },
          {
            prompt: 'Was verbietet die Ewigkeitsklausel (Art. 79 Abs. 3 GG)?',
            options: [
              'Jede Änderung des Grundgesetzes',
              'Änderungen, die die Grundsätze der Art. 1 und 20 GG berühren',
              'Neue Gesetze',
              'Wahlen',
            ],
            correctIndex: 1,
            explanation: 'Menschenwürde, Demokratie, Rechtsstaat und Bundesstaat sind geschützt.',
          },
          {
            prompt: 'Wer sich gegen eine Maßnahme der Polizei wehren will, soll was tun?',
            options: [
              'Gegenwehr leisten',
              'Den Rechtsweg gehen',
              'Sie ignorieren',
              'Das Widerstandsrecht berufen',
            ],
            correctIndex: 1,
            explanation:
              'Das Widerstandsrecht ist das letzte Mittel gegen die Beseitigung der Grundordnung.',
          },
          {
            prompt: 'Wie sind Wahlen nach Art. 38 GG?',
            options: [
              'Allgemein, unmittelbar, frei, gleich und geheim',
              'Nur offen',
              'Nur für Beamte',
              'Mittelbar',
            ],
            correctIndex: 0,
            explanation: 'Die fünf Wahlrechtsgrundsätze.',
          },
          {
            prompt: 'Wann muss eine festgenommene Person dem Richter vorgeführt werden?',
            options: [
              'Spätestens am Tag nach der Festnahme',
              'Nach einer Woche',
              'Nie',
              'Nach Monaten',
            ],
            correctIndex: 0,
            explanation: 'Art. 104 Abs. 2 GG.',
          },
        ],
      },
      {
        id: 'ro10',
        title: 'Rechtsgut und Strafvorschrift',
        intro: 'Welche Norm schützt welches Rechtsgut?',
        group: 'Rechtsgüter und ihr Schutz',
        type: 'zuordnung',
        categories: [
          'Leben',
          'Körper und Gesundheit',
          'Freiheit',
          'Eigentum und Vermögen',
          'Ehre',
          'Hausrecht',
        ],
        items: [
          {
            prompt: '§ 212 StGB',
            correctIndex: 0,
            explanation: 'Totschlag.',
          },
          {
            prompt: '§ 223 StGB',
            correctIndex: 1,
            explanation: 'Körperverletzung.',
          },
          {
            prompt: '§ 239 StGB',
            correctIndex: 2,
            explanation: 'Freiheitsberaubung.',
          },
          {
            prompt: '§ 242 StGB',
            correctIndex: 3,
            explanation: 'Diebstahl.',
          },
          {
            prompt: '§ 185 StGB',
            correctIndex: 4,
            explanation: 'Beleidigung.',
          },
          {
            prompt: '§ 123 StGB',
            correctIndex: 5,
            explanation: 'Hausfriedensbruch.',
          },
          {
            prompt: '§ 303 StGB',
            correctIndex: 3,
            explanation: 'Sachbeschädigung.',
          },
          {
            prompt: '§ 240 StGB',
            correctIndex: 2,
            explanation: 'Nötigung schützt die Willensfreiheit.',
          },
        ],
      },
      {
        id: 'ro11',
        title: 'Die drei Schutzebenen',
        intro: 'Bringe die Ebenen des Rechtsgüterschutzes in zeitliche Reihenfolge.',
        group: 'Rechtsgüter und ihr Schutz',
        type: 'reihenfolge',
        items: [
          {
            text: 'Vorbeugen: Hausrecht, Zutrittskontrolle, Streife',
            explanation: 'Vor der Gefahr.',
          },
          {
            text: 'Im Moment der Gefahr: Notwehr, Notstand, § 127 StPO',
            explanation: 'Jedermannsrechte.',
          },
          {
            text: 'Nach der Verletzung: Strafanzeige, Schadensersatz, Hausverbot',
            explanation: 'Straf- und Zivilrecht.',
          },
        ],
      },
      {
        id: 'ro12',
        title: 'Rechtsgüter im Alltag',
        intro: 'Wähle die richtige Antwort.',
        group: 'Rechtsgüter und ihr Schutz',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wo endet das Hausrecht?',
            options: [
              'Nie',
              'An der Grenze des befriedeten Besitztums, auf öffentlichem Grund ist die Polizei zuständig',
              'Am Hauseingang',
              'Erst in der Stadtmitte',
            ],
            correctIndex: 1,
            explanation:
              'Befriedet ist, was durch Zaun, Mauer oder Schranke erkennbar gesichert ist.',
          },
          {
            prompt: 'Ein Handy wird im Einkaufszentrum gefunden. Was ist richtig?',
            options: [
              'Behalten',
              'Aufnehmen, ins Fundbuch eintragen, beim Betreiber abgeben',
              'Benutzen',
              'Wegwerfen',
            ],
            correctIndex: 1,
            explanation: '§ 978 BGB. Einstecken wäre Unterschlagung, § 246 StGB.',
          },
          {
            prompt: 'Was unterscheidet Beleidigung von übler Nachrede?',
            options: [
              'Nichts',
              'Beleidigung ist die eigene Herabsetzung, üble Nachrede behauptet Tatsachen gegenüber Dritten',
              'Beleidigung ist nur schriftlich',
              'Üble Nachrede ist erlaubt',
            ],
            correctIndex: 1,
            explanation: '§ 185 und § 186 StGB.',
          },
          {
            prompt: 'Wie lange gilt die Frist für den Strafantrag bei Beleidigung?',
            options: ['Eine Woche', 'Drei Monate', 'Ein Jahr', 'Zehn Jahre'],
            correctIndex: 1,
            explanation: '§ 194 StGB, Antragsdelikt.',
          },
          {
            prompt: 'Wer ist Eigentümer, wer Besitzer, wenn ein Mieter in der Wohnung lebt?',
            options: [
              'Mieter Eigentümer, Vermieter Besitzer',
              'Vermieter Eigentümer, Mieter Besitzer',
              'Beide Eigentümer',
              'Beide Besitzer',
            ],
            correctIndex: 1,
            explanation: 'Eigentum ist rechtliche Herrschaft, Besitz tatsächliche Gewalt.',
          },
        ],
      },
      {
        id: 'ro13',
        title: 'Notwehr oder Notstand?',
        intro: 'Gefahr geht von einem Angreifer aus oder von einer Lage?',
        group: 'Notwehr, Notstand und Selbsthilfe',
        type: 'zuordnung',
        categories: [
          'Notwehr (§ 32 StGB)',
          'Rechtfertigender Notstand (§ 34 StGB)',
          'keines von beiden',
        ],
        items: [
          {
            prompt: 'Ein Gast schlägt zu, die Wachperson wehrt den Schlag ab.',
            correctIndex: 0,
            explanation: 'Gegenwärtiger rechtswidriger Angriff.',
          },
          {
            prompt:
              'Ein Kind ist im überhitzten Auto eingeschlossen, die Scheibe wird eingeschlagen.',
            correctIndex: 1,
            explanation: 'Gefahr aus der Lage, Leben überwiegt Eigentum wesentlich.',
          },
          {
            prompt: 'Der Angreifer liegt am Boden, die Wachperson tritt nach.',
            correctIndex: 2,
            explanation: 'Angriff beendet, nicht mehr gedeckt.',
          },
          {
            prompt: 'Ein Wohnungsbrand zwingt zum Aufbrechen einer fremden Tür.',
            correctIndex: 1,
            explanation: 'Gefahr aus der Lage.',
          },
          {
            prompt: 'Jemand will einem Besucher mit einer Flasche auf den Kopf schlagen.',
            correctIndex: 0,
            explanation: 'Nothilfe: Verteidigung eines anderen.',
          },
          {
            prompt: 'Der Gast hat gestern gedroht, heute ist er friedlich.',
            correctIndex: 2,
            explanation: 'Kein gegenwärtiger Angriff.',
          },
        ],
      },
      {
        id: 'ro14',
        title: 'Notwehr prüfen',
        intro: 'Bringe die Prüfschritte in die richtige Reihenfolge.',
        group: 'Notwehr, Notstand und Selbsthilfe',
        type: 'reihenfolge',
        items: [
          {
            text: 'Liegt ein Angriff durch einen Menschen vor?',
            explanation: 'Ohne Angriff keine Notwehr.',
          },
          {
            text: 'Ist der Angriff gegenwärtig?',
            explanation: 'Unmittelbar bevorstehend, laufend oder andauernd.',
          },
          {
            text: 'Ist der Angriff rechtswidrig?',
            explanation: 'Gegen rechtmäßiges Handeln gibt es keine Notwehr.',
          },
          {
            text: 'Ist die Verteidigung erforderlich?',
            explanation: 'Das mildeste, gleich wirksame Mittel.',
          },
          {
            text: 'Ist sie geboten, kein krasses Missverhältnis?',
            explanation: 'Zum Schluss die Abwägung.',
          },
        ],
      },
      {
        id: 'ro15',
        title: 'Selbsthilfe und Rechtsfolgen',
        intro: 'Wähle die richtige Antwort.',
        group: 'Notwehr, Notstand und Selbsthilfe',
        type: 'auswahl',
        items: [
          {
            prompt: 'Was bestimmt § 227 BGB?',
            options: [
              'Eine durch Notwehr gebotene Handlung ist nicht widerrechtlich, es gibt keine Ersatzpflicht',
              'Der Täter muss Schadensersatz zahlen',
              'Nur die Polizei darf Notwehr üben',
              'Notwehr ist verboten',
            ],
            correctIndex: 0,
            explanation:
              'Dieselbe Lage wie § 32 StGB, nur die Rechtsfolge betrifft den Schadensersatz.',
          },
          {
            prompt: 'Was unterscheidet § 34 StGB von § 35 StGB?',
            options: [
              'Nichts',
              '§ 34 rechtfertigt, § 35 entschuldigt nur',
              '§ 34 entschuldigt, § 35 rechtfertigt',
              'Beide gelten nur für Beamte',
            ],
            correctIndex: 1,
            explanation: 'Bei § 35 bleibt die Tat rechtswidrig, Notwehr dagegen ist zulässig.',
          },
          {
            prompt: 'Ein Gast will ohne zu zahlen gehen. Was darf der Kellner nach § 229 BGB?',
            options: [
              'Ihn kurz festhalten, bis die Personalien gesichert sind',
              'Ihn schlagen',
              'Ihm Geld abnehmen',
              'Ihn einsperren',
            ],
            correctIndex: 0,
            explanation: 'Selbsthilfe sichert den Anspruch, sie bestraft nicht.',
          },
          {
            prompt:
              'Ein Mitarbeiter hält einen Dieb 45 Minuten fest und ruft die Polizei absichtlich spät. Was liegt vor?',
            options: [
              'Zulässiges Festhalten',
              'Freiheitsberaubung, § 239 StGB, und Verstoß gegen Art. 104 GG',
              'Notwehr',
              'Selbsthilfe',
            ],
            correctIndex: 1,
            explanation:
              'Festhalten nur bis zum Eintreffen der Polizei, die unverzüglich zu rufen ist.',
          },
          {
            prompt: 'Woher stammen die Rechte des Sicherheitsmitarbeiters?',
            options: [
              'Hoheitliche Gewalt',
              'Jedermannsrechte und vertraglich übertragenes Hausrecht',
              'Aus dem Waffenschein',
              'Vom Gewerbeamt',
            ],
            correctIndex: 1,
            explanation: 'Er hat keine hoheitlichen Befugnisse.',
          },
        ],
      },
    ],
  },
  {
    id: 'ausnahmerechte',
    name: 'Ausnahmerechte: Voraussetzungen',
    groups: [
      {
        id: 'nw1',
        title: 'Notwehr: Lückentext',
        intro: 'Wähle in jeder Lücke das passende Wort aus.',
        group: 'Notwehr und Nothilfe',
        type: 'lueckentext',
        textTemplate:
          'Notwehr ist die Verteidigung, die erforderlich ist, um einen {0} Angriff von sich oder einem anderen abzuwenden. Der Angriff muss {1} sein: Er hat begonnen, steht unmittelbar bevor oder dauert noch an. Als Verteidigung gilt das {2} Mittel. Verteidigt man einen anderen, nennt man das {3}. Wer in Notwehr handelt, dessen Tat ist {4}.',
        gaps: [
          {
            options: ['rechtswidrigen', 'rechtmäßigen', 'schuldhaften', 'bewaffneten'],
            correctIndex: 0,
          },
          {
            options: ['gegenwärtig', 'bereits beendet', 'erst geplant', 'nur angedroht'],
            correctIndex: 0,
          },
          {
            options: [
              'mildeste gleich wirksame',
              'härteste verfügbare',
              'dem Angriff stets gleichwertige',
              'vom Angreifer gewählte',
            ],
            correctIndex: 0,
          },
          {
            options: ['Nothilfe', 'Selbsthilfe', 'Besitzkehr', 'Notwehrexzess'],
            correctIndex: 0,
          },
          {
            options: ['gerechtfertigt', 'nur entschuldigt', 'verjährt', 'trotzdem rechtswidrig'],
            correctIndex: 0,
          },
        ],
        explanation:
          '§ 32 StGB: gegenwärtiger rechtswidriger Angriff, erforderliche Verteidigung; die Tat ist gerechtfertigt, also nicht rechtswidrig.',
      },
      {
        id: 'nw2',
        title: 'Ist der Angriff gegenwärtig?',
        intro: 'Notwehr gibt es nur gegen einen gegenwärtigen Angriff. Ordne jede Situation ein.',
        group: 'Notwehr und Nothilfe',
        type: 'zuordnung',
        categories: [
          'gegenwärtig: Notwehr möglich',
          'schon beendet: keine Notwehr mehr',
          'noch nicht gegenwärtig: nur eine Drohung',
        ],
        items: [
          {
            prompt: 'G holt zum Schlag gegen M aus.',
            correctIndex: 0,
            explanation: 'Ein unmittelbar bevorstehender Angriff ist schon gegenwärtig.',
          },
          {
            prompt: 'G würgt K gerade.',
            correctIndex: 0,
            explanation: 'Der Angriff dauert noch an.',
          },
          {
            prompt: 'G hat vor einer Stunde eine Scheibe eingeschlagen und ist längst weg.',
            correctIndex: 1,
            explanation: 'Der Angriff ist beendet. Jetzt hilft nur noch die Polizei.',
          },
          {
            prompt: 'G ruft: „Nächste Woche schlage ich dich zusammen!“',
            correctIndex: 2,
            explanation: 'Eine Drohung für später ist noch kein gegenwärtiger Angriff.',
          },
          {
            prompt: 'G hat M geschlagen und geht ruhig weg. M will ihm hinterher.',
            correctIndex: 1,
            explanation:
              'Nach dem Ende des Angriffs gibt es keine Notwehr mehr, Rache ist kein Rechtfertigungsgrund.',
          },
          {
            prompt: 'G schreibt per Nachricht: „Morgen warte ich vor deiner Tür.“',
            correctIndex: 2,
            explanation: 'Auch das ist nur eine Ankündigung, kein gegenwärtiger Angriff.',
          },
          {
            prompt: 'G schlägt auf M ein, M liegt am Boden.',
            correctIndex: 0,
            explanation: 'Solange der Angriff läuft, ist Verteidigung erlaubt.',
          },
        ],
      },
      {
        id: 'nw3',
        title: 'Notwehr: Darf M sich wehren?',
        intro: 'Wähle die richtige Antwort.',
        group: 'Notwehr und Nothilfe',
        type: 'auswahl',
        items: [
          {
            prompt: 'G schlägt auf M ein. M könnte weglaufen, schlägt aber zurück. Hat M Notwehr?',
            options: [
              'Ja, M muss dem Angriff nicht ausweichen',
              'Nein, M muss zuerst fliehen',
              'Nein, nur die Polizei darf eingreifen',
              'Ja, aber nur nach einer Warnung',
            ],
            correctIndex: 0,
            explanation:
              'Das Recht muss dem Unrecht nicht weichen. Wichtig ist, dass M nicht mehr tut als nötig.',
          },
          {
            prompt: 'G schlägt M und geht dann weg. M läuft ihm nach und schlägt zurück. Notwehr?',
            options: [
              'Ja, wegen des vorherigen Schlags',
              'Nein, der Angriff war beendet',
              'Ja, aber nur ein Schlag',
              'Nein, weil G der Ältere ist',
            ],
            correctIndex: 1,
            explanation: 'Ohne gegenwärtigen Angriff gibt es keine Notwehr.',
          },
          {
            prompt: 'Ein sechsjähriges Kind tritt M gegen das Schienbein. Wie darf M reagieren?',
            options: [
              'Voll zurückschlagen',
              'Nur zurückhaltend, zum Beispiel wegschieben oder festhalten',
              'Gar nicht, gegen Kinder gibt es keine Notwehr',
              'Das Kind anzeigen und festnehmen',
            ],
            correctIndex: 1,
            explanation:
              'Gegen Kinder gilt Notwehr nur eingeschränkt: Die Verteidigung muss geboten sein, also zurückhaltend.',
          },
          {
            prompt:
              'Ein Mann hetzt seinen Hund auf M, der Hund beißt. M wehrt den Hund ab. Welcher Grund trägt das?',
            options: [
              'Notwehr, § 32 StGB',
              'Defensivnotstand, § 228 BGB',
              'Aggressivnotstand, § 904 BGB',
              'Vorläufige Festnahme, § 127 StPO',
            ],
            correctIndex: 0,
            explanation:
              'Wird der Hund als Werkzeug eines Menschen benutzt, ist es ein Angriff des Menschen: Notwehr.',
          },
          {
            prompt: 'K sieht, wie G auf M einschlägt, und stößt G weg. Wie heißt das?',
            options: ['Selbsthilfe', 'Nothilfe', 'Besitzwehr', 'Notwehrexzess'],
            correctIndex: 1,
            explanation: 'Notwehr zugunsten eines anderen heißt Nothilfe, ebenfalls § 32 StGB.',
          },
        ],
      },
      {
        id: 'ns1',
        title: 'Rechtfertigender Notstand: Lückentext',
        intro: 'Setze die Voraussetzungen des § 34 StGB ein.',
        group: 'Notstand',
        type: 'lueckentext',
        textTemplate:
          'Der rechtfertigende Notstand setzt eine {0} Gefahr für ein Rechtsgut voraus, zum Beispiel für Leben, Leib oder Eigentum. Die Gefahr darf nicht {1} abwendbar sein. Das geschützte Interesse muss das beeinträchtigte {2}. Die Tat muss ein {3} Mittel sein. Anders als die Notwehr rechtfertigt der Notstand auch Eingriffe in Rechtsgüter {4}.',
        gaps: [
          {
            options: ['gegenwärtige', 'vergangene', 'erst künftige', 'harmlose'],
            correctIndex: 0,
          },
          {
            options: ['anders', 'rechtmäßig', 'gar nicht', 'billiger'],
            correctIndex: 0,
          },
          {
            options: [
              'wesentlich überwiegen',
              'nur ausgleichen',
              'niemals überwiegen',
              'irgendwie berühren',
            ],
            correctIndex: 0,
          },
          {
            options: ['angemessenes', 'beliebiges', 'das härteste', 'privates'],
            correctIndex: 0,
          },
          {
            options: [
              'unbeteiligter Dritter',
              'nur des Angreifers',
              'nur des Staates',
              'gar nicht',
            ],
            correctIndex: 0,
          },
        ],
        explanation:
          '§ 34 StGB: gegenwärtige, nicht anders abwendbare Gefahr, Interessenabwägung (wesentliches Überwiegen), angemessenes Mittel. Betroffen sein können auch Unbeteiligte.',
      },
      {
        id: 'ns2',
        title: 'Welcher Notstand passt?',
        intro: 'Ordne jeden Fall dem passenden Notstand zu.',
        group: 'Notstand',
        type: 'zuordnung',
        categories: [
          '§ 34 StGB: rechtfertigender Notstand',
          '§ 35 StGB: entschuldigender Notstand',
          '§ 228 BGB: Defensivnotstand',
          '§ 904 BGB: Aggressivnotstand',
        ],
        items: [
          {
            prompt:
              'M bricht bei einem Brand die Tür eines Unbeteiligten auf, um jemanden zu retten. Strafrecht: warum nicht strafbar?',
            correctIndex: 0,
            explanation: 'Das Leben überwiegt das Eigentum wesentlich: § 34 StGB.',
          },
          {
            prompt: 'Ein nicht gehetzter fremder Hund beißt M. M verletzt den Hund zur Abwehr.',
            correctIndex: 2,
            explanation:
              'Von der Sache (dem Tier) geht die Gefahr aus: Defensivnotstand, § 228 BGB.',
          },
          {
            prompt:
              'M nutzt zur Rettung eines Verunglückten ein fremdes Auto. Der Eigentümer muss das dulden, bekommt aber Ersatz.',
            correctIndex: 3,
            explanation:
              'Eingriff in die Sache eines Unbeteiligten, Ersatzpflicht: Aggressivnotstand, § 904 BGB.',
          },
          {
            prompt:
              'Zwei Schiffbrüchige treiben auf einer Planke, die nur einen trägt. A stößt B weg, B ertrinkt.',
            correctIndex: 1,
            explanation:
              'Leben gegen Leben lässt sich nicht abwägen. Die Tat bleibt rechtswidrig, A wird aber entschuldigt: § 35 StGB.',
          },
          {
            prompt:
              'Die Feuerwehr pumpt Löschwasser aus dem Teich eines Unbeteiligten. Der Eigentümer hat einen Schaden.',
            correctIndex: 3,
            explanation: 'Der Eigentümer muss dulden und erhält Schadensersatz: § 904 BGB.',
          },
          {
            prompt:
              'M fährt einen Schwerverletzten ohne Arzt mit hohem Tempo ins Krankenhaus. Warum ist das gerechtfertigt?',
            correctIndex: 0,
            explanation: 'Die Rettung des Lebens überwiegt wesentlich: § 34 StGB.',
          },
        ],
      },
      {
        id: 'fn1',
        title: 'Vorläufige Festnahme: Lückentext',
        intro: 'Setze die Voraussetzungen des § 127 Abs. 1 StPO ein.',
        group: 'Vorläufige Festnahme',
        type: 'lueckentext',
        textTemplate:
          'Jedermann darf eine Person vorläufig festnehmen, wenn sie auf {0} Tat betroffen oder verfolgt wird. Dazu muss sie der Flucht {1} sein oder ihre Identität kann nicht {2} festgestellt werden. Nach der Festnahme ist unverzüglich die {3} zu verständigen. Das Recht steht {4} zu, nicht nur dem Sicherheitsdienst.',
        gaps: [
          {
            options: ['frischer', 'alter', 'vermuteter', 'geplanter'],
            correctIndex: 0,
          },
          {
            options: ['verdächtig', 'überführt', 'unfähig', 'unwillig'],
            correctIndex: 0,
          },
          {
            options: ['sofort', 'niemals', 'später', 'schriftlich'],
            correctIndex: 0,
          },
          {
            options: ['Polizei', 'Staatsanwaltschaft', 'Gewerbeaufsicht', 'Presse'],
            correctIndex: 0,
          },
          {
            options: ['jedermann', 'nur der Polizei', 'nur dem Eigentümer', 'nur dem Vorgesetzten'],
            correctIndex: 0,
          },
        ],
        explanation:
          '§ 127 Abs. 1 StPO: frische Tat, Fluchtverdacht oder Identität nicht sofort feststellbar. Danach unverzüglich die Polizei verständigen.',
      },
      {
        id: 'fn2',
        title: 'Darf M festnehmen?',
        intro: 'Prüfe jeden Fall und wähle die richtige Antwort.',
        group: 'Vorläufige Festnahme',
        type: 'auswahl',
        items: [
          {
            prompt:
              'K steckt im Laden Parfüm ein und wird erwischt. Er zeigt sofort seinen Ausweis und wohnt am Ort. Darf M ihn festhalten?',
            options: [
              'Ja, bei jedem Diebstahl',
              'Nein, weder Fluchtverdacht noch Zweifel an der Identität',
              'Ja, solange der Marktleiter es erlaubt',
              'Nein, das darf nur die Polizei immer',
            ],
            correctIndex: 1,
            explanation:
              'Es fehlt der Festnahmegrund: Fluchtverdacht oder nicht sofort feststellbare Identität.',
          },
          {
            prompt:
              'Ein Zeuge sagt, G habe gestern etwas gestohlen. Heute sieht M den G. Darf M ihn festnehmen?',
            options: [
              'Ja, wegen des Zeugen',
              'Nein, es fehlt die frische Tat',
              'Ja, mit Erlaubnis des Eigentümers',
              'Nein, weil G ein Mann ist',
            ],
            correctIndex: 1,
            explanation: 'Die Tat muss frisch sein: auf frischer Tat betroffen oder verfolgt.',
          },
          {
            prompt:
              'G flieht nach dem Diebstahl. M verfolgt ihn und holt ihn nach 100 Metern ein. Darf M ihn festhalten?',
            options: [
              'Nein, außerhalb des Geländes nie',
              'Ja, er wird auf frischer Tat verfolgt und ist fluchtverdächtig',
              'Nein, nur mit Zustimmung von G',
              'Ja, aber nur bis zum nächsten Tag',
            ],
            correctIndex: 1,
            explanation: 'Verfolgung auf frischer Tat plus Fluchtverdacht: § 127 Abs. 1 StPO.',
          },
          {
            prompt: 'M hat G festgehalten. Was muss er als Nächstes tun?',
            options: [
              'G durchsuchen',
              'G in einen Raum sperren',
              'Unverzüglich die Polizei verständigen',
              'G laufen lassen, damit er sich beruhigt',
            ],
            correctIndex: 2,
            explanation:
              'Nach der Festnahme ist die Polizei sofort zu rufen. Durchsuchen oder Einsperren ist nicht erlaubt.',
          },
          {
            prompt: 'M will bei G, den er festhält, die Taschen durchsuchen. Darf er das?',
            options: [
              'Ja, § 127 StPO erlaubt das',
              'Nein, nur mit Einwilligung, sonst übernimmt die Polizei',
              'Ja, wenn G sich wehrt',
              'Ja, wenn ein Zeuge dabei ist',
            ],
            correctIndex: 1,
            explanation: '§ 127 StPO erlaubt das Festhalten, nicht das Durchsuchen.',
          },
        ],
      },
      {
        id: 'bg1',
        title: 'BGB: Welches Recht passt?',
        intro: 'Ordne jeden Fall der richtigen zivilrechtlichen Norm zu.',
        group: 'BGB: Selbsthilfe, Besitzwehr, Besitzkehr',
        type: 'zuordnung',
        categories: [
          'Besitzwehr, § 859 Abs. 1 BGB',
          'Besitzkehr, § 859 Abs. 2 und 3 BGB',
          'Selbsthilfe, § 229 BGB',
          'Defensivnotstand, § 228 BGB',
          'Aggressivnotstand, § 904 BGB',
        ],
        items: [
          {
            prompt: 'Ein Fremder will einem Gast das Fahrrad wegnehmen. M hält ihn sofort ab.',
            correctIndex: 0,
            explanation: 'Die Wegnahme wird noch abgewehrt: Besitzwehr.',
          },
          {
            prompt:
              'Ein Dieb reißt M das Funkgerät aus der Hand und rennt los. M holt es sofort zurück.',
            correctIndex: 1,
            explanation:
              'Der Besitz war schon entzogen, der Täter wird auf frischer Tat verfolgt: Besitzkehr.',
          },
          {
            prompt:
              'Ein Gast will zahlungsunfähig fliehen, die Polizei ist nicht rechtzeitig da. M hält ihn für den Zahlungsanspruch fest.',
            correctIndex: 2,
            explanation:
              'Zivilrechtlicher Anspruch, obrigkeitliche Hilfe nicht rechtzeitig, Fluchtverdacht: Selbsthilfe.',
          },
          {
            prompt: 'Ein fremder Hund greift M an, M verletzt den Hund.',
            correctIndex: 3,
            explanation: 'Gefahr geht von der Sache selbst aus: Defensivnotstand.',
          },
          {
            prompt:
              'Zur Brandbekämpfung wird der Zaun eines Unbeteiligten durchbrochen. Er bekommt Schadensersatz.',
            correctIndex: 4,
            explanation: 'Eingriff in eine fremde Sache, Ersatzpflicht: Aggressivnotstand.',
          },
          {
            prompt:
              'Der Besitzer eines Grundstücks setzt einen gerade eingedrungenen Täter sofort wieder vor die Tür.',
            correctIndex: 1,
            explanation: 'Besitzkehr bei Grundstücken: sofort nach der Entziehung.',
          },
          {
            prompt:
              'Ein Dieb versucht, ein abgestelltes Fahrrad zu klauen. Der Besitzer schlägt ihn weg.',
            correctIndex: 0,
            explanation: 'Die Entziehung läuft noch: Besitzwehr.',
          },
        ],
      },
      {
        id: 'bg2',
        title: 'Selbsthilfe § 229 BGB: Lückentext',
        intro: 'Setze die Voraussetzungen der Selbsthilfe ein.',
        group: 'BGB: Selbsthilfe, Besitzwehr, Besitzkehr',
        type: 'lueckentext',
        textTemplate:
          'Selbsthilfe dient dazu, einen {0} Anspruch zu sichern. Sie ist nur erlaubt, wenn {1} Hilfe nicht rechtzeitig zu erlangen ist und ohne sofortiges Eingreifen die Gefahr besteht, dass der Anspruch {2} wird. Erlaubt ist zum Beispiel das Wegnehmen einer Sache oder die {3} eines Fluchtverdächtigen. Die Selbsthilfe darf nicht {4}, als zur Abwendung der Gefahr nötig ist.',
        gaps: [
          {
            options: [
              'zivilrechtlichen',
              'strafrechtlichen',
              'öffentlich-rechtlichen',
              'verjährten',
            ],
            correctIndex: 0,
          },
          {
            options: ['obrigkeitliche', 'private', 'ärztliche', 'nachbarschaftliche'],
            correctIndex: 0,
          },
          {
            options: ['vereitelt oder wesentlich erschwert', 'verbessert', 'verzögert', 'bezahlt'],
            correctIndex: 0,
          },
          {
            options: ['Festnahme', 'Bestrafung', 'Verurteilung', 'Beleidigung'],
            correctIndex: 0,
          },
          {
            options: [
              'weiter gehen',
              'früher beginnen',
              'anders heißen',
              'mit Einwilligung erfolgen',
            ],
            correctIndex: 0,
          },
        ],
        explanation:
          '§ 229 BGB: zivilrechtlicher Anspruch, obrigkeitliche Hilfe nicht rechtzeitig, Anspruch droht vereitelt oder erschwert zu werden; Festnahme bei Fluchtverdacht; nur so weit wie nötig.',
      },
      {
        id: 'bg3',
        title: 'Besitzwehr und Besitzkehr: Lückentext',
        intro: 'Setze die Voraussetzungen des § 859 BGB ein.',
        group: 'BGB: Selbsthilfe, Besitzwehr, Besitzkehr',
        type: 'lueckentext',
        textTemplate:
          'Wer Besitzer einer Sache ist, darf sich gegen {0} Eigenmacht mit {1} wehren: Das ist die Besitzwehr. Wird dem Besitzer eine bewegliche Sache weggenommen, darf er sie dem auf {2} Tat betroffenen oder verfolgten Täter wieder abnehmen: Das ist die Besitzkehr. Bei einem Grundstück muss der Besitzer den Besitz {3} nach der Entziehung wiedererlangen.',
        gaps: [
          {
            options: ['verbotener', 'erlaubter', 'behördlicher', 'höflicher'],
            correctIndex: 0,
          },
          {
            options: ['Gewalt', 'Geld', 'Verzögerung', 'Genehmigung'],
            correctIndex: 0,
          },
          {
            options: ['frischer', 'alter', 'vorgetäuschter', 'geplanter'],
            correctIndex: 0,
          },
          {
            options: ['sofort', 'irgendwann', 'nach einem Monat', 'nur mit Zustimmung'],
            correctIndex: 0,
          },
        ],
        explanation:
          '§ 859 BGB: Besitzwehr gegen verbotene Eigenmacht, Besitzkehr bei frischer Tat, bei Grundstücken sofort nach der Entziehung.',
      },
      {
        id: 'en1',
        title: 'Rechtfertigung oder Entschuldigung?',
        intro:
          'Rechtfertigungsgrund: Die Tat ist nicht rechtswidrig. Entschuldigungsgrund: Die Tat ist rechtswidrig, der Täter handelt aber ohne Schuld.',
        group: 'Rechtfertigung oder Entschuldigung',
        type: 'zuordnung',
        categories: ['Rechtfertigungsgrund', 'Entschuldigungsgrund'],
        items: [
          {
            prompt: 'Notwehr, § 32 StGB',
            correctIndex: 0,
            explanation: 'Die Tat ist nicht rechtswidrig.',
          },
          {
            prompt: 'Rechtfertigender Notstand, § 34 StGB',
            correctIndex: 0,
            explanation: 'Rechtfertigung: die Tat ist erlaubt.',
          },
          {
            prompt: 'Vorläufige Festnahme, § 127 Abs. 1 StPO',
            correctIndex: 0,
            explanation: 'Rechtfertigung: Das Festhalten ist erlaubt.',
          },
          {
            prompt: 'Notwehrexzess, § 33 StGB',
            correctIndex: 1,
            explanation:
              'Die Tat bleibt rechtswidrig, der Täter wird entschuldigt (Verwirrung, Furcht, Schrecken).',
          },
          {
            prompt: 'Entschuldigender Notstand, § 35 StGB',
            correctIndex: 1,
            explanation: 'Die Tat bleibt rechtswidrig, der Täter wird entschuldigt.',
          },
          {
            prompt: 'Schuldunfähigkeit eines Kindes unter 14 Jahren, § 19 StGB',
            correctIndex: 1,
            explanation: 'Das Kind handelt ohne Schuld, die Tat bleibt rechtswidrig.',
          },
          {
            prompt: 'Selbsthilfe, § 229 BGB',
            correctIndex: 0,
            explanation: 'Rechtfertigung: Die Handlung ist erlaubt.',
          },
          {
            prompt: 'Besitzwehr, § 859 BGB',
            correctIndex: 0,
            explanation: 'Rechtfertigung: Die Abwehr ist erlaubt.',
          },
        ],
      },
      {
        id: 'en2',
        title: 'Entschuldigungsgründe: Auswahl',
        intro: 'Wähle die richtige Antwort.',
        group: 'Rechtfertigung oder Entschuldigung',
        type: 'auswahl',
        items: [
          {
            prompt:
              'Ein Angreifer schlägt M. M gerät in Panik und schlägt viel zu hart zu. Was kann M entlasten?',
            options: [
              'Notwehrexzess, § 33 StGB',
              'Notwehr, § 32 StGB',
              'Rechtfertigender Notstand, § 34 StGB',
              'Nichts, M ist voll strafbar',
            ],
            correctIndex: 0,
            explanation:
              'Überschreitet jemand die Notwehr aus Verwirrung, Furcht oder Schrecken, wird er entschuldigt.',
          },
          {
            prompt: 'Welche Folge hat ein Rechtfertigungsgrund?',
            options: [
              'Die Tat ist nicht rechtswidrig',
              'Die Tat ist rechtswidrig, aber nicht schuldhaft',
              'Die Strafe wird nur gemildert',
              'Die Tat bleibt, wird aber nicht verfolgt',
            ],
            correctIndex: 0,
            explanation: 'Gerechtfertigt heißt: erlaubt, nicht rechtswidrig.',
          },
          {
            prompt: 'Ein Kind unter 14 Jahren nimmt im Laden etwas mit. Was gilt?',
            options: [
              'Die Tat ist gerechtfertigt',
              'Die Tat bleibt rechtswidrig, das Kind ist aber schuldunfähig',
              'Das Kind wird wie ein Erwachsener bestraft',
              'Es liegt keine Tat vor',
            ],
            correctIndex: 1,
            explanation: '§ 19 StGB: Kinder sind schuldunfähig, die Tat bleibt aber rechtswidrig.',
          },
          {
            prompt: 'Wann kommt der entschuldigende Notstand, § 35 StGB, in Betracht?',
            options: [
              'Bei jeder Gefahr für Eigentum',
              'Bei gegenwärtiger, nicht anders abwendbarer Gefahr für Leben, Leib oder Freiheit',
              'Nur, wenn der Täter Polizist ist',
              'Nur gegen den Angreifer',
            ],
            correctIndex: 1,
            explanation:
              'Gefahr für Leben, Leib oder Freiheit des Täters oder einer nahestehenden Person.',
          },
        ],
      },
      {
        id: 'ge1',
        title: 'Welche Voraussetzung gehört zu welcher Norm?',
        intro: 'Ordne jede Voraussetzung der Norm zu, zu der sie gehört.',
        group: 'Gesamtüberblick',
        type: 'zuordnung',
        categories: [
          '§ 32 StGB: Notwehr',
          '§ 34 StGB: rechtfertigender Notstand',
          '§ 127 Abs. 1 StPO: Festnahme',
          '§ 229 BGB: Selbsthilfe',
        ],
        items: [
          {
            prompt: 'Der Angriff ist gegenwärtig und rechtswidrig.',
            correctIndex: 0,
            explanation: 'Das ist der Kern der Notwehr.',
          },
          {
            prompt: 'Das geschützte Interesse überwiegt das beeinträchtigte wesentlich.',
            correctIndex: 1,
            explanation: 'Die Interessenabwägung gehört zum Notstand.',
          },
          {
            prompt: 'Frische Tat plus Fluchtverdacht oder unklare Identität.',
            correctIndex: 2,
            explanation: 'Das sind die Festnahmegründe.',
          },
          {
            prompt: 'Obrigkeitliche Hilfe ist nicht rechtzeitig zu erlangen.',
            correctIndex: 3,
            explanation: 'Typisch für die zivilrechtliche Selbsthilfe.',
          },
          {
            prompt: 'Die Verteidigung ist erforderlich: das mildeste gleich wirksame Mittel.',
            correctIndex: 0,
            explanation: 'Erforderlichkeit der Verteidigung bei Notwehr.',
          },
          {
            prompt: 'Die Gefahr ist nicht anders abwendbar.',
            correctIndex: 1,
            explanation: 'Notstand: Subsidiarität der Tat.',
          },
          {
            prompt: 'Nach der Festnahme ist unverzüglich die Polizei zu verständigen.',
            correctIndex: 2,
            explanation: 'Folge der vorläufigen Festnahme.',
          },
          {
            prompt: 'Es geht um die Sicherung eines zivilrechtlichen Anspruchs.',
            correctIndex: 3,
            explanation: 'Selbsthilfe sichert Ansprüche.',
          },
        ],
      },
      {
        id: 'ge2',
        title: 'Notwehr prüfen: richtige Reihenfolge',
        intro: 'Bringe die Prüfschritte der Notwehr in die richtige Reihenfolge.',
        group: 'Gesamtüberblick',
        type: 'reihenfolge',
        items: [
          {
            text: 'Liegt ein Angriff auf ein Rechtsgut vor?',
            explanation: 'Zuerst: gibt es überhaupt einen Angriff?',
          },
          {
            text: 'Ist der Angriff gegenwärtig?',
            explanation: 'Begonnen, unmittelbar bevorstehend oder andauernd.',
          },
          {
            text: 'Ist der Angriff rechtswidrig?',
            explanation: 'Der Angreifer darf nicht selbst gerechtfertigt sein.',
          },
          {
            text: 'Ist die Verteidigung erforderlich (mildestes gleich wirksames Mittel)?',
            explanation: 'Prüfung der Verteidigungshandlung.',
          },
          {
            text: 'Ist die Verteidigung geboten (keine sozialethische Schranke)?',
            explanation: 'Zum Beispiel bei Kindern oder deutlich Betrunkenen zurückhaltender.',
          },
          {
            text: 'Handelte der Verteidiger mit Verteidigungswillen?',
            explanation: 'Er muss wissen, dass er sich verteidigt.',
          },
        ],
      },
      {
        id: 'ge3',
        title: 'Schnelltest: Voraussetzungen',
        intro: 'Wähle jeweils die richtige Antwort.',
        group: 'Gesamtüberblick',
        type: 'auswahl',
        items: [
          {
            prompt: 'Welche Voraussetzung braucht nur die Notwehr, nicht der Notstand?',
            options: [
              'Einen rechtswidrigen Angriff',
              'Eine gegenwärtige Gefahr',
              'Dass ein Rechtsgut bedroht ist',
              'Dass die Tat erforderlich ist',
            ],
            correctIndex: 0,
            explanation:
              'Notwehr: Angriff durch einen Menschen. Notstand: Gefahr, auch von Sachen.',
          },
          {
            prompt: 'Welches Recht steht nur dem Besitzer zu?',
            options: [
              'Notwehr, § 32 StGB',
              'Rechtfertigender Notstand, § 34 StGB',
              'Besitzwehr, § 859 BGB',
              'Vorläufige Festnahme, § 127 StPO',
            ],
            correctIndex: 2,
            explanation:
              'Besitzwehr und Besitzkehr stehen dem Besitzer zu. Notwehr und Festnahme kann jeder üben.',
          },
          {
            prompt: 'Was ist Nothilfe?',
            options: [
              'Notwehr zugunsten eines anderen',
              'Erste Hilfe nach einem Unfall',
              'Hilfe durch die Feuerwehr',
              'Hilfe des Staates für Opfer',
            ],
            correctIndex: 0,
            explanation: 'Nothilfe ist die Notwehr für einen Dritten.',
          },
          {
            prompt:
              'Bei welchem Notstand muss der Betroffene den Eingriff dulden und bekommt Schadensersatz?',
            options: [
              'Defensivnotstand, § 228 BGB',
              'Aggressivnotstand, § 904 BGB',
              'Entschuldigender Notstand, § 35 StGB',
              'Notwehr, § 32 StGB',
            ],
            correctIndex: 1,
            explanation: '§ 904 BGB: dulden, aber Ersatz des Schadens.',
          },
          {
            prompt: 'Wer darf nach § 127 Abs. 1 StPO vorläufig festnehmen?',
            options: [
              'Nur die Polizei',
              'Nur Sicherheitsdienste',
              'Jedermann',
              'Nur der Eigentümer',
            ],
            correctIndex: 2,
            explanation: 'Es ist ein Jedermannsrecht.',
          },
          {
            prompt: 'Was erlaubt der Defensivnotstand, § 228 BGB?',
            options: [
              'Eine Sache zu beschädigen, von der die Gefahr ausgeht, wenn der Schaden nicht außer Verhältnis steht',
              'Jede fremde Sache zu zerstören',
              'Eine Person festzunehmen',
              'Einen Angreifer zu verletzen',
            ],
            correctIndex: 0,
            explanation: '§ 228 BGB: Sachen, von denen die Gefahr ausgeht.',
          },
        ],
      },
    ],
  },
  {
    id: 'unfallverhuetung-dguv',
    name: 'Unfallverhütung (DGUV)',
    groups: [
      {
        id: 'dg1',
        title: 'Verbindlich oder nur konkretisierend?',
        intro: 'Vorschriftenpyramide: Nur die Vorschrift ist verbindlich.',
        group: 'Rechtsnatur: UVV, DA und Verbindlichkeit',
        type: 'zuordnung',
        categories: ['verbindlich', 'konkretisiert, nicht verbindlich'],
        items: [
          {
            prompt: 'DGUV Vorschrift 23',
            correctIndex: 0,
            explanation: 'Unfallverhütungsvorschrift, autonomes Satzungsrecht.',
          },
          {
            prompt: 'DGUV Vorschrift 1',
            correctIndex: 0,
            explanation: 'Unfallverhütungsvorschrift.',
          },
          {
            prompt: 'DGUV Regel',
            correctIndex: 1,
            explanation: 'Sagt, wie man die Vorschrift erfüllen kann.',
          },
          {
            prompt: 'Arbeitsstättenverordnung',
            correctIndex: 0,
            explanation: 'Staatliches Recht.',
          },
          {
            prompt: 'ASR A1.3',
            correctIndex: 1,
            explanation: 'Technische Regel mit Vermutungswirkung.',
          },
          {
            prompt: 'DGUV Information',
            correctIndex: 1,
            explanation: 'Empfiehlt nur.',
          },
          {
            prompt: 'Durchführungsanweisung (DA)',
            correctIndex: 1,
            explanation: 'Erläutert die Forderung, ist kein Normtext.',
          },
        ],
      },
      {
        id: 'dg2',
        title: 'Normtext oder nur DA?',
        intro:
          'Nur Normtext kann bußgeldbewehrt sein. Ein Verstoß allein gegen die DA ist nie eine Ordnungswidrigkeit.',
        group: 'Rechtsnatur: UVV, DA und Verbindlichkeit',
        type: 'zuordnung',
        categories: ['Normtext (steht im Paragrafen)', 'nur DA'],
        items: [
          {
            prompt: 'Mindestalter 18 Jahre für Geldtransporte (§ 24)',
            correctIndex: 0,
            explanation: 'Steht im Paragrafen.',
          },
          {
            prompt: 'Mindestalter 18 Jahre für Wach- und Sicherungsaufgaben (§ 3)',
            correctIndex: 1,
            explanation: 'Nur in der DA.',
          },
          {
            prompt: 'Leistungsfähige Handleuchten bei Dunkelheit (§ 10 Abs. 4)',
            correctIndex: 0,
            explanation: 'Normtext.',
          },
          {
            prompt: 'Schutzweste bei Stich- oder Schusswaffengefahr',
            correctIndex: 1,
            explanation: 'Nur in der DA.',
          },
          {
            prompt: 'Zwei-Personen-Gebot beim Geldtransport (§ 25 Abs. 1)',
            correctIndex: 0,
            explanation: 'Normtext.',
          },
          {
            prompt: 'Zwei-Personen-Prinzip bei Konfrontationsgefahr (§ 7)',
            correctIndex: 1,
            explanation: 'Nur in der DA.',
          },
          {
            prompt:
              'Prüfung der Handhabungssicherheit einer Waffe mindestens jährlich (§ 19 Abs. 2)',
            correctIndex: 0,
            explanation: 'Die einzige jährliche Frist im Normtext der DGUV V 23.',
          },
          {
            prompt: 'Schießübungen in der Regel mindestens viermal jährlich (§ 18)',
            correctIndex: 1,
            explanation: 'Nur in der DA.',
          },
        ],
      },
      {
        id: 'dg3',
        title: 'Rechtsnatur und Zuständigkeit',
        intro: 'Wähle die richtige Antwort.',
        group: 'Rechtsnatur: UVV, DA und Verbindlichkeit',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wer erlässt eine Unfallverhütungsvorschrift?',
            options: [
              'Der Bundestag',
              'Der Unfallversicherungsträger, zum Beispiel die Berufsgenossenschaft',
              'Die IHK',
              'Die Polizei',
            ],
            correctIndex: 1,
            explanation: 'Autonomes Satzungsrecht auf Grundlage des SGB VII.',
          },
          {
            prompt: 'Ist die UVV ein Gesetz?',
            options: [
              'Ja',
              'Nein, weder Gesetz noch Rechtsverordnung',
              'Ja, ein Landesgesetz',
              'Nur in Bayern',
            ],
            correctIndex: 1,
            explanation: 'Sie steht deshalb auch nicht auf gesetze-im-internet.de.',
          },
          {
            prompt: 'Wer ist Adressat der DGUV V 23?',
            options: [
              'Nur der Unternehmer',
              'Unternehmer und Versicherte',
              'Nur der Auftraggeber',
              'Nur die Polizei',
            ],
            correctIndex: 1,
            explanation: '§ 2 DGUV V 23. Der Mitarbeiter kann selbst ordnungswidrig handeln.',
          },
          {
            prompt: 'Welche Rechtsgrundlage hat das Bußgeld bei einem Verstoß?',
            options: ['§ 144 GewO', '§ 209 Abs. 1 Nr. 1 SGB VII', '§ 123 StGB', '§ 34a GewO'],
            correctIndex: 1,
            explanation: 'Schon Fahrlässigkeit genügt.',
          },
          {
            prompt: 'An welche Tätigkeit knüpft § 1 DGUV V 23 an?',
            options: [
              'An die Gewerbeerlaubnis nach § 34a GewO',
              'An die Wach- und Sicherungstätigkeit, auch der Werkschutz im eigenen Betrieb fällt darunter',
              'Nur an Geldtransporte',
              'Nur an Hundeführer',
            ],
            correctIndex: 1,
            explanation: 'Sie knüpft an die Tätigkeit an, nicht an die Erlaubnis.',
          },
        ],
      },
      {
        id: 'dg4',
        title: 'Pflichten des Unternehmers (DGUV V 1)',
        intro: 'Wähle die richtige Antwort.',
        group: 'Pflichten des Unternehmers (DGUV V 1)',
        type: 'auswahl',
        items: [
          {
            prompt: 'Darf der Arbeitgeber die Kosten einer Handleuchte vom Lohn abziehen?',
            options: [
              'Ja',
              'Nein, vorgeschriebene Schutzmaßnahmen und PSA trägt der Unternehmer',
              'Nur die Hälfte',
              'Ja, bei Nachtdienst',
            ],
            correctIndex: 1,
            explanation: '§ 2 Abs. 5 und § 29 DGUV V 1, § 3 Abs. 3 ArbSchG.',
          },
          {
            prompt: 'Wie oft muss die Unterweisung der Versicherten stattfinden?',
            options: [
              'Alle zwei Jahre',
              'Mindestens einmal jährlich, dokumentiert',
              'Nur bei Einstellung',
              'Alle fünf Jahre',
            ],
            correctIndex: 1,
            explanation: '§ 4 Abs. 1 DGUV V 1.',
          },
          {
            prompt: 'Was bleibt bei der Pflichtenübertragung (§ 13) beim Unternehmer?',
            options: ['Nichts', 'Die Gesamtverantwortung', 'Nur die Kosten', 'Die Dienstkleidung'],
            correctIndex: 1,
            explanation: 'Übertragung nur schriftlich an zuverlässige, fachkundige Personen.',
          },
          {
            prompt: 'Ab wie vielen Beschäftigten ist ein Sicherheitsbeauftragter zu bestellen?',
            options: ['Ab 5', 'Ab 20', 'Ab 50, bei 21 bis 49 nur bei besonderer Gefährdung', 'Nie'],
            correctIndex: 2,
            explanation: '§ 22 SGB VII.',
          },
          {
            prompt: 'Wie ist ein Sicherheitsbeauftragter tätig?',
            options: [
              'Weisungsbefugt und haftend',
              'Ehrenamtlich, ohne Weisungsbefugnis und ohne Haftung, er unterstützt',
              'Als Chef des Betriebs',
              'Nur außerhalb der Arbeitszeit',
            ],
            correctIndex: 1,
            explanation: 'DGUV Regel 100-001.',
          },
          {
            prompt:
              'Wer ist nach § 9 DGUV V 1 verpflichtet, dafür zu sorgen, dass Unbefugte gefährliche Betriebsteile nicht betreten?',
            options: ['Der Unternehmer', 'Die Polizei', 'Der Besucher', 'Das Gewerbeamt'],
            correctIndex: 0,
            explanation: '§ 9 verpflichtet nur den Unternehmer, er ist keine Eingriffsbefugnis.',
          },
        ],
      },
      {
        id: 'dg5',
        title: 'Zwei Regelwerke, zwei Fristen',
        intro: 'Welche Frist gehört wohin?',
        group: 'Pflichten des Unternehmers (DGUV V 1)',
        type: 'zuordnung',
        categories: ['mindestens jährlich', 'alle zwei Jahre', 'fünf Jahre'],
        items: [
          {
            prompt: 'Unterweisung der Versicherten (§ 4 Abs. 1 DGUV V 1)',
            correctIndex: 0,
            explanation: 'Unterweisung = 1 Jahr.',
          },
          {
            prompt: 'Fortbildung der Ersthelfer (§ 26 Abs. 3 DGUV V 1)',
            correctIndex: 1,
            explanation: 'In der Regel alle zwei Jahre.',
          },
          {
            prompt: 'Aufbewahrung der Dokumentation von Erste-Hilfe-Leistungen (§ 24 Abs. 6)',
            correctIndex: 2,
            explanation: 'Fünf Jahre, vertraulich.',
          },
          {
            prompt: 'Prüfung der Handhabungssicherheit der Waffe (§ 19 Abs. 2 DGUV V 23)',
            correctIndex: 0,
            explanation: 'Mindestens einmal jährlich.',
          },
          {
            prompt: 'Nachprüfung des Diensthundes (DA zu § 12)',
            correctIndex: 0,
            explanation: 'Mindestens jährlich.',
          },
          {
            prompt: 'Unterweisung nach der Kennzeichnung ASR A1.3',
            correctIndex: 0,
            explanation: 'In der Regel jährlich.',
          },
        ],
      },
      {
        id: 'dg6',
        title: 'Nüchternheit und Dienstanweisung',
        intro: 'Ordne die Aussagen dem Paragrafen zu.',
        group: 'Dienst und Objekt',
        type: 'zuordnung',
        categories: [
          '§ 4 Dienstanweisung',
          '§ 5 Verbot berauschender Mittel',
          '§ 6 Übernahme von Aufgaben und Nebentätigkeiten',
        ],
        items: [
          {
            prompt:
              'Der Auftraggeber ist nicht Vorgesetzter, widersprechende Weisungen sind nicht zu befolgen.',
            correctIndex: 0,
            explanation: '§ 4 Abs. 3.',
          },
          {
            prompt:
              'Es gibt keinen Promillegrenzwert, es gilt ein absolutes Verbot, auch schon vor Dienstbeginn.',
            correctIndex: 1,
            explanation: '§ 5.',
          },
          {
            prompt: 'Heizung bedienen oder Pakete annehmen ist nur schriftlich festgelegt erlaubt.',
            correctIndex: 2,
            explanation: '§ 6 Abs. 2 mit DA.',
          },
          {
            prompt: 'Es gibt allgemeine und objektbezogene Anweisungen.',
            correctIndex: 0,
            explanation: 'Zwei Arten von Dienstanweisung.',
          },
          {
            prompt: 'Bei Dienstantritt muss Nüchternheit vorliegen.',
            correctIndex: 1,
            explanation: '§ 5.',
          },
          {
            prompt:
              'Aufgaben dürfen nur übernommen werden, wenn vermeidbare Gefahrstellen beseitigt oder gesichert sind.',
            correctIndex: 2,
            explanation: '§ 6 Abs. 1.',
          },
        ],
      },
      {
        id: 'dg7',
        title: 'Objekt prüfen, Personal einweisen',
        intro: 'Wähle die richtige Antwort.',
        group: 'Dienst und Objekt',
        type: 'auswahl',
        items: [
          {
            prompt:
              'Ein Mitarbeiter wird für den Nachtdienst eingestellt. Wann ist die Objekteinweisung richtig?',
            options: [
              'Um 10 Uhr morgens im Büro',
              'Zu den Zeiten, in denen er die Tätigkeit ausübt, also nachts',
              'Gar nicht nötig',
              'Nur schriftlich',
            ],
            correctIndex: 1,
            explanation: '§ 9 Abs. 2.',
          },
          {
            prompt: 'Welcher Paragraf verlangt die Prüfung von Objekten auf Gefahren?',
            options: ['§ 8 DGUV V 23', '§ 9 DGUV V 23', '§ 11 DGUV V 23', '§ 5 DGUV V 23'],
            correctIndex: 0,
            explanation: '§ 8 = Objekt prüfen, § 9 = Personal einweisen.',
          },
          {
            prompt: 'Was muss der Mitarbeiter bei festgestellten Gefahren tun?',
            options: ['Ignorieren', 'Melden', 'Selbst beseitigen', 'Das Objekt verlassen'],
            correctIndex: 1,
            explanation: '§ 8 Abs. 3.',
          },
          {
            prompt:
              'Der Objektleiter sagt: „Lassen Sie die Hintertür heute offen.“ Das widerspricht dem Sicherungsauftrag. Was gilt?',
            options: [
              'Befolgen',
              'Nicht befolgen und dem Arbeitgeber melden',
              'Die Polizei rufen',
              'Das Objekt verlassen',
            ],
            correctIndex: 1,
            explanation: '§ 4 Abs. 3.',
          },
          {
            prompt: 'Wie viele Brillen verlangt § 11 für Brillenträger?',
            options: [
              'Immer eine Ersatzbrille',
              'Entweder Brille gegen Verlieren sichern oder Ersatzbrille mitführen',
              'Gar keine',
              'Nur Kontaktlinsen',
            ],
            correctIndex: 1,
            explanation: '„Oder“, nicht „und“. § 11 ist nicht bußgeldbewehrt.',
          },
        ],
      },
      {
        id: 'dg8',
        title: 'Diensthund: geprüft oder ungeprüft?',
        intro: '§ 12 DGUV V 23.',
        group: 'Hunde im Wachdienst',
        type: 'zuordnung',
        categories: ['nur geprüfter Diensthund', 'auch ungeprüfter Hund'],
        items: [
          {
            prompt: 'Schutzaufgaben',
            correctIndex: 0,
            explanation: 'Nur geprüfte Hunde mit Hundeführer.',
          },
          {
            prompt: 'Wahrnehmen und Melden, wenn der Führer ihn unter Kontrolle hat',
            correctIndex: 1,
            explanation: 'Das ist ausnahmsweise erlaubt.',
          },
          {
            prompt: 'Zugriff auf eine Person',
            correctIndex: 0,
            explanation: 'Nur ein geprüfter Hund.',
          },
          {
            prompt: 'Beobachten und Melden einer verdächtigen Person',
            correctIndex: 1,
            explanation: 'Wahrnehmungs- und Meldeaufgabe.',
          },
          {
            prompt: 'Leihhunde erfüllen die Anforderungen in der Regel nicht',
            correctIndex: 0,
            explanation: 'DA zu § 12.',
          },
        ],
      },
      {
        id: 'dg9',
        title: 'Hundeführung und Unterbringung',
        intro: 'Wähle die richtige Antwort.',
        group: 'Hunde im Wachdienst',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wie ist die Hundeübergabe erlaubt?',
            options: [
              'Von Hand zu Hand',
              'Über den Zwinger bei geschlossener Tür, bei zulässiger Anbindehaltung über die Anbindeeinrichtung',
              'Auf der Straße',
              'Gar nicht',
            ],
            correctIndex: 1,
            explanation: '§ 16 Abs. 1: Übergabe von Person zu Person ist nicht erlaubt.',
          },
          {
            prompt: 'Wo darf die Führleine nicht befestigt werden?',
            options: [
              'Am Körper des Hundeführers und an Fahrrad oder Moped',
              'Am Zaun',
              'Am Fahrzeug',
              'Am Zwinger',
            ],
            correctIndex: 0,
            explanation: '§ 16 Abs. 4.',
          },
          {
            prompt: 'Welche Haltung gilt im Zwinger als Grundsatz?',
            options: ['Gruppenhaltung', 'Einzelhaltung', 'Freilauf', 'Anbindung'],
            correctIndex: 1,
            explanation: '§ 13 Abs. 1.',
          },
          {
            prompt: 'Wann darf ein Zwinger gereinigt werden?',
            options: ['Mit Hund darin', 'Nur bei unbelegtem Zwinger', 'Jederzeit', 'Nur nachts'],
            correctIndex: 1,
            explanation: '§ 13 Abs. 5.',
          },
          {
            prompt: 'Wie lange darf die Anbindehaltung dauern?',
            options: ['Dauerhaft', 'Für die Dauer einer Schicht', 'Eine Woche', 'Beliebig'],
            correctIndex: 1,
            explanation: '§ 14 Abs. 2, nur außerhalb der Verkehrs- und Streifenwege.',
          },
          {
            prompt: 'Wie ist ein Hund im Fahrzeug zu transportieren?',
            options: [
              'Im Kofferraum',
              'Mit Abtrennung zwischen Transport- und Fahrgastraum, zum Beispiel Gitter oder Box',
              'Auf dem Beifahrersitz',
              'Auf der Rücksitzbank ohne Sicherung',
            ],
            correctIndex: 1,
            explanation: '§ 17. Kofferräume sind nach DA nicht geeignet.',
          },
          {
            prompt: 'Wie lange darf ein Hund je Einsatz höchstens eingesetzt werden?',
            options: ['2 Stunden', '4 Stunden', '6 Stunden', '10 Stunden'],
            correctIndex: 0,
            explanation: 'DA zu § 12: höchstens 2 Stunden je Einsatz, 10 Stunden am Tag.',
          },
        ],
      },
      {
        id: 'dg10',
        title: 'Schreckschuss im Dienst',
        intro: 'Setze die Wörter ein.',
        group: 'Schusswaffen im Dienst',
        type: 'lueckentext',
        textTemplate:
          'Das Bereithalten und Führen von {0} oder Gas-Schusswaffen ist bei Wach- und Sicherungsaufgaben nach § {1} Abs. 4 DGUV V 23 {2}. Das gilt auch dann, wenn ein {3} Waffenschein vorliegt. Pfefferspray ist keine {4}.',
        gaps: [
          {
            options: ['Spiel-', 'Luftdruck-', 'Jagd-', 'Schreck-'],
            correctIndex: 3,
          },
          {
            options: ['4', '19', '10', '22'],
            correctIndex: 1,
          },
          {
            options: ['erlaubt', 'vorgeschrieben', 'empfohlen', 'unzulässig'],
            correctIndex: 3,
          },
          {
            options: ['Großer', 'Kleiner', 'Jagd-', 'Sport-'],
            correctIndex: 1,
          },
          {
            options: ['Stichwaffe', 'Anscheinswaffe', 'Hiebwaffe', 'Schusswaffe'],
            correctIndex: 3,
          },
        ],
        explanation:
          '§ 19 Abs. 4 DGUV V 23. Waffenrechtlich ist der Kleine Waffenschein möglich, arbeitsschutzrechtlich ist das Führen im Dienst verboten und nach § 28 eine Ordnungswidrigkeit.',
      },
      {
        id: 'dg11',
        title: 'Schusswaffen im Dienst',
        intro: 'Wähle die richtige Antwort.',
        group: 'Schusswaffen im Dienst',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wer ordnet an, dass Personal mit Schusswaffen ausgerüstet wird?',
            options: [
              'Der Auftraggeber',
              'Der Unternehmer auf eigene ausdrückliche Anordnung',
              'Der Mitarbeiter selbst',
              'Die IHK',
            ],
            correctIndex: 1,
            explanation: '§ 18: nicht auf Wunsch des Auftraggebers.',
          },
          {
            prompt: 'Wann darf sich eine Patrone vor dem Lauf befinden?',
            options: [
              'Immer',
              'Bei drohender Gefahr oder wenn konstruktiv ausgeschlossen ist, dass sich bei entspanntem Hahn ein Schuss löst',
              'Nie',
              'Nur nachts',
            ],
            correctIndex: 1,
            explanation: '§ 20 Abs. 3.',
          },
          {
            prompt: 'In welchem Zustand wird die Waffe übergeben?',
            options: ['Geladen', 'Entladen', 'Gesichert und geladen', 'Egal'],
            correctIndex: 1,
            explanation: '§ 21 Abs. 1.',
          },
          {
            prompt: 'Wie sind Schusswaffen und Munition aufzubewahren?',
            options: [
              'Zusammen',
              'Getrennt, die Waffe ungeladen, zumindest im Stahlblechschrank mit Sicherheitsschloss',
              'Im Spind',
              'Im Fahrzeug',
            ],
            correctIndex: 1,
            explanation: '§ 22.',
          },
          {
            prompt: 'Wohin wird die Waffe beim Laden und Entladen gerichtet?',
            options: [
              'Auf eine geeignete Kugelfangeinrichtung',
              'In die Luft',
              'Zum Boden',
              'Auf die Tür',
            ],
            correctIndex: 0,
            explanation: '§ 21 Abs. 4.',
          },
          {
            prompt: 'Wer prüft nach der Übergabe sofort den Ladezustand?',
            options: ['Der Übergebende', 'Der Übernehmende', 'Der Auftraggeber', 'Niemand'],
            correctIndex: 1,
            explanation: '§ 21 Abs. 2.',
          },
        ],
      },
      {
        id: 'dg12',
        title: 'Geldtransport',
        intro: 'Welche Regel gehört zu welchem Paragrafen?',
        group: 'Geld- und Werttransport',
        type: 'zuordnung',
        categories: ['§ 24 Eignung', '§ 25 Boten', '§ 26 Fahrzeuge', '§ 27 Werteräume'],
        items: [
          {
            prompt: 'Mindestalter 18 Jahre im Normtext',
            correctIndex: 0,
            explanation: '§ 24.',
          },
          {
            prompt: 'Mindestens zwei Personen in öffentlich zugänglichen Bereichen',
            correctIndex: 1,
            explanation: '§ 25 Abs. 1.',
          },
          {
            prompt: 'Das Geldbehältnis darf nicht fest mit dem Boten verbunden sein',
            correctIndex: 1,
            explanation: '§ 25 Abs. 3, damit er bei einem Überfall loslassen kann.',
          },
          {
            prompt: 'Belegtransporte sind wie Geldtransporte durchzuführen',
            correctIndex: 2,
            explanation: '§ 26 Abs. 3.',
          },
          {
            prompt: 'Beim Be- und Entladen muss das Fahrzeug ständig besetzt sein',
            correctIndex: 2,
            explanation: '§ 26 Abs. 5.',
          },
          {
            prompt: 'Türen von Geldschränken dürfen keine Quetsch- und Scherstellen bilden',
            correctIndex: 3,
            explanation: '§ 27 Abs. 2.',
          },
          {
            prompt: 'Überfälle sind unverzüglich per Funk zu melden',
            correctIndex: 2,
            explanation: '§ 26 Abs. 6.',
          },
        ],
      },
      {
        id: 'dg13',
        title: 'Erste Hilfe',
        intro: 'Wähle die richtige Antwort.',
        group: 'Erste Hilfe, Kennzeichnung, Bußgeld',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wie viele Ersthelfer sind bei 2 bis 20 anwesenden Versicherten nötig?',
            options: ['Keiner', 'Einer', 'Fünf Prozent', 'Zehn Prozent'],
            correctIndex: 1,
            explanation: '§ 26 Abs. 1 DGUV V 1.',
          },
          {
            prompt:
              'Wie viele Ersthelfer sind in einem sonstigen Betrieb mit mehr als 20 Versicherten nötig?',
            options: [
              '5 Prozent der Anwesenden',
              '10 Prozent der Anwesenden',
              '20 Prozent',
              'Einer',
            ],
            correctIndex: 1,
            explanation: 'Verwaltung und Handel 5 Prozent, sonst 10 Prozent.',
          },
          {
            prompt: 'Wie lange ist die Erste-Hilfe-Dokumentation verfügbar zu halten?',
            options: ['Ein Jahr', 'Drei Jahre', 'Fünf Jahre', 'Zehn Jahre'],
            correctIndex: 2,
            explanation: '§ 24 Abs. 6, vertraulich behandeln.',
          },
          {
            prompt: 'Ab wie vielen Versicherten ist ein Erste-Hilfe-Raum automatisch Pflicht?',
            options: ['Ab 100', 'Mehr als 1000', 'Ab 50', 'Ab 500'],
            correctIndex: 1,
            explanation: 'Auf Baustellen ab mehr als 50.',
          },
          {
            prompt: 'Wer legt die genauen Verbandkastenmengen fest?',
            options: [
              '§ 25 DGUV V 1',
              'Die DGUV Regel 100-001 und die ASR A4.3',
              'Die IHK',
              'Das Gewerbeamt',
            ],
            correctIndex: 1,
            explanation: '§ 25 sagt nur „in ausreichender Menge“.',
          },
          {
            prompt: 'Wonach richtet sich die Ersthelferzahl im Schichtbetrieb?',
            options: [
              'Nach allen Beschäftigten',
              'Nach den anwesenden Versicherten, in jeder Schicht',
              'Nach dem Jahresdurchschnitt',
              'Nach dem Alter',
            ],
            correctIndex: 1,
            explanation: 'Die Quote muss in jeder Schicht erfüllt sein.',
          },
        ],
      },
      {
        id: 'dg14',
        title: 'Sicherheitszeichen (ASR A1.3)',
        intro: 'Form und Farbe ergeben zusammen die Zeichenart.',
        group: 'Erste Hilfe, Kennzeichnung, Bußgeld',
        type: 'zuordnung',
        categories: [
          'Verbotszeichen',
          'Warnzeichen',
          'Gebotszeichen',
          'Rettungszeichen',
          'Brandschutzzeichen',
        ],
        items: [
          {
            prompt: 'Roter Kreis mit Diagonalbalken',
            correctIndex: 0,
            explanation: 'Rauchen verboten.',
          },
          {
            prompt: 'Gelbes Dreieck mit schwarzem Rand',
            correctIndex: 1,
            explanation: 'Warnung vor elektrischer Spannung.',
          },
          {
            prompt: 'Blauer Kreis ohne Balken',
            correctIndex: 2,
            explanation: 'Gehörschutz benutzen.',
          },
          {
            prompt: 'Grünes Quadrat oder Rechteck',
            correctIndex: 3,
            explanation: 'Notausgang, Erste Hilfe.',
          },
          {
            prompt: 'Rotes Quadrat',
            correctIndex: 4,
            explanation: 'Feuerlöscher.',
          },
          {
            prompt: 'Zutritt für Unbefugte verboten',
            correctIndex: 0,
            explanation: 'Verbotszeichen.',
          },
          {
            prompt: 'Schutzhelm benutzen',
            correctIndex: 2,
            explanation: 'Gebotszeichen, die PSA-Zeichen.',
          },
          {
            prompt: 'Notausgang',
            correctIndex: 3,
            explanation: 'Rettungszeichen, kein Brandschutzzeichen.',
          },
        ],
      },
      {
        id: 'dg15',
        title: 'ASR und Ordnungswidrigkeiten',
        intro: 'Wähle die richtige Antwort.',
        group: 'Erste Hilfe, Kennzeichnung, Bußgeld',
        type: 'auswahl',
        items: [
          {
            prompt: 'Was ist die Vermutungswirkung der ASR?',
            options: [
              'Wer sie anwendet, kann davon ausgehen, die Arbeitsstättenverordnung zu erfüllen',
              'Sie ist ein Gesetz',
              'Sie gilt nur für Beamte',
              'Sie ersetzt das StGB',
            ],
            correctIndex: 0,
            explanation: 'Abweichen ist erlaubt, wenn gleiche Sicherheit erreicht wird.',
          },
          {
            prompt:
              'Ist ein Verstoß allein gegen eine Durchführungsanweisung eine Ordnungswidrigkeit?',
            options: [
              'Ja',
              'Nein, § 28 verweist nur auf Paragrafentext',
              'Nur bei Vorsatz',
              'Nur nachts',
            ],
            correctIndex: 1,
            explanation: 'Die wichtigste Konsequenz der Unterscheidung Normtext und DA.',
          },
          {
            prompt: 'Welche Schuldform genügt für eine Ordnungswidrigkeit nach § 28?',
            options: ['Nur Vorsatz', 'Vorsatz oder Fahrlässigkeit', 'Nur Absicht', 'Keine'],
            correctIndex: 1,
            explanation: 'Schon Fahrlässigkeit genügt.',
          },
          {
            prompt: 'Kommt es auf ein Mehr an Schildern an, um die Sicherheit zu erhöhen?',
            options: [
              'Ja, je mehr desto besser',
              'Nein, Anhäufungen sind zu vermeiden, nicht mehr benötigte Zeichen sind zu entfernen',
              'Nur in Fluren',
              'Nur nachts',
            ],
            correctIndex: 1,
            explanation:
              'Kennzeichnung ist nachrangig und ersetzt keine technische Schutzmaßnahme.',
          },
          {
            prompt: 'Wie ist ein Flucht- und Rettungsplan ausgerichtet?',
            options: [
              'Beliebig',
              'Lagerichtig zum Anbringungsort, mit Standort des Betrachters',
              'Immer nach Norden',
              'Ohne Standort',
            ],
            correctIndex: 1,
            explanation: '„Sie befinden sich hier“, Maßstab vorzugsweise 1:100, mindestens DIN A3.',
          },
        ],
      },
    ],
  },
  {
    id: 'waffenrecht',
    name: 'Waffenrecht',
    groups: [
      {
        id: 'wf1',
        title: 'Drei Stufen: frei, erlaubnispflichtig, verboten',
        intro: '§ 2 WaffG: Entscheidend ist, in welcher Anlage der Gegenstand steht.',
        group: 'Erlaubnisse und Bewachungsgewerbe',
        type: 'zuordnung',
        categories: ['erlaubnisfrei ab 18', 'erlaubnispflichtig', 'verboten'],
        items: [
          {
            prompt: 'Schreckschusspistole (Erwerb und Besitz)',
            correctIndex: 0,
            explanation: 'Ab 18 frei, erst das Führen braucht den Kleinen Waffenschein.',
          },
          {
            prompt: 'Scharfe Pistole',
            correctIndex: 1,
            explanation: 'Waffenbesitzkarte nötig.',
          },
          {
            prompt: 'Schlagring',
            correctIndex: 2,
            explanation: 'Anlage 2 Abschnitt 1: jeder Umgang verboten.',
          },
          {
            prompt: 'Teleskopschlagstock (Erwerb und Besitz)',
            correctIndex: 0,
            explanation: 'Hieb- und Stoßwaffe, ab 18 frei.',
          },
          {
            prompt: 'Wurfstern',
            correctIndex: 2,
            explanation: 'Verboten.',
          },
          {
            prompt: 'Vollautomatische Schusswaffe',
            correctIndex: 2,
            explanation: 'Verboten und ein Verbrechen nach § 51.',
          },
          {
            prompt: 'Gewehr mit Waffenbesitzkarte',
            correctIndex: 1,
            explanation: 'Erlaubnispflichtig.',
          },
          {
            prompt: 'Butterflymesser',
            correctIndex: 2,
            explanation: 'Verboten, Anlage 2 Abschnitt 1.',
          },
        ],
      },
      {
        id: 'wf2',
        title: 'Welches Papier wofür?',
        intro: 'Die Prüfungsfrage, an der viele scheitern.',
        group: 'Erlaubnisse und Bewachungsgewerbe',
        type: 'zuordnung',
        categories: [
          'Waffenbesitzkarte (WBK)',
          'Waffenschein',
          'Kleiner Waffenschein',
          'kein Waffenschein, aber WBK nötig',
        ],
        items: [
          {
            prompt: 'Eine scharfe Waffe kaufen und zu Hause haben',
            correctIndex: 0,
            explanation: '§ 10 Abs. 1 WaffG.',
          },
          {
            prompt: 'Die scharfe Waffe schussbereit draußen mitführen',
            correctIndex: 1,
            explanation: '§ 10 Abs. 4 Satz 1 WaffG.',
          },
          {
            prompt: 'Eine Schreckschusspistole draußen führen',
            correctIndex: 2,
            explanation: '§ 10 Abs. 4 Satz 4 WaffG.',
          },
          {
            prompt: 'Die Waffe ungeladen im verschlossenen Behältnis von A nach B bringen',
            correctIndex: 3,
            explanation:
              'Transport, § 12 Abs. 3 Nr. 2: kein Waffenschein, aber die WBK bleibt nötig.',
          },
          {
            prompt: 'Eine Signalwaffe mit Zulassungszeichen draußen führen',
            correctIndex: 2,
            explanation: 'Kleiner Waffenschein.',
          },
          {
            prompt: 'Eine Reizstoffwaffe draußen führen',
            correctIndex: 2,
            explanation: 'Kleiner Waffenschein.',
          },
        ],
      },
      {
        id: 'wf3',
        title: 'Die fünf Voraussetzungen',
        intro:
          '§ 4 Abs. 1 WaffG: Alle müssen vorliegen. Welche Prüfung gehört zu welcher Voraussetzung?',
        group: 'Erlaubnisse und Bewachungsgewerbe',
        type: 'zuordnung',
        categories: [
          'Mindestalter',
          'Zuverlässigkeit und persönliche Eignung',
          'Sachkunde',
          'Bedürfnis',
          'Haftpflichtversicherung',
        ],
        items: [
          {
            prompt: 'Das 18. Lebensjahr muss vollendet sein.',
            correctIndex: 0,
            explanation: '§ 4 Abs. 1 Nr. 1.',
          },
          {
            prompt: 'Auskünfte beim Bundeszentralregister, der Polizei und dem Verfassungsschutz',
            correctIndex: 1,
            explanation: '§§ 5 und 6.',
          },
          {
            prompt: 'Prüfung über Waffenrecht, Notwehr und Notstand, Waffentechnik',
            correctIndex: 2,
            explanation: '§ 7 WaffG.',
          },
          {
            prompt: 'Ein besonders anzuerkennendes Interesse, im Bewachungsgewerbe über § 28',
            correctIndex: 3,
            explanation: '§ 8 WaffG.',
          },
          {
            prompt: 'Eine Million Euro pauschal, nur beim Waffenschein und bei der Schießerlaubnis',
            correctIndex: 4,
            explanation: 'Nicht bei der WBK.',
          },
          {
            prompt: 'Wiederholung alle drei Jahre',
            correctIndex: 1,
            explanation: '§ 4 Abs. 3.',
          },
          {
            prompt: 'Wiederholung des Bedürfnisses alle fünf Jahre',
            correctIndex: 3,
            explanation: '§ 4 Abs. 4.',
          },
        ],
      },
      {
        id: 'wf4',
        title: 'Waffen im Bewachungsgewerbe (§ 28 WaffG)',
        intro: 'Wähle die richtige Antwort.',
        group: 'Erlaubnisse und Bewachungsgewerbe',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wer ist Inhaber der waffenrechtlichen Erlaubnis?',
            options: ['Die Wachperson', 'Das Bewachungsunternehmen', 'Der Auftraggeber', 'Die IHK'],
            correctIndex: 1,
            explanation: 'Die Wachperson bekommt keinen eigenen Waffenschein, sie wird benannt.',
          },
          {
            prompt: 'Wann darf die Waffe geführt werden?',
            options: [
              'Immer im Dienst',
              'Nur bei der tatsächlichen Durchführung eines konkreten Auftrags',
              'Auch auf dem Heimweg',
              'Nur nachts',
            ],
            correctIndex: 1,
            explanation: '§ 28 Abs. 2. Sonst Straftat nach § 52 Abs. 3 Nr. 5.',
          },
          {
            prompt: 'Was muss geschehen, bevor einer Wachperson die Waffe überlassen wird?',
            options: [
              'Nichts',
              'Die Wachperson wird benannt, und die Behörde stimmt zu',
              'Der Auftraggeber unterschreibt',
              'Eine Schulung bei der IHK',
            ],
            correctIndex: 1,
            explanation: '§ 28 Abs. 3. Sonst Straftat nach § 52 Abs. 3 Nr. 6.',
          },
          {
            prompt: 'Was wird bei der Wachperson geprüft?',
            options: [
              'Bedürfnis und Versicherung',
              'Alter, Zuverlässigkeit, Eignung und Sachkunde',
              'Nur das Alter',
              'Nichts',
            ],
            correctIndex: 1,
            explanation: 'Bedürfnis und Versicherung hat der Unternehmer.',
          },
          {
            prompt: 'Ersetzt die Sachkundeprüfung nach § 34a GewO die waffenrechtliche Sachkunde?',
            options: [
              'Ja',
              'Nein, wer eine Schusswaffe führen soll, braucht zusätzlich die Sachkunde nach § 7 WaffG',
              'Nur teilweise',
              'Nur bei Werkschutz',
            ],
            correctIndex: 1,
            explanation: 'Zwei verschiedene Prüfungen.',
          },
          {
            prompt: 'Wer bekommt nach dem Waffengebrauch eine Anzeige?',
            options: [
              'Niemand',
              'Die für § 34a GewO zuständige Behörde und die Polizei, unverzüglich',
              'Nur der Auftraggeber',
              'Nur die Versicherung',
            ],
            correctIndex: 1,
            explanation: '§ 20 Abs. 2 BewachV, für alle Waffen.',
          },
        ],
      },
      {
        id: 'wf5',
        title: 'Waffe oder keine Waffe?',
        intro: '§ 1 Abs. 2 WaffG: Schusswaffen und tragbare Gegenstände.',
        group: 'Waffen- und Munitionsbegriffe',
        type: 'zuordnung',
        categories: ['Schusswaffe (Nr. 1)', 'tragbarer Gegenstand (Nr. 2)', 'keine Waffe'],
        items: [
          {
            prompt: 'Pistole',
            correctIndex: 0,
            explanation: 'Geschosse werden durch einen Lauf getrieben.',
          },
          {
            prompt: 'Armbrust',
            correctIndex: 0,
            explanation: 'Gleichgestellt, Gerät mit gespeicherter Antriebsenergie.',
          },
          {
            prompt: 'Teleskopschlagstock',
            correctIndex: 1,
            explanation: 'Hieb- und Stoßwaffe.',
          },
          {
            prompt: 'Reizstoffsprühgerät mit Prüfzeichen',
            correctIndex: 1,
            explanation: 'Nr. 2 Buchstabe a, kein gleichgestellter Gegenstand.',
          },
          {
            prompt: 'Küchenmesser',
            correctIndex: 2,
            explanation:
              'Zum Schneiden bestimmt, vom Gesetz nicht als Waffe genannt. Führen regelt § 42a.',
          },
          {
            prompt: 'Schlagring',
            correctIndex: 1,
            explanation: 'Nach Bestimmung eine Waffe, und zwar eine verbotene.',
          },
          {
            prompt: 'Tierabwehrspray mit Pfefferspray (OC)',
            correctIndex: 2,
            explanation: 'Kein Prüfzeichen, keine Waffe im Sinne des WaffG.',
          },
        ],
      },
      {
        id: 'wf6',
        title: 'Waffenarten und Munition',
        intro: 'Ordne die Beschreibung der richtigen Art zu.',
        group: 'Waffen- und Munitionsbegriffe',
        type: 'zuordnung',
        categories: [
          'Langwaffe',
          'Kurzwaffe',
          'Schreckschusswaffe',
          'Signalwaffe',
          'Druckluftwaffe',
        ],
        items: [
          {
            prompt: 'Lauf und Verschluss zusammen über 30 cm und Gesamtlänge über 60 cm',
            correctIndex: 0,
            explanation: 'Nur wer beides erfüllt, ist Langwaffe.',
          },
          {
            prompt: 'Eine lange Waffe mit kurzem Lauf',
            correctIndex: 1,
            explanation: 'Bleibt Kurzwaffe.',
          },
          {
            prompt: 'Verschießt nur Kartuschenmunition ohne Geschoss',
            correctIndex: 2,
            explanation: 'Nr. 2.6, die „Platzpatrone“.',
          },
          {
            prompt: 'Verschießt pyrotechnische Munition, Leucht- und Signalpatronen',
            correctIndex: 3,
            explanation: 'Nr. 2.8.',
          },
          {
            prompt: 'Auch Federdruck- und Kaltgaswaffen gehören dazu',
            correctIndex: 4,
            explanation: 'Nr. 2.9.',
          },
          {
            prompt: 'Jede Waffe, die nicht Langwaffe ist',
            correctIndex: 1,
            explanation: 'Nr. 2.5.',
          },
        ],
      },
      {
        id: 'wf7',
        title: 'Wesentliche Waffenteile',
        intro: 'Setze die Wörter ein.',
        group: 'Waffen- und Munitionsbegriffe',
        type: 'lueckentext',
        textTemplate:
          'Lauf, {0} und Patronenlager sind {1} Teile einer Schusswaffe. Wer einen Lauf erwirbt, braucht dafür dieselbe {2} wie für die {3} Waffe. Ein {4} ist dagegen kein wesentliches Teil.',
        gaps: [
          {
            options: ['Griff', 'Abzug', 'Kolben', 'Verschluss'],
            correctIndex: 3,
          },
          {
            options: ['unwesentliche', 'wesentliche', 'sonstige', 'nebensächliche'],
            correctIndex: 1,
          },
          {
            options: ['Gewerbeanmeldung', 'Haftung', 'Anzeige', 'Erlaubnis'],
            correctIndex: 3,
          },
          {
            options: ['unvollständige', 'vollständige', 'verbotene', 'geladene'],
            correctIndex: 1,
          },
          {
            options: ['Verschluss', 'Lauf', 'Patronenlager', 'Schalldämpfer'],
            correctIndex: 3,
          },
        ],
        explanation:
          'Anlage 1 Abschnitt 1 Unterabschnitt 1 Nr. 1.3: Wesentliche Teile werden rechtlich wie die ganze Waffe behandelt. Der Schalldämpfer ist nur gleichgestellt.',
      },
      {
        id: 'wf8',
        title: 'Umgangsarten und Führen',
        intro: 'Welche Umgangsart liegt vor?',
        group: 'Umgang, Führen und Transport',
        type: 'zuordnung',
        categories: ['Erwerben', 'Besitzen', 'Überlassen', 'Führen'],
        items: [
          {
            prompt: 'Eine Wachperson erlangt die tatsächliche Gewalt über die Dienstwaffe.',
            correctIndex: 0,
            explanation: 'Erwerben: Gewalt erlangen.',
          },
          {
            prompt: 'Sie hat die Waffe in ihrem Besitz, während sie im Objekt ist.',
            correctIndex: 1,
            explanation: 'Gewalt ausüben.',
          },
          {
            prompt: 'Der Schichtleiter gibt ihr die Waffe aus dem Tresor.',
            correctIndex: 2,
            explanation: 'Überlassen: Gewalt einem anderen einräumen.',
          },
          {
            prompt: 'Sie geht damit über das Betriebsgelände hinaus.',
            correctIndex: 3,
            explanation:
              'Außerhalb der Geschäftsräume, des befriedeten Besitztums und der Schießstätte.',
          },
          {
            prompt: 'Sie trägt eine ungeladene Waffe offen in der Fußgängerzone.',
            correctIndex: 3,
            explanation: 'Zum Führen genügt es, die Waffe bei sich zu haben.',
          },
          {
            prompt: 'Der Schichtleiter nimmt die Waffe zurück.',
            correctIndex: 0,
            explanation: 'Er erlangt wieder die tatsächliche Gewalt.',
          },
        ],
      },
      {
        id: 'wf9',
        title: 'Der Transport einer Waffe',
        intro:
          'Bringe die Voraussetzungen und Schritte des Transports in die richtige Reihenfolge.',
        group: 'Umgang, Führen und Transport',
        type: 'reihenfolge',
        items: [
          {
            text: 'Die Waffe wird entladen',
            explanation: 'Sie ist nicht schussbereit.',
          },
          {
            text: 'Sie wird in ein verschlossenes Behältnis gelegt',
            explanation: 'Damit ist sie nicht zugriffsbereit.',
          },
          {
            text: 'Der Transportzweck wird vom Bedürfnis umfasst',
            explanation: 'Sonst bleibt es Führen.',
          },
          {
            text: 'Die Waffenbesitzkarte wird mitgeführt',
            explanation: 'Sie bleibt nötig.',
          },
        ],
      },
      {
        id: 'wf10',
        title: 'Führen oder Transport',
        intro: 'Wähle die richtige Antwort.',
        group: 'Umgang, Führen und Transport',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wann liegt ein Transport nach § 12 Abs. 3 Nr. 2 WaffG vor?',
            options: [
              'Wenn die Waffe nicht schussbereit, nicht zugriffsbereit und zu einem vom Bedürfnis umfassten Zweck befördert wird',
              'Wenn die Waffe geladen ist',
              'Wenn sie offen getragen wird',
              'Immer',
            ],
            correctIndex: 0,
            explanation: 'Fällt eine der drei Bedingungen weg, ist es Führen.',
          },
          {
            prompt: 'Wann ist eine Waffe schussbereit?',
            options: [
              'Wenn sie geladen ist, auch ohne gespannt zu sein',
              'Nur wenn sie gespannt ist',
              'Nur mit gezogenem Abzug',
              'Nie im Koffer',
            ],
            correctIndex: 0,
            explanation: 'Munition in der Trommel, im Magazin oder im Patronenlager.',
          },
          {
            prompt: 'Wann ist eine Waffe nicht zugriffsbereit?',
            options: [
              'Wenn sie in einem verschlossenen Behältnis mitgeführt wird',
              'Wenn sie im Rucksack ist',
              'Wenn sie unter der Jacke liegt',
              'Wenn sie entladen ist',
            ],
            correctIndex: 0,
            explanation: 'Anlage 1 Abschnitt 2 Nr. 13.',
          },
          {
            prompt: 'Wofür gilt die Drei-Handgriffe-Regel?',
            options: ['Für Schusswaffen', 'Nur für Messer', 'Für alle Waffen', 'Für Munition'],
            correctIndex: 1,
            explanation: 'Bei Schusswaffen entscheidet das verschlossene Behältnis.',
          },
          {
            prompt:
              'Eine Wachperson fährt nach Dienstschluss mit der geladenen Dienstwaffe im Handschuhfach heim. Was ist das?',
            options: [
              'Transport',
              'Führen ohne konkreten Auftrag, Straftat nach § 52 Abs. 3 Nr. 5',
              'Erlaubt',
              'Eine Ordnungswidrigkeit',
            ],
            correctIndex: 1,
            explanation: 'Bis zu drei Jahre Freiheitsstrafe oder Geldstrafe.',
          },
          {
            prompt: 'Was muss die Wachperson bei einer Kontrolle der Polizei aushändigen?',
            options: [
              'Nur den Dienstausweis',
              'Personalausweis oder Pass und den Beleg über die Überlassung',
              'Gar nichts',
              'Nur den Waffenschein des Unternehmers',
            ],
            correctIndex: 1,
            explanation: '§ 38 WaffG, aushändigen, nicht nur vorzeigen.',
          },
        ],
      },
      {
        id: 'wf11',
        title: 'Straftat oder Ordnungswidrigkeit?',
        intro: 'Ordne den Verstoß richtig ein.',
        group: 'Verbote, Straftaten und Ordnungswidrigkeiten',
        type: 'zuordnung',
        categories: ['Verbrechen (§ 51)', 'Straftat, Vergehen (§ 52)', 'Ordnungswidrigkeit (§ 53)'],
        items: [
          {
            prompt: 'Besitz einer vollautomatischen Waffe',
            correctIndex: 0,
            explanation: 'Der einzige Verbrechenstatbestand des WaffG.',
          },
          {
            prompt: 'Besitz einer scharfen Schusswaffe ohne Erlaubnis',
            correctIndex: 1,
            explanation: '§ 52 Abs. 3 Nr. 2.',
          },
          {
            prompt: 'Waffenschein zu Hause vergessen',
            correctIndex: 2,
            explanation: '§ 53 Abs. 1 Nr. 20, bis 10.000 Euro.',
          },
          {
            prompt: 'Waffe bei einer öffentlichen Veranstaltung geführt',
            correctIndex: 1,
            explanation: '§ 52 Abs. 3 Nr. 9.',
          },
          {
            prompt: 'Messer bei einer öffentlichen Veranstaltung geführt',
            correctIndex: 2,
            explanation: '§ 53 Abs. 1 Nr. 21a, neu seit 2024.',
          },
          {
            prompt: 'Einhandmesser in der Fußgängerzone geführt',
            correctIndex: 2,
            explanation: '§ 53 Abs. 1 Nr. 21b.',
          },
          {
            prompt: 'Der Wachperson eine Waffe überlassen, bevor die Behörde zugestimmt hat',
            correctIndex: 1,
            explanation: '§ 52 Abs. 3 Nr. 6.',
          },
          {
            prompt: 'Anscheinswaffe entgegen § 42a geführt',
            correctIndex: 2,
            explanation: 'Keine Straftat.',
          },
        ],
      },
      {
        id: 'wf12',
        title: 'Das Führungsverbot nach § 42a',
        intro: 'Was darf wann geführt werden?',
        group: 'Verbote, Straftaten und Ordnungswidrigkeiten',
        type: 'zuordnung',
        categories: [
          'immer verboten (kein berechtigtes Interesse möglich)',
          'mit berechtigtem Interesse erlaubt',
          'im verschlossenen Behältnis erlaubt',
        ],
        items: [
          {
            prompt: 'Anscheinswaffe im Alltag',
            correctIndex: 0,
            explanation: 'Für Anscheinswaffen gibt es kein berechtigtes Interesse.',
          },
          {
            prompt: 'Teleskopschlagstock bei der Berufsausübung',
            correctIndex: 1,
            explanation: 'Berechtigtes Interesse nach § 42a Abs. 3.',
          },
          {
            prompt: 'Einhandmesser des Monteurs bei der Arbeit',
            correctIndex: 1,
            explanation: 'Berufsausübung.',
          },
          {
            prompt: 'Anscheinswaffe auf dem Weg zum Film-Set',
            correctIndex: 2,
            explanation: 'Transport im verschlossenen Behältnis.',
          },
          {
            prompt: 'Einhandmesser nach Feierabend in der Stadt',
            correctIndex: 2,
            explanation: 'Der Grund entfällt, dann nur transportiert im Behältnis.',
          },
          {
            prompt: 'Feststehendes Messer mit 15 cm Klinge in der Fußgängerzone ohne Grund',
            correctIndex: 0,
            explanation: 'Über 12 cm, ohne berechtigtes Interesse verboten.',
          },
        ],
      },
      {
        id: 'wf13',
        title: 'Veranstaltungen, Fernverkehr, Verbotszonen',
        intro: 'Wähle die richtige Antwort.',
        group: 'Verbote, Straftaten und Ordnungswidrigkeiten',
        type: 'auswahl',
        items: [
          {
            prompt: 'Eine Wachperson trägt auf dem Stadtfest ihr Reizstoffsprühgerät. Was gilt?',
            options: [
              'Erlaubt',
              'Verboten nach § 42 Abs. 1, ohne Ausnahmebewilligung eine Straftat',
              'Nur eine Ordnungswidrigkeit',
              'Nur bei Dunkelheit verboten',
            ],
            correctIndex: 1,
            explanation: '§ 52 Abs. 3 Nr. 9.',
          },
          {
            prompt: 'Was ist die Ausnahme für den Dienst bei Veranstaltungen?',
            options: [
              'Der Dienstausweis',
              'Die Ausnahmebewilligung der zuständigen Behörde nach § 42 Abs. 2',
              'Keine',
              'Der Kleine Waffenschein',
            ],
            correctIndex: 1,
            explanation:
              'Die Behörde prüft Zuverlässigkeit, Eignung und ob auf Waffen nicht verzichtet werden kann.',
          },
          {
            prompt: 'Hilft der Kleine Waffenschein in einer Waffenverbotszone?',
            options: [
              'Ja',
              'Nein, er ist ausdrücklich von der Regelausnahme ausgenommen',
              'Nur nachts',
              'Nur für Messer',
            ],
            correctIndex: 1,
            explanation: 'Wer mit Schreckschusswaffe in die Zone geht, handelt ordnungswidrig.',
          },
          {
            prompt: 'Was erlaubt § 42c der Behörde seit 2024?',
            options: [
              'Nichts',
              'Anhalten, Befragen und Durchsuchen auch ohne konkreten Verdacht in diesen Bereichen',
              'Nur Fahrzeugkontrollen',
              'Nur Taschenkontrollen',
            ],
            correctIndex: 1,
            explanation: 'Verdachtsunabhängige Kontrollen.',
          },
          {
            prompt: 'Wer kann Waffenverbotszonen einrichten?',
            options: [
              'Der Sicherheitsdienst',
              'Die Landesregierungen durch Rechtsverordnung',
              'Der Bürgermeister',
              'Die IHK',
            ],
            correctIndex: 1,
            explanation: '§ 42 Abs. 5 WaffG.',
          },
        ],
      },
      {
        id: 'wf14',
        title: 'Einsatzmittel im Wachdienst',
        intro: 'Was darf wie eingesetzt werden?',
        group: 'Einsatzmittel, Wirkung und Aufbewahrung',
        type: 'zuordnung',
        categories: ['zulässig', 'im Dienst verboten', 'absolut verboten'],
        items: [
          {
            prompt: 'Reizstoffsprühgerät mit Prüfzeichen',
            correctIndex: 0,
            explanation: 'Das wichtigste Einsatzmittel.',
          },
          {
            prompt: 'Teleskopschlagstock über das berechtigte Interesse Berufsausübung',
            correctIndex: 0,
            explanation: '§ 42a Abs. 3.',
          },
          {
            prompt: 'Schreckschusswaffe',
            correctIndex: 1,
            explanation: '§ 19 Abs. 4 DGUV V 23, trotz Kleinem Waffenschein.',
          },
          {
            prompt: 'Reizstoffwaffe und Signalwaffe',
            correctIndex: 1,
            explanation: 'Die DA erstreckt das Verbot darauf.',
          },
          {
            prompt: 'Distanz-Elektroimpulsgerät (Taser)',
            correctIndex: 2,
            explanation: 'Die Ausnahme der Nr. 1.3.6 gilt dafür nicht.',
          },
          {
            prompt: 'Elektroimpulsgerät zum Ansetzen mit amtlichem Prüfzeichen',
            correctIndex: 0,
            explanation: 'Nur mit Prüfzeichen.',
          },
          {
            prompt: 'Wurfstern',
            correctIndex: 2,
            explanation: 'Verboten.',
          },
        ],
      },
      {
        id: 'wf15',
        title: 'Eskalationsfolge beim Einsatz von Mitteln',
        intro:
          'Bringe die Stufen vom mildesten bis zum äußersten Mittel in die richtige Reihenfolge.',
        group: 'Einsatzmittel, Wirkung und Aufbewahrung',
        type: 'reihenfolge',
        items: [
          {
            text: 'Ansprechen und Deeskalieren',
            explanation: 'Immer zuerst.',
          },
          {
            text: 'Zurückweichen und Hilfe rufen',
            explanation: 'Wenn möglich.',
          },
          {
            text: 'Körperliche Abwehr',
            explanation: 'Mildeste körperliche Reaktion.',
          },
          {
            text: 'Reizstoffsprühgerät',
            explanation: 'Zulässiges Einsatzmittel.',
          },
          {
            text: 'Schlagstock',
            explanation: 'Härter als Reizstoff.',
          },
          {
            text: 'Schusswaffe: Androhung, Warnschuss, gezielter Schuss nur als äußerstes Mittel',
            explanation:
              'Die Reihenfolge steht in keinem Gesetz, sie folgt aus dem mildesten geeigneten Mittel.',
          },
        ],
      },
      {
        id: 'wf16',
        title: 'Wirkung und Erste Hilfe',
        intro: 'Wähle die richtige Antwort.',
        group: 'Einsatzmittel, Wirkung und Aufbewahrung',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wie lange werden die Augen nach einem Reizstoffeinsatz ausgespült?',
            options: [
              '2 Minuten',
              '10 bis 15 Minuten, danach fachärztlich untersuchen',
              'Gar nicht',
              '1 Stunde',
            ],
            correctIndex: 1,
            explanation: 'Sofort ausspülen.',
          },
          {
            prompt: 'Was gilt bei Hautkontakt mit Reizstoff?',
            options: [
              'Reiben und Öl auftragen',
              'Mindestens 10 Minuten mit fließendem Wasser und Seife abspülen, benetzte Kleidung entfernen',
              'Milch auftragen',
              'Nichts',
            ],
            correctIndex: 1,
            explanation: 'Nicht reiben, keine Öle, Fette oder Milch.',
          },
          {
            prompt: 'Wann ist besondere Vorsicht geboten?',
            options: [
              'Nie',
              'Bei Personen unter Drogen- oder Medikamenteneinfluss und bei Asthma oder Bronchitis',
              'Nur bei Kindern',
              'Nur nachts',
            ],
            correctIndex: 1,
            explanation: 'Hier sind schwere Zwischenfälle dokumentiert.',
          },
          {
            prompt: 'Was gilt für die betroffene Person nach dem Einsatz?',
            options: [
              'Allein lassen',
              'Nie allein lassen, beobachten und im Zweifel den Rettungsdienst rufen',
              'Wegschicken',
              'Einsperren',
            ],
            correctIndex: 1,
            explanation: 'Erste Hilfe ist Pflicht.',
          },
          {
            prompt: 'Welche Reizstoffe sind zulassungsfähig?',
            options: ['OC (Pfeffer)', 'CN und CS', 'Alle', 'Keine'],
            correctIndex: 1,
            explanation: 'OC bekommt kein Prüfzeichen und wird als Tierabwehrspray verkauft.',
          },
        ],
      },
      {
        id: 'wf17',
        title: 'Aufbewahrung',
        intro: 'Wähle die richtige Antwort.',
        group: 'Einsatzmittel, Wirkung und Aufbewahrung',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wer ist für die sichere Aufbewahrung der Waffen im Wachdienst verantwortlich?',
            options: [
              'Die Wachperson allein',
              'Der Gewerbetreibende, er stellt auch die ordnungsgemäße Rückgabe nach dem Dienst sicher',
              'Der Auftraggeber',
              'Die Polizei',
            ],
            correctIndex: 1,
            explanation: '§ 20 Abs. 1 BewachV.',
          },
          {
            prompt: 'Was verlangt § 22 DGUV V 23 mindestens?',
            options: [
              'Waffe und Munition zusammen im Spind',
              'Getrennte Aufbewahrung, Waffen ungeladen, zumindest im Stahlblechschrank mit Sicherheitsschloss',
              'Aufbewahrung im Fahrzeug',
              'Keine Vorgaben',
            ],
            correctIndex: 1,
            explanation: 'Gilt ohne Ausnahme für den Ladezustand.',
          },
          {
            prompt: 'Wofür reicht ein Stahlblechbehältnis mit Schwenkriegelschloss?',
            options: [
              'Für erlaubnispflichtige Munition',
              'Für Langwaffen',
              'Für verbotene Waffen',
              'Für nichts',
            ],
            correctIndex: 0,
            explanation: '§ 13 Abs. 2 Nr. 2 AWaffV.',
          },
          {
            prompt:
              'In welchem Behältnis dürfen Lang- und Kurzwaffen unbegrenzt, auch verbotene, aufbewahrt werden?',
            options: [
              'Widerstandsgrad 0 unter 200 kg',
              'Widerstandsgrad I nach EN 1143-1',
              'Verschlossener Schrank',
              'Nachttisch',
            ],
            correctIndex: 1,
            explanation: '§ 13 Abs. 2 Nr. 5.',
          },
          {
            prompt: 'Welche Pflicht nennt § 36 Abs. 1 WaffG?',
            options: [
              'Waffen sind sichtbar zu lagern',
              'Erforderliche Vorkehrungen, damit Waffen nicht abhandenkommen und Dritte sie nicht unbefugt an sich nehmen',
              'Waffen sind zu verkaufen',
              'Keine',
            ],
            correctIndex: 1,
            explanation: 'Aufbewahrung ist Pflicht.',
          },
        ],
      },
    ],
  },
  {
    id: 'sicherheitstechnik',
    name: 'Sicherheitstechnik',
    groups: [
      {
        id: 'sk1',
        title: 'Die drei Säulen',
        intro: 'Mechanik hält auf, Elektronik meldet, der Mensch handelt.',
        group: 'Grundlagen und Perimeter',
        type: 'zuordnung',
        categories: [
          'mechanische Sicherung',
          'elektronische Sicherung',
          'personelle und organisatorische Maßnahmen',
        ],
        items: [
          {
            prompt: 'Zaun',
            correctIndex: 0,
            explanation: 'Hält auf und kostet Zeit.',
          },
          {
            prompt: 'Einbruchmeldeanlage',
            correctIndex: 1,
            explanation: 'Meldet, hält niemanden auf.',
          },
          {
            prompt: 'Streife',
            correctIndex: 2,
            explanation: 'Der Mensch entscheidet und handelt.',
          },
          {
            prompt: 'Tresor',
            correctIndex: 0,
            explanation: 'Mechanisch.',
          },
          {
            prompt: 'Videoüberwachung',
            correctIndex: 1,
            explanation: 'Erkennt und meldet.',
          },
          {
            prompt: 'Dienstanweisung',
            correctIndex: 2,
            explanation: 'Organisatorisch.',
          },
          {
            prompt: 'Schloss',
            correctIndex: 0,
            explanation: 'Mechanisch.',
          },
          {
            prompt: 'Zutrittskontrolle',
            correctIndex: 1,
            explanation: 'Elektronisch.',
          },
        ],
      },
      {
        id: 'sk2',
        title: 'Das Schutzzonenmodell',
        intro: 'Bringe die Zonen von außen nach innen in die richtige Reihenfolge.',
        group: 'Grundlagen und Perimeter',
        type: 'reihenfolge',
        items: [
          {
            text: 'Perimeter',
            explanation: 'Grundstücksgrenze, erste Hürde.',
          },
          {
            text: 'Peripherie',
            explanation: 'Freifläche zwischen Zaun und Gebäude.',
          },
          {
            text: 'Gebäudehülle',
            explanation: 'Außenhaut mit Türen, Fenstern, Dach, Keller.',
          },
          {
            text: 'Raum',
            explanation: 'Innenräume und Flure.',
          },
          {
            text: 'Wert',
            explanation: 'Das Sicherungsgut selbst.',
          },
        ],
      },
      {
        id: 'sk3',
        title: 'Zone und Technik',
        intro: 'Welche Technik gehört in welche Zone?',
        group: 'Grundlagen und Perimeter',
        type: 'zuordnung',
        categories: ['Perimeter', 'Gebäudehülle', 'Raum', 'Wert'],
        items: [
          {
            prompt: 'Freilandmelder am Zaun',
            correctIndex: 0,
            explanation: 'Erste Hürde.',
          },
          {
            prompt: 'Glasbruchmelder am Fenster',
            correctIndex: 1,
            explanation: 'Außenhaut.',
          },
          {
            prompt: 'Bewegungsmelder im Flur',
            correctIndex: 2,
            explanation: 'Innenräume.',
          },
          {
            prompt: 'Körperschallmelder am Tresor',
            correctIndex: 3,
            explanation: 'Das Sicherungsgut.',
          },
          {
            prompt: 'Magnetkontakt an der Tür',
            correctIndex: 1,
            explanation: 'Gebäudehülle.',
          },
          {
            prompt: 'Tor mit Beleuchtung an der Grundstücksgrenze',
            correctIndex: 0,
            explanation: 'Perimeter.',
          },
          {
            prompt: 'Zutrittskontrolle zum Büroflur',
            correctIndex: 2,
            explanation: 'Raum.',
          },
        ],
      },
      {
        id: 'sk4',
        title: 'Einfriedung und Zutritt',
        intro: 'Wähle die richtige Antwort.',
        group: 'Grundlagen und Perimeter',
        type: 'auswahl',
        items: [
          {
            prompt: 'Was ist die häufigste Schwachstelle eines Zauns?',
            options: [
              'Die Farbe',
              'Das, was davor oder dahinter abgestellt wird, zum Beispiel ein Container',
              'Die Höhe allein',
              'Die Pfosten',
            ],
            correctIndex: 1,
            explanation: 'Ein Container am Zaun ist eine Leiter.',
          },
          {
            prompt: 'Was verhindert die Vereinzelung?',
            options: [
              'Das Betreten',
              'Dass zwei Personen mit einer Berechtigung den Durchgang passieren',
              'Das Verlassen',
              'Den Alarm',
            ],
            correctIndex: 1,
            explanation: 'Eine Person, eine Berechtigung, ein Durchgang.',
          },
          {
            prompt: 'Wie heißt das unbemerkte Mitgehen hinter einem Berechtigten?',
            options: ['Piggybacking', 'Tailgating', 'Phishing', 'Skimming'],
            correctIndex: 1,
            explanation: 'Piggybacking ist dagegen das bewusste Mitnehmen.',
          },
          {
            prompt: 'Wann ist ein Notausgang zu verschließen?',
            options: [
              'Nachts',
              'Nie, der Schutz von Menschenleben geht vor dem Einbruchschutz',
              'Am Wochenende',
              'Bei Alarm',
            ],
            correctIndex: 1,
            explanation: 'Notausgänge müssen von innen immer öffnen.',
          },
          {
            prompt: 'Was gilt für Vereinzelungsanlagen im Gefahrenfall?',
            options: [
              'Sie bleiben verriegelt',
              'Sie müssen den Fluchtweg freigeben',
              'Sie schalten sich ab und melden nichts',
              'Sie sperren alle Türen',
            ],
            correctIndex: 1,
            explanation: 'Eine Anlage, die im Brandfall blockiert, ist unzulässig.',
          },
          {
            prompt: 'Welche Öffnungen sind zu sichern?',
            options: [
              'Nur Türen',
              'Jede Öffnung, die von außen ohne Hilfsmittel erreichbar ist oder weniger als vier Meter über dem Boden liegt',
              'Nur Fenster im Erdgeschoss',
              'Nur große Öffnungen',
            ],
            correctIndex: 1,
            explanation: 'Maßgeblich ist die Erreichbarkeit, nicht die Größe.',
          },
        ],
      },
      {
        id: 'sk5',
        title: 'Tailgating oder Piggybacking?',
        intro: 'Wer lässt wen durch?',
        group: 'Grundlagen und Perimeter',
        type: 'zuordnung',
        categories: ['Tailgating', 'Piggybacking'],
        items: [
          {
            prompt:
              'Ein Unbefugter schlüpft dicht hinter einer Mitarbeiterin durch die Tür, sie merkt nichts.',
            correctIndex: 0,
            explanation: 'Unbemerkt.',
          },
          {
            prompt: 'Ein Mitarbeiter hält aus Höflichkeit die Tür für einen Fremden auf.',
            correctIndex: 1,
            explanation: 'Bewusstes Mitnehmen.',
          },
          {
            prompt: 'Ein Besucher folgt unauffällig einem Lieferanten ins Gebäude.',
            correctIndex: 0,
            explanation: 'Tailgating.',
          },
          {
            prompt: 'Ein Kollege nimmt seinen Freund ohne Ausweis mit hinein.',
            correctIndex: 1,
            explanation: 'Piggybacking.',
          },
        ],
      },
      {
        id: 'sk6',
        title: 'Widerstandsklassen RC',
        intro: 'DIN EN 1627: Geprüft wird der Zeitgewinn gegen einen unterstellten Täter.',
        group: 'Mechanische Sicherung',
        type: 'zuordnung',
        categories: ['RC 1 N', 'RC 2', 'RC 3', 'RC 4', 'RC 5'],
        items: [
          {
            prompt: 'Vorwiegend Vandalismus und körperliche Gewalt, geringer Schutz',
            correctIndex: 0,
            explanation: 'Treten, Springen, Hochschieben.',
          },
          {
            prompt:
              'Einfache Werkzeuge wie Schraubendreher, Keil und Zange, mit angriffhemmender Verglasung',
            correctIndex: 1,
            explanation: 'Wohnungen, kleine Gewerbeobjekte.',
          },
          {
            prompt: 'Zusätzlich zweiter Schraubendreher und Kuhfuß',
            correctIndex: 2,
            explanation: 'Gewerbliche Objekte.',
          },
          {
            prompt: 'Säge- und Schlagwerkzeuge, Beil, Meißel, Akku-Bohrmaschine',
            correctIndex: 3,
            explanation: 'Höherwertige Objekte.',
          },
          {
            prompt: 'Elektrowerkzeuge wie Bohrmaschine, Säbelsäge, Winkelschleifer',
            correctIndex: 4,
            explanation: 'Hochsicherheitsbereiche.',
          },
        ],
      },
      {
        id: 'sk7',
        title: 'Schließanlagen',
        intro: 'Welche Anlage ist gemeint?',
        group: 'Mechanische Sicherung',
        type: 'zuordnung',
        categories: ['Zentralschlossanlage', 'Hauptschlüsselanlage', 'Generalhauptschlüsselanlage'],
        items: [
          {
            prompt: 'Viele Einzelschlüssel öffnen eine gemeinsame Haustür.',
            correctIndex: 0,
            explanation: 'Haustür eines Mehrfamilienhauses.',
          },
          {
            prompt: 'Jeder Einzelschlüssel öffnet nur seine Tür, der Hauptschlüssel alle.',
            correctIndex: 1,
            explanation: 'Betrieb mit Hausmeisterschlüssel.',
          },
          {
            prompt: 'Zusätzlich Gruppenschlüssel unter einem Generalhauptschlüssel.',
            correctIndex: 2,
            explanation: 'Werksgelände mit mehreren Gebäuden.',
          },
        ],
      },
      {
        id: 'sk8',
        title: 'Sicherheitsglas',
        intro: 'Welches Schutzziel hat welches Glas?',
        group: 'Mechanische Sicherung',
        type: 'zuordnung',
        categories: [
          'durchwurfhemmend (P1A bis P5A)',
          'durchbruchhemmend (P6B bis P8B)',
          'durchschusshemmend (BR, SG)',
        ],
        items: [
          {
            prompt: 'Der Stein prallt ab, geprüft mit dem Kugelfall.',
            correctIndex: 0,
            explanation: 'DIN EN 356.',
          },
          {
            prompt: 'Axtschläge, gezählt wird die Zahl der Schläge bis zur Öffnung.',
            correctIndex: 1,
            explanation: 'DIN EN 356.',
          },
          {
            prompt: 'Beschuss mit festgelegten Waffen und Munition.',
            correctIndex: 2,
            explanation: 'DIN EN 1063.',
          },
          {
            prompt: 'SG 1 und SG 2 stehen für Schrotflinte.',
            correctIndex: 2,
            explanation: 'DIN EN 1063.',
          },
          {
            prompt: 'Gegen Einbruch mit Axt, aber nur mit Rahmen, der mithält.',
            correctIndex: 1,
            explanation: 'Die Klasse nützt nur, wenn Rahmen und Verankerung mithalten.',
          },
        ],
      },
      {
        id: 'sk9',
        title: 'Wertbehältnisse',
        intro: 'Wähle die richtige Antwort.',
        group: 'Mechanische Sicherung',
        type: 'auswahl',
        items: [
          {
            prompt: 'Welche Norm gilt für Wertschutzschränke?',
            options: ['DIN EN 14450', 'DIN EN 1143-1', 'DIN EN 1627', 'DIN EN 356'],
            correctIndex: 1,
            explanation: 'Grade 0 bis VI bei Schränken, die Norm führt insgesamt 0 bis XIII.',
          },
          {
            prompt: 'Welche Klassen hat der Sicherheitsschrank?',
            options: ['S 1 und S 2 nach DIN EN 14450', 'RC 1 bis RC 6', 'P1A bis P8B', 'A bis C'],
            correctIndex: 0,
            explanation: 'Grundschutz gegen Gelegenheitstäter.',
          },
          {
            prompt: 'Wann ist die Verankerung eines Schranks vorgeschrieben?',
            options: [
              'Immer',
              'Unterhalb einer Masse von 1000 Kilogramm',
              'Ab 5000 Kilogramm',
              'Nie',
            ],
            correctIndex: 1,
            explanation: 'Leichte Schränke werden mitgenommen statt geöffnet.',
          },
          {
            prompt: 'Wo wird der Schlüssel eines Tresors aufbewahrt?',
            options: [
              'In der Schublade daneben',
              'Niemals am Behältnis oder in der Schublade daneben',
              'Am Behältnis',
              'Im Schloss',
            ],
            correctIndex: 1,
            explanation: 'Auch der Code nicht.',
          },
          {
            prompt: 'Was sagt der Widerstandsgrad aus?',
            options: [
              'Die Farbe',
              'Wie lange ein Behältnis einem Angriff standhält',
              'Das Gewicht',
              'Den Preis',
            ],
            correctIndex: 1,
            explanation: 'Er ist Grundlage für die Versicherungssumme.',
          },
        ],
      },
      {
        id: 'sk10',
        title: 'Identifikationsmerkmale',
        intro: 'Besitz, Wissen oder Sein?',
        group: 'Zutritt und Video',
        type: 'zuordnung',
        categories: ['Besitz', 'Wissen', 'Sein (Biometrie)'],
        items: [
          {
            prompt: 'Transponder',
            correctIndex: 0,
            explanation: 'Kann verloren oder weitergegeben werden.',
          },
          {
            prompt: 'PIN',
            correctIndex: 1,
            explanation: 'Kann verraten oder abgeschaut werden.',
          },
          {
            prompt: 'Fingerabdruck',
            correctIndex: 2,
            explanation: 'Nicht änderbar, Datenschutz beachten.',
          },
          {
            prompt: 'Ausweis',
            correctIndex: 0,
            explanation: 'Besitz.',
          },
          {
            prompt: 'Passwort',
            correctIndex: 1,
            explanation: 'Wissen.',
          },
          {
            prompt: 'Irisbild',
            correctIndex: 2,
            explanation: 'Biometrie.',
          },
          {
            prompt: 'Schlüssel',
            correctIndex: 0,
            explanation: 'Besitz.',
          },
        ],
      },
      {
        id: 'sk11',
        title: 'Zutrittskontrolle und Video',
        intro: 'Wähle die richtige Antwort.',
        group: 'Zutritt und Video',
        type: 'auswahl',
        items: [
          {
            prompt: 'Was ist eine Zwei-Faktor-Authentisierung?',
            options: [
              'Zwei Passwörter',
              'Zwei Merkmale aus verschiedenen Gruppen, zum Beispiel Ausweis und PIN',
              'Zwei Ausweise',
              'Zwei Türen',
            ],
            correctIndex: 1,
            explanation: 'Zwei Passwörter sind kein zweiter Faktor.',
          },
          {
            prompt: 'Wo dürfen niemals Kameras eingesetzt werden?',
            options: [
              'Im Eingang',
              'In Umkleiden, Toiletten und Sanitärräumen',
              'Auf dem Parkplatz',
              'Im Lager',
            ],
            correctIndex: 1,
            explanation: '§ 201a StGB.',
          },
          {
            prompt: 'Welche Rechtsgrundlage nutzt die Videoüberwachung in der Regel?',
            options: [
              'Einwilligung aller',
              'Berechtigtes Interesse, Art. 6 Abs. 1 Buchstabe f DSGVO, mit Abwägung',
              'Gar keine',
              'Ein Gesetz des Landes',
            ],
            correctIndex: 1,
            explanation: 'Mit Abwägung gegen die Interessen der Gefilmten.',
          },
          {
            prompt: 'Wo muss der Hinweis auf die Überwachung stehen?',
            options: ['Im Büro', 'Vor dem überwachten Bereich', 'Im Internet', 'Gar nicht nötig'],
            correctIndex: 1,
            explanation: 'Art. 13 DSGVO.',
          },
          {
            prompt: 'Wie lange werden Aufnahmen als Richtwert gespeichert?',
            options: ['72 Stunden', '1 Jahr', '1 Monat', '10 Jahre'],
            correctIndex: 0,
            explanation: 'Nur so lange wie erforderlich.',
          },
          {
            prompt:
              'Wer ist zu beteiligen, wenn Zutrittsprotokolle ausgewertet werden und ein Betriebsrat besteht?',
            options: [
              'Der Betriebsrat nach § 87 Abs. 1 Nr. 6 BetrVG',
              'Die Polizei',
              'Das Finanzamt',
              'Niemand',
            ],
            correctIndex: 0,
            explanation: 'Keine Verhaltens- und Leistungskontrolle.',
          },
        ],
      },
      {
        id: 'sk12',
        title: 'Erkennungsstufen der Videoüberwachung',
        intro:
          'Bringe die Stufen nach DIN EN 62676-4 vom geringsten zum höchsten Anspruch in Reihenfolge.',
        group: 'Zutritt und Video',
        type: 'reihenfolge',
        items: [
          {
            text: 'Überwachen: Tut sich überhaupt etwas?',
            explanation: 'Niedrigste Stufe.',
          },
          {
            text: 'Erfassen: Eine Person ist im Bild.',
            explanation: 'Person erkannt.',
          },
          {
            text: 'Beobachten: Was tut die Person?',
            explanation: 'Handlung sichtbar.',
          },
          {
            text: 'Erkennen: Es ist dieselbe Person wie vorher.',
            explanation: 'Wiedererkennung.',
          },
          {
            text: 'Identifizieren: Wer ist die Person?',
            explanation: 'Identität.',
          },
          {
            text: 'Überprüfen: Einzelheiten wie Schrift oder Gesichtszüge.',
            explanation: 'Höchste Anforderung.',
          },
        ],
      },
      {
        id: 'sk13',
        title: 'Meldeanlagen',
        intro: 'Welche Anlage meldet was?',
        group: 'Meldeanlagen',
        type: 'zuordnung',
        categories: ['EMA', 'ÜMA', 'BMA', 'StMA'],
        items: [
          {
            prompt: 'Unbefugtes Eindringen',
            correctIndex: 0,
            explanation: 'Einbruchmeldeanlage.',
          },
          {
            prompt: 'Überfall, immer stiller Alarm',
            correctIndex: 1,
            explanation: 'Überfallmeldeanlage.',
          },
          {
            prompt: 'Rauch, Wärme, Flammen',
            correctIndex: 2,
            explanation: 'Brandmeldeanlage.',
          },
          {
            prompt: 'Stromausfall oder Ausfall der Kühlung',
            correctIndex: 3,
            explanation: 'Störungsmeldeanlage.',
          },
          {
            prompt: 'Wassereinbruch oder Serverausfall',
            correctIndex: 3,
            explanation: 'Störungsmeldeanlage.',
          },
          {
            prompt: 'Glasbruch am Fenster',
            correctIndex: 0,
            explanation: 'Einbruchmeldeanlage.',
          },
        ],
      },
      {
        id: 'sk14',
        title: 'Aufbau einer Gefahrenmeldeanlage',
        intro: 'Bringe die Bestandteile in der Reihenfolge des Signalwegs.',
        group: 'Meldeanlagen',
        type: 'reihenfolge',
        items: [
          {
            text: 'Melder erfasst die Gefahrenkenngröße',
            explanation: 'Beginn der Kette.',
          },
          {
            text: 'Übertragungsweg führt das Signal zur Zentrale',
            explanation: 'Weitergabe.',
          },
          {
            text: 'Zentrale wertet aus und löst aus',
            explanation: 'Entscheidung.',
          },
          {
            text: 'Alarmierungseinrichtung meldet nach innen oder außen',
            explanation: 'Ende der Kette.',
          },
        ],
      },
      {
        id: 'sk15',
        title: 'Melder und Überwachungsarten',
        intro: 'Welcher Melder gehört zu welcher Überwachungsart?',
        group: 'Meldeanlagen',
        type: 'zuordnung',
        categories: ['Außenhautüberwachung', 'Fallenüberwachung', 'Schwerpunktüberwachung'],
        items: [
          {
            prompt: 'Magnetkontakt',
            correctIndex: 0,
            explanation: 'Meldet beim Öffnen.',
          },
          {
            prompt: 'Glasbruchmelder',
            correctIndex: 0,
            explanation: 'Meldet beim Durchbrechen.',
          },
          {
            prompt: 'Bewegungsmelder',
            correctIndex: 1,
            explanation: 'Überwacht Wege, die der Täter nehmen muss.',
          },
          {
            prompt: 'Lichtschranke',
            correctIndex: 1,
            explanation: 'Fallenüberwachung.',
          },
          {
            prompt: 'Körperschallmelder am Tresor',
            correctIndex: 2,
            explanation: 'Überwacht das Sicherungsgut.',
          },
          {
            prompt: 'Riegelschaltkontakt',
            correctIndex: 2,
            explanation: 'Schwerpunkt.',
          },
        ],
      },
      {
        id: 'sk16',
        title: 'Alarmarten und Scharfschaltung',
        intro: 'Wähle die richtige Antwort.',
        group: 'Meldeanlagen',
        type: 'auswahl',
        items: [
          {
            prompt: 'Welche Alarmart wird bei einem Überfall verwendet?',
            options: ['Internalarm', 'Externalarm', 'Stiller Alarm', 'Sirene'],
            correctIndex: 2,
            explanation: 'Der Täter darf es nicht merken.',
          },
          {
            prompt: 'Wohin geht der Fernalarm?',
            options: ['Nur ins Objekt', 'Zur Leitstelle', 'Zum Nachbarn', 'Zur Presse'],
            correctIndex: 1,
            explanation: 'Zur Intervention.',
          },
          {
            prompt: 'Was bedeutet Zwangsläufigkeit?',
            options: [
              'Scharf schalten ist nur möglich, wenn der Bereich vollständig verschlossen und kein Melder ausgelöst ist',
              'Die Anlage schaltet sich von selbst ein',
              'Alle Türen sind offen',
              'Der Alarm ist immer laut',
            ],
            correctIndex: 0,
            explanation: 'Und die Tür lässt sich erst bei unscharfer Anlage öffnen.',
          },
          {
            prompt: 'Was ist ein Täuschungsalarm?',
            options: [
              'Ursache liegt in der Anlage',
              'Ein echtes, aber harmloses Ereignis wie ein Tier oder Luftzug löst aus',
              'Ein echter Einbruch',
              'Ein Stromausfall',
            ],
            correctIndex: 1,
            explanation:
              'Fehlalarm: Ursache in Anlage oder Bedienung. Falschalarm ist der Oberbegriff.',
          },
          {
            prompt: 'Welche VdS-Klasse gilt für Banken und Juweliere?',
            options: ['A', 'B', 'C', 'D'],
            correctIndex: 2,
            explanation: 'Klasse C: hohes Risiko.',
          },
          {
            prompt: 'Was ist der Handfeuermelder?',
            options: [
              'Ein automatischer Melder',
              'Der einzige nichtautomatische Melder, er setzt eine anwesende Person voraus',
              'Ein Rauchmelder',
              'Ein Flammenmelder',
            ],
            correctIndex: 1,
            explanation: 'Deshalb gehört zu jeder Unterweisung, wo er hängt.',
          },
        ],
      },
      {
        id: 'sk17',
        title: 'Brandmelder',
        intro: 'Welcher Melder passt wohin?',
        group: 'Meldeanlagen',
        type: 'zuordnung',
        categories: ['optischer Rauchmelder', 'Wärmemelder', 'Flammenmelder', 'Handfeuermelder'],
        items: [
          {
            prompt: 'Standard, reagiert auf Schwelbrände',
            correctIndex: 0,
            explanation: 'Streulicht an Rauchpartikeln.',
          },
          {
            prompt: 'Küche und Werkstatt, wo Rauch normal ist',
            correctIndex: 1,
            explanation: 'Feste Maximaltemperatur oder schneller Anstieg.',
          },
          {
            prompt: 'Große Hallen und Tanklager',
            correctIndex: 2,
            explanation: 'Infrarot- oder Ultraviolettstrahlung.',
          },
          {
            prompt: 'An Flucht- und Rettungswegen, wirkt nur wenn jemand da ist',
            correctIndex: 3,
            explanation: 'Von Hand ausgelöst.',
          },
        ],
      },
      {
        id: 'sk18',
        title: 'EDV-Sicherheit',
        intro: 'Wähle die richtige Antwort.',
        group: 'EDV, Kontrolle und Leitstelle',
        type: 'auswahl',
        items: [
          {
            prompt: 'Welche drei Schutzziele gibt es?',
            options: [
              'Vertraulichkeit, Integrität, Verfügbarkeit',
              'Preis, Qualität, Menge',
              'Farbe, Form, Größe',
              'Zutritt, Zugang, Zugriff',
            ],
            correctIndex: 0,
            explanation: 'CIA.',
          },
          {
            prompt: 'Ein offener Bildschirm verletzt welches Schutzziel?',
            options: ['Vertraulichkeit', 'Integrität', 'Verfügbarkeit', 'Keines'],
            correctIndex: 0,
            explanation: 'Nur Befugte sollen die Daten sehen.',
          },
          {
            prompt: 'Ein Stromausfall oder Verschlüsselungsangriff verletzt welches Schutzziel?',
            options: ['Vertraulichkeit', 'Integrität', 'Verfügbarkeit', 'Keines'],
            correctIndex: 2,
            explanation: 'Die Daten sind nicht da, wenn man sie braucht.',
          },
          {
            prompt: 'Manipulation und Schadsoftware verletzen welches Schutzziel?',
            options: ['Vertraulichkeit', 'Integrität', 'Verfügbarkeit', 'Keines'],
            correctIndex: 1,
            explanation: 'Die Daten sind nicht mehr unverändert und richtig.',
          },
          {
            prompt: 'Was ist die Gegenmaßnahme gegen Social Engineering?',
            options: [
              'Eine bessere Firewall',
              'Rückfrage über eine bekannte Nummer und Beharren auf dem Verfahren',
              'Mehr Passwörter',
              'Schneller handeln',
            ],
            correctIndex: 1,
            explanation: 'Der Angreifer erzeugt Zeitdruck.',
          },
          {
            prompt: 'Was gehört zu Clean Desk?',
            options: [
              'Alles offen liegen lassen',
              'Keine Unterlagen und Datenträger offen liegen lassen, Bildschirm beim Verlassen sperren',
              'Passwörter notieren',
              'Fremde Sticks anschließen',
            ],
            correctIndex: 1,
            explanation: 'Und Passwörter werden nicht geteilt.',
          },
        ],
      },
      {
        id: 'sk19',
        title: 'Kontrollgang, Leitstelle, Alleinarbeit',
        intro: 'Wähle die richtige Antwort.',
        group: 'EDV, Kontrolle und Leitstelle',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wozu dient ein Wächterkontrollsystem?',
            options: [
              'Zur Leistungskontrolle',
              'Zum Nachweis, dass die vereinbarten Kontrollgänge stattgefunden haben',
              'Zur Überwachung der Pausen',
              'Zum Zählen der Besucher',
            ],
            correctIndex: 1,
            explanation: 'Zweck ist der Nachweis, nicht die Leistungskontrolle.',
          },
          {
            prompt: 'Soll der Kontrollgang immer in derselben Reihenfolge laufen?',
            options: [
              'Ja',
              'Nein, sonst kennt ihn der Täter besser als die Wachperson',
              'Nur nachts',
              'Nur am Wochenende',
            ],
            correctIndex: 1,
            explanation: 'Variieren.',
          },
          {
            prompt: 'Was macht die Interventionskraft zuerst?',
            options: [
              'Hineinstürmen',
              'Anfahren, erkunden und die Lage melden, bei Hinweis auf Täter die Polizei abwarten',
              'Den Täter stellen',
              'Das Objekt verlassen',
            ],
            correctIndex: 1,
            explanation: 'Eigensicherung geht vor.',
          },
          {
            prompt: 'Was ist die Totmannschaltung?',
            options: [
              'Eine Notruftaste',
              'Wer in festgelegten Abständen nicht quittiert, löst automatisch Alarm aus',
              'Ein Schloss',
              'Ein Funkgerät',
            ],
            correctIndex: 1,
            explanation: 'Willensunabhängige Auslösung.',
          },
          {
            prompt: 'Welche Auslösung ist die Notruftaste?',
            options: ['Willensabhängig', 'Willensunabhängig', 'Zufällig', 'Keine'],
            correctIndex: 0,
            explanation: 'Die Person löst selbst aus.',
          },
          {
            prompt: 'Was prüft die Leitstelle, bevor sie eine Interventionskraft losschickt?',
            options: [
              'Gar nichts',
              'Sie verifiziert den Alarm, zum Beispiel per Video, Rückruf oder Nachbarmelder',
              'Nur die Uhrzeit',
              'Den Strompreis',
            ],
            correctIndex: 1,
            explanation: 'Alarm, Übertragung, Verifikation, Intervention, Eskalation.',
          },
        ],
      },
      {
        id: 'sk20',
        title: 'Die Alarmkette',
        intro: 'Bringe die Schritte vom Melder bis zum Einsatz in die richtige Reihenfolge.',
        group: 'EDV, Kontrolle und Leitstelle',
        type: 'reihenfolge',
        items: [
          {
            text: 'Alarm wird in der Anlage ausgelöst',
            explanation: 'Der Anfang.',
          },
          {
            text: 'Übertragung zur Leitstelle',
            explanation: 'Über die Übertragungseinrichtung.',
          },
          {
            text: 'Verifikation durch die Leitstelle',
            explanation: 'Video, Rückruf, Nachbarmelder.',
          },
          {
            text: 'Intervention: Interventionskraft fährt an und erkundet',
            explanation: 'Vor Ort.',
          },
          {
            text: 'Eskalation: bei Bedarf Polizei, Feuerwehr, Auftraggeber',
            explanation: 'Das Ende der Kette.',
          },
        ],
      },
      {
        id: 'sk21',
        title: 'Funk',
        intro: 'Analog oder digital?',
        group: 'Kommunikation und Funk',
        type: 'zuordnung',
        categories: ['analog', 'digital'],
        items: [
          {
            prompt: 'Die Sprachqualität nimmt mit der Entfernung langsam ab, wird rauschig.',
            correctIndex: 0,
            explanation: 'Bleibt aber verständlich.',
          },
          {
            prompt: 'Bleibt bis zur Reichweitengrenze gleich gut, bricht dann ab.',
            correctIndex: 1,
            explanation: 'Ohne Vorwarnung.',
          },
          {
            prompt: 'Mit einem handelsüblichen Scanner mithörbar.',
            correctIndex: 0,
            explanation: 'Schlechte Abhörsicherheit.',
          },
          {
            prompt: 'Verschlüsselung, Statusmeldungen und Notruftaste sind möglich.',
            correctIndex: 1,
            explanation: 'Mehr Funktionen.',
          },
          {
            prompt: 'Günstige Geräte.',
            correctIndex: 0,
            explanation: 'Geringere Kosten.',
          },
          {
            prompt: 'Höhere Anschaffung.',
            correctIndex: 1,
            explanation: 'Dafür bessere Kanalausnutzung.',
          },
        ],
      },
      {
        id: 'sk22',
        title: 'Betriebsfunk oder Bündelfunk?',
        intro: 'Welche Funkart ist gemeint?',
        group: 'Kommunikation und Funk',
        type: 'zuordnung',
        categories: ['Betriebsfunk', 'Bündelfunk'],
        items: [
          {
            prompt: 'Eigenes Funknetz des Unternehmens auf zugeteilten Frequenzen',
            correctIndex: 0,
            explanation: 'Unabhängig vom Netzbetreiber.',
          },
          {
            prompt: 'Mehrere Nutzergruppen teilen sich ein Bündel von Kanälen',
            correctIndex: 1,
            explanation: 'Bessere Auslastung.',
          },
          {
            prompt: 'Keine Gebühr pro Gespräch',
            correctIndex: 0,
            explanation: 'Vorteil des Betriebsfunks.',
          },
          {
            prompt: 'Laufende Kosten und Abhängigkeit vom Netzbetreiber',
            correctIndex: 1,
            explanation: 'Nachteil.',
          },
          {
            prompt: 'Geografisch begrenzter Zuteilungsbereich',
            correctIndex: 0,
            explanation: 'Nachteil.',
          },
          {
            prompt: 'Große Reichweite, freie Kanalzuteilung',
            correctIndex: 1,
            explanation: 'Vorteil.',
          },
        ],
      },
      {
        id: 'sk23',
        title: 'Funkdisziplin und Notruf',
        intro: 'Wähle die richtige Antwort.',
        group: 'Kommunikation und Funk',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wen nennt man beim Funkspruch zuerst?',
            options: ['Sich selbst', 'Den Gerufenen, dann sich selbst', 'Den Ort', 'Die Uhrzeit'],
            correctIndex: 1,
            explanation: 'Zuerst der Gerufene.',
          },
          {
            prompt: 'Wann darf gesprochen werden?',
            options: [
              'Jederzeit',
              'Erst hören, dann sprechen, nie in ein laufendes Gespräch',
              'Immer gleichzeitig',
              'Nur laut',
            ],
            correctIndex: 1,
            explanation: 'Funkdisziplin.',
          },
          {
            prompt: 'Welche Nummer wird bei Gefahr für Leben und Gesundheit gewählt?',
            options: ['110', '112', '116', '0800'],
            correctIndex: 1,
            explanation: 'Auch bei digitalem Betriebsfunk. Bei Straftaten die 110.',
          },
          {
            prompt: 'Warum nichts Vertrauliches funken?',
            options: [
              'Weil es teuer ist',
              'Funk ist mithörbar',
              'Weil der Akku leer wird',
              'Weil es verboten ist',
            ],
            correctIndex: 1,
            explanation: 'Nichts senden, was nicht jeder hören darf.',
          },
          {
            prompt: 'Was ist vor Dienstbeginn zu prüfen?',
            options: ['Nur der Name', 'Funktionsprobe und Akkuzustand', 'Der Preis', 'Nichts'],
            correctIndex: 1,
            explanation: 'Und Ersatzakku mitführen.',
          },
        ],
      },
      {
        id: 'sk24',
        title: 'Brandklassen',
        intro: 'Welche Brandklasse ist gemeint?',
        group: 'Brandschutz',
        type: 'zuordnung',
        categories: [
          'Brandklasse A',
          'Brandklasse B',
          'Brandklasse C',
          'Brandklasse D',
          'Brandklasse F',
        ],
        items: [
          {
            prompt: 'Holz, Papier, Textilien, Kohle',
            correctIndex: 0,
            explanation: 'Feste Stoffe, die Glut bilden.',
          },
          {
            prompt: 'Benzin, Lacke, Wachs',
            correctIndex: 1,
            explanation: 'Flüssige oder flüssig werdende Stoffe.',
          },
          {
            prompt: 'Propan, Erdgas, Wasserstoff',
            correctIndex: 2,
            explanation: 'Gase, zuerst die Zufuhr absperren.',
          },
          {
            prompt: 'Magnesium, Aluminium, Natrium',
            correctIndex: 3,
            explanation: 'Metalle, niemals Wasser.',
          },
          {
            prompt: 'Speiseöl in der Fritteuse',
            correctIndex: 4,
            explanation: 'Fettbrandlöscher.',
          },
          {
            prompt: 'Alter Sessel mit Polster',
            correctIndex: 0,
            explanation: 'Feste Stoffe.',
          },
        ],
      },
      {
        id: 'sk25',
        title: 'Löschen',
        intro: 'Wähle die richtige Antwort.',
        group: 'Brandschutz',
        type: 'auswahl',
        items: [
          {
            prompt: 'Was passiert bei Wasser auf Fettbrand?',
            options: [
              'Der Brand erlischt',
              'Das Wasser verdampft schlagartig und schleudert brennendes Fett durch den Raum',
              'Nichts',
              'Das Fett erstarrt',
            ],
            correctIndex: 1,
            explanation: 'Fettexplosion.',
          },
          {
            prompt: 'Was passiert bei Wasser auf Metallbrand?',
            options: [
              'Der Brand erlischt',
              'Es entsteht Wasserstoff, der explodiert',
              'Nichts',
              'Der Brand wird kleiner',
            ],
            correctIndex: 1,
            explanation: 'Metallbrandpulver oder trockener Sand.',
          },
          {
            prompt: 'Wie geht man an einen Brand heran?',
            options: [
              'Mit dem Wind im Gesicht',
              'Mit dem Wind im Rücken',
              'Von der Seite',
              'Gegen den Wind',
            ],
            correctIndex: 1,
            explanation: 'Und mehrere Löscher gleichzeitig einsetzen.',
          },
          {
            prompt: 'Wie werden Flächenbrände gelöscht?',
            options: [
              'Von hinten nach vorne',
              'Von vorne nach hinten, das Brandgut ablöschen',
              'Nur die Flamme',
              'Von oben',
            ],
            correctIndex: 1,
            explanation: 'Nicht die Flamme löschen.',
          },
          {
            prompt: 'Wie werden Tropf- und Fließbrände gelöscht?',
            options: ['Von unten nach oben', 'Von oben nach unten', 'Gar nicht', 'Mit Wasser'],
            correctIndex: 1,
            explanation: 'Gegenstück zum Flächenbrand.',
          },
          {
            prompt: 'Gibt es die Brandklasse E noch?',
            options: [
              'Ja',
              'Nein, Brände in elektrischen Anlagen werden nach dem brennenden Stoff eingeordnet',
              'Nur in Hallen',
              'Nur in Bayern',
            ],
            correctIndex: 1,
            explanation: 'Entscheidend ist der Sicherheitsabstand auf dem Löscher.',
          },
        ],
      },
      {
        id: 'sk26',
        title: 'Brandschutz und Löschmittel',
        intro: 'Welches Löschmittel gehört zu welcher Wirkung?',
        group: 'Brandschutz',
        type: 'zuordnung',
        categories: [
          'kühlen',
          'ersticken und kühlen',
          'antikatalytisch und ersticken',
          'nur für Metall',
        ],
        items: [
          {
            prompt: 'Wasser',
            correctIndex: 0,
            explanation: 'Klasse A.',
          },
          {
            prompt: 'Schaum',
            correctIndex: 1,
            explanation: 'Klassen A und B.',
          },
          {
            prompt: 'ABC-Pulver',
            correctIndex: 2,
            explanation: 'Klassen A, B und C.',
          },
          {
            prompt: 'Metallbrandpulver',
            correctIndex: 3,
            explanation: 'Nur Klasse D.',
          },
          {
            prompt: 'Kohlendioxid',
            correctIndex: 1,
            explanation: 'Klasse B, rückstandsfrei, aber Erstickungsgefahr in kleinen Räumen.',
          },
        ],
      },
      {
        id: 'sk27',
        title: 'Verbrennungsdreieck: Lückentext',
        intro: 'Setze die Wörter ein.',
        group: 'Brandschutz',
        type: 'lueckentext',
        textTemplate:
          'Das Verbrennungsdreieck besteht aus {0} Stoff, {1} und Zündtemperatur. Fällt eine Voraussetzung weg, erlischt der {2}. Löschen durch Kühlen bringt den Stoff unter die {3}. Löschen durch {4} verdrängt den Sauerstoff.',
        gaps: [
          {
            options: ['festem', 'flüssigem', 'giftigem', 'brennbarem'],
            correctIndex: 3,
          },
          {
            options: ['Stickstoff', 'Sauerstoff', 'Wasser', 'Kohlendioxid'],
            correctIndex: 1,
          },
          {
            options: ['Alarm', 'Melder', 'Schlüssel', 'Brand'],
            correctIndex: 3,
          },
          {
            options: ['Raumtemperatur', 'Zündtemperatur', 'Siedetemperatur', 'Frosttemperatur'],
            correctIndex: 1,
          },
          {
            options: ['Kühlen', 'Trennen', 'Verdampfen', 'Ersticken'],
            correctIndex: 3,
          },
        ],
        explanation:
          'Brennbarer Stoff, Sauerstoff, Zündtemperatur. Jedes Löschmittel setzt an einer dieser Voraussetzungen an.',
      },
      {
        id: 'sk28',
        title: 'Vorbeugender Brandschutz',
        intro: 'Zu welchem Bereich gehört die Maßnahme?',
        group: 'Brandschutz',
        type: 'zuordnung',
        categories: ['baulich', 'anlagentechnisch', 'organisatorisch'],
        items: [
          {
            prompt: 'Brandwand',
            correctIndex: 0,
            explanation: 'Baulich.',
          },
          {
            prompt: 'Sprinkleranlage',
            correctIndex: 1,
            explanation: 'Anlagentechnisch.',
          },
          {
            prompt: 'Brandschutzordnung',
            correctIndex: 2,
            explanation: 'Organisatorisch.',
          },
          {
            prompt: 'Feuerschutztür',
            correctIndex: 0,
            explanation: 'Baulich.',
          },
          {
            prompt: 'Brandmeldeanlage',
            correctIndex: 1,
            explanation: 'Anlagentechnisch.',
          },
          {
            prompt: 'Räumungsübung',
            correctIndex: 2,
            explanation: 'Organisatorisch.',
          },
          {
            prompt: 'Brandschutzhelfer',
            correctIndex: 2,
            explanation: 'Organisatorisch.',
          },
          {
            prompt: 'Sicherheitsbeleuchtung',
            correctIndex: 1,
            explanation: 'Anlagentechnisch.',
          },
        ],
      },
      {
        id: 'sk29',
        title: 'Brandschutzordnung nach DIN 14096',
        intro: 'Für wen ist welcher Teil?',
        group: 'Brandschutz',
        type: 'zuordnung',
        categories: ['Teil A', 'Teil B', 'Teil C'],
        items: [
          {
            prompt: 'Alle Personen im Gebäude, auch Besucher, als Aushang auf einem Blatt',
            correctIndex: 0,
            explanation: 'Verhalten im Brandfall.',
          },
          {
            prompt:
              'Beschäftigte ohne besondere Brandschutzaufgaben, mehrseitig, wird ausgehändigt',
            correctIndex: 1,
            explanation: 'Teil B.',
          },
          {
            prompt: 'Brandschutzbeauftragte, Brandschutzhelfer, Hausmeister',
            correctIndex: 2,
            explanation: 'Personen mit besonderen Aufgaben.',
          },
        ],
      },
      {
        id: 'sk30',
        title: 'Flucht- und Rettungswege',
        intro: 'Wähle die richtige Antwort.',
        group: 'Brandschutz',
        type: 'auswahl',
        items: [
          {
            prompt: 'Wie sind Fluchtwege zu halten?',
            options: [
              'Zeitweise abstellen erlaubt',
              'Ständig freihalten, auch kurzzeitiges Abstellen ist unzulässig',
              'Nachts zuschließen',
              'Nur im Brandfall räumen',
            ],
            correctIndex: 1,
            explanation: 'Wichtigster Satz zu Fluchtwegen.',
          },
          {
            prompt: 'Wie müssen Fluchttüren zu öffnen sein?',
            options: [
              'Mit Schlüssel',
              'Von innen jederzeit ohne Schlüssel und ohne Hilfsmittel',
              'Nur von außen',
              'Mit Code',
            ],
            correctIndex: 1,
            explanation: 'Panikschloss.',
          },
          {
            prompt: 'Welche Farbe hat ein Rettungszeichen?',
            options: ['Rot', 'Grün', 'Blau', 'Gelb'],
            correctIndex: 1,
            explanation: 'Grün rettet, rot löscht.',
          },
          {
            prompt: 'Ein Notausgang ist welches Zeichen?',
            options: ['Brandschutzzeichen', 'Rettungszeichen', 'Gebotszeichen', 'Warnzeichen'],
            correctIndex: 1,
            explanation: 'Grünes Quadrat mit weißem Bildzeichen.',
          },
          {
            prompt: 'Ein Feuerlöscher ist welches Zeichen?',
            options: ['Rettungszeichen', 'Brandschutzzeichen', 'Gebotszeichen', 'Warnzeichen'],
            correctIndex: 1,
            explanation: 'Rotes Quadrat mit weißem Bildzeichen.',
          },
          {
            prompt: 'Was gehört zum täglichen Brandschutz der Wachperson?',
            options: [
              'Feuerschutztüren aufkeilen',
              'Fluchtwege freihalten, Feuerschutztüren nicht aufkeilen, Löscher auf Prüfplakette ansehen, Fremdfirmen bei heißen Arbeiten beobachten',
              'Nichts',
              'Nur Alarm auslösen',
            ],
            correctIndex: 1,
            explanation: 'Täglich und unspektakulär.',
          },
        ],
      },
    ],
  },
];
