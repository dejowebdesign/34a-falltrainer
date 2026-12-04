# Aufgaben nach Themengebieten – Bestandsübersicht und Quellprüfung

Die bereitgestellte HTML-Vorlage wurde vollständig ausgewertet. Die App enthält die Inhalte als strukturierte Angular-Daten; das Quelldokument und dessen Skripte werden nicht eingebettet oder geladen.

## Umfang je Sachgebiet

| Sachgebiet                         | Aufgabengruppen | Einzelaufgaben | Zuordnung (Gruppen) | Auswahl (Gruppen) | Lückentext (Gruppen) | Reihenfolge (Gruppen) |
| ---------------------------------- | --------------: | -------------: | ------------------: | ----------------: | -------------------: | --------------------: |
| Umgang mit Menschen                |              55 |            334 |                  42 |                 4 |                    5 |                     4 |
| Gewerberecht                       |               9 |             55 |                   4 |                 2 |                    2 |                     1 |
| Datenschutz                        |              10 |             63 |                   5 |                 3 |                    2 |                     0 |
| Privatrecht (BGB)                  |               9 |             49 |                   4 |                 3 |                    1 |                     1 |
| Strafrecht                         |               8 |             51 |                   4 |                 3 |                    1 |                     0 |
| Öffentliche Sicherheit und Ordnung |              15 |             85 |                   7 |                 4 |                    1 |                     3 |
| Ausnahmerechte: Voraussetzungen    |              15 |             86 |                   5 |                 4 |                    5 |                     1 |
| Unfallverhütung (DGUV)             |              15 |             92 |                   7 |                 7 |                    1 |                     0 |
| Waffenrecht                        |              17 |            103 |                   9 |                 5 |                    1 |                     2 |
| Sicherheitstechnik                 |              30 |            166 |                  16 |                 9 |                    1 |                     4 |
| **Gesamt**                         |         **183** |      **1.084** |             **103** |            **44** |               **20** |                **16** |

Die Gesamtaufgabenanzahl zählt bei einem Lückentext jede auszufüllende Lücke als Einzelaufgabe. Zuordnung, Auswahl und Reihenfolge zählen jedes Element als Einzelaufgabe.

## Antwortschlüssel und Aufgabentypen

- Zuordnung und Auswahl übernehmen die numerischen Originalschlüssel (`c`) samt zugehöriger Kategorien beziehungsweise Antwortoptionen.
- Im Lückentext wird jeder Platzhalter `{n}` dem gleich nummerierten Auswahlfeld und Schlüssel zugeordnet.
- Bei Reihenfolgeaufgaben ist die Reihenfolge der ursprünglichen Elemente der Lösungsschlüssel; die ursprüngliche Vorlage speichert den veränderbaren Ausgangszustand mit einem deterministischen Shuffle. Die App zeigt ebenfalls eine gemischte Startreihenfolge und wertet Positionen gegen die ursprüngliche Elementreihenfolge aus.
- Die vorhandenen Erklärungen sind übernommen: pro Einzelaufgabe bei Zuordnung/Auswahl/Reihenfolge und auf Gruppenebene bei Lückentexten.

## Quellhinweise

Bei der maschinellen Strukturprüfung wurden keine fehlenden Aufgabenmetadaten, ungültigen Auswahlindizes oder ungültigen Zuordnungsschlüssel festgestellt. Die Lückentexte besitzen eine Gruppenerklärung, aber keine getrennten Einzelerklärungen je Lücke; deshalb wird die Quellerklärung nach der Auswertung für die gesamte Lückentextgruppe angezeigt. Bei Reihenfolgeaufgaben ist kein separater numerischer Antwortschlüssel hinterlegt; die Reihenfolge der Quell-Elemente selbst definiert die Lösung. Diese Eigenschaften wurden nicht fachlich verändert.
