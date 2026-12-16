# Fachprüfung „Deliktsaufbau" – Prüfbericht

Stand: Prüfung des Stands `6efa8df` (Branch `feat/deliktsaufbau`, 32 Delikte,
491 Tests). Geprüft wurden die Deliktdaten (`core/data/delict-structure.data.ts`),
die Prüfungslogik (`core/rules/delict-structure-engine.ts`), der Prüfdienst
(`core/services/delict-structure.service.ts`), die UI der drei Stufen und die
Rechtfertigungs-/Schuldbausteine.

Abgleichgrundlage: amtliche Gesetzesfassung (StGB), projekteigene
`34a_bibel_v5_3_1.txt` (Wortlaut § 243, § 250) und der DIHK-Rahmenstoffplan für
die Sachkundeprüfung im Bewachungsgewerbe. Es wurden **keine neuen Normen** in
den Stoff aufgenommen; alle Feststellungen betreffen die Abbildung bereits
vorhandener Normen.

Ergebnis: **28 Beanstandungen**, davon **8 besonders schwerwiegend**
(ergebnis- oder rechtswidrigkeitsrelevant).

## A. Besonders schwerwiegende Beanstandungen (8)

| Nr. | Delikt | Beanstandung |
| --- | --- | --- |
| B1 | § 243 StGB | Nr. 5 gibt den Wortlaut falsch wieder: „durch ein verschlossenes Behältnis … besonders gesichert" statt „befindet sich in einer allgemein zugänglichen Sammlung oder ist öffentlich ausgestellt". |
| B2 | § 243 StGB | Nr. 6 (Hilflosigkeit, Unglücksfall, gemeine Gefahr) und Nr. 7 (Handfeuerwaffen, Kriegswaffen, Sprengstoff) fehlen vollständig. |
| B3 | § 243 StGB | § 243 Abs. 2 StGB (Ausschluss des besonders schweren Falles bei geringwertiger Sache, nur Nr. 1–6) fehlt. Die Geringwertigkeit wird als Merkmal „nicht geringwertig" geführt und wirkt dadurch wie ein Pflichtmerkmal aller Regelbeispiele. |
| B4 | § 250 StGB | Nr. 2 („im Fall des Bandenraubs") wird ohne den vorausgesetzten Bandenraub geprüft; Abs. 1 und Abs. 2 werden nicht getrennt, obwohl sie unterschiedliche Strafrahmen haben. |
| B5 | § 266 StGB | Die beiden Begehungsformen sind vermischt: „Befugnis **oder** Vermögensbetreuungspflicht" ist ein Pflichtmerkmal, danach werden Missbrauch **und** Pflichtverletzung gemeinsam verlangt. Beide Varianten werden dadurch unbrauchbar. |
| B6 | § 20 StGB | Biologische und psychologische Voraussetzung werden nur bei „beide Ja" als Schuldunfähigkeit gewertet; eine unbekannte Voraussetzung führt zu „schuldfähig" statt zu „offen". |
| B7 | § 243/§ 244/§ 250/§ 248a | Ein nicht erfülltes Regelbeispiel/Qualifikationsmerkmal wird als „Kein Tatbestand – keine Strafbarkeit" ausgegeben, obwohl der Grundtatbestand erfüllt und strafbar ist. |
| B8 | § 226 StGB | § 226 Abs. 2 StGB (absichtliches oder wissentliches Verursachen der schweren Folge, Mindeststrafe drei Jahre) fehlt. |

## B. Weitere Beanstandungen (20)

| Nr. | Delikt | Beanstandung |
| --- | --- | --- |
| W1 | § 248a StGB | Falsche Einordnung als „Privilegierung"; § 248a ist eine Strafverfolgungsregelung (Antragsdelikt) ohne Änderung des Strafrahmens. |
| W2 | § 248a StGB | Die Geringwertigkeit wird als Tatbestandsmerkmal des § 248a geführt; bei Verneinung erscheint die Tat als „kein Tatbestand", statt als Diebstahl. |
| W3 | § 226 StGB | Nr. 1 unvollständig: „Sehvermögen auf einem Auge oder beiden Augen" fehlt. |
| W4 | § 226 StGB | Vorsatz und Fahrlässigkeit bezüglich der schweren Folge sind unscharf: Der Vorsatz muss die Körperverletzung erfassen, die Folge genügt nach § 18 StGB fahrlässig. |
| W5 | § 252 StGB | Die Beutesicherung wird doppelt geprüft (objektives Merkmal „Handeln zur Beutesicherung" und subjektive Absicht). |
| W6 | § 252 StGB | Formulierung „beim Betreten auf frischer Tat" statt „bei der Tat auf frischer Tat betroffen". |
| W7 | § 240 StGB | Die Verwerflichkeit nach § 240 Abs. 2 StGB steht als Tatbestandsmerkmal; sie betrifft die Rechtswidrigkeit. |
| W8 | § 240 StGB | Das zusätzliche Merkmal „Absicht, den Nötigungserfolg herbeizuführen" ist kein gesetzliches Erfordernis (der Vorsatz genügt). |
| W9 | § 253 StGB | Die Verwerflichkeit nach § 253 Abs. 2 StGB steht als Tatbestandsmerkmal statt auf der Rechtswidrigkeitsebene. |
| W10 | § 164 StGB | „Wider besseres Wissen" ist als objektives Merkmal geführt; es ist ein subjektives Merkmal (sichere Kenntnis der Unwahrheit). |
| W11 | § 257 StGB | § 257 Abs. 3 StGB (Straflosigkeit des an der Vortat Beteiligten) fehlt. |
| W12 | § 132a StGB | Die Varianten des Abs. 1 Nr. 1–4 und die Gleichstellung verwechselbar ähnlicher Bezeichnungen nach Abs. 2 sind zu einer Sammelfrage zusammengezogen. |
| W13 | § 32 StGB | Die Nothilfe (Abs. 2) wird nicht erwähnt. |
| W14 | § 123 StGB | Doppelte Widerrechtlichkeitsprüfung: Einverständnis/Befugnis im Tatbestand **und** erneut im Rechtfertigungsangebot. |
| W15 | § 303 StGB | Doppelte Rechtswidrigkeitsprüfung: Einwilligung im Tatbestand **und** auf der Rechtfertigungsebene. |
| W16 | § 246 StGB | „Keine Wegnahme" wird als Pflichtmerkmal geführt; die Subsidiarität ist eine Konkurrenzfrage, kein Tatbestandsmerkmal. |
| W17 | Einwilligung | Die Sittenwidrigkeitsgrenze des § 228 StGB ist nur als Hinweistext vorhanden, nicht als Prüfmerkmal. |
| W18 | Einwilligung | Die Einwilligung wird für alle Delikte angeboten, auch für § 242, § 246, § 249 und § 123, bei denen das Einverständnis bereits den Tatbestand ausschließt. |
| W19 | § 323c StGB | Amtlicher Titel unvollständig („Unterlassene Hilfeleistung" statt „Unterlassene Hilfeleistung; Behinderung von hilfeleistenden Personen"). |
| W20 | § 267/§ 281 StGB | Der Gebrauch einer Urkunde bzw. eines Ausweispapiers wird ohne Bezug zum Gegenstand geprüft; ein Widerspruch (Gebrauch ohne Urkunde) bleibt unentdeckt. |

## C. Zusätzlich festgestellte technische Mängel (nicht Teil der 28)

- T20: Bei gemischten Antworten innerhalb einer ODER-Gruppe (eine Alternative
  „Nein", eine „Ja") wurde das verneinte Merkmal als Fehler hervorgehoben,
  obwohl die Gruppe erfüllt ist.
- T21: `evaluateLevel` hat Gruppen nur auf der objektiven Ebene ausgewertet;
  subjektive Gruppen wären stillschweigend ignoriert worden.

## D. Nicht beanstandet

- Der Grundaufbau (Tatbestand → Rechtswidrigkeit → Schuld), die Trennung von
  Anspruch/Befugnis/Rechtfertigung/Entschuldigung und die Notwehrprüfung sind
  tragfähig.
- Die übrigen 20 Delikte sind in Merkmalen und Normbezug nicht zu beanstanden.
