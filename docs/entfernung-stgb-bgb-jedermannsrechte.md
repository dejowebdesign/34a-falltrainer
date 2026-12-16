# Entfernung der Lernseiten StGB, BGB und Jedermannsrechte

Stand: 2026-12-15, Branch `chore/entferne-stgb-bgb-jedermannsrechte`.

## Ausgangslage

Die App ist eine reine Angular-SPA (Standalone Components, Signals). Es gibt
kein Backend, keine API, keine Datenbank, keine Benutzerkonten und keine
Admin-Oberfläche. Persistenz liegt ausschließlich im Browser:

- `ft-theme` (ThemeService) – Farbschema
- `ft-oral-exam-*` (OralExamService, `sessionStorage`) – laufende Prüfungssimulation
- `ft-thematic-task-*` (ThematicTaskService, `localStorage`) – Fortschritt der
  Aufgaben nach Themengebieten

Keiner dieser Speicher enthält Daten der drei entfernten Lernseiten; die Seiten
waren rein lesend. Ein Datenbank-Backup entfällt daher. Die Rücknahme der
Änderung erfolgt über Git.

## Abgrenzung: Was entfernt wurde und was bleibt

Entfernt wurden ausschließlich die drei **eigenständigen Lernseiten**
„Strafgesetzbuch“, „Bürgerliches Gesetzbuch“ und „Jedermannsrechte“ mit ihren
exklusiven Daten, Services, Modellen, Komponenten und Routen.

Bewusst **nicht** entfernt wurden juristische Inhalte zu StGB/BGB, die andere
Bereiche tragen:

- `core/data/legal-norms.data.ts` – Normen der Fallengine (Stufe 2/3),
  inkl. § 242 StGB, §§ 858–862 BGB, § 32/34 StGB, § 228/904 BGB
- `core/data/thematic-tasks.data.ts` – die zehn Themengebiete der „Aufgaben nach
  Themengebieten“, darunter „Privatrecht (BGB)“ und „Strafrecht“
- `core/data/oral-exam-*.data.ts` – Fragenbank der Prüfungssimulation
- `shared/components/legal-orientation.component.ts` – Lernhilfe der Startseite

Begründung: Diese Inhalte sind Prüfungsstoff der Sachkundeprüfung § 34a GewO und
gehören nicht zu den drei Lernseiten. Ein Löschen hätte die Fallengine, die
Themengebiete-Aufgaben und die 9-Themengebiete-Struktur der Prüfungssimulation
beschädigt.

## 1. Entfernte Dateien und Komponenten

Seiten/Features (8 Dateien):

- `src/app/features/strafgesetzbuch/strafgesetzbuch.component.ts` (+ spec)
- `src/app/features/strafgesetzbuch/criminal-offense-card.component.ts` (+ spec)
- `src/app/features/strafgesetzbuch/criminal-offense-detail.component.ts` (+ spec)
- `src/app/features/strafgesetzbuch/legal-basics-card.component.ts`
- `src/app/features/strafgesetzbuch/legal-basics-detail.component.ts`
- `src/app/features/bgb/bgb.component.ts` (+ spec)
- `src/app/features/jedermannsrechte/jedermannsrechte.component.ts` (+ spec)

Daten:

- `src/app/core/data/criminal-offenses.data.ts` (+ spec)
- `src/app/core/data/bgb-topics.data.ts`
- `src/app/core/data/jedermannsrechte-topics.data.ts`

Modelle:

- `src/app/core/models/criminal-offense.model.ts`
- `src/app/core/models/learning-topic.model.ts`
- Re-Exporte in `src/app/core/models/index.ts` entfernt

Services:

- `src/app/core/services/criminal-offense.service.ts` (+ spec)
- `src/app/core/services/learning-topic.service.ts` (+ spec)

Nur von diesen Seiten genutzte Shared-Komponenten:

- `src/app/shared/components/topic-card.component.ts`
- `src/app/shared/components/topic-detail.component.ts`
- `src/app/shared/components/core-categories.component.ts`
- `src/app/shared/components/authority-matrix.component.ts`

Summe: 25 gelöschte Dateien, davon 8 Spec-Dateien.

## 2. Entfernte Datenbankinhalte

Keine. Es existiert keine Datenbank. Die entfernten Seed-Daten
(`CRIMINAL_OFFENSES`, `LEGAL_BASICS_CARDS`, `BGB_TOPICS`,
`JEDERMANNSRECHTE_TOPICS`, `AUTHORITY_MATRIX`) lagen als TypeScript-Dateien im
Repository und wurden mit diesen Dateien gelöscht. Nutzerdaten und
Lernfortschritt der verbleibenden Themen wurden nicht berührt.

## 3. Geänderte API-Endpunkte

Keine. Die App hat kein Backend und keine HTTP-API.

## 4. Angepasste Navigation und Routen

`src/app/app.routes.ts`:

- entfernt: `/strafgesetzbuch`, `/bgb`, `/jedermannsrechte`
- unverändert: `/`, `/scenarios`, `/scenarios/:id`,
  `/scenarios/:id/stage/1|2|3`, `/scenarios/:id/result`,
  `/aufgaben-nach-themengebieten`, `/pruefungssimulation`,
  `/pruefungssimulation/durchfuehrung|auswertung|audit`
- Der Wildcard `**` leitet unbekannte Pfade weiterhin auf `/` um; die drei
  alten URLs landen dadurch auf der Startseite (kein 404, keine leere Seite).

`src/app/shared/components/app-header.component.ts`:

- Desktop-Navigation und mobiles Menü: „Strafgesetzbuch“, „BGB“ und
  „Jedermannsrechte“ entfernt
- verbleibend: Start, Fallbeispiele, Aufgaben nach Themengebieten,
  Prüfungssimulation

`src/styles.css`:

- Abschnitt „Delikt-Detaildialog (Strafgesetzbuch)“ entfernt
- Abschnitt „Lernkarten-Dialog (BGB / Jedermannsrechte)“ entfernt
- `.ft-chip--star` entfernt (nur von den gelöschten Karten genutzt); die
  `--ft-warn-*`-Tokens bleiben, sie werden von Ergebnis- und Prüfungsansicht
  weiterhin verwendet

Dokumentation: `README.md` und `AGENTS.md` bereinigt (Architektur, Routing,
Datenmodell, didaktische Quellen) und ein Hinweis ergänzt, die Seiten nicht
wieder einzuführen.

## 5. Ergebnisse von Build und Tests

| Prüfung | Vorher | Nachher |
| --- | --- | --- |
| `npm run build` | erfolgreich | erfolgreich |
| `npm run test:ci` | 577 Tests grün | 444 Tests grün |

Die 133 entfallenen Tests gehörten zu den gelöschten Spec-Dateien. Neu bzw.
angepasst:

- `app.routes.spec.ts` prüft, dass die drei Routen nicht mehr existieren
- `app-header.component.spec.ts` prüft, dass weder Desktop- noch Mobilnavigation
  die drei Ziele verlinken

Manuelle Prüfung am Production-Build (`dist/34a-falltrainer/browser`, lokaler
Server mit SPA-Fallback):

- `/`, `/scenarios`, `/scenarios/ladendiebstahl`,
  `/scenarios/ladendiebstahl/stage/1|2|3`, `/aufgaben-nach-themengebieten`,
  `/pruefungssimulation` rendern korrekt
- `/strafgesetzbuch`, `/bgb`, `/jedermannsrechte` leiten auf `/` um
- „Aufgaben nach Themengebieten“ zeigt weiterhin alle zehn Sachgebiete,
  inklusive „Privatrecht (BGB)“ und „Strafrecht“
- Im gebündelten JS kommen `offense-dialog`, `topic-dialog`,
  `app-criminal-offense*` und `app-topic-detail` nicht mehr vor; „Strafgesetzbuch“
  erscheint nur noch im amtlichen Wortlaut des § 374 StPO
  (`legal-norms.data.ts`)

## 6. Offene Punkte

- Die Live-Instanz `https://sachkunde.duckdns.org/` wurde nicht verändert. Ein
  Deployment erfolgt erst nach Prüfung des Branches.
- Der Branch ist noch nicht gepusht und es ist kein Pull Request geöffnet.
- `Grundlagen_Straftaten.pdf` liegt weiterhin im Repository. Es war die Quelle
  der acht Grundlagenkarten der StGB-Seite und wird von keinem verbleibenden
  Bereich mehr referenziert; ein Löschen wäre eine separate Entscheidung.
