# Fachprüfung Deliktsaufbau – Phase 6: § 266 StGB aus dem interaktiven Katalog entfernt

## 1. Ausgangsstand

- Branch: `feat/deliktsaufbau`
- Ausgangscommit: `0bccaa0` („Deliktsaufbau: Gesamtfachabnahme der 32 Delikte und
  sechs Korrekturen")
- Arbeitsbaum vor Beginn: nur untracked `.openhands/` (Agenten-Notizen, nicht Teil
  der Anwendung, **nicht** committet). Keine fremden Änderungen, kein Reset.
- `main` = `origin/main` = `b0c05a3`, unberührt.
- Kein Push, kein Pull Request, kein Deployment.
- Teststand vor der Änderung: 881 Tests grün, Build grün.
- Katalog vor der Änderung: **32 Delikte**.

## 2. Fachliche Entscheidung

Verbindliche Vorgabe des Auftraggebers:

| Norm | Delikt | Entscheidung |
| --- | --- | --- |
| § 263 StGB | Betrug | bleibt |
| § 265a StGB | Erschleichen von Leistungen | bleibt |
| § 266 StGB | Untreue | **entfernt** |

§ 266 StGB gehört nicht zum gewünschten interaktiven Prüfungsumfang. Entfernt wird
ausschließlich die interaktive Prüfungsfunktion, nicht der Rechtsinhalt des
Projekts (siehe Abschnitt 5).

## 3. Geänderte Dateien

| Datei | Änderung |
| --- | --- |
| `src/app/core/data/delict-structure.data.ts` | Definition `untreue` (62 Zeilen, 3 068 Zeichen) entfernt, `untreue` aus `DELICTS` entfernt, Themengebiet von § 265a umbenannt |
| `src/app/core/rules/delict-structure-consistency.spec.ts` | Kataloggröße 32 → 31 |
| `src/app/core/rules/delict-structure-corrections.spec.ts` | § 266-Testgruppe (3 Fälle) entfernt, Datenbestandstest 32 → 31 |
| `src/app/core/rules/delict-structure-e2e.spec.ts` | beide § 266-Durchläufe entfernt |
| `src/app/core/rules/delict-structure-gesamtabnahme.spec.ts` | E08 auf § 252 StGB neu verankert, E32 auf 31 Delikte |
| `src/app/core/rules/delict-structure-phase-6.spec.ts` | **neu** – 13 Regressionstests dieser Phase |
| `AGENTS.md` | Kataloggröße, Themengebietsname, Verweis auf diesen Bericht |
| `docs/fachpruefung-deliktsaufbau-gesamtabnahme.md` | Korrekturhinweis oben ergänzt (Inhalt nicht überschrieben) |
| `docs/fachpruefung-deliktsaufbau-phase-6.md` | **neu** – dieser Bericht |

Nicht geändert: Engine (`delict-structure-engine.ts`), Service
(`delict-structure.service.ts`), alle Stufen-Komponenten, Picker-Komponente,
`legal-norms.data.ts`, Szenarien, Prüfungssimulation, thematische Aufgaben.

## 4. Entfernte interaktive Prüfpfade

Mit dem Datenobjekt `untreue` sind ausschließlich §-266-spezifische Strukturen
entfallen:

- **Deliktsdefinition** `id: 'untreue'`, `paragraph: '§ 266 StGB'`,
  `label/officialTitle: 'Untreue'`, `family: 'SONSTIGE'`, `kind: 'EIGENSTAENDIG'`.
- **fünf Tatbestandsmerkmale**: `obj-befugnis`, `obj-missbrauch`, `obj-pflicht`,
  `obj-pflichtverletzung`, `obj-nachteil` (plus das geteilte `subj-vorsatz`).
- **Prüfgruppe `untreue-form`** mit den beiden Begehungsformen (Missbrauchs- und
  Treuebruchsvariante) und ihren `paths`.
- **zwei `requires`-Verknüpfungen** (`obj-missbrauch → obj-befugnis`,
  `obj-pflichtverletzung → obj-pflicht`), die nur § 266 nutzte.
- **Katalogzuordnung** in `DELICTS`.
- **Themengebietszuordnung**: § 265a StGB trug das gemeinsame Themengebiet
  „Erschleichen von Leistungen und Untreue". Es heißt jetzt
  **„Erschleichen von Leistungen"**; die Gruppe enthält genau eine Karte und ist
  damit weder leer noch verwaist.

Nicht entfernt, weil von den verbleibenden Delikten weiterhin genutzt:

| Funktion | Weiter genutzt von |
| --- | --- |
| `paths` / `excludedBy` (Alternativen) | § 243 StGB, § 250 StGB |
| `requires` (Voraussetzungsverknüpfung) | § 243, § 250, § 252, § 267, § 281 StGB |
| `groups` | § 243, § 250, § 267, § 281 StGB |
| `evaluateDelict`, `assessDelict`, `evaluatePath`, `qualificationBlocked`, `qualificationStatus`, `setId`, `optional` | alle 31 Delikte |

Es gibt in der Deliktauswahl **keine Such- und Filterfunktion**; der Picker
gruppiert ausschließlich nach Themengebiet (`delictGroups()`). Es war daher keine
Suche/Filterung anzupassen – geprüft wurde, dass die Gruppierung nach der
Entfernung 14 Themengebiete ohne leere Gruppe erzeugt.

## 5. Knowledge Base

§ 266 StGB war **nie** Teil der allgemeinen Knowledge Base:

- `legal-norms.data.ts` enthält keinen Eintrag `stgb-266` (und auch keinen zu
  § 263/§ 265a StGB – die Bibel führt diese Normen ausdrücklich nicht).
- Keine Szenario-, Prüfungssimulations- oder Aufgaben-Datei referenziert § 266
  (`grep` über `src/app/core/data/`: nur `delict-structure.data.ts`).
- PDFs, Bibel und Lernmaterialien wurden nicht angefasst.

Es gab damit **keinen Knowledge-Base-Eintrag zu löschen**; die allgemeine
Knowledge Base ist unverändert (52 Normen). Ein Eintrag, der ausschließlich für
den interaktiven Deliktsaufbau angelegt worden wäre, existiert nicht.

## 6. Bestandsschutz § 263 und § 265a StGB

Beide Delikte sind unverändert; die Regressionstests prüfen Merkmale, Ebenen,
Normbezug und den vollständigen Durchlauf.

| Delikt | Merkmale (unverändert) | Durchlauf |
| --- | --- | --- |
| § 263 StGB | `obj-taeuschung`, `obj-irrtum`, `obj-verfuegung`, `obj-schaden`, `obj-stoffgleichheit` (objektiv) + `subj-bereicherungsabsicht`, `subj-vorsatz` (subjektiv) | Tatbestand erfüllt → Rechtswidrigkeit → Schuld → **„Strafbarkeit nach § 263 StGB grundsätzlich gegeben"** |
| § 265a StGB | `obj-leistung` (alle vier gesetzlichen Leistungsarten im Fragetext), `obj-erschleichen`, `subj-absicht-nicht-entrichten`, `subj-vorsatz` | Tatbestand erfüllt → Rechtswidrigkeit → Schuld → **„Strafbarkeit nach § 265a StGB grundsätzlich gegeben"** |

## 7. Kataloggröße

| Stand | Delikte | Themengebiete |
| --- | --- | --- |
| vorher (`0bccaa0`) | 32 | 14 |
| nachher | **31** | 14 |

Die Reihenfolge der verbleibenden Delikte ist unverändert; § 263 StGB und
§ 265a StGB stehen weiterhin an derselben Position (Katalogplätze 25 und 26,
unmittelbar vor § 267 StGB).

## 8. Regressionstests

Neu: `src/app/core/rules/delict-structure-phase-6.spec.ts` (13 Fälle).

| Nr. | Prüfung |
| --- | --- |
| 1 | Katalog enthält genau 31 Delikte (`DELICTS` und `service.delicts`) |
| 2 | § 266 StGB ist nicht mehr im Katalog (ID, Paragraph, Label); `getDelict('untreue')` ist `undefined` |
| 3 | § 266 erscheint für **kein** Delikt als Kandidat (`evaluateCandidates` mit allen Merkmalen auf „Ja"), Kandidaten verweisen nur auf existierende Delikte |
| 4 | `selectDelict('untreue')` startet nichts: Stufe bleibt `AUSWAHL`, `delictId` bleibt `null` |
| 5 | § 263 StGB vollständig (Merkmalsliste, 5 objektiv/2 subjektiv, Normbezug, Themengebiet) |
| 6 | § 265a StGB vollständig (Merkmalsliste, vier Leistungsarten im Fragetext, Absicht, Themengebiet) |
| 7 | § 263 StGB vollständig prüfbar bis `STRAFBAR` |
| 8 | § 265a StGB vollständig prüfbar bis `STRAFBAR` |
| 9 | die übrigen 29 Delikte in unveränderter Reihenfolge |
| 10 | gespeicherter Lauf mit `delictId: 'untreue'` führt zu `AUSWAHL`, kein Delikt, kein Fehler |
| 10b | gespeicherter Lauf eines verbleibenden Delikts (§ 242) wird weiterhin geladen |
| 11 | Knowledge Base unverändert (52 Normen, kein `stgb-266`) |
| 12 | andere Lernbereiche unverändert (4 Rechtfertigungsgründe, 2 Entschuldigungsgründe, 4 Schuldprüfungen, 16 Szenarien, 244 Prüfungsfragen, 27 Prüfungspool-Blöcke, 10 Themengruppen) |

Angepasste Bestandstests (bewusste Änderung der Kataloggröße):

- `delict-structure-consistency.spec.ts`: 32 → 31 (und damit entfallen die sieben
  generischen Strukturtests für § 266).
- `delict-structure-corrections.spec.ts`: „alle 32 Delikte" → „alle 31 Delikte";
  die § 266-Testgruppe (getrennte Begehungsformen) entfällt mit dem Delikt.
- `delict-structure-e2e.spec.ts`: beide § 266-Durchläufe entfallen.
- `delict-structure-gesamtabnahme.spec.ts`: E32 auf 31 Delikte; **E08** prüft die
  „unzulässige Kombination" jetzt an § 252 StGB (`obj-noetigungsmittel` bejaht,
  obwohl `obj-vollendeter-diebstahl` verneint ist) und erwartet weiterhin
  `KEIN_TATBESTAND` plus den Hinweis „Widersprüchliche Angaben".

## 9. Build- und Testergebnisse

| Prüfung | Ergebnis |
| --- | --- |
| `npm run test:ci` | **882 SUCCESS, 0 FAILED** |
| `npm run build` | **grün** (`dist/34a-falltrainer`) |
| `git diff --check` | sauber |

Testbilanz: 881 − 2 (E2E § 266) − 3 (Korrekturen § 266) − 7 (generische
Strukturtests § 266) + 13 (neue Phase-6-Fälle) = **882**.

## 10. Browserprüfung

Geprüft mit Chromium headless über das DevTools-Protokoll gegen den Dev-Server
(`localhost:4200`):

| Prüfung | Ergebnis |
| --- | --- |
| `/deliktsaufbau`, Kartenzahl | **31** |
| „Untreue" / „§ 266" im Seitentext | nicht vorhanden |
| Themengebiet „Erschleichen von Leistungen" | vorhanden, ohne Zusatz „und Untreue" |
| Karten § 263 StGB und § 265a StGB | vorhanden |
| § 263 StGB vollständig durchgespielt (Karte → alle Merkmale „Ja" → kein Rechtfertigungsgrund → kein Entschuldigungsgrund → Ergebnis) | „Strafbarkeit nach § 263 StGB grundsätzlich gegeben" |
| § 265a StGB vollständig durchgespielt | „Strafbarkeit nach § 265a StGB grundsätzlich gegeben" |
| Mobile (390 × 844, Dark) | 31 Karten, kein horizontaler Überlauf, kein § 266 |
| Desktop (1280 × 1000, Light) | 31 Karten, keine leere Karte, keine verwaiste Gruppe |
| Browserkonsole | keine Fehler, keine Warnungen |

## 11. Übrige Lernbereiche

| Route | Zustand |
| --- | --- |
| `/` (Start) | unverändert |
| `/scenarios` („Fälle") | unverändert |
| `/aufgaben-nach-themengebieten` | unverändert |
| `/pruefungssimulation` | unverändert |
| `/deliktsaufbau` | 31 Delikte |

Persistenz: Der gespeicherte Lauf (`sessionStorage`, `ft-delict-structure`) wird
beim Laden über `getDelict()` validiert. Eine gespeicherte § 266-ID wird
verworfen, die Anwendung startet in der Deliktauswahl; Antworten anderer Delikte
werden nicht gelöscht (Test 10 und 10b). Es wurden keine gespeicherten Daten
pauschal entfernt.

## 12. Offene Punkte

- Der Phase-5-Bericht (`docs/fachpruefung-deliktsaufbau-gesamtabnahme.md`) führt
  § 266 in der 32-Delikt-Matrix. Er bleibt als historisches Dokument erhalten und
  trägt jetzt einen Korrekturhinweis; maßgeblich ist dieser Bericht.
- Offener Punkt O1 aus Phase 5 (Stoffausweitung durch § 263/§ 265a StGB) ist für
  § 266 durch die Weisung des Auftraggebers erledigt, für § 263/§ 265a weiterhin
  offen.
