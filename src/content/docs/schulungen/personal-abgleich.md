---
title: Personal-Abgleich
description: "Mitarbeitende automatisch aus Personio, Microsoft 365 oder Google Workspace übernehmen: was der Abgleich tut und was nicht, welche Quelle was kann, wer ihn nutzen kann und wo Sie ihn finden."
sidebar:
  order: 7
---

Der **Personal-Abgleich** holt Ihre Mitarbeitenden aus dem System, in dem Sie sie ohnehin pflegen. Neue erscheinen
von selbst in Hugo, Ausgeschiedene werden stillgelegt. Die Liste gilt für Hugo Learn und Hugo Safe zugleich, Sie
pflegen sie also an einer Stelle.

Sie finden die Seite im Menü unter **Team & Schulung › Personal-Abgleich** (`app.fraghugo.de/team/abgleich`), über die
Suche oder in den Mitarbeiterlisten von Hugo Learn und Hugo Safe über **Hinzufügen → Aus Personio oder Microsoft 365
abgleichen**. Der Menüpunkt erscheint, sobald Ihr Tarif mindestens eine Quelle enthält. Wer nur Hugo Safe gebucht hat,
kommt über die Mitarbeiterliste hinein. Je Quelle gibt es eine Karte.

<img src="/screenshots/schulungen/personal-abgleich-1-seite.webp" alt="Seite „Personal-Abgleich“ mit dem Satz „Mitarbeitende kommen automatisch aus Ihrem Personalsystem. Neue erscheinen von selbst, Ausgeschiedene werden stillgelegt.“ und der Karte „Personio“ im Zustand „Verbunden“ mit letztem Abgleich, Zahlen, Knöpfen und dem Abschnitt „Schulungsnachweise in Personio ablegen“" width="1184" height="900" loading="lazy" />

## Voraussetzungen

- Die Rolle Hauptadministrator oder das Recht, Schulungen zu verwalten. Mitarbeitende ohne dieses Recht sehen die Seite
  nicht.
- Ein Tarif, der die jeweilige Quelle enthält (Tabelle unten).

## Welche Quelle was kann

| | Personio | Microsoft 365 | Google Workspace |
|---|---|---|---|
| Mitarbeitende herein (Name, E-Mail, Abteilung) | ja | ja | ja |
| Eintritts- und Austrittsdatum | ja | nein | nein |
| Änderungen kommen sofort an | ja, mit Webhook-Recht; sonst nachts | nachts | nachts |
| Ausgeschiedene stilllegen | ja (Status oder Austrittsdatum) | ja (deaktiviertes Konto) | ja (gesperrtes oder archiviertes Konto) |
| Nachweise zurück ins System (PDF in der Personalakte) | ja, auf Wunsch | nein | nein |
| Auswahl und Vorschau vor dem ersten Abgleich | ja | ja | ja |
| Bedingung beim Anbieter | Personio-Tarif „Core Pro“ | Zustimmung eines Administrators in Microsoft 365 | Delegierung durch einen Super-Administrator in der Google-Admin-Konsole |
| In Hugo enthalten in | jedem bezahlten Tarif von Hugo Learn (Standard, Premium) und Hugo Safe (Basis, Komplett), auch als Teil eines Datenschutz-Tarifs oder einer Suite | Hugo Learn Premium, Datenschutz-Suite Pro und Premium, Compliance-Suite Pro und Enterprise | wie Personio |

Wie Sie die Quellen verbinden:

- [Personio verbinden](/schulungen/personio/) — Zugangsdaten anlegen, Vorschau, Einstellungen, Nachweise ablegen.
- [Microsoft 365 verbinden](/schulungen/m365-integration/) — Zustimmung im Microsoft-Dialog, Berechtigungen.
- [Google Workspace verbinden](/schulungen/google-workspace/) — Delegierung in der Admin-Konsole, Domain, Vorschau.

## Wen Hugo übernimmt: Auswahl vor dem Abgleich

In jedem Verzeichnis stehen auch Konten, die keine Menschen sind: Sammelpostfächer wie „info@“ oder „ausbildung@“,
Scanner, Besprechungsräume, Testkonten. Deshalb übernimmt Hugo nach dem Verbinden **niemanden ungefragt**. Zuerst
erscheint eine Liste aller Konten mit einem Häkchen je Person:

- **Häkchen herausnehmen** heißt: Hugo übernimmt dieses Konto nicht. Das gilt dauerhaft — auch der nächtliche Abgleich
  holt es nicht zurück, selbst wenn sich die E-Mail-Adresse ändert.
- **Auffällige Konten** (ohne Vor- und Nachnamen, typische Sammeladressen wie „info@“ oder „scan@“, bei Microsoft 365
  Konten ohne Lizenz) sind markiert und schon abgewählt. Das ist nur ein Vorschlag — prüfen Sie ihn.
- **Suche und Filter** („Neu“, „Schon in Hugo“, „Auffällig“, „Nicht übernehmen“) helfen bei großen Verzeichnissen;
  „Alle abwählen“ und „Diese übernehmen“ wirken auf die gerade gezeigten Zeilen.
- Reichen die Plätze Ihres Tarifs nicht, sagt die Liste, wie viele Personen fehlen würden.
- **„Auswahl übernehmen und abgleichen“** speichert die Auswahl und startet den ersten Abgleich. Bis dahin gleicht
  Hugo diese Verbindung auch nachts nicht ab.

Später öffnen Sie die Liste über **Auswahl und Vorschau** auf der Karte der Quelle. Nehmen Sie dort das Häkchen bei
einer Person heraus, die schon in Hugo ist, wird sie nach einer Rückfrage **stillgelegt** (nicht gelöscht, Nachweise
bleiben). Setzen Sie es wieder, holt Hugo sie zurück, sofern ein Platz frei ist.

## Was der Abgleich tut

- **Neue Mitarbeitende** legt Hugo ohne Konto und ohne Mail an. Eine Einladung bekommen sie erst, wenn Sie ihnen eine
  Schulung oder Unterweisung zuweisen. Bei Personio und Google Workspace können Sie das automatische Einladen einschalten.
- **Ausgeschiedene** werden stillgelegt, nie gelöscht. Ihre Nachweise bleiben in Hugo.
- **Geänderte Namen, Abteilungen und E-Mail-Adressen** ziehen nach.
- **Plätze:** Hugo legt nur so viele Personen an, wie Ihr Tarif freie Plätze hat, und nennt die übrigen auf der Seite.
- In den Mitarbeiterlisten steht hinter der Abteilung, woher eine Person kommt, zum Beispiel „· aus Personio“.

## Was der Abgleich nicht tut

- Er löscht niemanden und schreibt nichts in Microsoft 365 oder Google Workspace. In Personio legt er nur PDF-Dokumente ab, wenn Sie das
  einschalten.
- Er fasst von Hand angelegte Personen nicht an und legt nie Konten von Hauptadministratoren still.
- Er liest keine Gehälter, Abwesenheiten, Geburtsdaten, Mails oder Kalender.
- Er verschickt keine Mails, solange Sie das automatische Einladen nicht einschalten.

## Andere Personalsysteme

Für andere Personalsysteme gibt es keine direkte Anbindung. Legen Sie Mitarbeitende dort per CSV-Import in der
[Mitarbeiterliste](/schulungen/mitarbeiter/) an. Partner mit eigener Software nutzen die Partner-Schnittstelle.

## Häufige Fehler

| Was Sie sehen | Ursache | Lösung |
|---|---|---|
| Menüpunkt „Personal-Abgleich“ fehlt | Ihr Tarif enthält keine Quelle (zum Beispiel Hugo Learn kostenlos oder Datenschutz Lite), Sie haben nur Hugo Safe gebucht, oder Sie sind als Mitarbeiterin oder Mitarbeiter angemeldet. | Mit Hugo Safe über **Hinzufügen** in der Mitarbeiterliste; sonst Tarif prüfen oder einen Hauptadministrator fragen. |
| „Keine Berechtigung“ | Ihre Rolle darf Schulungen nicht verwalten. | Einen Hauptadministrator bitten, das Recht zu geben. |
| Personen erscheinen nicht | In der Auswahl abgewählt, keine freien Plätze, fehlende E-Mail-Adresse oder ausgeschlossene Abteilung. | Unter **Auswahl und Vorschau** den Filter „Nicht übernehmen“ prüfen; die übrigen Gründe stehen auf der Karte bzw. in der Vorschau. |
| Nach dem Verbinden ist noch niemand übernommen | Die Auswahl ist noch offen. | Auf der Karte **Auswahl treffen** wählen und „Auswahl übernehmen und abgleichen“ klicken. |
| Eine Person steht doppelt | Sie wurde von Hand mit anderer E-Mail-Adresse angelegt. | Die von Hand angelegte Person stilllegen; der Abgleich fasst sie nicht an. |
