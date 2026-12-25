---
title: Alle Daten herunterladen
description: So laden Sie alle Daten Ihrer Firma aus Hugo als ZIP-Datei herunter, was darin steht, in welchen Formaten und was bewusst fehlt.
---

Sie können alles, was Ihre Firma in Hugo eingetragen und hochgeladen hat, in einer ZIP-Datei herunterladen. Das hilft
für die eigene Ablage, vor einer Prüfung oder wenn Sie zu einem anderen Anbieter wechseln. Der Export ist in jedem
Tarif enthalten und kostet nichts.

![Abschnitt „Alle Daten herunterladen“ mit dem Knopf „Daten exportieren“ und der Meldung „Vollständig heruntergeladen“](/screenshots/erste-schritte/datenexport.png)

## So geht es

1. Öffnen Sie **Einstellungen → Datenexport**. In den Datenschutz-Einstellungen finden Sie denselben Knopf ganz unten
   unter **Daten & Datenschutz**.
2. Klicken Sie auf **Daten exportieren** und lassen Sie das Fenster offen, bis die Datei heruntergeladen ist. Bei vielen
   hochgeladenen Dateien dauert das einige Minuten.
3. Lesen Sie die Meldung darunter. Hugo zählt mit und sagt Ihnen, ob alles in der Datei ist oder welcher Teil fehlt.

Den Export erstellt der **Hauptadministrator** Ihrer Firma. Unter dem Knopf steht, wann und von wem zuletzt
exportiert wurde.

Nutzen Sie nur **Hugo Shield**, finden Sie den Export in den Einstellungen von Hugo Shield. Er enthält dann Ihre
Selbstauskünfte, Maßnahmen, Zertifikate, Verbindungen und Notizen.

:::caution[Die Datei gehört an einen geschützten Ort]
Sie enthält personenbezogene Daten, zum Beispiel Namen von Mitarbeitenden, Anfragen von Betroffenen und Datenpannen.
Legen Sie die Datei nicht in einen Ordner, auf den alle zugreifen, und löschen Sie sie, wenn Sie sie nicht mehr brauchen.
:::

## Was in der Datei steht

| Ordner | Inhalt |
| --- | --- |
| `01-firma-und-benutzer` | Firmendaten, Standorte, Mitarbeitende, Benutzerkonten, Rollen und Rechte |
| `02-datenschutz` | Verarbeitungsverzeichnis, Auftragsverarbeiter und Verträge, TOMs, Löschkonzept, Folgenabschätzungen, Datenschutzerklärungen, Audits, Aufgaben |
| `03-vorfaelle-und-anfragen` | Datenpannen, Sicherheitsvorfälle, Anfragen von Betroffenen |
| `04-unterlagen` | Dokumente, Unterschriften, Bestätigungen, Dateiablage |
| `05-ki` | KI-Verzeichnis, KI-Radar, Grundrechte-Folgenabschätzungen |
| `06-it-sicherheit` | ISMS mit Richtlinien und Risiken, NIS2, Sicherheitsprofil, Fragebögen |
| `07-hersteller` | Produkte, Stücklisten, Schwachstellen und Meldefälle nach dem Cyber Resilience Act |
| `08-arbeitsschutz` | Unterweisungen mit Nachweisen, Gefährdungsbeurteilungen |
| `09-schulungen` | Schulungsstand und Nachweise, eigene Schulungen, Phishing-Kampagnen mit Kennzahlen |
| `10-hugo-prueft` | Fälle und Rückfragen aus „Hugo prüft“ |
| `11-website` | Website-Prüfungen mit allen Prüfpunkten |
| `12-lieferkette` | Ihre Selbstauskunft mit Maßnahmen und Zertifikaten, Ihre Zulieferer mit Ergebnis, Notizen und eigenen Fragen |
| `13-hinweisgeber` | Meldungen von Hinweisgebern, nur auf ausdrücklichen Wunsch |
| `dateien` | Ihre hochgeladenen Dateien im Original |

Bereiche ohne Einträge fehlen in der ZIP-Datei. Jede Liste, die etwas enthält, liegt zweimal darin:

- **JSON** ist vollständig und für die Übernahme in ein anderes Programm gedacht.
- **CSV** öffnen Sie in Excel (Trennzeichen Semikolon, Zeichensatz UTF-8).

Die Datei `LIESMICH.txt` erklärt den Aufbau und nennt jede Liste mit der Zahl der Einträge. `inhalt.json` enthält
dieselben Angaben maschinenlesbar. Fertig gestaltete PDFs erzeugt der Export nicht. Die laden Sie wie gewohnt im
jeweiligen Bereich herunter.

## Meldungen von Hinweisgebern

Solche Meldungen sind vertraulich und dürfen nur bei der Meldestelle landen. Deshalb fehlen sie im Export, bis Sie das
Häkchen **„Meldungen von Hinweisgebern einschließen“** setzen. Geben Sie eine solche Datei nur an die Meldestelle weiter.

## Was nicht enthalten ist

- Kennwörter, Schlüssel und die Verbindungen zu anderen Diensten, zum Beispiel zu Microsoft 365
- Rechnungen und Abos: Sie stehen unter *Einstellungen → Abo & Rechnungen*
- wer in einer Phishing-Simulation geklickt hat. Die Kennzahlen je Kampagne sind dabei
- die einzelnen Antworten, Auswertungen und Maßnahmenpläne Ihrer Zulieferer. Deren Ergebnis ist dabei
- Arbeitsunterlagen von frag.hugo und technische Zwischenstände

Kann Ihr Konto einen Eintrag nicht lesen, etwa weil er zu einem anderen Benutzerkonto gehört, steht das unter dem Knopf
und in der `LIESMICH.txt`.

## Wechsel zu einem anderen Anbieter

Exportieren Sie am besten, solange Ihr Vertrag läuft. Nach dem Vertragsende haben Sie dafür noch 30 Tage Zeit
([AGB § 6.7](https://www.fraghugo.de/agb/)). Die gekündigten Bereiche sind dann gesperrt, anmelden können Sie sich
weiter: Startseite und **Einstellungen → Datenexport** nennen den letzten Tag. Danach dürfen wir die Daten löschen.

Einträge verweisen über das Feld `id` aufeinander: So findet der neue
Anbieter zum Beispiel heraus, welcher Dienstleister zu welcher Verarbeitung gehört. Kommt er mit dem Aufbau nicht
zurecht, schreiben Sie uns an [support@fraghugo.de](mailto:support@fraghugo.de).
