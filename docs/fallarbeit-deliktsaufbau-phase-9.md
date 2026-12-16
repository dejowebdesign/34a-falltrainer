# Fallarbeit im Deliktsaufbau – Phase 9: didaktische Erweiterung der Fallarbeit

> Status: umgesetzt (16.12.2026). Branch `feat/deliktsaufbau`, Ausgangsstand
> `b2a4dfc` (Phase 8, 31 Delikte, 14 Themengebiete, 921 Tests). Kein Push, kein
> PR, kein Deployment; `main` bleibt unverändert. Dieser Bericht ergänzt die
> früheren Berichte, er ersetzt sie nicht.

## 1. Auftrag und Abgrenzung

Der Deliktsaufbau prüfte bisher einen **frei gewählten** Straftatbestand aus dem
Katalog: Der Lernende beantwortete die Merkmale, ohne einen Sachverhalt zu
lesen. Damit fehlte die eigentliche Prüfungsleistung – aus einem Sachverhalt den
Straftatbestand ableiten, entscheidende Tatsachen von unerheblichen trennen und
die Prüfung begründen.

Phase 9 ergänzt deshalb die **Fallarbeit**. Leitlinien, die unverändert gelten:

- **Drei sichtbare Stufen bleiben.** Ein Fall läuft durch Tatbestand,
  Rechtswidrigkeit und Schuld – keine vierte Stufe, kein Punktesystem.
- **Keine Änderung an Normen, Merkmalen oder Ergebnislogik.** Die Fallarbeit
  benutzt `evaluateDelict`/`assessDelict` unverändert.
- **Die App behauptet kein Ergebnis.** Sie zeigt die Falllösung erst mit dem
  Ergebnis und wertet ein abweichend gewähltes Delikt nicht ab.
- **Erweiterung statt Löschung.** Der freie Katalog bleibt vollständig erhalten;
  die Fallarbeit steht darüber, nicht an seiner Stelle.
- **Keine Rechtslogik in Templates.** Begründung, Tatsachenauflösung und
  Fallakte stammen aus Daten und Regeln (`headlineFor`, `DelictCase`).

## 2. Datenmodell

Neu: `src/app/core/models/delict-case.model.ts` (Export über
`models/index.ts`).

| Typ | Zweck |
| --- | --- |
| `CaseLevel` (`1 \| 2 \| 3`) | Didaktisches Niveau des Falls. |
| `DelictCaseFact` | Tatsache des Sachverhalts mit `relevant` und optionaler `note`. |
| `DelictCaseFactLink` | `checkId` → `factIds`: welche Tatsachen ein Merkmal tragen. |
| `DelictCaseSolution` | Musterlösung als **Daten**: Antworten je Stufe, `expectedOutcome`, `reasoning`. |
| `DelictCase` | Fall mit Sachverhalt, Delikten, Tatsachen, Lösungen, typischen Fehlern und optionalem `scenarioId`. |
| `CaseLevelInfo` | Beschreibung der drei Niveaus für die Oberfläche. |

Die Musterlösung ist bewusst keine Prosa-Behauptung: `delict-cases.data.spec.ts`
lässt `assessDelict` die hinterlegten Antworten auswerten und vergleicht das
Ergebnis mit `expectedOutcome`. Ändert sich die Engine, schlägt der Test fehl,
statt dass eine Falllösung still falsch wird.

## 3. Falldaten

Neu: `src/app/core/data/delict-cases.data.ts` mit `DELICT_CASES`,
`getDelictCase()`, `casesByLevel()` und `CASE_LEVELS`.

| Niveau | Fall | Delikt(e) | Didaktischer Schwerpunkt |
| --- | --- | --- | --- |
| 1 – geführt | Flasche im Supermarkt | § 242 StGB (vorgegeben) | Fünf Merkmale in Reihenfolge, entscheidende von unerheblichen Tatsachen trennen |
| 1 – geführt | Faustschlag im Gastraum | § 223 StGB (vorgegeben) | Körperverletzung ohne gefährliches Werkzeug prüfen |
| 2 – selbstständig | Verändertes Attest | § 267 StGB (gesucht) | Urkundenfälschung von Betrug und Diebstahl abgrenzen |
| 2 – selbstständig | Hausverbot missachtet | § 123 StGB (gesucht) | Hausfriedensbruch von Diebstahl trennen |
| 3 – komplex | Flasche und Handy vor der Diskothek | § 224 + § 242 StGB | Qualifikation statt Grunddelikt; zwei Taten in einer Fallakte |
| 3 – komplex | Schlag nach beendetem Angriff | § 223 StGB | Notwehrlage endet mit dem Angriff; zwei Stufen trennen |

Jeder Fall enthält 6–7 Tatsachen, davon bewusst unerhebliche (Öffnungszeit,
Jackenfarbe, ausverkaufte Diskothek). `factLinks` ordnet die entscheidenden
Tatsachen den Merkmalen zu, bei denen sie geprüft werden.

## 4. Dienst und Zustand

`core/services/delict-structure.service.ts` – neu:

| Element | Verhalten |
| --- | --- |
| `startCase(caseId)` | Setzt den Fall, leert Antworten und Fallakte. Niveau 1 setzt das Delikt fest (`givenDelict`), Niveau 2/3 bleiben in der Deliktauswahl. |
| `caseDefinition` | Aktiver Fall oder `undefined`. |
| `answerFacts(checkId, ids)` | Zuordnung der Tatsachen je Merkmal; wird mit dem Deliktwechsel zurückgesetzt. |
| `caseDelictMatches` | Prüft das gewählte Delikt gegen `delictIds` des Falls. |
| `caseSolution` | Musterlösung des gewählten Delikts (oder `undefined`). |
| `recordCaseOutcome()` | Trägt das Ergebnis in die Fallakte ein, sobald die Ergebnisseite geöffnet wird (idempotent je Delikt). |
| `caseOutcomes` / `caseOpenDelicts` | Fallakte bzw. noch nicht geprüfte Taten. |
| `nextCaseDelict()` | Öffnet die nächste Tat: Antworten zurück, Fall bleibt. |
| `leaveCase()` | Verlässt den Fall und kehrt zum Katalog zurück. |

`StoredRun` speichert zusätzlich `caseId`; `restore()` lädt den Fall auch ohne
gewähltes Delikt (Niveau 2/3 nach einem Reload). Die Fallakte wird nur für
Delikte des aktiven Falls übernommen.

## 5. Oberfläche

Neu unter `src/app/features/deliktsaufbau/`:

| Komponente | Aufgabe |
| --- | --- |
| `delict-case-list.component.ts` | Drei Niveaus mit je zwei Fällen; nennt bewusst **keinen** Straftatbestand. |
| `delict-case-banner.component.ts` | Fallkopf über der Arbeitsfläche: Niveau, Lernziel, aufrufbarer Sachverhalt, Hinweis (vorgegebenes Delikt / Delikt suchen / Stand der Fallakte), „Fall verlassen“, ggf. Link zum ausführlichen Fallbeispiel. |
| `delict-fact-choice.component.ts` | Zuordnung der Tatsachen zu einem Merkmal als Checkliste; Auflösung erst nach der Antwort (grün = entscheidend, rot = nicht entscheidend). |
| `delict-case-solution.component.ts` | Falllösung auf der Ergebnisseite: erwartetes Delikt, Begründung, Tatsachenauflösung, typische Fehler, Fallakte, „Nächste Tat prüfen“. |

Einbindung:

- `deliktsaufbau.component.ts` – Fallliste vor dem Katalog (nur ohne Fall),
  Fallkopf über Katalog und Arbeitsfläche, Falllösung auf der Ergebnisseite.
- `decision-node.component.ts` – optionaler `factChoice`-Input, der die
  Tatsachenzuordnung unter dem Merkmal rendert (nur Stufe I).
- `delict-stage-tatbestand.component.ts` – reicht `factChoiceFor(check.id)` je
  Merkmal hinein.

Sichtbarkeitsregeln: Der Fallkopf verrät auf Niveau 2/3 weder Delikt noch
entscheidende Tatsachen. Die Falllösung erscheint ausschließlich auf der
Ergebnisseite. Ein abweichend gewähltes Delikt bleibt vollständig prüfbar; die
Lösung nennt das erwartete Delikt und stellt klar, dass die eigene Prüfung
gültig bleibt.

## 6. Behobener Fehler: gesperrter Grundtatbestand

`isBlockedQualification()` sperrte bisher **jedes** Merkmal mit Gruppe, sobald
`qualificationBlocked` galt. Bei Qualifikationen, die ihre Grundmerkmale
mitführen (§ 224, § 244, § 250 StGB), waren damit auch die Grundmerkmale
gesperrt: Der Lernende konnte den Grundtatbestand nicht beantworten, also blieb
die Sperre bestehen – eine Sackgasse ohne Ausweg. Die Browserprüfung von § 242
(ohne Gruppen) hatte das nicht gezeigt.

Korrektur: Gesperrt werden nur die Merkmale und Gruppen der Qualifikation selbst
(`qualificationCheckIds` abzüglich der Merkmale des Grunddelikts).
`deliktsaufbau-fallarbeit.spec.ts` sichert das ab (Grundmerkmal klickbar,
Zusatzmerkmal gesperrt, nach erfülltem Grundtatbestand klickbar).

## 7. Tests

| Datei | Inhalt |
| --- | --- |
| `core/data/delict-cases.data.spec.ts` | 9 Tests: Modellvollständigkeit, eindeutige IDs, Musterlösungen ergeben das dokumentierte Ergebnis, Tatsachenzuordnung nur auf vorhandene Merkmale. |
| `core/services/delict-structure.service.spec.ts` | +6 Tests: Fallstart je Niveau, unbekannter Fall, Tatsachenzuordnung, erwartetes Delikt, Fallakte und nächste Tat, Fall verlassen. |
| `features/deliktsaufbau/deliktsaufbau-fallarbeit.spec.ts` | 8 Tests: Fallliste, vorgegebenes bzw. gesuchtes Delikt, Auswertung der Tatsachen, Falllösung erst mit Ergebnis, abweichendes Delikt, Fallakte, Fall verlassen, Sperre nur der Zusatzmerkmale. |
| `features/deliktsaufbau/delict-fact-choice.component.spec.ts` | 5 Tests: Anzeige ohne Auswertung, Auswahlmeldung, Auflösung, vollständige Zuordnung, Sperre. |

Gesamtstand: **949 Tests grün**, Produktionsbuild ohne Warnung und ohne
Budgetüberschreitung.

## 8. Browserprüfung (CDP, Chromium headless)

| Prüfung | Ergebnis |
| --- | --- |
| `/deliktsaufbau` ohne Fall | 6 Fallkarten in 3 Niveaus, 31 Katalogdelikte, kein Überlauf |
| Niveau 1 komplett | Fallkopf, 6 Tatsachen je Merkmal, 5/5 Merkmale, Ergebnis „Strafbarkeit nach § 242 StGB grundsätzlich gegeben“, Falllösung sichtbar |
| Reload im Fall | Fall, Delikt und Stufe werden wiederhergestellt |
| Niveau 2 mit richtigem Delikt | Falllösung ohne Abweichungshinweis |
| Niveau 3 | § 224: Grundmerkmal klickbar, Zusatzmerkmal gesperrt, Fallakte mit § 224, § 242 offen, „Nächste Tat prüfen“ führt zur Deliktauswahl im Fall |
| Mobil 390 hell/dunkel | kein horizontaler Überlauf in Auswahl, Stufe I und Ergebnis |
| Konsole | keine Exceptions |

## 9. Neue und geänderte Dateien

Neu:

- `src/app/core/models/delict-case.model.ts`
- `src/app/core/data/delict-cases.data.ts`
- `src/app/core/data/delict-cases.data.spec.ts`
- `src/app/features/deliktsaufbau/delict-case-list.component.ts`
- `src/app/features/deliktsaufbau/delict-case-banner.component.ts`
- `src/app/features/deliktsaufbau/delict-fact-choice.component.ts`
- `src/app/features/deliktsaufbau/delict-fact-choice.component.spec.ts`
- `src/app/features/deliktsaufbau/delict-case-solution.component.ts`
- `src/app/features/deliktsaufbau/deliktsaufbau-fallarbeit.spec.ts`
- `docs/fallarbeit-deliktsaufbau-phase-9.md`

Geändert:

- `src/app/core/models/index.ts` – Export des Fallmodells.
- `src/app/core/services/delict-structure.service.ts` – Fallzustand, Fallakte,
  Persistenz von `caseId`.
- `src/app/core/services/delict-structure.service.spec.ts` – sechs neue Tests.
- `src/app/features/deliktsaufbau/deliktsaufbau.component.ts` – Fallliste,
  Fallkopf, Falllösung.
- `src/app/features/deliktsaufbau/decision-node.component.ts` – `factChoice`.
- `src/app/features/deliktsaufbau/delict-stage-tatbestand.component.ts` –
  Tatsachenzuordnung je Merkmal, Sperre nur der Zusatzmerkmale.
- `AGENTS.md` – Konventionen der Fallarbeit.
- `docs/lernfuehrung-deliktsaufbau-phase-8.md` – Korrekturhinweis auf Phase 9.

## 10. Offene Punkte

1. **O9-1** – Niveau 3 nennt die Taten als Liste, erzwingt aber keine
   Reihenfolge; die Fallakte ist eine Sammlung, kein Prüfschema. Eine
   Reihenfolge (erst gefährliche Körperverletzung, dann Diebstahl) wäre
   didaktisch sinnvoll, ist aber nicht umgesetzt.
2. **O9-2** – Die Tatsachenzuordnung wird je Merkmal ausgewertet, aber nicht in
   die Gesamtbewertung eingerechnet. Das ist bewusst (kein Punktesystem);
   eine Rückmeldung „Zuordnung vollständig“ auf der Ergebnisseite fehlt.
3. **O9-3** – Nur sechs Fälle. Weitere Fälle folgen dem Muster in
   `delict-cases.data.ts`; die Musterlösung muss weiterhin durch
   `assessDelict` bestätigt werden.
4. **O9-4** – `scenarioId` verweist auf die Fallbeispiele; vier Fälle haben dort
   einen ausführlichen Sachverhalt (`ladendiebstahl`, `koerperlicher-angriff`,
   `hausverbot`, `notwehr-exzess`), zwei nicht.
