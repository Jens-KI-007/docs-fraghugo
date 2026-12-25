---
title: Maßnahmen (Controls)
description: Maßnahmen nach den 93 Punkten aus Anhang A der ISO 27001, mit Frist, Verantwortung, Reifegrad und Prüfung der Wirkung.
---

![Maßnahmen mit Status](/screenshots/isms-nis2/massnahmen.png)

Im **Maßnahmen-Register** steht, was Sie tun, um Ihre Risiken zu senken: wer es macht, bis wann und ob es gewirkt hat.

## Maßnahme anlegen

Klicken Sie auf **Neue Maßnahme**. Sie geben an:

- **Titel** (Pflicht) und **Beschreibung**
- **ISO-27001-Control**: einer der 93 Punkte aus Anhang A der ISO 27001:2022
- **Reifegrad** von 1 (initial) bis 5 (optimiert), ab ISMS Professional
- **Verantwortliche Abteilung** und **Frist**
- **Status**: offen, in Bearbeitung, erledigt oder verschoben

Die Liste ist nach den vier Themenfeldern der Norm sortiert: organisatorisch, personell, physisch und technisch. Oben
sehen Sie, wie viele Maßnahmen es gibt, wie viele erledigt und wie viele überfällig sind.

## Herkunft, Ursache und Wirksamkeit

Klappen Sie diesen Bereich auf, wenn die Maßnahme eine Abweichung behebt. Die Norm verlangt dafür in Abschnitt 10.2,
dass Sie die Ursache klären und die Wirkung prüfen.

- **Herkunft**: Risiko, internes Audit, Vorfall, Managementbewertung oder Sicherheits-Check
- **Ursache**: warum die Abweichung entstanden ist
- **Wirkung geprüft**: noch nicht geprüft, wirksam oder nicht wirksam, dazu das Datum

Maßnahmen aus einem Audit zählen im [Fahrplan zur ISO 27001](/isms-nis2/fahrplan-iso-27001/) erst, wenn Ursache und
Wirksamkeit eingetragen sind.

## Woher Maßnahmen kommen

Sie legen Maßnahmen selbst an oder übernehmen sie aus dem [Sicherheits-Check](/lieferkette/sicherheits-check/). Welche für
die ISO 27001 noch fehlen, zeigen Schritt 8 und 12 im Fahrplan.

:::note[Wer setzt die Maßnahmen technisch um?]
Hugo plant und dokumentiert Ihre Maßnahmen. Die **technische Umsetzung**, etwa Backups, Multi-Faktor-Authentifizierung
oder Zugriffskontrolle, übernimmt Ihre IT. Betriebe ohne eigenes IT-Team lagern das an einen Managed-IT-Dienstleister wie
[kjello](https://www.kjello.de/funktionen/sicherheit-compliance) aus.
:::

## Nachweise

Maßnahmenpläne, Prüfberichte und Protokolle legen Sie am Ende der Seite als Dokument ab. Schriftliche Regeln gehören zu
den [Richtlinien](/isms-nis2/richtlinien/).

## Tipps

- **Beginnen Sie bei den hohen Risiken.** Die Maßnahme dazu hat Vorrang vor allem, was nur ordentlich aussieht.
- **Setzen Sie Fristen, die Sie halten.** Überfällige Maßnahmen fallen im Audit auf.
