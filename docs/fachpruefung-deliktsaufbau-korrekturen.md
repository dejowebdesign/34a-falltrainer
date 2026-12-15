# Korrekturbericht zur Fachprüfung „Deliktsaufbau"

Bezugsdokument: `docs/fachpruefung-deliktsaufbau.md` (28 Beanstandungen,
davon 8 besonders schwerwiegend). Ausgangsstand: `6efa8df`, 32 Delikte,
491 Tests. Nach der Korrektur: 32 Delikte, **538 Tests, alle grün**.

Grundsätze der Korrektur:

- Keine neuen Normen und keine Ausweitung des Prüfungsstoffs.
- Keine Inhalte der Knowledge Base eigenständig entfernt oder erfunden.
  Fehlende amtliche Texte bleiben als fehlend gekennzeichnet.
- Die drei sichtbaren Stufen (Tatbestand → Rechtswidrigkeit → Schuld) bleiben
  unverändert; ergänzt wurde ausschließlich die deliktsspezifische
  Rechtswidrigkeitsebene innerhalb von Stufe 2.

## 1. Besonders schwerwiegende Beanstandungen

| Nr. | Korrektur |
| --- | --- |
| B1 | `rb-243-bedeutung` (Nr. 5) fragt jetzt nach einer Sache, die sich in einer allgemein zugänglichen Sammlung befindet oder öffentlich ausgestellt ist. Knowledge Base `legal-norms.data.ts` (stgb-243) auf den amtlichen Wortlaut inkl. Nr. 5–7 und Abs. 2 aktualisiert. |
| B2 | Neue Prüfmerkmale `rb-243-hilflosigkeit` (Nr. 6) und `rb-243-waffe` (Nr. 7) in der ODER-Gruppe `rb-243`. |
| B3 | Neues Ausschlussmerkmal `rb-243-nicht-geringwertig` (§ 243 Abs. 2 StGB) mit `paths`/`excludedBy`: Es schließt nur die Regelbeispiele Nr. 1–6 aus, ist selbst kein Pflichtmerkmal und wird im Ergebnis nicht als Fehler geführt (`modifierCheckIds`). |
| B4 | § 250 in die Gruppen `qual-250-abs1` und `qual-250-abs2` geteilt (`setId: 'qual-250'`). Die erfüllte Stufe erscheint als `extension` im Ergebnis („§ 250 Abs. 1 StGB" / „§ 250 Abs. 2 StGB"), bei beiden die höhere. Die Gliederung der Nummern wurde im Nachtrag (`fachpruefung-deliktsaufbau-nachtrag.md`) auf die geltende Gesetzesfassung umgestellt. |
| B5 | § 266 hat jetzt vier Merkmale und zwei Pfade: Missbrauch setzt `obj-befugnis` voraus, die Pflichtverletzung `obj-pflicht` (`paths` der Gruppe `untreue-form`). |
| B6 | `evaluateGuilt` wertet § 20 nur bei **beiden** bejahten Voraussetzungen als Schuldunfähigkeit; eine unbekannte Voraussetzung führt zu `OFFEN` (Ergebnis „Offen"). Zusätzlich prüft `assessDelict` die Schuld nur, wenn sie überhaupt erreicht ist (`guiltReached`), sonst ist `assessment.guilt` nicht gesetzt. |
| B7 | Neues Ergebnis `GRUNDTATBESTAND` („Grundtatbestand erfüllt – …") für § 243, § 244, § 250 und § 248a, wenn der Grundtatbestand erfüllt ist, das Zusatzmerkmal aber nicht. `assessment.base` liefert das Grunddelikt, `reasons` nennen es ausdrücklich, die Ergebnisliste zeigt „Grundtatbestand" und „Zusatzmerkmal" getrennt. |
| B8 | `subj-absicht-folge` (§ 226 Abs. 2 StGB) als **optionales** Merkmal (`optional: true`): Es hebt die Strafdrohung, lässt die Prüfung aber nicht scheitern; bei Bejahung erscheint ein Hinweis „§ 226 Abs. 2 StGB: … liegt vor." |

## 2. Weitere Beanstandungen

| Nr. | Korrektur |
| --- | --- |
| W1 | `DelictKind` um `STRAFVERFOLGUNG` erweitert; § 248a trägt „Strafverfolgungsregelung – kein eigener Tatbestand" und erklärt den unveränderten Strafrahmen. |
| W2 | § 248a verlangt die Geringwertigkeit weiterhin als Merkmal seiner Sonderregel, meldet bei Verneinung aber `GRUNDTATBESTAND` (Diebstahl bleibt strafbar). |
| W3 | Nr. 1 der schweren Körperverletzung nennt „Sehvermögen auf einem Auge oder beiden Augen". |
| W4 | Eigenes Merkmal `subj-vorsatz` („Vorsatz hinsichtlich der Körperverletzung", Hinweis auf § 18 StGB) und getrennte Fahrlässigkeit bezüglich der Folge. |
| W5 | Objektives Merkmal `obj-beutesicherung` entfernt; die Besitzerhaltungsabsicht bleibt alleiniges subjektives Merkmal. |
| W6 | Formulierung „bei der Tat auf frischer Tat betroffen". |
| W7 | Neues Feld `wrongfulness` am Delikt; § 240 Abs. 2 StGB wird als `wr-240-verwerflichkeit` auf der Rechtswidrigkeitsebene geprüft. |
| W8 | Merkmal `subj-finalitaet` entfernt. |
| W9 | § 253 Abs. 2 StGB als `wr-253-verwerflichkeit` auf der Rechtswidrigkeitsebene. |
| W10 | `subj-wider-besseres-wissen` ist jetzt subjektiv und verlangt sichere Kenntnis der Unwahrheit. |
| W11 | Neues Merkmal `obj-nicht-beteiligter` (§ 257 Abs. 3 StGB). |
| W12 | § 132a mit den Varianten Nr. 1–4 (`obj-bezeichnung-amt`, `obj-bezeichnung-beruf`, `obj-bezeichnung-sachverstaendiger`, `obj-uniform`) in der Gruppe `titel-form` und der Gleichstellung nach Abs. 2 (`obj-verwechselbar`). |
| W13 | Notwehrmerkmal `nw-verteidigung` nennt die Nothilfe nach § 32 Abs. 2 StGB in Frage und Erklärung. |
| W14 | `obj-widerrechtlich` bei § 123 entfernt; das Einverständnis wird im Tatbestandsmerkmal „Eindringen" erklärt. |
| W15 | `obj-rechtswidrig` bei § 303 entfernt; die Einwilligung wird der Rechtfertigungsebene zugeordnet. |
| W16 | `obj-keine-wegnahme` bei § 246 entfernt (Subsidiarität ist Konkurrenz, kein Merkmal). |
| W17 | Neues Merkmal `ew-gute-sitten` (§ 228 Satz 1 StGB) mit `onlyForDelicts` für die vier Körperverletzungsdelikte. |
| W18 | `appliesToDelicts` der Einwilligung auf § 223, § 224, § 226, § 229, § 239, § 303, § 185 begrenzt; `evaluateJustification` filtert danach. |
| W19 | Amtlicher Titel § 323c StGB vervollständigt. |
| W20 | `requires`-Verknüpfung: `obj-gebrauch` setzt `obj-urkunde` (§ 267), Gebrauch/Überlassen setzen `obj-ausweispapier` (§ 281) voraus; Widersprüche werden als Hinweis gemeldet. |

## 3. Technische Mängel (T20, T21)

- T20: `DecisionNodeComponent` kennt `dimmed`; verneinte Alternativen einer
  bereits erfüllten Gruppe werden neutral (nicht rot) dargestellt.
- T21: `evaluateLevel` wertet Gruppen auf beiden Ebenen aus, `evaluateDelict`
  übergibt `delict.groups` an objektive und subjektive Ebene.

## 4. Weitere Änderungen (Folge der Korrekturen)

- `DelictAssessment` um `base`, `wrongfulness` und `extension` erweitert;
  `guilt` ist optional (nur wenn die Schuldprüfung erreicht ist).
- Prüfdienst: neues Signal `wrongfulnessAnswers`, `answerWrongfulness()`,
  `wrongfulness`/`wrongfulnessDenied`/`wrongfulnessOpen`; Stufe 2 gibt die
  Schuldstufe erst frei, wenn die deliktsspezifische Rechtswidrigkeit geprüft
  ist; `canOpenResult` berücksichtigt „nicht rechtswidrig".
- Stufe 1 setzt die späteren Stufen nur noch zurück, wenn sich das Ergebnis des
  Tatbestands tatsächlich ändert (vorher wurde bei jeder Antwort gelöscht).
- Stufe 1 bietet bei nicht erfülltem Tatbestand „Ergebnis ansehen" an; die
  Ergebnisliste unterscheidet „Grundtatbestand"/„Zusatzmerkmal" und zeigt bei
  § 250 die erfüllte Qualifikationsstufe.
- Stufe 2 zeigt den Block „Rechtswidrigkeit des Delikts" (§ 240 Abs. 2,
  § 253 Abs. 2 StGB) vor den Rechtfertigungsgründen.

## 5. Tests

- `core/rules/delict-structure-corrections.spec.ts` (neu, 44 Tests): Nr. 5–7,
  Abs. 2, Grundtatbestand, § 250 Abs. 1/2, § 266-Pfade, § 20 offen, § 248a,
  § 226 Abs. 2, § 252, § 240/§ 253, § 164, § 32, Einwilligung/§ 228, § 257
  Abs. 3, doppelte Rechtswidrigkeit, `requires`-Widersprüche, ODER-Gruppen
  (auch subjektiv), Ergebnisdarstellung, Datenbestand.
- `delict-structure-engine.spec.ts`: Grunddelikt-Assertions auf `base`/
  `outcome` umgestellt, § 243 um Nr. 6/7 ergänzt.
- `delict-structure.service.spec.ts`: Rücksetzverhalten (nur bei
  Ergebnisänderung).
- `deliktsaufbau.component.spec.ts`: Verwerflichkeitsblock § 240, Grundtatbestand
  § 243, Qualifikationsstufe § 250.

Ergebnis: `npm run test:ci` → **538 von 538 Tests grün**, `npm run build` →
erfolgreich.

## 6. Offene Punkte

- § 240 Abs. 4 StGB (Qualifikation der Nötigung) und § 250 Abs. 3 StGB
  (minder schwerer Fall) sind nicht abgebildet; sie stehen als Hinweis an den
  Delikten.
- § 226 Abs. 3 StGB (Fahrlässigkeit) ist nicht abgebildet (Hinweis am Delikt).
- § 164 Abs. 2 und Abs. 3 StGB sind als Hinweis genannt, nicht als eigene
  Merkmale.
- § 132a Abs. 3 und Abs. 4 StGB sind als Hinweis genannt.
- Der amtliche Wortlaut zu § 226 Abs. 2 StGB und zu § 257 Abs. 3 StGB fehlt in
  der Knowledge Base; die Merkmale sind mit Normbezug, aber ohne abgedruckten
  Gesetzestext hinterlegt (keine Erfindung von Wortlaut).
- § 250: Die Prüfung unterscheidet Abs. 1 und Abs. 2; die Nummern innerhalb der
  Absätze bleiben als Einzelmerkmale in einer ODER-Gruppe. Die Nummerierung
  folgt seit dem Nachtrag der geltenden Gesetzesfassung (siehe
  `fachpruefung-deliktsaufbau-nachtrag.md`).
- Die Rechtswidrigkeitsebene ist derzeit nur für § 240 und § 253 StGB belegt;
  weitere Delikte mit Rechtswidrigkeitsmerkmalen sind im Prüfungsstoff nicht
  enthalten.
