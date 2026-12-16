# AGENTS.md

Repository-specific knowledge for the **34a Falltrainer** Angular app.

## What this project is

Angular (standalone, signals) web app that trains case handling for the German
§34a GewO Sachkundeprüfung. The learner always works through exactly three
visible stages:

1. Wie verhalten Sie sich? (Umgang mit Menschen)
2. Was liegt rechtlich vor? (rechtliche Einordnung)
3. Mit welcher Rechtsgrundlage dürfen Sie eingreifen?

Never add further visible learning stages. The internal rule engine may check
more, but the UI stays at three stages plus a result page.

The former learning pages for Strafgesetzbuch, BGB and Jedermannsrechte were
removed on purpose (routes, features, data, services and models deleted). Do not
re-add them: the legal knowledge that the case engine, the Themengebiete tasks,
the Prüfungssimulation and the Lernhilfe need lives in `legal-norms.data.ts`,
`thematic-tasks.data.ts` and `oral-exam-*.data.ts` and stays there.

## Authoritative sources

- `34a_bibel_v5_3_1.txt` – **authoritative** legal knowledge base. Do not
  shorten, rewrite, or replace with general model knowledge. Never invent norms,
  paragraphs or legal bases. If something is missing, mark it as missing
  (`verificationStatus: 'MISSING'`, empty `officialText`).
- `30092026_Fallbeispiele_Themenvertiefung .pdf` – didactic source for the three
  stages, the Stufe-1 behavior catalog and the Stufe-2 legal areas (Strafrecht /
  Privatrecht / öffentliches Recht). It is a didactic guide only; the legal
  reasoning always comes from the V5.3.1 Bible.
- `scripts/Fragen.txt` – question bank for the mündliche Prüfungssimulation
  (244 blocks, 9 categories, difficulties 1–5). Main question + correct answer
  are taken 1:1 (`source: 'QUESTIONS_TXT'`). The bank has **no** follow-up
  answers; those are authored in
  `src/app/core/data/oral-exam-authored.data.ts` and flagged
  `AUTHORED_FROM_BIBEL` (BGB / StGB-StPO only) or
  `AUTHORED_FROM_FACHWISSEN` / `UNVERIFIED` (categories the Bible does not
  cover). Never silently change questions or answers from `Fragen.txt`; report
  problems instead.

## Commands

```bash
npm install
npm start              # dev server, http://localhost:4200
npm run build          # production build -> dist/34a-falltrainer
npm test               # Karma/Chrome Headless, single run
npm run test:ci        # ChromeHeadlessNoSandbox for containers
```

## Architecture / conventions

- `src/app/core/data` – knowledge base + seed data. Legal knowledge and
  scenarios are strictly separated; scenarios only reference knowledge-base IDs.
- `src/app/core/models` – TypeScript interfaces.
- `src/app/core/rules` – case engine and the legal separation check
  (Anspruch ≠ Befugnis ≠ Rechtfertigung ≠ Entschuldigung).
- `src/app/core/services` – knowledge, scenario and case-state services.
- `src/app/features` – home, scenarios, stage-one/two/three, result, oral-exam.
- `src/app/shared/components` – reusable UI.

Rules:

- No legal logic in templates; it belongs in services/data.
- Never derive an authority (Befugnis) automatically from a criminal offense.
  The forbidden automatisms in `core/data/forbidden-automatisms.data.ts` are
  binding.
- Stufe-2 options carry a `legalLevel`; keep it in sync when adding options.
- New scenarios are seed data, never part of the knowledge base.
- Display every paragraph via `formatNorm(norm)` (`core/utils/norm-format.ts`):
  `§ [Paragraph] [Absatz] [Gesetz] – [offizieller Titel]`. The title comes only
  from `legal-norms.data.ts`. Never print a bare paragraph number, and never use
  a fachliche Kurzbezeichnung as the official title (§228/§904 BGB → title
  "Notstand"; "Defensivnotstand"/"Aggressivnotstand" go into
  `fachlicheEinordnung`).
- The Lernhilfe (`shared/components/legal-orientation.component.ts`) teaches by
  structure, not by slogans: no Merksätze such as "Straftat ≠ automatisch
  Eingriffsbefugnis". Cards within a row must render at equal height (grid with
  `align-items: stretch`); the "ODER" between the Stufe-2 categories is only a
  visual separator and must not sit inside a card.
- The start page is the central learning page and mirrors the three exam
  questions in order (Umgang mit Menschen → rechtliche Einordnung →
  Rechtsgrundlage), directly visible, never inside an accordion. There is exactly
  one central arrow between the two diagram levels; the second level's heading
  sits below its cards. The page ends with the copyright footer; case examples
  are started only via the header "Fallbeispiele" link.

## Sticky header (floating glass navigation)

- `shared/components/app-header.component.ts` is a sticky host
  (`position: sticky; top: 0`); the body `min-height` keeps the containing
  block scrollable, so do not give an ancestor `overflow`/`transform`/`filter`.
- At the top the `mat-toolbar.app-toolbar` is flush with the page container
  (width `--ft-container-max`, transparent). On scroll `isScrolled()` adds
  `.glass`, which narrows it to `--ft-header-max`, rounds it
  (`--ft-header-radius`), adds backdrop blur/border/elevation and offsets it
  by `--ft-header-gap-top` via `transform` — not padding/margin, so the
  sticky host keeps its flow height and no layout shift occurs.
- Header layout tokens live in `src/styles.css` (`--ft-header-*`); the
  `glass` class and `isScrolled()`/`HEADER_SCROLL_THRESHOLD` are covered by
  `app-header.component.spec.ts`, keep them.
- Keep the nav wrapping on narrow screens (≤700px) so the floating inset
  never causes horizontal overflow.

## Mündliche Prüfungssimulation

- Standalone feature (`src/app/features/oral-exam`, routes
  `/pruefungssimulation[/durchfuehrung|/auswertung|/audit]`), independent of the
  three-stage case flow. Do not turn it into a fourth case stage.
- 9 categories × 1 randomly chosen block × (1 main + 2 follow-up) = 27 scored
  questions, 1 point each, pass ≥ 50 % (14/27). Threshold, selection and scoring
  live in `core/rules/oral-exam-engine.ts` (`buildExam` / `evaluateExam` /
  `validatePool`), the run state in `core/services/oral-exam.service.ts`.
- Every question has exactly five options with exactly one correct answer. The
  correct option position is rotated across the exam.
- Per category the pool must contain several candidate blocks
  (`oral-exam-authored.data.ts`) so the choice is genuinely random;
  `validatePool` enforces full category coverage and 4 distractors per question.
- `validatePoolQuality` enforces the formal answer-quality rules (no paragraph,
  acronym or keyword leaks in any option, no norm named only in an answer, no
  absolute/extreme/mirror/redundant/ambiguous distractors, balanced option
  lengths, valid difficulty 1–5, mixed difficulty within a block, no legacy
  visible category label). It must stay green against the shipped pool.
  Question-level difficulty and legal basis are data-model fields shown in the
  run/evaluation UI after answering.
- The visible label of the `Technik` category is `Sicherheitstechnik`; the
  legacy label `Technik` is rejected by `LEGACY_CATEGORY_LABEL`.
- `buildExam` prefers per category a difficulty level not yet used in the run,
  so the nine topics produce a mixed difficulty sequence.
- The exam is time-boxed to **15 minutes** (`ORAL_EXAM_DURATION_SECONDS`). The
  run state stores `startedAt`/`finishedAt`/`timedOut` in `sessionStorage`, so
  remaining time is derived from the start timestamp (a refresh does not reset
  the clock) and is restored on reload. On expiry the service auto-finishes the
  run, locks all inputs and the run component redirects to the evaluation.
  `evaluateExam` reports `durationSeconds`, `elapsedSeconds`, `timedOut` and
  `unansweredCount`; unanswered questions count as wrong (0 points).
- The participant progress display is deliberately lean: `Themengebiet X von 9`
  and `Frage Y von 27` in the header plus a progress bar. Do not re-add a
  separate “Z von 27 Fragen beantwortet” text line (redundant with the bar).
- Source/verification flags (`QUESTIONS_TXT`, `AUTHORED_FROM_BIBEL`,
  `AUTHORED_FROM_FACHWISSEN`/`UNVERIFIED`) are data-model and audit-view only.
  They must never appear in the participant-facing exam UI.

## Lernseite „Deliktsaufbau“

- Standalone feature (`src/app/features/deliktsaufbau`, route `/deliktsaufbau`),
  unabhängig vom dreistufigen Falltraining. Es ist **kein** vierter Fallschritt
  und darf nicht in den Fallablauf eingebaut werden.
- Drei sichtbare Prüfungsstufen: Tatbestand (objektiv/subjektiv),
  Rechtswidrigkeit (Rechtfertigungsgrund), Schuld (Schuldfähigkeit +
  Entschuldigungsgrund). Keine weiteren Stufen ergänzen.
- Daten in `core/data/delict-structure.data.ts`, Auswertung in
  `core/rules/delict-structure-engine.ts`, Zustand in
  `core/services/delict-structure.service.ts`. Keine Rechtslogik in Templates.
- Jedes Merkmal hat drei Antworten (Ja/Nein/Nicht bekannt); „Nicht bekannt“ zählt
  nie als erfüllt, die Prüfung bleibt offen. Merkmale einer `CheckGroup` sind
  Alternativen (mindestens eines muss bejaht sein).
- § 243 StGB bleibt `REGELBEISPIEL`, § 224/§ 226/§ 244/§ 250 sind
  `QUALIFIKATION`, § 248a ist `STRAFVERFOLGUNG` (Antragsdelikt, kein
  Strafrahmenwechsel – **keine** Privilegierung). Nicht umetikettieren.
- Zusatzmerkmale prüfen immer erst den Grundtatbestand (`baseDelictId`). Ist er
  erfüllt und das Zusatzmerkmal nicht, lautet das Ergebnis `GRUNDTATBESTAND`
  („Grundtatbestand erfüllt"), nie „kein Tatbestand".
- Ist der Grundtatbestand verneint oder offen, werden die Zusatzmerkmale **nicht
  geprüft**: `qualificationBlocked` ist `true`, `qualificationStatus` bleibt
  unbestimmt. Ein bejahtes Regelbeispiel darf dann nie als „erfüllt" erscheinen;
  die Begründung nennt die Abhängigkeit (`blockedQualificationReason`), die
  verneinten/offenen Zusatzmerkmale entfallen aus `reasons`/`notes`
  (`qualificationCheckIds`). UI: Gruppenstatus „Setzt einen erfüllten
  Grundtatbestand voraus – nicht prüfbar", Knoten-Badge „Nicht geprüft –
  Grundtatbestand fehlt", neutrales Icon statt Haken (`blocked`-Input des
  `DecisionNodeComponent`), Ergebniszeile „Nicht geprüft – Grundtatbestand
  nicht erfüllt/ noch offen".
- ODER-Gruppen können `paths` tragen (Alternative mit mehreren Merkmalen, z. B.
  § 250 Abs. 2 Nr. 2 = Bandenraub nach Abs. 1 Nr. 2 + Waffe) und `excludedBy`
  (Ausschlussmerkmal, z. B. § 243 Abs. 2 StGB). Ausgeschlossene Merkmale sind
  keine Fehler (`modifierCheckIds`). `setId` gruppiert Stufen
  (§ 250 Abs. 1/Abs. 2).
- Ein verneintes Merkmal einer **erfüllten** ODER-Gruppe ist keine fehlende
  Voraussetzung und erscheint nicht in den `reasons`. Der Ergebnisstatus der
  Zusatzmerkmale steht in `qualificationStatus` (nicht
  `evaluation.status` – das ist der Gesamtstatus inkl. Grundtatbestand).
- Die Sammelgruppe `SONSTIGE` ist kein Deliktsstamm: `unexaminedFamilyDelicts`
  liefert dort nichts, sonst listet der Hinweis „Weitere Deliktsformen" alle
  Delikte der Gruppe auf.
- §§ 243, 244, 250 StGB folgen der amtlichen Gliederung, nie einer erfundenen
  Nummerierung. § 243 hat **nur Absatz 1 und Absatz 2** – keinen Abs. 3 und
  keinen minder schweren Fall: Abs. 1 Satz 1 Strafrahmen (drei Monate bis zehn
  Jahre), Abs. 1 Satz 2 Nr. 1–7 (Nr. 1 mit den vier Begehungsweisen
  Einbrechen/Einsteigen/falscher Schlüssel/Verborgenhalten), Abs. 2 als
  Ausschlussmerkmal. § 244: Abs. 1 Nr. 1 Buchst. a/b, Nr. 2,
  Nr. 3 (Wohnungseinbruchdiebstahl, vier Begehungsweisen); Abs. 2 (Versuch),
  Abs. 3 (minder schwerer Fall), Abs. 4 (dauerhaft genutzte Privatwohnung) sind
  Hinweise, keine Prüfmerkmale. § 250: Abs. 1 Nr. 1 Buchst. a–c + Nr. 2,
  Abs. 2 Nr. 1, Nr. 2, Nr. 3 Buchst. a/b; Abs. 3 ist Strafzumessungsregel.
  „Werkzeug verwendet" ist **kein** Abs.-2-Fall (nur Abs. 1 Nr. 1 Buchst. b).
  Die Normen stehen nicht in der Knowledge Base, die Hinweise benennen das.
- Deliktsspezifische Rechtswidrigkeitsmerkmale stehen in `wrongfulness`
  (§ 240 Abs. 2, § 253 Abs. 2 StGB), nicht im Tatbestand. Sie blockieren Stufe
  3, solange sie offen sind; bei Verneinung lautet das Ergebnis
  `NICHT_RECHTSWIDRIG`.
- `optional: true` kennzeichnet Zusatzmerkmale, die die Prüfung nicht scheitern
  lassen (§ 226 Abs. 2 StGB). `onlyForDelicts` begrenzt Merkmale auf Delikte
  (§ 228 Satz 1 StGB nur bei Körperverletzungen); ausgeblendete Merkmale dürfen
  auch in Begründungen nicht als „verneint“ erscheinen.
- `hints` dokumentiert je Delikt die Strafzumessungs- und Versuchsklauseln, die
  bewusst **kein** Prüfmerkmal sind (§ 239 Abs. 2–5, § 249 Abs. 2, § 154 Abs. 2,
  § 246 Abs. 1 a. E./Abs. 2–3, § 265a Abs. 1 a. E./Abs. 2–3, § 263 Abs. 2/3/5,
  § 267 Abs. 2–4, § 303 Abs. 3, § 306 Abs. 2, § 281 Abs. 1 S. 2/Abs. 2). Jede
  Norm mit Versuchsklausel braucht einen Hinweis; `delict-structure-abschlusspruefung.spec.ts`
  prüft das. Hinweise erscheinen im vorhandenen Hinweisblock der Ergebnisseite.
- `requires` ist eine Voraussetzung **und** ein Widerspruchstest: bejaht der
  Lernende ein Merkmal, dessen Voraussetzung verneint ist, meldet das Ergebnis
  „Widersprüchliche Angaben“ (§ 267 Gebrauchen → Urkunde, § 250 Abs. 2 Nr. 2 →
  Bandenraub, § 252 → vollendeter Diebstahl).
- `excludedBy` ist eine **Voraussetzung** der Alternative, kein reiner Filter:
  „Nein“ schließt die Alternative aus, „Nicht bekannt“ hält sie offen
  (§ 243 Abs. 2 StGB). Es erscheint nie in `failedCheckIds`.
- § 20 StGB nur mit biologischem Befund **und** aufgehobener Einsichts- oder
  Steuerungsfähigkeit; § 21 StGB lässt die Schuld bestehen (Strafmilderung).
  § 33/§ 35 StGB sind Entschuldigungsgründe, nicht Rechtfertigungsgründe;
  Putativnotwehr ist kein § 33-Fall.
- § 193 StGB ist nur bei § 185 StGB wählbar (`appliesToDelicts`).
- Änderungen in Stufe I setzen die Stufen II/III **nur** zurück, wenn sich das
  Ergebnis des Tatbestands ändert (`resetDependentStages`); das Ergebnis ist
  ausschließlich abgeleitet. Der Durchlauf wird in `sessionStorage` gesichert.
- „Nicht bekannt“ ist eine zulässige Antwort und darf nie in eine Sackgasse
  führen: `canOpenResult` erlaubt das Ergebnis auch bei offenem Tatbestand,
  offener Rechtswidrigkeit und offenem Rechtfertigungsgrund. Ein offener
  Grundtatbestand ist **nicht** „nicht erfüllt“ – Begründung und Überschrift
  müssen ihn als offen bezeichnen.
- Einverständnis, das den Tatbestand ausschließt (§ 123, § 242, § 303), wird
  nicht zusätzlich als Rechtfertigungsgrund angeboten (`appliesToDelicts`).
- Design-Tokens `--delikt-*` stehen in `src/styles.css`. Textfarben auf Karten
  nutzen `--delikt-heading`, nicht `--delikt-navy` (sonst unlesbar im Dark Mode).

### Lernführung (Phase 8)

- **Rückmeldung je Antwort:** Jeder Satz zur Folge einer Antwort steht in
  `core/rules/delict-answer-feedback.ts` (`answerFeedback()`); die Stufen reichen
  nur den Kontext hinein (`stage`, `openInStage`, `stageStatus`, `groupStatus`,
  `groupSatisfiedByOther`, `stageResultOverride`). `DecisionNodeComponent` zeigt
  das Ergebnis über den Input `feedback`. Keine Formulierung im Template, keine
  Strafbarkeits- oder Straflosigkeitsbehauptung in der Rückmeldung.
- Die Folge eines verneinten Merkmals ist je Stufe verschieden formuliert. In der
  Schuldfähigkeit braucht jedes Merkmal einen eigenen Satz (`stageResultOverride`):
  § 19/§ 20 StGB schließen die Schuld aus, § 21 StGB mindert sie nur.
- „Nicht bekannt“ bleibt offen und wird nie als beantwortet gezählt.
- **Fortschritt:** `DelictStructureService.stageProgress()` (answered/total/open
  der laufenden Stufe inkl. gewähltem Grund) ist die einzige Quelle für den
  Stufenzähler; `progress()`/`progressFor()` bleiben stufenbasiert
  (0/33/66/90/100) und dürfen nicht auf Antwortfortschritt umgestellt werden. Der
  Balken zeigt den Stufen-, die Zahl den Merkmalsfortschritt.
- **Fachbegriffe:** `core/data/delict-glossary.data.ts` +
  `delict-glossary.component.ts`. Nur Begriffe, die in den Prüfmerkmalen
  vorkommen; keine zusätzlichen Normen.
- **Protokoll:** `DelictStructureService.protocol()` +
  `delict-protocol.component.ts` auf der Ergebnisseite. Es zeigt nur, was der
  Lernende geantwortet hat, und wird nicht zur Rechtsbewertung umgedeutet.
- **Nicht prüfbare Zusatzmerkmale** (Grundtatbestand nicht erfüllt) haben
  gesperrte Antwortknöpfe; die Erklärung bleibt beim Knoten-Badge. Gesperrt werden
  **nur** die Merkmale und Gruppen der Qualifikation selbst
  (`qualificationCheckIds` abzüglich der Merkmale des Grunddelikts) – nie die
  mitgeführten Grundmerkmale, sonst ist der Grundtatbestand nicht beantwortbar
  (Fehler aus Phase 8, behoben in Phase 9).
- `selectJustification` / `selectExcuse` sind idempotent: Erneutes Wählen
  desselben Grundes löscht keine Antworten, ein Wechsel schon.
- Der Kopfbereich ist im Durchlauf kompakt (`.hero--compact`, Einleitung nur auf
  der Auswahlseite). Glossar und Protokoll sind eigene Komponenten, damit das
  Stylesheet der Shell im 6-kB-Budget bleibt.
- Der Deliktkatalog bleibt auf den DIHK-Rahmenstoffplan begrenzt. Neue Delikte
  nur mit Merkmalen, Gruppen, `requires` und `negligence` ergänzen; fehlender
  Normwortlaut wird über `normTextSource: 'FEHLT'` gekennzeichnet, nie erfunden.
- Tests: `core/rules/delict-structure-engine.spec.ts`,
  `core/rules/delict-structure-corrections.spec.ts` (Fachprüfungs-Korrekturen),
  `core/rules/delict-structure-consistency.spec.ts` (Katalogkonsistenz),
  `core/rules/delict-structure-243-244-250.spec.ts` (Rechtsprüfung der
  §§ 243/244/250 StGB inkl. der sieben § 243-Konstellationen),
  `core/rules/delict-structure-e2e.spec.ts` (Durchlauf über den Service),
  `core/rules/delict-structure-gesamtabnahme.spec.ts` (Gesamtfachabnahme,
  Fälle E01–E33),
  `core/rules/delict-structure-abschlusspruefung.spec.ts` (Phase 7: O2–O6,
  Versuchsklauseln, `requires`-Widersprüche),
  `core/services/delict-structure.service.spec.ts`,
  `features/deliktsaufbau/deliktsaufbau.component.spec.ts`,
  `core/rules/delict-answer-feedback.spec.ts` (Phase 8: Rückmeldungen),
  `features/deliktsaufbau/deliktsaufbau-lernfuehrung.spec.ts` (Phase 8:
  Lernführung im DOM).
- Fachprüfung und Korrekturen sind in `docs/fachpruefung-deliktsaufbau.md`,
  `docs/fachpruefung-deliktsaufbau-korrekturen.md`,
  `docs/fachpruefung-deliktsaufbau-nachtrag.md`,
  `docs/fachpruefung-deliktsaufbau-phase-3.md`,
  `docs/fachpruefung-deliktsaufbau-phase-4.md`,
  `docs/fachpruefung-deliktsaufbau-gesamtabnahme.md`,
  `docs/fachpruefung-deliktsaufbau-phase-6.md` und
  `docs/fachpruefung-deliktsaufbau-phase-7.md` dokumentiert. Der
  Phase-3-Bericht enthält einen falschen Abs.-3-Hinweis zu § 243 StGB; er trägt
  einen Korrekturhinweis, maßgeblich ist Phase 4. Die Gesamtabnahme (Phase 5)
  listet in Abschnitt 14 offene Punkte: § 263/§ 265a StGB stehen im
  Katalog, die Bibel führt sie ausdrücklich nicht (Entscheidung des
  Auftraggebers); 29 der 32 Normen sind nur über eine dejure-Wiedergabe geprüft.
  Phase 6 hat § 266 StGB auf Weisung aus dem interaktiven Katalog entfernt
  (31 Delikte); § 263 und § 265a bleiben vollständig, das Themengebiet heißt
  jetzt „Erschleichen von Leistungen“. Die Gesamtabnahme-Matrix in Phase 5
  führt § 266 deshalb noch als Katalogdelikt – maßgeblich ist Phase 6.
  Phase 7 (`docs/fachpruefung-deliktsaufbau-phase-7.md`) hat alle 41
  Vorschriften neu erhoben und die offenen Punkte O2–O6 umgesetzt; O7
  (Primärquellenabgleich) ist entschärft, aber nicht geschlossen, O1
  (Katalogumfang § 263/§ 265a) und O8 (DIHK-Rahmenstoffplan) bleiben offen.
  Phase 8 (`docs/lernfuehrung-deliktsaufbau-phase-8.md`) hat die Lernführung
  umgesetzt (Rückmeldung je Antwort, Stufenzähler, Glossar, Protokoll, kompakter
  Kopfbereich), ohne Normen, Merkmale oder Ergebnislogik zu ändern.

### Fallarbeit (Phase 9)

- Ein Fall (`core/models/delict-case.model.ts`, `core/data/delict-cases.data.ts`)
  beschreibt Sachverhalt, Tatsachen, erwartete Delikte und Musterlösungen. Er
  läuft durch **dieselben drei Stufen** wie der Katalog – nie eine vierte Stufe.
- Drei Niveaus: 1 gibt den Straftatbestand vor (`givenDelict`), 2 lässt ihn im
  Katalog suchen, 3 enthält mehrere Taten. `startCase()` setzt das Delikt nur auf
  Niveau 1; auf 2/3 bleibt die Deliktauswahl offen.
- Die Musterlösung ist **Daten**: `DelictCaseSolution` nennt Antworten je Stufe
  und `expectedOutcome`. `delict-cases.data.spec.ts` wertet sie mit
  `assessDelict` aus; ein neuer Fall ist erst gültig, wenn dieser Test das
  dokumentierte Ergebnis bestätigt.
- Der Fallkopf (`delict-case-banner.component.ts`) verrät weder Delikt noch
  entscheidende Tatsachen. Die Falllösung (`delict-case-solution.component.ts`)
  erscheint ausschließlich auf der Ergebnisseite.
- Ein abweichend gewähltes Delikt bleibt vollständig prüfbar; die Lösung nennt
  das erwartete Delikt und stellt klar, dass die eigene Prüfung gültig bleibt.
  Kein Wort von „falsch“.
- Tatsachenzuordnung (`delict-fact-choice.component.ts`, `answerFacts()`): Der
  Lernende sieht **alle** Tatsachen des Falls und wählt die tragenden aus. Die
  Auflösung (entscheidend / nicht entscheidend) erscheint erst nach der Antwort
  des Merkmals. Die Zuordnung fließt bewusst nicht in die Bewertung ein.
- Fallakte: `recordCaseOutcome()` trägt das Ergebnis beim Öffnen der
  Ergebnisseite ein (idempotent je Delikt), `caseOpenDelicts()` nennt die offenen
  Taten, `nextCaseDelict()` öffnet die nächste. `leaveCase()` verlässt den Fall.
- `StoredRun.caseId` wird mitgespeichert; `restore()` lädt den Fall auch ohne
  gewähltes Delikt. Die Fallakte wird nur für Delikte des aktiven Falls übernommen.
- Der freie Katalog bleibt vollständig erhalten: Ohne Fall zeigt die Seite
  Fallliste **und** Katalog, mit Fall nur den Katalog (plus Fallkopf).

## Testing notes

- Test files are colocated as `*.spec.ts`.
- `delict-structure-engine.spec.ts` prüft die Prüfungslogik (Merkmale,
  Alternativgruppen, „Nicht bekannt“, § 243 als Regelbeispiel, Qualifikationen,
  §§ 19–21, 33, 35 StGB). Der Komponenten-Spec deckt den vollständigen Durchlauf
  über die drei Stufen ab.
- When adding scenarios or options, the integrity specs in
  `core/data/scenarios.data.spec.ts` must stay green (norm/authority/
  classification references, misconceptions on FALSCH options, model solution).
- Scenario pool: 8 base cases in `core/data/scenarios.data.ts` (`BASE_SCENARIOS`)
  plus the cases constructed from the Fallvorlagen in
  `core/data/scenarios-extended.data.ts` (`EXTENDED_SCENARIOS`). `SCENARIOS`
  concatenates both; keep the base array untouched and add new cases to the
  extended file. Extended cases carry `topic`, `difficulty`, `clusters`,
  `legalReference`, `followUp1`/`followUp2` (the base cases stay without them).
  Where a legal basis is not in the V5.3.1 Bible (e.g. § 19 StGB, § 13 StGB,
  Art. 6 DSGVO, WaffG, DGUV V23, DIN EN 2, Versammlungsrecht) the text is
  marked "in der Knowledge Base nicht enthalten – als fehlend markiert" and no
  norm ID is invented.
- `core/rules/legal-reasoning.spec.ts` guards the forbidden automatisms and the
  Anspruch/Befugnis/Rechtfertigung/Entschuldigung separation.
- `core/rules/oral-exam-engine.spec.ts` and
  `core/services/oral-exam.service.spec.ts` guard exam selection, scoring and
  the 14/27 pass threshold; the four `oral-exam-*.component.spec.ts` cover the
  intro, run, evaluation and audit views.
- Material dialogs render through the app-level `ApplicationRef`, not through
  the component fixture. In specs, call `TestBed.inject(ApplicationRef).tick()`
  after opening (and after `await fixture.whenStable()` when closing) before
  asserting on overlay content — a plain `fixture.detectChanges()` leaves the
  dialog template empty. Query the dialog DOM via
  `TestBed.inject(OverlayContainer).getContainerElement()`.
- Never call `TestBed.inject(...)` in a `beforeEach` and then
  `TestBed.configureTestingModule(...)` inside the test body: the injection
  instantiates the module and Angular throws "Cannot configure the test module
  when the test module has already been instantiated". Build fixtures through a
  shared async `create()` helper that configures first.

## Deployment

- `.github/workflows/ci.yml` – `npm ci` → `npm test` → `npm run build` on push
  to `main` and on pull requests.
- `.github/workflows/docker-image.yml` – runs the CI job first, then builds the
  multi-stage image; pushes to GHCR (`ghcr.io/dejowebdesign/34a-falltrainer`)
  only on `main` pushes or manual dispatch, never on pull requests.
- `Dockerfile` – stage 1 builds Angular with Node, stage 2 is a minimal nginx
  runtime with only `dist/34a-falltrainer/browser`.
- `nginx/default.conf` – SPA fallback to `index.html`, long cache for hashed
  assets, no-cache for `index.html`.
- `docker-compose.portainer.yml` – image-only stack for Portainer/Umbrel; never
  add a `build:` section, the target host must not build anything.

Do not change the app's legal/didactic logic when touching deployment files.

## UI / interaction layer

- `src/styles.css` is the single design system. Add tokens/utilities here
  instead of hard-coding colours in components.
- Light mode is the default; `html.dark` is the alternate. Both themes must
  stay usable.
- Layer model (light): page `--ft-bg` → section `--ft-section` → card
  `--ft-surface` → elevated card → glass. Use `.ft-section` for page sections
  and `.ft-card--glass`/`.ft-elevation-*` for cards; do not invent new surfaces.
- Interaction primitives: `.ft-reveal` (per-stage/per-question fade-in),
  `.ft-focus-trigger` + `FocusOverlayComponent` (`app-focus-overlay`) for the
  purely visual focus/zoom view. The overlay never changes legal logic; the
  underlying card stays in the DOM and remains operable.
- Motion is limited to ~150–250 ms and must respect
  `prefers-reduced-motion: reduce`.
- `ScenarioFactsComponent` and the case detail page keep the original case text
  verbatim; the toggle only hides/shows it, it is never shortened.
