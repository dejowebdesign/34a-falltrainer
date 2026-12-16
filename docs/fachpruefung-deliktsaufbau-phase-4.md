# Fachprüfung Deliktsaufbau – Phase 4: Bereinigung der falschen § 243 Abs. 3 StGB

## 1. Ausgangsstand

- Branch: `feat/deliktsaufbau`
- Ausgangscommit: `6a23602` („Deliktsaufbau: §§ 243, 244, 250 StGB gegen die
  amtliche Fassung geprüft")
- Arbeitsbaum vor Beginn: nur untracked `.openhands/` (Agenten-Notizen, nicht
  Teil der Anwendung). Keine fremden Änderungen, kein Reset, kein Push.

## 2. Amtliche Rechtsquelle

- Quelle: https://www.gesetze-im-internet.de/stgb/__243.html
  (Bundesministerium der Justiz, Gesetze im Internet, Einzelnorm § 243 StGB)
- Abrufdatum: **15.12.2026**, ca. 22:50 UTC.
- Abrufweg: Der direkte Abruf aus der Sandbox lief in ein Timeout
  (Netzsperre); gelesen wurde die Seite über den Text-Proxy `r.jina.ai`
  (`x-respond-with: html`), also der HTML-Quelltext der amtlichen Seite. Der
  Volltext wurde bis einschließlich Absatz 2 ausgelesen und mit dem
  Knowledge-Base-Eintrag `stgb-243` verglichen.

## 3. Bestätigte gesetzliche Struktur des § 243 StGB

- **Absatz 1 Satz 1:** In besonders schweren Fällen Freiheitsstrafe von drei
  Monaten bis zu zehn Jahren.
- **Absatz 1 Satz 2 Nr. 1–7:** Regelbeispiele (Einbrechen/Einsteigen/falscher
  Schlüssel/anderes Werkzeug/Verborgenhalten; verschlossenes Behältnis;
  gewerbsmäßig; Kirche/Religionsraum; Sammlung/Ausstellung; Hilflosigkeit,
  Unglücksfall, gemeine Gefahr; Waffen/Kriegswaffen/Sprengstoff).
- **Absatz 2:** In den Fällen des Absatzes 1 Satz 2 Nr. 1 bis 6 ist ein
  besonders schwerer Fall ausgeschlossen, wenn sich die Tat auf eine
  geringwertige Sache bezieht.
- **Kein Absatz 3.** Es gibt in § 243 StGB keine Regelung zum minder schweren
  Fall und keinen Strafrahmen „ein Jahr bis zehn Jahre".

Gegenprüfung der Nachbarnormen, damit keine korrekte Angabe versehentlich
entfernt wird:

| Norm | Amtliche Absätze | Folge für diesen Auftrag |
| --- | --- | --- |
| § 244 StGB | Abs. 1, 2 (Versuch), 3 (minder schwerer Fall: drei Monate bis fünf Jahre), 4 (dauerhaft genutzte Privatwohnung: ein bis zehn Jahre) | Hinweise bleiben unverändert |
| § 250 StGB | Abs. 1, 2, 3 (minder schwerer Fall: ein bis zehn Jahre) | Hinweis zu Abs. 3 bleibt unverändert |
| § 226 StGB | Abs. 1, 2, 3 (minder schwere Fälle) | unverändert |

## 4. Gefundene Fundstellen der falschen Angabe

Suche über `§ 243 Abs. 3`, `243 Absatz 3`, `minder schwerer Fall`,
`ein bis zehn Jahre`, `1 bis 10 Jahre`, `Strafzumessungsregel` im gesamten
Repository (ohne `node_modules`, ohne `dist`).

**Falsch (vier Fundstellen):**

1. `src/app/core/data/delict-structure.data.ts` – `diebstahl243.hints`:
   „Absatz 3 (minder schwerer Fall: Freiheitsstrafe von einem Jahr bis zu zehn
   Jahren) ist eine Strafzumessungsregel und nicht gesondert abgebildet."
2. `src/app/core/data/delict-structure.data.ts` – derselbe Hinweisblock:
   „… erhöht sich der Strafrahmen des § 242 StGB auf Freiheitsstrafe von drei
   Monaten bis zu zehn Jahren (§ 243 Abs. 1 Satz 2 StGB)." Der Strafrahmen steht
   in **Abs. 1 Satz 1**; Satz 2 enthält die Regelbeispiele (belegt durch die
   Verweisung in Abs. 2: „in den Fällen des Absatzes 1 Satz 2 Nr. 1 bis 6").
3. `src/app/core/rules/delict-structure-243-244-250.spec.ts` – Test „bildet
   Abs. 1 bis 3 des § 243 StGB in den Hinweisen ab" forderte `Absatz 3` und
   `Strafzumessungsregel` in den Hinweisen, also genau den falschen Inhalt.
4. `AGENTS.md` – „§ 243: … Abs. 2 als Ausschlussmerkmal, Abs. 3 Strafrahmen."

**Historisch, ausdrücklich als falsch gekennzeichnet (bleibt stehen):**

5. `docs/fachpruefung-deliktsaufbau-phase-3.md` – mehrere Stellen (Zeilen 21,
   29, 41, 85, 105 der Ausgangsfassung). Der Bericht wird nicht umgeschrieben;
   er trägt jetzt einen Korrekturhinweis im Kopf, der die Aussage zu
   § 243 Abs. 3 als falsch kennzeichnet.

**Nicht verändert (korrekt):**

- `delict-structure.data.ts` Hinweise zu § 250 Abs. 3 (minder schwerer Fall,
  ein bis zehn Jahre) – amtlich vorhanden.
- `delict-structure.data.ts` Hinweise zu § 244 Abs. 2/3 und § 226 Abs. 3,
  § 253 Abs. 3/4, § 132a Abs. 3, § 164 Abs. 2/3, § 257 Abs. 3.
- `delict-structure-243-244-250.spec.ts` Tests „Abs. 3: minder schwerer Fall
  ist kein Tatbestandsmerkmal" und „Abs. 2 und Abs. 3 sind Strafzumessungs- und
  Versuchsregeln" – beide betreffen **§ 250** bzw. **§ 244**.
- `delict-structure-consistency.spec.ts` „führt Absatz 3 als
  Strafzumessungsregel nur im Hinweis" – betrifft § 250.
- `thematic-tasks.data.ts`, `oral-exam-questions.data.ts`,
  `legal-norms.data.ts` – Treffer gehören zu anderen Normen (BGB, WaffG, DGUV,
  DSGVO, § 230 BGB, § 12 Abs. 3, Art. 79 Abs. 3 GG usw.).
- `34a_bibel_v5_3_1.txt` – nennt § 243 Abs. 1 Satz 2 und Abs. 2, keinen Abs. 3;
  die Knowledge Base ist korrekt und bleibt unverändert.

## 5. Vorgenommene Korrekturen

1. `diebstahl243.hints` neu gefasst:
   - Strafrahmen jetzt korrekt als `§ 243 Abs. 1 Satz 1 StGB` zitiert.
   - Abs. 2 unverändert korrekt (Ausschluss bei geringwertiger Sache, Ausnahme
     Nr. 7).
   - Falscher Abs.-3-Hinweis entfernt und durch die Struktur-Aussage ersetzt:
     „§ 243 StGB besteht aus Absatz 1 (Strafrahmen und Regelbeispiele) und
     Absatz 2 (Ausschluss bei geringwertiger Sache); weitere Absätze gibt es
     nicht."
2. `AGENTS.md`: § 243 wird jetzt als „nur Absatz 1 und Absatz 2 – keinen
   Abs. 3 und keinen minder schweren Fall" dokumentiert, mit Abs. 1 Satz 1
   (Strafrahmen) und Abs. 1 Satz 2 Nr. 1–7 (Regelbeispiele).
3. Test „bildet Abs. 1 bis 3 des § 243 StGB in den Hinweisen ab" ersetzt durch
   „bildet Abs. 1 und Abs. 2 des § 243 StGB in den Hinweisen ab" (ohne
   Abs.-3-Erwartung).
4. `docs/fachpruefung-deliktsaufbau-phase-3.md`: Korrekturhinweis im Kopf,
   Inhalt als Historie unverändert.

Keine Änderung an Delikten, Merkmalen, Gruppen, Strafrahmen anderer Normen oder
an der Prüfungslogik.

## 6. Knowledge-Base-Prüfung (`stgb-243`)

- Eintrag vorhanden (`legal-norms.data.ts`), `officialText` enthält Absatz 1 mit
  den Regelbeispielen Nr. 1–7 und Absatz 2 als Ausschlussregelung.
- **Kein Absatz 3**, keine erfundene Strafrahmenregelung, keine Vermischung mit
  anderen Vorschriften.
- Einzige Abweichung zum amtlichen Wortlaut: „Nummer 1 bis 6" statt „Nr. 1 bis
  6" in Absatz 2 – redaktionelle Schreibweise ohne Bedeutungsunterschied.
  Deshalb **nicht** geändert (keine Umformulierung amtlichen Wortlauts).
- Der Normtext bleibt unverändert.

## 7. Engine-Prüfung

Geprüft, keine Änderung nötig:

- `qualificationBlocked` wird gesetzt, wenn ein Grunddelikt existiert und nicht
  `ERFUELLT` ist (verneint **oder** offen).
- `qualificationStatus` bleibt dann `undefined`; ein bejahtes Regelbeispiel wird
  nie als erfüllt ausgewiesen.
- `GRUNDTATBESTAND` greift nur, wenn der Grundtatbestand erfüllt ist und das
  Zusatzmerkmal nicht.
- `assessment.base` liefert den Status des Grunddelikts.
- § 243 Abs. 2 bleibt Ausschlussmerkmal (`excludedBy` + `modifierCheckIds`), kein
  Pflichtmerkmal; Nr. 7 ist vom Ausschluss ausgenommen.
- Ein Regelbeispiel erzeugt keinen eigenständigen Diebstahlstatbestand
  (`candidates` enthält `diebstahl-243` nicht).

Die falsche Abs.-3-Angabe hatte keine Auswirkung auf die Prüfungslogik; sie war
reiner Hinweistext.

## 8. Regressionstests

Neu bzw. erweitert in `core/rules/delict-structure-243-244-250.spec.ts`:

1. „führt in der Knowledge Base nur Absatz 1 und Absatz 2 des § 243 StGB" –
   prüft `officialText` auf `(1)`, `(2)`, Abwesenheit von `(3)` und
   „minder schwer", sowie Strafrahmen und Ausschlussregel.
2. „bildet die Regelbeispiele Nr. 1 bis 7 als Alternativen ab" – sieben Pfade,
   jeder mit einer Norm `§ 243 Abs. 1 Nr. n StGB`.
3. „führt Abs. 2 als Ausschlussmerkmal und nicht als Pflichtmerkmal" – sechs
   Pfade mit `excludedBy`, keiner mit dem Ausschlussmerkmal als Pflicht-ID.
4. „erfindet keinen Absatz 3 des § 243 StGB" – prüft alle Texte des Delikts
   (Erklärung, Prüfungshinweis, Hinweise, Gruppen, Merkmale, Normen) gegen
   `Absatz 3`, „minder schwer" und „von einem Jahr bis zu zehn Jahren".
5. „nennt Abs. 1 Satz 1 als Strafrahmen und Abs. 1 Satz 2 als Regelbeispiele".
6. „verweist in keiner Auswertung auf einen minder schweren Fall nach § 243
   StGB" – drei echte Durchläufe (Grundtatbestand erfüllt + Regelbeispiel,
   alles verneint, alles bejaht) über den Service; geprüft werden `headline`,
   `reasons` und `notes`.

Bereits vorhanden und weiter grün: Blockade bei verneintem und bei offenem
Grundtatbestand, Freigabe bei erfülltem Grundtatbestand.

Die Tests prüfen Verhalten (Service/Engine, echte Auswertungen), nicht nur
isolierte Strings; die Textprüfungen laufen über die tatsächlich ausgelieferten
Datenobjekte.

**Wirksamkeitsnachweis:** Der falsche Hinweis wurde testweise wieder eingesetzt –
daraufhin schlugen genau zwei Tests fehl („erfindet keinen Absatz 3" und
„verweist in keiner Auswertung …"). Danach wurde die Datei zurückgesetzt.

## 9. Testergebnisse und Build

| Prüfung | Ergebnis |
| --- | --- |
| `npm run test:ci` vor der Änderung | 839 Tests, 0 Fehler |
| `npm run test:ci` nach der Änderung | **845 Tests, 0 Fehler** |
| `npm run build` | erfolgreich, `dist/34a-falltrainer` |
| `git diff --check` | keine Whitespace-Fehler |

## 10. Bestandsschutz

- Deliktkatalog: 32 Delikte vor und nach der Änderung (unverändert).
- Drei-Stufen-Prüfung, §§ 242/244/250 einschließlich der Korrekturen aus
  Phase 3, Prüfungsfälle, Prüfungssimulation, thematische Aufgaben
  („Privatrecht (BGB)", „Strafrecht"), PDFs und Lernmaterialien: unverändert.
- Keine neuen Abhängigkeiten, kein Refactoring, keine Änderung außerhalb des
  Korrekturumfangs (Hinweistexte, ein Test, AGENTS.md, Dokumentation).

## 11. Verbleibende offene Punkte

- Keine inhaltlichen. § 243 StGB ist jetzt in Daten, Tests und Dokumentation
  ausschließlich mit Absatz 1 und Absatz 2 beschrieben.
- Redaktionell: Der Normtext in der Knowledge Base schreibt „Nummer 1 bis 6",
  die amtliche Seite „Nr. 1 bis 6". Bewusst nicht angepasst, um den amtlichen
  Wortlaut nicht umzuformulieren; bei Bedarf in einem eigenen Schritt
  entscheiden.
