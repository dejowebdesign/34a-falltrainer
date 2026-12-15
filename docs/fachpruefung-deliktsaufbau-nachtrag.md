# Nachtrag zur Fachprüfung „Deliktsaufbau"

Zweite Korrekturrunde nach `docs/fachpruefung-deliktsaufbau-korrekturen.md`.
Ausgangsstand: `b689ba6` (32 Delikte, 538 Tests). Stand danach: 32 Delikte,
**804 Tests, alle grün**, Production-Build erfolgreich.

Grundsätze unverändert: keine neuen Normen, keine Ausweitung des Prüfungsstoffs,
keine erfundenen Gesetzestexte. Wo die Knowledge Base (V5.3.1) eine Norm nicht
enthält, bleibt das am Datensatz vermerkt (`normTextSource: 'GESETZESFASSUNG'`)
und wird im Hinweis benannt.

## 1. Prüf-Engine (`core/rules/delict-structure-engine.ts`)

| Änderung | Grund |
| --- | --- |
| `optional` Merkmale zählen nicht in den Tatbestand | § 226 Abs. 2 StGB hebt nur die Strafdrohung; ein „Nein" darf die Prüfung nicht scheitern lassen. |
| `modifierCheckIds` (Ausschlussmerkmale) werden aus `failedLabels` und aus dem Gruppenstatus herausgehalten | § 243 Abs. 2 StGB ist kein Tatbestandsmerkmal; ein „Nein" ist kein Fehler. |
| `statusOfGroups()` → `DelictAssessment.qualificationStatus` | Das Ergebnis weist „Zusatzmerkmal: § 243/§ 250/§ 226 StGB" jetzt mit dem Status der Zusatzmerkmale aus, nicht mit dem Gesamtstatus. Vorher stand bei nicht erfülltem Grundtatbestand „Nicht erfüllt", obwohl das Regelbeispiel bejaht war. |
| Verneinte Alternativen einer **erfüllten** Gruppe erscheinen nicht mehr in den `reasons` | Sonst las sich § 243 mit bejahtem Nr. 1 so, als fehlten Nr. 2–7. |
| `unexaminedFamilyDelicts()` liefert für die Sammelgruppe `SONSTIGE` nichts | Bei Nötigung listete der Hinweis „Weitere Deliktsformen" alle 18 Delikte der Sammelgruppe. |

## 2. Deliktdaten (`core/data/delict-structure.data.ts`)

| Delikt | Änderung |
| --- | --- |
| § 250 StGB | Nummerierung auf die geltende Gesetzesfassung umgestellt: Abs. 1 Nr. 1 Waffe/Werkzeug bei sich, Nr. 2 Werkzeug/Mittel, Nr. 3 Gefahr schwerer Gesundheitsschädigung, Nr. 4 Bandenraub; Abs. 2 Nr. 1 Waffe verwendet, Nr. 2 Werkzeug im Sinne des Abs. 1 Nr. 2 verwendet, Nr. 3 Bandenraub mit Waffe, Nr. 4 schwere Gesundheitsschädigung verursacht. Die früheren Buchstaben („Abs. 1 Nr. 1 Buchst. a–c", „Abs. 2 Nr. 3 Buchst. a/b") gibt es in § 250 nicht; „körperlich schwere Misshandlung" und „Gefahr des Todes" sind keine Varianten des § 250. Abs. 2 Nr. 3 verlangt über `paths` zusätzlich den Bandenraub. |
| § 240 StGB | Hinweis auf § 240 Abs. 4 StGB (besonders schwerer Fall). |
| § 226 StGB | Hinweis auf § 226 Abs. 3 StGB (minder schwere Fälle). |
| § 253 StGB | Hinweis auf § 253 Abs. 3 (Versuch) und Abs. 4 StGB (besonders schwerer Fall). |
| § 248a, § 252, § 253 StGB | `normTextSource: 'KB'` statt `'GESETZESFASSUNG'`; der Hinweis „Wortlaut in der Knowledge Base als fehlend markiert" entfällt, weil die Normen in `legal-norms.data.ts` liegen. |
| § 257 StGB | Hinweis ohne Absatznummern (die KB enthält den Wortlaut nicht); Hinweis auf die fehlende KB-Grundlage ergänzt. |
| § 281 StGB | Täuschungsabsicht beim Überlassen richtig gestellt (der Empfänger muss das Papier zur Täuschung gebrauchen wollen); Hinweis ohne Absatznummer. |
| § 323c StGB | Hinweis ohne Absatznummer (die KB enthält den Wortlaut nicht). |
| Einwilligung | Hinweis zu § 228 StGB getrennt: Wirksamkeitsvoraussetzungen sind gewohnheitsrechtlich, § 228 StGB zieht nur die Sittenwidrigkeitsgrenze. |

`legal-norms.data.ts`: § 226 StGB enthält jetzt den amtlichen Absatz 2 und
Absatz 3 (die KB führt nur Absatz 1).

## 3. Oberfläche (`features/deliktsaufbau`)

- `decision-node.component.ts`: neuer Input `badge`; ein „Nein" bei einem
  Zusatz- oder Ausschlussmerkmal wird neutral (`.node--info`, Icon `info`)
  dargestellt statt als Fehler.
- `delict-stage-tatbestand.component.ts`: `badgeFor()` kennzeichnet
  „Zusatzmerkmal – nicht erforderlich" (`optional`) und
  „Ausschlussmerkmal – kein Pflichtmerkmal" (`modifierCheckIds`).
- `deliktsaufbau.component.ts`: Ergebniszeile „Zusatzmerkmal" nutzt
  `qualificationStatus`.

## 4. Tests

- Neu: `core/rules/delict-structure-consistency.spec.ts` (Katalogkonsistenz:
  Normformat, Gruppen, Pfade, Ausschlussmerkmale, Hinweise ohne erfundene
  Absätze, § 250-Gliederung).
- Neu: `core/rules/delict-structure-e2e.spec.ts` (Durchlauf über den Service:
  § 243, § 250, § 226, § 240, § 19 StGB, Zusatzmerkmal-Status, Sammelgruppe).
- Erweitert: `deliktsaufbau.component.spec.ts` (Badge § 226 Abs. 2,
  Qualifikationsstufe § 250).
- `delict-structure-corrections.spec.ts` und `delict-structure-engine.spec.ts`
  auf die neuen § 250-Merkmals-IDs umgestellt.

Ergebnis: `npm run test:ci` → **804 von 804 Tests grün**, `npm run build` →
erfolgreich. Sichtprüfung im Browser: § 240 (nicht rechtswidrig), § 243
(Grundtatbestand nicht erfüllt, Regelbeispiel erfüllt), § 226 (Abs. 2-Hinweis),
§ 250 (Abs. 1 Nr. 1–4, Abs. 2 Nr. 1–4).

## 5. Offene Punkte

- § 250 StGB steht nicht in der Knowledge Base. Die Gliederung folgt der
  geltenden Gesetzesfassung und ist im Delikt als Hinweis benannt; ein
  amtlicher Wortlaut wird nicht abgedruckt. Vor einer Veröffentlichung sollte
  die Nummerierung gegen `gesetze-im-internet.de` gegengeprüft werden.
- § 244 Abs. 1 Nr. 3 StGB (Wohnungseinbruchdiebstahl) ist unverändert
  übernommen; die KB enthält § 244 nicht, eine Prüfung war in dieser Runde
  nicht möglich.
- § 240 Abs. 4, § 250 Abs. 3, § 253 Abs. 4, § 226 Abs. 3 StGB bleiben Hinweise
  ohne eigene Merkmale.
- Die Rechtswidrigkeitsebene ist weiterhin nur für § 240 und § 253 StGB belegt.
