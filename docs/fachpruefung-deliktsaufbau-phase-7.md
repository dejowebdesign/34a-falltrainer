# Fachprüfung Deliktsaufbau – Phase 7: Abschlussprüfung und Fertigstellung

> Status: abgeschlossen (16.12.2026). Branch `feat/deliktsaufbau`, Ausgangsstand
> `8cbffca` (31 Delikte, 14 Themengebiete). Kein Push, kein PR, kein Deployment;
> `main`/`origin/main` bleiben bei `b0c05a3`.

## 1. Auftrag

Letzte gezielte Abschlussprüfung des Deliktsaufbaus: Normtexte und Merkmale gegen
belastbare Quellen abgleichen, die offenen Punkte O1–O8 aus
`docs/fachpruefung-deliktsaufbau-gesamtabnahme.md` klären oder umsetzen und den
Stand fachlich fertigstellen. Vorgabe des Auftraggebers: **Dokumentation und
Historie erhalten**, Korrekturen als Hinweis fortschreiben statt alte Berichte zu
überschreiben; keine Löschung ohne Entscheidung des Auftraggebers.

## 2. Vorgehen

- **Vollständige Neuerhebung der Normtexte.** Alle 31 Katalogdelikte, die vier
  Rechtfertigungsgründe, die zwei Entschuldigungsgründe und die vier
  Schuldausschließungs-/Milderungsprüfungen wurden gegen den amtlichen Wortlaut
  gestellt – 41 Vorschriften insgesamt.
- Erhoben wurde die Gesetzesfassung über die dejure-Wiedergabe
  (`dejure.org/gesetze/StGB/…`, Abruf 16.12.2026, einzeln, ratenbegrenzt).
  `gesetze-im-internet.de` war in dieser Umgebung weiterhin nicht erreichbar
  (Zeitüberschreitungen), Tavily-Extract scheiterte am Plan-Limit (HTTP 432).
- Abgeglichen wurde je Norm: Absatzgliederung, Zahl und Reihenfolge der
  Begehungsweisen/Nummern, Strafrahmen der Hinweise, Versuchsklauseln und
  Subsidiaritätsklauseln – nicht die Formulierung der Lernfragen.

## 3. Prüfergebnis je Norm

Alle folgenden Vorschriften sind in Absatzgliederung und Merkmalsbestand
**deckungsgleich** mit dem Katalog. Abweichungen betreffen ausschließlich
Strafzumessungsregeln, die bewusst nicht als Prüfmerkmal abgebildet sind (siehe
Abschnitt 4).

| Norm | Gegenstand im Katalog | Befund |
| --- | --- | --- |
| § 123 | Hausfriedensbruch, geschützter Raum, Aufforderung | deckungsgleich; Abs. 2 (Antrag) im Hinweis |
| § 132 | Amtsanmaßung, zwei Alternativen | deckungsgleich |
| § 132a | Amtsbezeichnungen Abs. 1 Nr. 1–4, Abs. 2, Hinweise Abs. 3/4 | deckungsgleich |
| § 153 | Falsche uneidliche Aussage (Stelle, Zeuge/Sachverständiger, uneidlich, objektiv falsch) | deckungsgleich |
| § 154 | Meineid, falscher Schwur | deckungsgleich; **Abs. 2 neu als Hinweis** |
| § 164 | Falsche Verdächtigung (Stelle, wider besseres Wissen, Absicht) | deckungsgleich; Abs. 2/3 im Hinweis |
| § 185 | Beleidigung (Kundgabe, Personenbezug, Wahrnehmbarkeit) | deckungsgleich; § 193 als eigener Rechtfertigungsgrund |
| § 223 | Körperverletzung, zwei Alternativen | deckungsgleich; **Abs. 2 (Versuch) neu als Hinweis** |
| § 224 | Gefährliche Körperverletzung, fünf Begehungsweisen | deckungsgleich; **Abs. 2 neu, minder schwerer Fall neu** |
| § 226 | Schwere Körperverletzung, Abs. 1 Nr. 1–3, Abs. 2 als `optional` | deckungsgleich; Abs. 3 im Hinweis |
| § 229 | Fahrlässige Körperverletzung | deckungsgleich |
| § 239 | Freiheitsberaubung | deckungsgleich; **Abs. 2–5 neu als Hinweise** |
| § 240 | Nötigung, Abs. 2 in `wrongfulness` | deckungsgleich; Abs. 4 im Hinweis |
| § 242 | Diebstahl | deckungsgleich; **Abs. 2 (Versuch) neu als Hinweis** |
| § 243 | Regelbeispiel, Abs. 1 S. 2 Nr. 1–7, Abs. 2 als Ausschluss | deckungsgleich (kein Abs. 3) |
| § 244 | Abs. 1 Nr. 1 a/b, Nr. 2, Nr. 3; Abs. 2–4 im Hinweis | deckungsgleich |
| § 246 | Unterschlagung | deckungsgleich; **Subsidiaritätsklausel, Abs. 2 und 3 neu** |
| § 248a | Antragsdelikt | deckungsgleich; kein Strafrahmenwechsel |
| § 249 | Raub | deckungsgleich; **Abs. 2 neu als Hinweis** |
| § 250 | Abs. 1 Nr. 1 a–c/Nr. 2, Abs. 2 Nr. 1/Nr. 2/Nr. 3 a–b, Abs. 3 | deckungsgleich; **Nr. 2 jetzt mit `requires`** |
| § 252 | Räuberischer Diebstahl | deckungsgleich (vollendeter Diebstahl vorausgesetzt) |
| § 253 | Erpressung, Abs. 2 in `wrongfulness` | deckungsgleich; Abs. 3/4 im Hinweis |
| § 257 | Begünstigung | deckungsgleich; Abs. 2/3 im Hinweis |
| § 259 | Hehlerei | deckungsgleich; **Abs. 2/3 neu als Hinweis** |
| § 263 | Betrug, Vier-Stationen-Kette, Stoffgleichheit | deckungsgleich; **Abs. 2/3/5 neu als Hinweis** |
| § 265a | Erschleichen von Leistungen, Katalog Abs. 1 | deckungsgleich; **Subsidiarität, Abs. 2/3 neu** |
| § 267 | Urkundenfälschung, drei Begehungsformen | deckungsgleich; **Erklärung zum Gebrauchen geschärft**, Abs. 2–4 im Hinweis |
| § 281 | Ausweispapiermissbrauch | deckungsgleich; **Abs. 1 S. 2 und Abs. 2 im Hinweis präzisiert** |
| § 303 | Sachbeschädigung, Abs. 1/2 als Alternativen | deckungsgleich; **Abs. 3 neu als Hinweis** |
| § 306 | Brandstiftung, Abs. 1 Nr. 1–6 | deckungsgleich; **Abs. 2 neu als Hinweis** |
| § 323c | Unterlassene Hilfeleistung | deckungsgleich; Abs. 2 ausdrücklich ausgegrenzt |
| § 15, 16, 22 | Vorsatz, Verbots-/Tatbestandsirrtum, Versuch | nicht als Merkmal modelliert, `vorsatz` deckt § 15 |
| § 19, 20, 21 | Schuldfähigkeit | deckungsgleich (Abs. 1/2 getrennt, § 21 mildernd) |
| § 32, 33 | Notwehr, Notwehrexzess | deckungsgleich (Erforderlichkeit Abs. 2, Gebotenheit Abs. 1) |
| § 34, 35 | Rechtfertigender/entschuldigender Notstand | deckungsgleich; § 35 Abs. 2 nicht modelliert |
| § 228, 193 | Einwilligung, Wahrnehmung berechtigter Interessen | deckungsgleich; § 228 S. 1 über `onlyForDelicts` begrenzt |

**Ergebnis:** kein Rechtsfehler in Merkmalen, Normbezug oder Einordnung. Die
Prüflogik der drei Stufen bleibt unverändert; alle Änderungen betreffen Hinweise,
eine Erklärung und zwei `requires`-Verweise.

## 4. Umsetzung der offenen Punkte

| Nr. | Stand nach Phase 7 |
| --- | --- |
| **O1** | **Offen – Entscheidung des Auftraggebers.** § 263 und § 265a StGB bleiben im Katalog (amtlicher Wortlaut, DIHK-Rahmenstoffplan), § 266 ist seit Phase 6 entfernt. Empfehlung unverändert: Katalog belassen und den Bibel-Vermerk präzisieren, statt weitere Delikte zu löschen. Keine eigenmächtige Änderung. |
| **O2** | **Umgesetzt.** Scheitert ein gewählter Rechtfertigungsgrund, nennt die Begründung den Grund und die verneinten Voraussetzungen („Notwehr (§ 32 StGB) greift nicht: Verneint wurden Erforderlichkeit.“). Merkmale, die für das Delikt ausgeblendet sind (`onlyForDelicts`, z. B. § 228 S. 1 StGB), werden nie genannt. |
| **O3** | **Umgesetzt und ausgeweitet.** Hinweise ergänzt für § 239 Abs. 2–5, § 249 Abs. 2, § 154 Abs. 2. Zusätzlich konsistent für alle Normen mit Versuchsklausel: § 223 Abs. 2, § 224 Abs. 2 + minder schwerer Fall, § 242 Abs. 2, § 259 Abs. 2/3, § 263 Abs. 2/3/5, § 265a Abs. 2/3, § 267 Abs. 2–4, § 281 Abs. 1 S. 2/Abs. 2, § 303 Abs. 3, § 306 Abs. 2. |
| **O4** | **Umgesetzt.** § 246 Abs. 1 a. E. (Subsidiarität, Rücktritt hinter § 242), Abs. 2 (anvertraute Sache) und Abs. 3; § 265a Abs. 1 a. E. (Rücktritt hinter § 263) und Abs. 2/3. |
| **O5** | **Umgesetzt.** `requires: ['obj-urkunde']` bestätigt und die Erklärung geschärft: Gebrauchen setzt eine unechte oder verfälschte Urkunde voraus; die echte, inhaltlich unwahre Urkunde genügt nicht. |
| **O6** | **Umgesetzt.** `qual-250-bande-waffe` trägt jetzt `requires: ['qual-250-bande']`; der Widerspruch (Abs. 2 Nr. 2 bejaht, Bandenraub verneint) wird gemeldet, ohne die Auswertung zu verfälschen. |
| **O7** | **Entschärft, nicht geschlossen.** Alle 41 Vorschriften wurden neu erhoben; die Primärquelle blieb nicht erreichbar. Vor einer Veröffentlichung empfiehlt sich weiterhin ein Abgleich an `gesetze-im-internet.de`. |
| **O8** | **Unverändert offen.** Der DIHK-Rahmenstoffplan liegt im Repository nicht vor; die Themenzuordnung ist plausibel, aber nicht am Originaldokument geprüft. |

## 5. Geänderte Dateien

- `src/app/core/data/delict-structure.data.ts` – Hinweise für 16 Delikte,
  geschärfte Erklärung zu § 267 StGB, `requires` bei § 250 Abs. 2 Nr. 2.
- `src/app/core/rules/delict-structure-engine.ts` – Begründung für einen
  gescheiterten Rechtfertigungsgrund (`failedJustificationLabels`), Ausblenden von
  Modifier-Merkmalen in `openLabels`.
- `src/app/core/rules/delict-structure-abschlusspruefung.spec.ts` – neu;
  Regressionstests für O2–O6 und die Versuchsklauseln.

Keine Änderung an Modellen, Service, Komponenten, Routen oder Styles: die
Darstellung bleibt unverändert, die Hinweise erscheinen im vorhandenen
Hinweisblock der Ergebnisseite.

> **Korrekturhinweis (Phase 8, 16.12.2026):** Die Aussage „die Darstellung
> bleibt unverändert“ gilt nur für den Stand `5c7a0db`. Phase 8 hat die
> Darstellung bewusst erweitert (Rückmeldung je Antwort, Stufenzähler, Glossar,
> Protokoll, kompakter Kopfbereich) – ohne Normen, Merkmale oder Ergebnislogik zu
> ändern. Maßgeblich ist `docs/lernfuehrung-deliktsaufbau-phase-8.md`.

## 6. Tests, Build, Browserprüfung

- `npx tsc --noEmit -p tsconfig.json` – ohne Befund.
- `npm run test:ci` – **898 Tests grün** (882 bestehende + 16 neue).
- `npm run build` – Produktionsbuild ohne Fehler.
- Browserprüfung (Chromium headless, echte Klicks):
  - 31 Deliktkarten, kein „Untreue“, kein „§ 266“, Themengebiet
    „Erschleichen von Leistungen“ korrekt, § 263 und § 265a vollständig prüfbar.
  - § 263 und § 265a bis „Strafbarkeit … grundsätzlich gegeben“; die neuen
    Hinweise erscheinen im Ergebnis.
  - § 239 mit Notwehr und verneinter Erforderlichkeit: Ergebnis nennt
    „greift nicht: Verneint wurden Erforderlichkeit“ und den Abs.-3-Hinweis.
  - Manipulierter `sessionStorage` mit `delictId: 'untreue'` fällt auf die
    Deliktauswahl zurück (kein Absturz, keine Wiederbelebung des § 266).
  - Desktop/Light und Mobile (390 px)/Dark ohne horizontalen Überlauf, Konsole
    ohne Fehler.

## 7. Offene Punkte

1. **O1** – Umfangskonflikt § 263/§ 265a zwischen Katalog und Bibel: Entscheidung
   des Auftraggebers, keine Löschung ohne diese Entscheidung.
2. **O7** – Primärquellenabgleich vor Veröffentlichung.
3. **O8** – DIHK-Rahmenstoffplan als Originaldokument beschaffen und die
   Themenzuordnung gegenprüfen.
4. § 35 Abs. 2 StGB (Putativnotstand) und § 17 StGB (Verbotsirrtum) sind bewusst
   nicht modelliert; das entspricht dem Prüfungsumfang des § 34a, ist aber in
   keiner Doku ausdrücklich festgehalten.
