# Lernführung Deliktsaufbau – Phase 8: didaktische und funktionale Umsetzung

> Status: umgesetzt (16.12.2026). Branch `feat/deliktsaufbau`, Ausgangsstand
> `5c7a0db` (31 Delikte, 14 Themengebiete, 898 Tests). Kein Push, kein PR, kein
> Deployment; `main` bleibt unverändert. Dokumentation und Historie bleiben
> erhalten – dieser Bericht ergänzt die früheren Berichte, er ersetzt sie nicht.

> **Korrekturhinweis (Phase 9, 16.12.2026):** Zwei Aussagen dieses Berichts sind
> überholt. (1) „Gesperrte Antwortknöpfe bei nicht prüfbaren Merkmalen“ galt
> breiter als beabsichtigt: `isBlockedQualification()` sperrte jedes Merkmal mit
> Gruppe, also auch die Grundmerkmale von Qualifikationen wie § 224 StGB – der
> Grundtatbestand war damit nicht beantwortbar und die Prüfung lief in eine
> Sackgasse. Seit Phase 9 sind nur die Zusatzmerkmale der Qualifikation gesperrt.
> (2) Die Seite besteht nicht mehr nur aus Katalogprüfung: Die Fallarbeit ergänzt
> drei Niveaus mit Sachverhalt, Tatsachenzuordnung und Fallakte, ohne Normen,
> Merkmale oder Ergebnislogik zu ändern. Maßgeblich ist
> `docs/fallarbeit-deliktsaufbau-phase-9.md`.

## 1. Auftrag

Der interaktive Deliktsaufbau war fachlich fertig (Phase 7), aber didaktisch
still: Der Lernende beantwortete bis zu 15 Merkmale je Stufe und erfuhr erst auf
der Ergebnisseite, was seine Angaben bedeuten. Phase 8 führt durch die Prüfung,
ohne die Rechtslogik anzutasten.

Leitlinien, die für alle Änderungen galten:

- **Drei sichtbare Stufen bleiben.** Keine vierte Stufe, kein Punktesystem, keine
  Bewertung von Rechtsauffassungen.
- **Die App behauptet kein Ergebnis.** Sie erklärt die Folge einer Antwort und
  hält offene Angaben offen.
- **Keine Rechtslogik in Templates.** Alle Sätze und Status stammen aus
  `core/rules/delict-answer-feedback.ts` bzw. aus der Engine.
- **„Nicht bekannt“ ist eine vollwertige Antwort** und führt nie in eine
  Sackgasse.
- **Keine Automatismen.** Ein erfüllter Straftatbestand erzeugt weiterhin keine
  Eingriffsbefugnis.

## 2. Umgesetzte Maßnahmen

### 2.1 Rückmeldung nach jeder Antwort

Neu: `src/app/core/rules/delict-answer-feedback.ts`. Die reine Funktion
`answerFeedback()` erhält Merkmal, Antwort, Status und Stufenkontext und liefert
einen Ton (`ok`, `no`, `open`, `info`) und einen Satz. `DecisionNodeComponent`
zeigt ihn unter dem Hinweistext; die drei Stufenkomponenten reichen den Kontext
hinein.

| Situation | Rückmeldung |
| --- | --- |
| Pflichtmerkmal bejaht | „Merkmal liegt vor.“ + offenes Pensum der Stufe |
| Pflichtmerkmal verneint | Folge der Stufe, z. B. „Damit ist der Tatbestand nicht erfüllt.“ |
| „Nicht bekannt“ | „Das Merkmal bleibt offen. Die Prüfung endet dann mit einem offenen Ergebnis …“ |
| Alternative einer ODER-Gruppe bejaht | „Die Gruppe ist damit erfüllt.“ |
| Alternative verneint, Gruppe über eine andere erfüllt | „Diese Alternative scheidet aus. Die Gruppe ist über eine andere Alternative bereits erfüllt.“ |
| Alle Alternativen verneint | „… keine Alternative der Gruppe ist erfüllt.“ + Folge |
| Zusatzmerkmal (§ 226 Abs. 2 StGB) verneint | „Zusatzmerkmal verneint. Das ändert am Grunddelikt nichts.“ |
| Ausschlussmerkmal (§ 243 Abs. 2 StGB) bejaht | „Ausschlussmerkmal bejaht. Der besonders schwere Fall entfällt.“ |

Die Folge eines verneinten Merkmals ist je Stufe verschieden formuliert
(Tatbestand / Rechtswidrigkeit des Delikts / Rechtfertigungsgrund /
Schuldfähigkeit / Entschuldigung). In der Schuldfähigkeit greift zusätzlich ein
eigener Satz je Merkmal, weil § 19 und § 20 StGB die Schuld ausschließen, § 21
StGB sie nur mindert – ein einheitlicher Satz wäre dort falsch.

### 2.2 Fortschritt innerhalb der Stufe

- `DelictStructureService.stageProgress()` liefert `answered`, `total` und `open`
  für die laufende Stufe – einschließlich des gewählten Rechtfertigungs- bzw.
  Entschuldigungsgrundes. „Nicht bekannt“ zählt als offen.
- Angezeigt wird der Zähler in der Kopfzeile („Stufe 1 von 3 · 3 von 5 Merkmalen
  beantwortet“) und im Kopf jeder Stufe.
- `progress()` / `progressFor()` bleiben unverändert stufenbasiert
  (0/33/66/90/100). Der Balken zeigt damit den **Stufenfortschritt**, die Zahl den
  **Merkmalsfortschritt**. Diese Trennung ist bewusst: Der Balken springt nicht
  bei jeder Antwort, der Zähler bewegt sich bei jeder Antwort.

### 2.3 Offene Merkmale werden benannt

Die Begründung der Engine nannte bei einem offenen Rechtfertigungs- oder
Entschuldigungsgrund bisher nur „noch nicht vollständig geklärt“. Jetzt werden die
unbekannten Voraussetzungen aufgeführt („Unbekannt sind: Erforderlichkeit,
Gebotenheit“), wie es in Stufe I seit Phase 7 üblich ist. Es werden nur Merkmale
genannt, die für das geprüfte Delikt gelten (`onlyForDelicts`).

### 2.4 Kompakter Kopfbereich im Durchlauf

Sobald ein Delikt gewählt ist, trägt der Kopfbereich nur noch Stepper und
Fortschritt (`.hero--compact`); die Einleitung steht auf der Auswahlseite. Der
Kopfbereich misst damit 167 px (Desktop) bzw. 144 px (mobil), sodass die erste
Prüfzeile ohne langes Scrollen erreichbar ist. Die Aktionsleiste („Delikt
wechseln“ / „Neu starten“) steht auf schmalen Geräten in einer Zeile.

### 2.5 Fachbegriffe

- `src/app/core/data/delict-glossary.data.ts` – 14 Begriffe, die in den
  Prüfmerkmalen tatsächlich vorkommen (Tatbestand, Vorsatz, Gewahrsam, Zueignung,
  Vermögensverfügung, Stoffgleichheit, Rechtswidrigkeit, Rechtfertigungsgrund,
  Schuld, Schuldfähigkeit, Entschuldigungsgrund, Regelbeispiel/Qualifikation,
  Subsidiarität, Versuch).
- `delict-glossary.component.ts` – aufklappbar in der Arbeitsfläche, in allen
  Stufen erreichbar.
- Die Texte ergänzen **keine** Normen; sie geben nur wieder, was die Merkmale
  ohnehin verwenden.

### 2.6 Protokoll der eigenen Angaben

- `DelictStructureService.protocol()` stellt je Stufe die beantworteten Merkmale
  mit Antwort und Norm zusammen.
- `delict-protocol.component.ts` zeigt sie auf der Ergebnisseite aufklappbar
  („Ihre Angaben im Überblick“). Damit ist nachvollziehbar, welche Angabe zu
  welchem Ergebnis geführt hat – ohne die Ergebnisseite zu verlängern, solange
  sie zugeklappt ist.

### 2.7 Konsistenz im Umgang mit nicht prüfbaren Merkmalen

- Zusatzmerkmale ohne erfüllten Grundtatbestand (§ 243, § 244, § 250 StGB) waren
  anklickbar, ihre Antwort wurde von der Engine aber ignoriert. Die Antwortknöpfe
  sind jetzt gesperrt (`DecisionNodeComponent`, `blocked`), der Titel erklärt
  warum; die vorhandene Kennzeichnung („Nicht geprüft – Grundtatbestand fehlt“)
  bleibt die einzige Erklärung.
- Ein erneuter Klick auf denselben Rechtfertigungs- oder Entschuldigungsgrund
  löscht die Antworten nicht mehr (`selectJustification` / `selectExcuse` sind
  idempotent). Ein Wechsel auf einen anderen Grund setzt weiterhin zurück.

## 3. Bewusst nicht geändert

- Keine vierte Stufe, keine Punkte, keine „falsch“-Markierung von
  Rechtsauffassungen: Der Deliktsaufbau prüft die Prüftechnik, nicht die
  Gesinnung.
- Keine Änderung an Normen, Merkmalen, Gruppen, `requires`, `excludedBy`,
  `optional` oder an der Ergebnislogik. Geändert wurde ausschließlich der
  Begründungstext bei offenem Rechtfertigungs-/Entschuldigungsgrund.
- Keine Löschung oder Umschreibung früherer Berichte.

## 4. Tests

- `npm run test:ci` – **921 Tests grün** (898 bestehende + 23 neue).
  - `core/rules/delict-answer-feedback.spec.ts` – 9 Tests: alle Rückmeldungen,
    Gruppen, Zusatz-/Ausschlussmerkmale, „Nicht bekannt“, abweichender Satz der
    Schuldfähigkeit.
  - `features/deliktsaufbau/deliktsaufbau-lernfuehrung.spec.ts` – 11 Tests:
    Rückmeldung im DOM, offenes Ergebnis ohne Strafbarkeitsbehauptung,
    Stufenzähler, ODER-Gruppe, Zusatzmerkmal, gesperrte Zusatzmerkmale, Glossar,
    benannte unbekannte Voraussetzungen, Schuldfähigkeit, idempotente Auswahl,
    Protokoll.
  - `core/services/delict-structure.service.spec.ts` – 3 Tests:
    `stageProgress`, idempotente Auswahl, `protocol`.
- `npx tsc --noEmit -p tsconfig.json` – ohne Befund.
- `npm run build` – Produktionsbuild ohne Fehler und ohne Budgetwarnung. Glossar
  und Protokoll sind eigene Komponenten; dadurch bleibt das Stylesheet der Shell
  innerhalb des 6-kB-Budgets.

## 5. Browserprüfung (Chromium headless, echte Klicks)

| Konstellation | Ergebnis |
| --- | --- |
| § 242 StGB, alle Merkmale ja, kein Rechtfertigungsgrund, Schuld ja | „Strafbarkeit nach § 242 StGB grundsätzlich gegeben“ |
| § 242 StGB, Merkmal verneint | „Keine Strafbarkeit wegen fehlenden Tatbestands“ |
| § 242 StGB, Notwehr vollständig | „Keine Strafbarkeit wegen gerechtfertigten Handelns“ |
| § 223 StGB, § 20 StGB bejaht | „Keine Strafbarkeit wegen Schuldunfähigkeit“ |
| § 239 StGB, ein Merkmal „Nicht bekannt“ | „Prüfung nicht abschließend möglich“ |

- Auflösungen: 1440 × 900 und 390 × 844, hell und dunkel – kein horizontaler
  Überlauf, keine Konsolenfehler.
- Routen stichprobenartig geprüft: `/`, `/scenarios`, `/scenarios/ladendiebstahl`,
  `/aufgaben-nach-themengebieten`, `/deliktsaufbau`, `/pruefungssimulation`.
- Deliktauswahl unverändert: 31 Karten, 14 Themengebiete, § 263 und § 265a StGB
  vollständig.

## 6. Offene Punkte

1. Der Fortschrittsbalken zeigt den Stufenfortschritt, nicht den
   Merkmalsfortschritt (siehe 2.2). Falls der Auftraggeber einen durchlaufenden
   Antwortfortschritt wünscht, wäre das eine eigene Entscheidung.
2. Die offenen Punkte der Phase 7 bleiben unverändert: O1 (Katalogumfang
   § 263/§ 265a StGB), O7 (Primärquellenabgleich vor Veröffentlichung), O8
   (DIHK-Rahmenstoffplan).
3. **Hinweis zur Dokumentationslage:** `AGENTS.md` beschreibt weiterhin die
   Lernseiten StGB, BGB und Jedermannsrechte. Die zugehörigen Routen und
   Komponenten wurden im Branch bereits mit `85a816c` entfernt (siehe
   `docs/entfernung-stgb-bgb-jedermannsrechte.md`); die dortigen Abschnitte sind
   historisch. Phase 8 ist davon nicht betroffen.

## 7. Neue und geänderte Dateien

Neu:

- `src/app/core/rules/delict-answer-feedback.ts`
- `src/app/core/rules/delict-answer-feedback.spec.ts`
- `src/app/core/data/delict-glossary.data.ts`
- `src/app/features/deliktsaufbau/delict-glossary.component.ts`
- `src/app/features/deliktsaufbau/delict-protocol.component.ts`
- `src/app/features/deliktsaufbau/deliktsaufbau-lernfuehrung.spec.ts`
- `docs/lernfuehrung-deliktsaufbau-phase-8.md`

Geändert:

- `src/app/core/rules/delict-structure-engine.ts` – unbekannte Voraussetzungen
  in der Begründung (`openJustificationLabels`).
- `src/app/core/services/delict-structure.service.ts` – `stageProgress`,
  `protocol`, idempotente Grundauswahl.
- `src/app/core/services/delict-structure.service.spec.ts` – drei neue Tests.
- `src/app/features/deliktsaufbau/decision-node.component.ts` – `feedback`-Input
  mit Anzeige, gesperrte Antwortknöpfe bei nicht prüfbaren Merkmalen.
- `src/app/features/deliktsaufbau/delict-stage-tatbestand.component.ts`,
  `delict-stage-rechtswidrigkeit.component.ts`,
  `delict-stage-schuld.component.ts` – Rückmeldung je Knoten, Stufenzähler.
- `src/app/features/deliktsaufbau/deliktsaufbau.component.ts` – kompakter
  Kopfbereich, Glossar- und Protokolleinbindung, Zähler in der Kopfzeile,
  einzeilige Aktionsleiste auf schmalen Geräten.
- `AGENTS.md` – Konventionen der Lernführung.
- `docs/fachpruefung-deliktsaufbau-phase-7.md` – Korrekturhinweis auf Phase 8.
