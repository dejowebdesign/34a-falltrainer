# Fachprüfung Deliktsaufbau – Phase 3: §§ 243, 244, 250 StGB

> **Korrekturhinweis (Phase 4, 15.12.2026):** Dieser Bericht enthält in der
> ursprünglichen Fassung eine **falsche Angabe zu § 243 StGB**. § 243 StGB hat
> nur Absatz 1 und Absatz 2; einen Absatz 3 (minder schwerer Fall) gibt es
> nicht. Die Aussagen zu „§ 243 Abs. 3" unten sind daher falsch und wurden in
> Phase 4 aus Daten, Hinweisen und Tests entfernt. Der Bericht bleibt als
> historisches Dokument unverändert; maßgeblich ist
> `docs/fachpruefung-deliktsaufbau-phase-4.md`.

Rechtsprüfung und Regressionstests der §§ 243, 244 und 250 StGB gegen die
amtliche Gesetzesfassung. Ausgangsstand: Commit `a76c34f`, 804 Tests, Build grün.

## Rechtsquellen

- § 243 StGB, § 244 StGB, § 250 StGB: Volltexte über
  `r.jina.ai` → `gesetze-im-internet.de` (dejure/buzer/jurion blockieren mit
  429/403/Cloudflare).
- Ergänzend Wikipedia „Diebstahl (Deutschland)" zur Einordnung von Regelbeispiel
  und Qualifikation.

## Befunde und Korrekturen

### § 243 StGB (Regelbeispiel)

| Befund | Korrektur |
| --- | --- |
| Gliederung (Abs. 1 Nr. 1–7, Nr. 1 mit vier Begehungsweisen, Abs. 2 als Ausschlussmerkmal) war korrekt | keine Änderung an den Prüfknoten |
| Keine Hinweise zu Strafrahmen (Abs. 1 Satz 2: drei Monate bis zehn Jahre), Abs. 2 (geringwertige Sache, Ausnahme Nr. 7) und Abs. 3 (minder schwerer Fall: ein bis zehn Jahre) | `hints` ergänzt; Abs. 3 ausdrücklich als Strafzumessungsregel, nicht als Prüfmerkmal |
| Bejahtes Regelbeispiel konnte als „erfüllt" erscheinen, obwohl § 242 StGB verneint war | `qualificationBlocked`: ohne erfüllten Grundtatbestand werden die Regelbeispiele nicht geprüft |

### § 244 StGB (Qualifikation)

| Befund | Korrektur |
| --- | --- |
| Abs. 1 Nr. 3 (Wohnungseinbruchdiebstahl) nannte nur „eingebrochen, eingestiegen, falscher Schlüssel, verborgen gehalten"; das Eindringen mit einem anderen nicht zur ordnungsmäßigen Öffnung bestimmten Werkzeug fehlte | Fragetext und Erklärung an den Gesetzeswortlaut angepasst (vier Begehungsweisen) |
| Abs. 2 (Versuch) und Abs. 3 (minder schwerer Fall) waren nicht benannt | Als Hinweise ergänzt, ausdrücklich „nicht als eigenes Merkmal abgebildet" |
| Abs. 4 (dauerhaft genutzte Privatwohnung, 1–10 Jahre) fehlte | Als Hinweis ergänzt; Abgrenzung zu Abs. 1 Nr. 3 ist Strafzumessung, kein Prüfmerkmal |
| Abs. 1 Nr. 1 Buchst. a/b waren als Alternativen angelegt, aber nicht dokumentiert | Hinweis „Abs. 1 Nr. 1 Buchst. a und b sowie Nr. 2 und Nr. 3 sind Alternativen" |

### § 250 StGB (Qualifikation)

| Befund | Korrektur |
| --- | --- |
| Abs. 1 war als „Nr. 1–4" nummeriert, Abs. 2 als „Nr. 1–4" | Amtliche Gliederung: Abs. 1 Nr. 1 Buchst. a–c + Nr. 2; Abs. 2 Nr. 1, Nr. 2, Nr. 3 Buchst. a/b |
| Abs. 2 Nr. 2 (Bandenraub mit Waffe) war ohne die Voraussetzung „Bandenraub nach Abs. 1 Nr. 2" prüfbar | `paths`: `qual-250-bande` + `qual-250-bande-waffe` |
| Abs. 2 Nr. 3 war ein Knoten | Zwei Alternativen: Buchst. a (körperlich schwere Misshandlung), Buchst. b (Gefahr des Todes) |
| „Werkzeug verwendet" war eigenständiger Abs.-2-Fall | Entfernt; Werkzeuge sind Abs. 1 Nr. 1 Buchst. b (Bei-sich-Führen) |
| Abs. 3 (minder schwerer Fall) fehlte | Hinweis ergänzt |

## Grundtatbestand als Voraussetzung (Engine)

- `DelictAssessment.qualificationBlocked` (neu): `true`, wenn ein Grunddelikt
  existiert und nicht erfüllt ist (`NICHT_ERFUELLT` oder `OFFEN`).
- `qualificationStatus` bleibt in diesem Fall unbestimmt; ein bejahtes
  Regelbeispiel wird nicht als „erfüllt" ausgewiesen.
- `blockedQualificationReason()` erklärt die Abhängigkeit in `reasons`;
  `qualificationCheckIds()` entfernt die nicht geprüften Zusatzmerkmale aus
  `reasons`/`notes`.
- Regelbeispiele erscheinen nicht mehr als „ebenfalls erfüllt" in `candidates`.
- Überschrift bei fehlendem Tatbestand: „Kein Diebstahl – § 243 StGB nicht
  prüfbar" statt „Keine Strafbarkeit wegen fehlenden Tatbestands".

## Oberfläche

- Gruppenstatus: „Setzt einen erfüllten Grundtatbestand voraus – nicht prüfbar".
- Prüfknoten: Badge „Nicht geprüft – Grundtatbestand fehlt", neutrales Icon
  (`remove_circle_outline`) statt Haken/Kreuz (`blocked`-Input des
  `DecisionNodeComponent`), Eis-Styling statt Erfolgs-/Fehlerfarbe.
- Ergebniszeile: „Zusatzmerkmal: § 243 StGB | Nicht geprüft – Grundtatbestand
  nicht erfüllt" (bzw. „… noch offen", wenn der Grundtatbestand offen ist).
- Banner der Stufe I nennt die Abhängigkeit zusätzlich in Worten.

## Regressionstests

Neu: `core/rules/delict-structure-243-244-250.spec.ts` (27 Tests)

§ 243 (sieben Konstellationen, Hinweise zu Abs. 1–3):
1. Grundtatbestand erfüllt, kein Regelbeispiel → `GRUNDTATBESTAND`
2. Grundtatbestand erfüllt, Nr. 1 erfüllt → `STRAFBAR`
3. Grundtatbestand erfüllt, mehrere Regelbeispiele → `STRAFBAR`
4. Grundtatbestand verneint, Regelbeispiel bejaht → `KEIN_TATBESTAND`, gesperrt
5. Grundtatbestand unbekannt, Regelbeispiel bejaht → `OFFEN`, gesperrt
6. Regelbeispiel erfüllt, Grundtatbestand nachträglich verneint → gesperrt
7. Grundtatbestand erfüllt, Regelbeispiel nachträglich verneint →
   `GRUNDTATBESTAND`

§ 244: Abs. 1 Nr. 3 mit allen Begehungsweisen, Abs. 4 als Hinweis, Abs. 2/3
nicht als Prüfmerkmal, Sperre ohne erfüllten Diebstahl, Buchst. a/b als
Alternativen.

§ 250: alle zehn Konstellationen (Abs. 1 Nr. 1 Buchst. a–c, Nr. 2; Abs. 2 Nr. 1,
Nr. 2 mit und ohne Bandenraub, Nr. 3 Buchst. a/b, Abs. 3 als Strafzumessung,
Trennung Bei-sich-Führen/Verwenden).

Angepasst: `delict-structure-consistency.spec.ts` (§ 250-Gliederung),
`delict-structure-e2e.spec.ts` (Sperre, offene Gruppe, Bandenraub-Pfad),
`delict-structure-engine.spec.ts` / `-corrections.spec.ts` (veraltete
Prüfknoten-IDs ersetzt), `deliktsaufbau.component.spec.ts` (gesperrte
Regelbeispiele in der Oberfläche).

## Ergebnis

- Tests: **839/839 SUCCESS** (Chrome Headless, `npm run test:ci`)
- Build: `npm run build` erfolgreich (`dist/34a-falltrainer`)
- Deliktkatalog unverändert: 32 Delikte
- Browserprüfung: § 243 (gesperrt), § 244 (Abs. 4-Hinweis), § 250 (Abs. 2)
  in Light und Dark Mode geprüft; keine Konsolenfehler.

## Offene Punkte

- Der Normtext des § 243 StGB liegt in der Knowledge Base (Abs. 1 und Abs. 2);
  Abs. 3 ist dort nicht abgedruckt und deshalb nur als Strafzumessungs-Hinweis
  erfasst. §§ 244 und 250 StGB stehen nicht in der Knowledge Base; ihre Hinweise
  benennen das (`normTextSource: 'GESETZESFASSUNG'`).
- § 243 Abs. 2 (Ausschlussmerkmal) gilt nur für Nr. 1 bis 6 – Nr. 7 bleibt auch
  bei geringwertiger Sache anwendbar (durch Test abgesichert).
