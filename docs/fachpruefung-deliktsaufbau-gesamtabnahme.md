# Fachprüfung Deliktsaufbau – Phase 5: unabhängige Gesamtfachabnahme

> **Korrekturhinweis (Phase 6, 16.12.2026):** § 266 StGB (Untreue) ist auf
> Weisung des Auftraggebers aus dem interaktiven Deliktskatalog entfernt worden;
> der Katalog umfasst seit `docs/fachpruefung-deliktsaufbau-phase-6.md` **31**
> statt 32 Delikte. Die Matrix und die Falltabelle unten führen § 266 deshalb
> noch als Katalogdelikt, und der Fall E08 ist in Phase 6 auf § 252 StGB neu
> verankert worden. Der Bericht bleibt als historisches Dokument unverändert;
> maßgeblich ist Phase 6.
>
> **Korrekturhinweis (Phase 7, 16.12.2026):** Die offenen Punkte O2–O6 aus
> Abschnitt 14 sind umgesetzt (Begründung bei gescheitertem
> Rechtfertigungsgrund, Hinweise zu § 239 Abs. 2–5 / § 249 Abs. 2 / § 154 Abs. 2,
> Subsidiaritätshinweise zu § 246 und § 265a, geschärfte Erklärung zu § 267,
> `requires` bei § 250 Abs. 2 Nr. 2). O7 ist durch eine vollständige Neuerhebung
> aller 41 Vorschriften entschärft, aber nicht geschlossen. O1 (Katalogumfang
> § 263/§ 265a) und O8 (DIHK-Rahmenstoffplan) bleiben offen. Maßgeblich ist
> `docs/fachpruefung-deliktsaufbau-phase-7.md`; die Spalte „Bewertung /
> Empfehlung“ in Abschnitt 14 gibt den Stand der Gesamtabnahme wieder.

## 1. Ausgangsstand

- Branch: `feat/deliktsaufbau`
- Ausgangscommit: `a963e67` („fix(deliktsaufbau): bereinige falsche § 243 Absatzangabe")
- Arbeitsbaum vor Beginn: nur untracked `.openhands/` (Agenten-Notizen, nicht Teil
  der Anwendung). Keine fremden Änderungen, kein Reset.
- Kein Push, kein Pull Request, kein Deployment; `main` bleibt unberührt.
- Teststand vor der Prüfung: 845 Tests, Build grün.

Vorhandene Prüfdokumente (alle gelesen):

| Dokument | Status |
| --- | --- |
| `AGENTS.md` | vorhanden |
| `docs/fachpruefung-deliktsaufbau.md` | vorhanden |
| `docs/fachpruefung-deliktsaufbau-korrekturen.md` | vorhanden |
| `docs/fachpruefung-deliktsaufbau-nachtrag.md` | vorhanden |
| `docs/fachpruefung-deliktsaufbau-phase-2.md` | **nicht vorhanden** – die Phase-2-Ergebnisse liegen im Nachtrag; es wurde nichts ersetzt oder rekonstruiert |
| `docs/fachpruefung-deliktsaufbau-phase-3.md` | vorhanden (mit Korrekturhinweis aus Phase 4) |
| `docs/fachpruefung-deliktsaufbau-phase-4.md` | vorhanden |

## 2. Geprüfte Dateien

Daten und Logik:

- `src/app/core/data/delict-structure.data.ts` (32 Delikte, 4 Rechtfertigungsgründe,
  2 Entschuldigungsgründe, 4 Schuldprüfungen)
- `src/app/core/data/legal-norms.data.ts` (Knowledge-Base-Wortlaute)
- `src/app/core/rules/delict-structure-engine.ts`
- `src/app/core/services/delict-structure.service.ts`
- `src/app/core/models/delict-structure.model.ts`

Oberfläche:

- `src/app/features/deliktsaufbau/deliktsaufbau.component.ts`
- `delict-stage-tatbestand.component.ts`, `delict-stage-rechtswidrigkeit.component.ts`,
  `delict-stage-schuld.component.ts`, `decision-node.component.ts`,
  `delict-picker.component.ts`

Quellen und Tests:

- `34a_bibel_v5_3_1.txt` (Projektgrenze, Verifikationsvermerk, § 243-Wortlaut)
- `src/app/core/rules/delict-structure-{engine,e2e,corrections,consistency,243-244-250}.spec.ts`
- `src/app/features/deliktsaufbau/deliktsaufbau.component.spec.ts`
- `src/app/core/services/delict-structure.service.spec.ts`

Git-Verlauf seit dem ursprünglichen Implementierungscommit `6efa8df`
(`b689ba6` → `a76c34f` → `6a23602` → `a963e67`) wurde einbezogen: die dort
dokumentierten Korrekturen (B1–B8, W1–W20, T20/T21, § 250-Gliederung,
§ 243-Abs.-3-Bereinigung) sind im Datenbestand vorhanden und wurden stichprobenartig
gegen die amtliche Fassung nachgeprüft.

## 3. Geprüfte Rechtsquellen und Abrufdatum

- **Primärquelle** `https://www.gesetze-im-internet.de/stgb/` (BMJ, Einzelnormen):
  aus dieser Arbeitsumgebung **nicht erreichbar**. Direkte Abrufe (`curl`, IPv4,
  IPv6, HTTP) liefen in einen Timeout (`000`); der Text-Proxy `r.jina.ai` antwortete
  ab dem zweiten Abruf mit `401 AuthenticationRequiredError` („bad IP reputation“).
  **Es wird deshalb nicht behauptet, alle Normen seien an der Primärquelle geprüft.**
- Bereits primärquellengeprüft (Phase 3/4, 15.12.2026, über `r.jina.ai` auf
  `gesetze-im-internet.de`): **§ 243 StGB, § 244 StGB, § 250 StGB**.
- Ersatzweise herangezogen und als **nicht primärquellengeprüft** gekennzeichnet:
  `https://dejure.org/gesetze/StGB/<norm>.html` (wiedergibt den amtlichen juris-Text
  samt „Fassung aufgrund …“-Vermerk). Abrufdatum: **15.12.2026, 23:50–23:59 UTC**.
- Ergänzend, nicht ersetzend: projekteigene `34a_bibel_v5_3_1.txt` (Rechtsstand
  01.10.2026) für § 243 sowie als Projektgrenze.

Abgerufen und verglichen: §§ 15, 18, 19, 20, 21, 32, 33, 34, 35, 123, 132, 132a,
153, 154, 164, 185, 193, 223, 224, 226, 228, 229, 239, 240, 242, 243, 244, 246,
248a, 249, 250, 252, 253, 257, 259, 263, 265a, 266, 267, 281, 303, 306, 323c StGB.

## 4. Abnahmematrix aller 32 Delikte

Spalte „Quelle“: `P` = am Primärtext geprüft (Phase 3/4), `D` = dejure-Wiedergabe
(nicht primärquellengeprüft), `B` = zusätzlich gegen den Bibel-Wortlaut.

| # | Delikt (ID) | Norm | Geprüfte Absätze/Nrn. | Quelle | Befund |
| --- | --- | --- | --- | --- | --- |
| 1 | Diebstahl (`diebstahl`) | § 242 | Abs. 1 (fremde bewegliche Sache, Wegnahme, Zueignungsabsicht, Rechtswidrigkeit), § 15 | D | korrekt |
| 2 | Bes. schwerer Fall (`diebstahl-243`) | § 243 | Abs. 1 S. 1, S. 2 Nr. 1–7, Abs. 2 | P, B | Nr. 1–7 wortlautkonform; Abs. 2 als Ausschlussmerkmal; **F2 korrigiert** (Fragetext Abs. 2) |
| 3 | Diebstahl mit Waffen (`diebstahl-244`) | § 244 | Abs. 1 Nr. 1 Buchst. a/b, Nr. 2, Nr. 3; Abs. 2–4 als Hinweis | P | korrekt |
| 4 | Unterschlagung (`unterschlagung`) | § 246 | Abs. 1 | D | korrekt; Subsidiaritätsklausel nicht abgebildet (O4) |
| 5 | Geringwertige Sachen (`diebstahl-248a`) | § 248a | Sonderregel (Antragsdelikt) | D | korrekt; GRUNDTATBESTAND-Fall geprüft (E25) |
| 6 | Raub (`raub`) | § 249 | Abs. 1 | D | korrekt; Abs. 2 (minder schwerer Fall) nicht benannt (O3) |
| 7 | Schwerer Raub (`raub-250`) | § 250 | Abs. 1 Nr. 1 Buchst. a–c, Nr. 2; Abs. 2 Nr. 1–3 Buchst. a/b; Abs. 3 Hinweis | P | korrekt; setId-Auswahl und Bandenraub-Abhängigkeit geprüft (E23, E24) |
| 8 | Räuberischer Diebstahl (`raeuberischer-diebstahl`) | § 252 | Grundvariante | D | korrekt |
| 9 | Erpressung (`erpressung`) | § 253 | Abs. 1, Abs. 2 (Rechtswidrigkeit), Abs. 3/4 Hinweis | D | korrekt |
| 10 | Körperverletzung (`koerperverletzung`) | § 223 | Abs. 1 (Misshandlung **oder** Gesundheitsschädigung) | D | korrekt (ODER-Gruppe, E05) |
| 11 | Gefährliche KV (`gefaehrliche-koerperverletzung`) | § 224 | Abs. 1 Nr. 1–5 | D | korrekt |
| 12 | Schwere KV (`schwere-koerperverletzung`) | § 226 | Abs. 1 Nr. 1–3, Abs. 2 (optional), Abs. 3 Hinweis | D | korrekt (E13) |
| 13 | Fahrlässige KV (`fahrlaessige-koerperverletzung`) | § 229 | Grundvariante | D | korrekt |
| 14 | Hausfriedensbruch (`hausfriedensbruch`) | § 123 | Abs. 1 (Eindringen **oder** Verweilen) | D | korrekt (E06, E07) |
| 15 | Amtsanmaßung (`amtsanmassung`) | § 132 | Grundvariante (zwei Handlungsformen) | D | korrekt |
| 16 | Titelmissbrauch (`titelmissbrauch`) | § 132a | Abs. 1 Nr. 1–4, Abs. 2; Abs. 3/4 Hinweis | D | korrekt |
| 17 | Falsche uneidliche Aussage (`falsche-aussage`) | § 153 | Grundvariante | D | korrekt |
| 18 | Meineid (`meineid`) | § 154 | Abs. 1 | D | korrekt; Abs. 2 (minder schwerer Fall) nicht benannt (O3) |
| 19 | Falsche Verdächtigung (`falsche-verdaechtigung`) | § 164 | Abs. 1; Abs. 2/3 Hinweis | D | korrekt |
| 20 | Beleidigung (`beleidigung`) | § 185 | Grundvariante | D | korrekt |
| 21 | Freiheitsberaubung (`freiheitsberaubung`) | § 239 | Abs. 1 (Einsperren **oder** sonstige Freiheitsberaubung) | D | korrekt; Abs. 3–5 nicht benannt (O3) |
| 22 | Nötigung (`noetigung`) | § 240 | Abs. 1, Abs. 2 (Rechtswidrigkeit), Abs. 4 Hinweis | D | korrekt (E27) |
| 23 | Begünstigung (`beguenstigung`) | § 257 | Abs. 1, Abs. 3 | D | Merkmale korrekt; **F1 korrigiert** (falscher Hinweis) |
| 24 | Hehlerei (`hehlerei`) | § 259 | Abs. 1 | D | korrekt |
| 25 | Betrug (`betrug`) | § 263 | Abs. 1 | D | Merkmale korrekt; Umfang siehe Abschnitt 5 |
| 26 | Erschleichen von Leistungen (`leistungserschleichung`) | § 265a | Abs. 1 | D | korrekt; **F6 korrigiert** (zirkuläres Label); Subsidiaritätsklausel nicht abgebildet (O4) |
| 27 | Untreue (`untreue`) | § 266 | Abs. 1 (Missbrauchs- **oder** Pflichtverletzungsvariante) | D | korrekt (zwei Pfade, Widerspruchshinweis, E08) |
| 28 | Urkundenfälschung (`urkundenfaelschung`) | § 267 | Abs. 1 (drei Alternativen) | D | korrekt; Gebrauchen setzt unechte/verfälschte Urkunde voraus – nur im Fragetext (O5) |
| 29 | Ausweispapier-Missbrauch (`ausweispapier-missbrauch`) | § 281 | Abs. 1 (Gebrauch **oder** Überlassen) | D | korrekt (E-Variante geprüft) |
| 30 | Sachbeschädigung (`sachbeschaedigung`) | § 303 | Abs. 1, Abs. 2 | D | korrekt |
| 31 | Brandstiftung (`brandstiftung`) | § 306 | Abs. 1 Nr. 1–6 | D | korrekt |
| 32 | Unterlassene Hilfeleistung (`unterlassene-hilfeleistung`) | § 323c | Abs. 1; Abs. 2 ausdrücklich ausgenommen (Hinweis) | D | korrekt |

Ergebnis: **32 von 32 Delikten geprüft, 32 ohne Rechtsfehler in Merkmalen und
Normbezug.** Sechs Beanstandungen betrafen Textfassungen, den Hinweisapparat oder
die Auswertungslogik (Abschnitt 9); keine betraf das Grundgerüst eines Delikts.

## 5. Umfangsabgleich mit der 34a-Bibel

Die Bibel ist die Projektgrenze. Sie sagt in ihrem Verifikationsvermerk und in
Abschnitt „1.2 Im Bestand der V5.3 nicht enthaltene, in der Aufgabenstellung genannte
Normen“ ausdrücklich: **§ 263, § 265a und § 266 StGB sind in der V5.3 nicht enthalten
und wurden nicht in den Bestand aufgenommen („keine Stoffausweitung“).**

| Norm | Im Katalog | In der 34a-Bibel vorgesehen | DIHK-Bezug | Bewertung |
| --- | --- | --- | --- | --- |
| § 242 StGB | ja | ja (eigener Normabschnitt, mehrfach) | Strafrecht, Diebstahl | 1 – ausdrücklich vorgesehen |
| § 243 StGB | ja | ja (amtlicher Wortlaut + Erklärung) | Diebstahl, bes. schwerer Fall | 1 – ausdrücklich vorgesehen |
| § 244 StGB | ja | ja (3 Treffer) | Diebstahl mit Waffen | 1 – ausdrücklich vorgesehen |
| § 246 StGB | ja | ja (1 Treffer, Erwähnung) | Unterschlagung | 2 – indirekt relevant |
| § 248a StGB | ja | ja (21 Treffer) | Diebstahl/Unterschlagung geringwertig | 1 – ausdrücklich vorgesehen |
| § 249 StGB | ja | ja (17 Treffer) | Raub | 1 – ausdrücklich vorgesehen |
| § 250 StGB | ja | **nein** (0 Treffer) | Schwerer Raub | 3 – ergänzendes Hintergrundwissen (Gliederung amtlich geprüft, Phase 3) |
| § 252 StGB | ja | ja (13 Treffer) | Räuberischer Diebstahl | 1 – ausdrücklich vorgesehen |
| § 253 StGB | ja | ja (14 Treffer) | Erpressung | 1 – ausdrücklich vorgesehen |
| § 223 StGB | ja | ja (17 Treffer) | Körperverletzung | 1 – ausdrücklich vorgesehen |
| § 224 StGB | ja | ja (20 Treffer) | Gefährliche KV | 1 – ausdrücklich vorgesehen |
| § 226 StGB | ja | ja (22 Treffer) | Schwere KV | 1 – ausdrücklich vorgesehen |
| § 229 StGB | ja | ja (14 Treffer) | Fahrlässige KV | 1 – ausdrücklich vorgesehen |
| § 123 StGB | ja | ja (14 Treffer) | Hausfriedensbruch | 1 – ausdrücklich vorgesehen |
| § 132 StGB | ja | ja (14 Treffer) | Amtsanmaßung | 1 – ausdrücklich vorgesehen |
| § 132a StGB | ja | ja (9 Treffer) | Titelmissbrauch | 1 – ausdrücklich vorgesehen |
| § 153 StGB | ja | nein (0 Treffer) | Falsche Aussage | 3 – ergänzendes Hintergrundwissen |
| § 154 StGB | ja | nein (0 Treffer) | Meineid | 3 – ergänzendes Hintergrundwissen |
| § 164 StGB | ja | nein (0 Treffer) | Falsche Verdächtigung | 3 – ergänzendes Hintergrundwissen |
| § 185 StGB | ja | ja (14 Treffer) | Beleidigung | 1 – ausdrücklich vorgesehen |
| § 239 StGB | ja | nein (0 Treffer) | Freiheitsberaubung | 3 – ergänzendes Hintergrundwissen |
| § 240 StGB | ja | ja (23 Treffer) | Nötigung | 1 – ausdrücklich vorgesehen |
| § 257 StGB | ja | nein (0 Treffer) | Begünstigung | 3 – ergänzendes Hintergrundwissen |
| § 259 StGB | ja | nein (0 Treffer) | Hehlerei | 3 – ergänzendes Hintergrundwissen |
| **§ 263 StGB** | ja | **ausdrücklich nicht enthalten** („keine Stoffausweitung“) | Betrug | **4/5 – außerhalb des Bibel-Bestands; Herkunft: ursprüngliche Aufgabenstellung, Wortlaut aus der amtlichen Gesetzesfassung** |
| **§ 265a StGB** | ja | **ausdrücklich nicht enthalten** | Erschleichen von Leistungen | **4/5 – wie § 263** |
| **§ 266 StGB** | ja | **ausdrücklich nicht enthalten** | Untreue | **4/5 – wie § 263** |
| § 267 StGB | ja | nein (0 Treffer) | Urkundenfälschung | 3 – ergänzendes Hintergrundwissen |
| § 281 StGB | ja | nein (0 Treffer) | Ausweispapiere | 3 – ergänzendes Hintergrundwissen |
| § 303 StGB | ja | ja (8 Treffer) | Sachbeschädigung | 1 – ausdrücklich vorgesehen |
| § 306 StGB | ja | nein (0 Treffer) | Brandstiftung | 3 – ergänzendes Hintergrundwissen |
| § 323c StGB | ja | nein (0 Treffer) | Unterlassene Hilfeleistung | 3 – ergänzendes Hintergrundwissen |

Anmerkungen:

- Die Bibel ist eine **Auswahl** von Normen, kein abschließender Deliktkatalog. Die
  20 Normen ohne Bibel-Eintrag sind deshalb kein Fehler; sie sind im Datensatz
  korrekt als `normTextSource: 'GESETZESFASSUNG'` gekennzeichnet, und es wird kein
  Bibel-Wortlaut behauptet.
- **§ 263, § 265a, § 266 sind der einzige echte Umfangskonflikt.** Der Bibel-Vermerk
  nennt sie „in der Aufgabenstellung genannte Normen“, die bewusst *nicht* in den
  Bibel-Bestand aufgenommen wurden. Der Deliktskatalog enthält sie dennoch, mit
  Wortlaut aus der amtlichen Gesetzesfassung. Das ist eine bewusste Entscheidung
  früherer Phasen (Projektauftrag), keine Nachlässigkeit dieser Prüfung.
- **Der DIHK-Rahmenstoffplan liegt im Repository nicht als Dokument vor.** Die
  Spalte „DIHK-Bezug“ ist deshalb aus den Themengebieten des Katalogs
  (`topic`-Feld, 14 Themengebiete) und dem allgemeinen Rahmenstoff ableitbar, aber
  **nicht primärquellengeprüft**. Das wird hier offengelegt und nicht als Prüfung
  behauptet.
- **Keine Norm wurde entfernt oder hinzugefügt.** Die Entscheidung über den Verbleib
  von § 263/§ 265a/§ 266 wird ausdrücklich dem Auftraggeber vorgelegt (O1).

## 6. Ergebnis der Engine-Prüfung

Geprüft wurden UND-/ODER-Gruppen, `paths`, `requires`, `excludedBy`, `setId`,
`optional`, `wrongfulness`, `qualificationBlocked`, `qualificationStatus`,
`GRUNDTATBESTAND`, die Behandlung unbekannter Angaben, die Abhängigkeiten zwischen
Grund- und Zusatzdelikt sowie die Ergebnisdarstellung.

**Korrekt und durch Fälle belegt:**

- UNKNOWN ist weder Ja noch Nein: eine offene Ebene ergibt `OFFEN`, ein verneintes
  Pflichtmerkmal `NICHT_ERFUELLT` (E02, E03, E20, E26, E27).
- ODER-Gruppen: eine bejahte Alternative genügt; verneinte Alternativen einer
  erfüllten Gruppe erscheinen nicht als Fehler (E05, E06, E07).
- `paths` als UND-Verknüpfung: § 266 (E08), § 243 Nr. 1–6 mit Ausschlussmerkmal
  (E12, E12b), § 250 Abs. 2 Nr. 2 nur mit Bandenraub (E24).
- `setId`: § 250 Abs. 1 und Abs. 2 werden getrennt geprüft, die höhere erfüllte
  Stufe wird als `extension` ausgewiesen (E23).
- `optional`: § 226 Abs. 2 lässt die Prüfung nicht scheitern und erscheint nicht in
  `failedCheckIds` (E13).
- `qualificationBlocked`/`qualificationStatus`: ohne erfüllten Grundtatbestand
  werden Regelbeispiele nicht als erfüllt ausgewiesen (E11).
- `GRUNDTATBESTAND`: § 244, § 248a, § 250 (E09, E25, E24).
- `requires`: Widersprüche werden als Hinweis gemeldet (§ 266 E08, § 252).
- Änderung von Antworten: Stufen II/III werden nur zurückgesetzt, wenn sich das
  Ergebnis des Tatbestands tatsächlich ändert (E28); alle Auswertungen sind
  abgeleitete Signale, es gibt keine veralteten Ergebniszustände.

**Zwei Fehler wurden gefunden und behoben** (Details in Abschnitt 9/10):

- `excludedBy` mit unbekanntem Wert wurde wie „schließt nicht aus“ behandelt, sodass
  ein Regelbeispiel trotz offener Ausschlussvoraussetzung als erfüllt galt (F3).
- Ein offener Grundtatbestand wurde in Begründung und Überschrift als „nicht erfüllt“
  bzw. „Kein Diebstahl“ bezeichnet (F4).

## 7. Ergebnis der Prüfung der drei Stufen

- **Stufe I – Tatbestand:** objektive und subjektive Merkmale sind getrennt
  (`level: 'OBJEKTIV' | 'SUBJEKTIV'`); Vorsatz und besondere Absichten sind subjektiv
  (§ 242 Zueignungsabsicht, § 253 Bereicherungsabsicht, § 252 Besitzerhaltungsabsicht,
  § 164 „wider besseres Wissen“ subjektiv, § 267/§ 281 Täuschungsabsicht);
  Fahrlässigkeit ist als eigene Deliktsform (§ 229) bzw. als Folgeprüfung
  (§ 226: § 18 StGB) abgebildet; Grunddelikt und Qualifikation sind getrennt
  (`baseDelictId`, `kind`); Regelbeispiele sind als `REGELBEISPIEL` und nicht als
  Qualifikation geführt; Ausschlussmerkmale (`rb-243-nicht-geringwertig`) sind keine
  Pflichtmerkmale.
- **Stufe II – Rechtswidrigkeit:** wird nur nach erfülltem Tatbestand geöffnet
  (`canOpenJustification`); deliktsspezifische Verwerflichkeit (§ 240 Abs. 2,
  § 253 Abs. 2) liegt auf der Rechtswidrigkeitsebene; Notwehr und Nothilfe sind
  unterschieden (§ 32 Abs. 2 in Frage und Erklärung, E15); rechtfertigender Notstand
  (§ 34) für alle Delikte; Einwilligung nur für die sieben Delikte, bei denen sie
  rechtlich passt (§ 228-Grenze als eigenes Merkmal), nicht für § 242/§ 246/§ 249/§ 123
  (E17, E17b); § 193 nur bei § 185.
- **Stufe III – Schuld:** § 19 und § 20 führen zu Schuldunfähigkeit, § 20 nur bei
  biologischem Befund **und** aufgehobener Einsichts-/Steuerungsfähigkeit (E19), eine
  unbekannte Voraussetzung ergibt `OFFEN` (E20); § 21 wird ausdrücklich nicht als
  Schuldunfähigkeit dargestellt, sondern als Milderungsmöglichkeit (E21); § 33 und
  § 35 sind ausschließlich Entschuldigungsgründe (E18, E22, E33).
- Die Stufen sind nicht vermischt: Rechtswidrigkeit und Schuld werden bei
  nicht erfülltem Tatbestand als „Nicht geprüft“ ausgewiesen.

## 8. Ende-zu-Ende-Testmatrix

Alle Fälle laufen über den echten Prüfdienst
(`src/app/core/rules/delict-structure-gesamtabnahme.spec.ts`, Fall-IDs E01–E33
einschließlich E03b) und
wurden mit `npm run test:ci` ausgeführt: **alle bestanden**. „Erwartet“ und
„tatsächlich“ stimmen in jedem Fall überein; die Spalte „Ist“ nennt das vom Dienst
gelieferte Ergebnis.

| ID | Sachverhalt (Kurzfassung) | Norm | Erwartet | Ist | Pass |
| --- | --- | --- | --- | --- | --- |
| E01 | Alle Merkmale bejaht, keine Rechtfertigung, schuldfähig | § 242 | STRAFBAR | STRAFBAR | ja |
| E02 | Wegnahme verneint | § 242 | KEIN_TATBESTAND | KEIN_TATBESTAND | ja |
| E03 | Wegnahme „nicht bekannt“ | § 242 | OFFEN, Ergebnis einsehbar | OFFEN | ja |
| E03b | Noch keine Antwort | § 242 | Ergebnis noch nicht erreichbar | wie erwartet | ja |
| E04 | Objektiv bejaht, Vorsatz verneint | § 242 | KEIN_TATBESTAND (objektiv erfüllt) | wie erwartet | ja |
| E05 | Misshandlung verneint, Gesundheitsschädigung bejaht | § 223 | STRAFBAR | STRAFBAR | ja |
| E06 | Eindringen bejaht, Verweilen verneint | § 123 | STRAFBAR | STRAFBAR | ja |
| E07 | Eindringen verneint, Verweilen bejaht | § 123 | STRAFBAR | STRAFBAR | ja |
| E08 | Missbrauch bejaht ohne Befugnis, Pflichtpfad verneint | § 266 | KEIN_TATBESTAND + Widerspruchshinweis | wie erwartet | ja |
| E09 | Grundtatbestand erfüllt, alle Qualifikationsmerkmale verneint | § 244 | GRUNDTATBESTAND | GRUNDTATBESTAND | ja |
| E10 | Grundtatbestand + Nr. 1 erfüllt | § 243 | STRAFBAR, Zusatzmerkmal erfüllt | wie erwartet | ja |
| E11 | Grundtatbestand verneint, Nr. 1 bejaht | § 243 | KEIN_TATBESTAND, Zusatzmerkmal nicht geprüft | wie erwartet | ja |
| E12 | Nr. 1 bejaht, geringwertige Sache (Abs. 2) | § 243 | GRUNDTATBESTAND, Ausschlussmerkmal kein Fehler | wie erwartet | ja |
| E12b | Nr. 1 bejaht, Geringwertigkeit unbekannt | § 243 | OFFEN (nicht „erfüllt“) | OFFEN | ja |
| E13 | § 226 Abs. 2 verneint | § 226 | STRAFBAR, kein Fehlmerkmal | wie erwartet | ja |
| E14 | Notwehr vollständig bejaht | § 32 | GERECHTFERTIGT | GERECHTFERTIGT | ja |
| E15 | Nothilfe (Verteidigung für einen anderen) | § 32 Abs. 2 | GERECHTFERTIGT, Nothilfe benannt | wie erwartet | ja |
| E16 | Rechtfertigender Notstand vollständig | § 34 | GERECHTFERTIGT | GERECHTFERTIGT | ja |
| E17 | Einwilligung vollständig | § 228 | GERECHTFERTIGT | GERECHTFERTIGT | ja |
| E17b | Einwilligung bei § 242 nicht angeboten | § 228 | nicht in `availableJustifications` | wie erwartet | ja |
| E18 | Entschuldigender Notstand vollständig | § 35 | ENTSCHULDIGT | ENTSCHULDIGT | ja |
| E19 | § 20: beide Voraussetzungen bejaht | § 20 | SCHULDUNFAEHIG | SCHULDUNFAEHIG | ja |
| E20 | § 20: biologisch bejaht, psychologisch unbekannt | § 20 | OFFEN | OFFEN | ja |
| E21 | § 21 bejaht | § 21 | STRAFBAR + Milderungshinweis | wie erwartet | ja |
| E22 | Notwehrexzess vollständig | § 33 | ENTSCHULDIGT | ENTSCHULDIGT | ja |
| E23 | Nur Abs. 2 Nr. 1 erfüllt | § 250 | STRAFBAR, Stufe „§ 250 Abs. 2 StGB“ | wie erwartet | ja |
| E24 | Abs. 2 Nr. 2 ohne Bandenraub | § 250 | GRUNDTATBESTAND | GRUNDTATBESTAND | ja |
| E25 | Geringwertigkeit verneint | § 248a | GRUNDTATBESTAND („greift nicht“) | wie erwartet | ja |
| E26 | Grundtatbestand offen, alle Regelbeispiele verneint | § 243 | keine Aussage „Kein Diebstahl“/„nicht erfüllt“ | wie erwartet | ja |
| E27 | Verwerflichkeit unbekannt | § 240 | OFFEN, Ergebnis einsehbar | OFFEN | ja |
| E28 | Antwortänderung ohne/mit Ergebnisänderung | § 242 | Stufen II/III nur bei Änderung zurückgesetzt | wie erwartet | ja |
| E29 | Hinweisapparat § 257 | § 257 | keine „Angehörigen“-Straflosigkeit | wie erwartet | ja |
| E30 | Fragetext § 243 Abs. 2 | § 243 | fragt nach dem Wert, nicht nach der Anzahl | wie erwartet | ja |
| E31 | Label § 265a | § 265a | beschreibt das Merkmal, nicht die Norm | wie erwartet | ja |
| E32 | Bestandsschutz | – | 32 Delikte, 4 Rechtfertigungs-, 2 Entschuldigungsgründe, 4 Schuldprüfungen | wie erwartet | ja |
| E33 | Trennung Rechtfertigung/Entschuldigung | §§ 33, 35 | nicht als Rechtfertigungsgründe geführt | wie erwartet | ja |

Damit sind alle 22 Pflichtfälle des Auftrags abgedeckt (vollständig erfüllt,
nicht erfüllt, unbekannt, objektiv/subjektiv, ODER-Gruppe, Alternative A/B,
unzulässige Kombination, Qualifikation nicht erfüllt, Regelbeispiel erfüllt,
Regelbeispiel ohne Grundtatbestand, Ausschlussmerkmal, optionales Merkmal,
Notwehr, Nothilfe, § 34, Einwilligung, § 35, § 20, unbekannt bei § 20, § 21, § 33).

## 9. Festgestellte Fehler

| Nr. | Schwere | Befund | Rechtsgrundlage |
| --- | --- | --- | --- |
| F1 | mittel | Hinweis zu § 257 StGB behauptete eine „Straflosigkeit bei Begünstigung eines Angehörigen“. § 257 StGB enthält keine solche Regel; § 257 Abs. 3 betrifft den an der Vortat Beteiligten, die Angehörigenregelung steht in § 258 Abs. 6 StGB (Strafvereitelung). | § 257 Abs. 2, Abs. 3, Abs. 4 StGB |
| F2 | gering | Fragetext zum Ausschlussmerkmal § 243 Abs. 2 StGB („Bezieht sich die Tat auf mehr als eine geringwertige Sache?“) traf die gesetzliche Voraussetzung nicht: Abs. 2 stellt auf den **Wert** der Sache ab, nicht auf die Anzahl. | § 243 Abs. 2 StGB |
| F3 | **hoch** | Engine: Ein unbekannt beantwortetes Ausschlussmerkmal (`excludedBy`) galt als „schließt nicht aus“. Folge: § 243 wurde als erfüllt und die Tat als STRAFBAR ausgewiesen, obwohl die Geringwertigkeit offen war – UNKNOWN wirkte wie „Nein“. | § 243 Abs. 2 StGB; Prüfgrundsatz „unbekannt ≠ nein“ |
| F4 | mittel | Engine: Bei offenem Grundtatbestand behauptete die Begründung „Auch der Grundtatbestand … ist nach den Angaben nicht erfüllt“ und die Überschrift „Kein Diebstahl – § 243 StGB nicht prüfbar“. Ein offener Grundtatbestand ist aber nicht verneint. | § 242 StGB; Prüfgrundsatz „unbekannt ≠ nein“ |
| F5 | mittel | Oberfläche: „Nicht bekannt“ ist als Antwort zugelassen, führte aber in eine Sackgasse – bei offenem Tatbestand bzw. offener Rechtswidrigkeit war das Ergebnis nicht erreichbar, obwohl der Hinweis „Beantworten Sie die verbleibenden Merkmale“ behauptete, es fehlten Antworten. | § 7 des Prüfauftrags („offener Sachverhalt muss ein offenes Ergebnis erzeugen“) |
| F6 | gering | Label `obj-leistung` (§ 265a StGB) lautete „Leistung nach § 265a Abs. 1 StGB“ und wiederholte damit nur die Norm, statt das Merkmal zu benennen. | § 265a Abs. 1 StGB |

Zusätzlich geprüft und **nicht** beanstandet: die in Phase 4 bereinigte § 243-Abs.-3-Angabe
(weiterhin nicht vorhanden), die § 250-Gliederung (Abs. 1 Nr. 1 Buchst. a–c/Nr. 2,
Abs. 2 Nr. 1–3 Buchst. a/b) und der § 243-Nr.-7-Wortlaut („Handfeuerwaffe …“) – der
lange Wortlaut ist amtlich korrekt, eine frühere Vermutung auf eine Kurzfassung war
falsch.

## 10. Durchgeführte Korrekturen

| Nr. | Datei | Korrektur | Regressionstest |
| --- | --- | --- | --- |
| F1 | `core/data/delict-structure.data.ts` | Hinweis ersetzt: Abs. 2 (Strafrahmenbegrenzung) und Abs. 4 (Antragsdelikt) statt „Angehörigen“-Aussage | E29 |
| F2 | `core/data/delict-structure.data.ts` | Fragetext: „Bezieht sich die Tat auf eine Sache, die nicht geringwertig ist (Wert über der Geringwertigkeitsgrenze)?“ | E30 |
| F3 | `core/rules/delict-structure-engine.ts` | `evaluatePath` behandelt `excludedBy` als Voraussetzung der Alternative: „Nein“ schließt aus, „unbekannt“ hält offen | E12b, `delict-structure-corrections.spec.ts` (Fall „Abs. 2 nicht als Pflichtmerkmal des Grundtatbestands“) |
| F4 | `core/rules/delict-structure-engine.ts` | Begründung unterscheidet „Grundtatbestand nicht erfüllt“ von „noch nicht geklärt“; Überschrift „Grundtatbestand noch nicht geklärt – … nicht abschließend geprüft“ | E26 |
| F5 | `core/services/delict-structure.service.ts`, `delict-stage-tatbestand.component.ts`, `delict-stage-rechtswidrigkeit.component.ts` | `canOpenResult` umfasst offenen Tatbestand (nach der ersten Antwort), offene Rechtswidrigkeit und offenen Rechtfertigungsgrund; Ergebnis-Button auf Stufe 2 nutzt `canOpenResult()`; Hinweistext nennt „unbeantwortet oder als nicht bekannt beantwortet“ | E03, E03b, E27 |
| F6 | `core/data/delict-structure.data.ts` | Label: „Leistung nach dem Katalog des § 265a Abs. 1 StGB (Automat, Telekommunikationsnetz, Beförderung, Zutritt)“ | E31 |

Wirksamkeitsnachweis (Mutationsprobe): Alle sechs Korrekturen wurden gemeinsam
zurückgenommen. Ergebnis: **9 Tests rot**, genau die erwarteten (E03, E03b, E12b, E26,
E27, E29, E30, E31 und der § 243-Abs.-2-Test der Korrekturen-Spec). Nach
Wiederherstellung: **881 Tests grün**.

## 11. Nicht durchgeführte Änderungen (mit Begründung)

- **Kein Delikt entfernt oder hinzugefügt**, auch nicht § 263/§ 265a/§ 266 – der
  Umfangskonflikt mit der Bibel wird dokumentiert und dem Auftraggeber vorgelegt
  (O1), nicht eigenmächtig entschieden.
- **Keine Ergänzung fehlender Qualifikations-Hinweise** (§ 239 Abs. 3–5,
  § 249 Abs. 2, § 246 Subsidiaritätsklausel, § 265a Subsidiaritätsklausel). Das wäre
  eine Inhaltserweiterung; die Merkmale selbst sind vollständig und richtig (O3, O4).
- **Kein `requires` an `qual-250-bande-waffe`** ergänzt (Widerspruchshinweis
  „Bandenraub mit Waffe ohne Bandenraub“). Die Prüflogik ist über `paths` korrekt; der
  Hinweis wäre eine didaktische Zusatzleistung (O6).
- **Keine Erklärungstexte für gescheiterte Rechtfertigungsgründe** ergänzt
  („Notwehr scheitert an der Erforderlichkeit“). Die Ergebnisaussage ist korrekt, es
  fehlt nur die Begründung des Scheiterns (O2).
- **Keine Änderung an Wortlauten der Knowledge Base** (`legal-norms.data.ts`): die
  geprüften Normen stimmen; fehlende Bibel-Wortlaute bleiben als fehlend markiert.
- **Keine Änderung an den entfernten Lernseiten** (StGB, BGB, Jedermannsrechte) und
  keine Berührung von `main`.

## 12. Testergebnisse und Build

| Prüfung | Ergebnis |
| --- | --- |
| `npm run test:ci` (vor der Prüfung) | 845 SUCCESS |
| `npm run test:ci` (nach den Korrekturen) | **881 SUCCESS, 0 FAILED** (davon 34 neue Fälle E01–E33 inkl. E03b) |
| Mutationsprobe (alle Korrekturen zurückgenommen) | 9 FAILED / 872 SUCCESS – genau die erwarteten Tests |
| `npm run build` | erfolgreich, Bundle erzeugt (`dist/34a-falltrainer`), keine Warnungen zu Deliktsaufbau-Chunks |
| `git diff --check` | keine Befunde |

Die zuvor bestehenden 845 Tests sind weiterhin enthalten und grün; hinzugekommen sind
34 Gesamtabnahme-Fälle und ein umgeschriebener § 243-Abs.-2-Test (der zuvor die
fehlerhafte Semantik festschrieb).

## 13. Browserprüfung

Durchgeführt mit Chromium (headless) über das DevTools-Protokoll gegen
`http://localhost:4200`, damit gespeicherte Läufe (sessionStorage) und Themes real
geprüft werden können.

| Prüfung | Ergebnis |
| --- | --- |
| Deliktauswahl | 32 Delikt-Karten, § 242 StGB bis § 323c StGB sichtbar |
| Ergebnis § 243 (Desktop 1280 px, Light Mode) | „Grundtatbestand: Erfüllt“, „Zusatzmerkmal: Erfüllt“, „Rechtswidrigkeit: Gegeben“, „Schuld liegt vor“, Hinweise Abs. 1 S. 1 / Abs. 2 / „keine weiteren Absätze“ |
| Ergebnis § 243 (Mobile 390 px, Dark Mode) | vollständig lesbar, Buttons gestapelt, **kein horizontaler Überlauf** (`scrollWidth == innerWidth`) |
| Offener Tatbestand (Wegnahme „nicht bekannt“) | Hinweis „unbeantwortet oder als nicht bekannt beantwortet“, Button „Ergebnis ansehen“ vorhanden, Klick führt zum Ergebnis „Prüfung nicht abschließend möglich“, Rechtswidrigkeit/Schuld „Nicht geprüft“ |
| Browserkonsole | keine Fehler, keine Warnungen (nur Vite-HMR- und Angular-Dev-Mode-Meldungen) |
| Übrige Bereiche | `/`, `/fallbeispiele`, `/themengebiete`, `/pruefungssimulation`, `/deliktsaufbau` laden und rendern (Textmenge und Kernbegriffe geprüft) |
| Bestandsschutz | 32 Delikte, drei Stufen, Prüfungssimulation und thematische Aufgaben unverändert erreichbar |

## 14. Offene Rechtsfragen und Risiken

| Nr. | Offener Punkt | Bewertung / Empfehlung |
| --- | --- | --- |
| O1 | § 263, § 265a, § 266 StGB stehen im Katalog, die Bibel führt sie ausdrücklich **nicht** („keine Stoffausweitung“), nennt sie aber „in der Aufgabenstellung genannte Normen“. | **Entscheidung des Auftraggebers.** Empfehlung: entweder die drei Delikte als bewussten, amtlich belegten Zusatz im Katalog belassen und den Bibel-Vermerk entsprechend präzisieren, oder sie aus dem Katalog nehmen. Bis dahin bleibt der Status „außerhalb des Bibel-Bestands, Wortlaut amtlich“. |
| O2 | Scheitert ein Rechtfertigungsgrund (z. B. Notwehr an der Erforderlichkeit), nennt das Ergebnis nicht, woran er scheitert. | Keine falsche Aussage, aber didaktisch schwach. Empfehlung: eigener Hinweis „Rechtfertigungsgrund scheitert an: …“ – bewusst nicht in dieser Runde umgesetzt (Verhaltensänderung in der Ergebnisdarstellung). |
| O3 | Qualifikationen/Strafzumessungsregeln ohne Hinweis: § 239 Abs. 3–5, § 249 Abs. 2, § 154 Abs. 2 StGB. | Keine Pflichtmerkmale; die Prüfung ist richtig. Empfehlung: Hinweise analog § 226 Abs. 3 / § 250 Abs. 3 ergänzen. |
| O4 | Subsidiaritätsklauseln (§ 246 Abs. 1 a. E., § 265a Abs. 1 a. E.) sind nicht abgebildet. | Konkurrenzfrage, kein Tatbestandsmerkmal. Empfehlung: Hinweis aufnehmen, damit § 265a bei Betrug nicht als eigener Tatbestand erscheint. |
| O5 | § 267 StGB: Die Gebrauchen-Alternative setzt eine unechte/verfälschte Urkunde voraus; das steht nur im Fragetext, nicht als `requires`. | Praktisch ausreichend; bei strenger Prüfung könnte „Gebrauch“ ohne Urkunde bejaht werden. Empfehlung: `requires` auf `obj-urkunde` belassen und Erklärung schärfen. |
| O6 | § 250 Abs. 2 Nr. 2 ohne `requires` auf den Bandenraub. | Logik über `paths` korrekt (E24), nur der Widerspruchshinweis fehlt. |
| O7 | Die Primärquelle `gesetze-im-internet.de` war in dieser Umgebung nicht erreichbar; 29 der 32 Normen sind über eine dejure-Wiedergabe geprüft. | Kein inhaltlicher Verdacht, aber **formale Einschränkung**: Vor einer Veröffentlichung empfiehlt sich ein Abgleich der 29 Normen an der Primärquelle. |
| O8 | Der DIHK-Rahmenstoffplan liegt nicht im Repository. | Die Themenzuordnung (`topic`) ist plausibel, aber nicht gegen das Originaldokument geprüft. |

## 15. Abschließende Empfehlung

**Freigabefähig – mit einer Einschränkung.**

- Alle 32 Delikte wurden einzeln geprüft; keines weist einen Rechtsfehler in
  Merkmalen, Normbezug oder Einordnung auf.
- Die sechs festgestellten Fehler sind behoben und durch Regressionstests gesichert;
  die Prüflogik ist durch 34 durchgeführte Ende-zu-Ende-Fälle bestätigt.
- 881 Tests grün, Build grün, Browserprüfung in Desktop/Mobile und Light/Dark ohne
  Befund, Bestandsschutz gewahrt.

Die Einschränkung betrifft **nicht** die Anwendung, sondern die Nachweisführung:
O7 (29 Normen nur über eine dejure-Wiedergabe geprüft) und O1 (Umfangskonflikt
§ 263/§ 265a/§ 266 zwischen Katalog und Bibel) sollten vor einer Veröffentlichung
entschieden bzw. nachgezogen werden. O2–O6 und O8 sind didaktische bzw. dokumentarische
Verbesserungen ohne Auswirkung auf die rechtliche Richtigkeit.
