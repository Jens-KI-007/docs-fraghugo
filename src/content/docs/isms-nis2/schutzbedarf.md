---
title: Schutzbedarf (CIA-Klassifizierung)
description: Je Asset Vertraulichkeit, Integrität und Verfügbarkeit in drei Stufen einschätzen, mit Vorschlag aus dem Verarbeitungsverzeichnis.
---

![Schutzbedarf-Matrix](/screenshots/isms-nis2/schutzbedarf.png)

Nicht jedes Asset ist gleich kritisch. Beim Schutzbedarf legen Sie fest, **wie stark** ein Asset geschützt werden muss,
getrennt nach drei Schutzzielen.

## Die drei Schutzziele

| Schutzziel | Frage |
|---|---|
| **Vertraulichkeit** (C) | Was passiert, wenn Unbefugte es sehen? |
| **Integrität** (I) | Was passiert, wenn Daten falsch oder manipuliert sind? |
| **Verfügbarkeit** (A) | Was passiert, wenn es ausfällt, und wie lange geht es ohne? |

## Die drei Stufen

Hugo verwendet die drei Schutzbedarfskategorien aus dem BSI-Standard 200-2:

- **Normal:** Die Schäden sind begrenzt und überschaubar.
- **Hoch:** Die Schäden können beträchtlich sein.
- **Sehr hoch:** Die Schäden können ein existenzbedrohendes Ausmaß erreichen.

Wo bei Ihnen „beträchtlich“ beginnt, legen Sie selbst fest. Schreiben Sie die Grenze einmal auf, etwa als Betrag und als
Ausfalldauer, damit alle nach demselben Maßstab einstufen.

## So stufen Sie ein

Sie setzen die drei Werte im [Asset-Register](/isms-nis2/asset-register/), wenn Sie ein Asset anlegen oder bearbeiten.
Schreiben Sie unter **Begründung der Einstufung** in einem Satz dazu, warum. Erst mit Begründung zählt der Schutzbedarf
im [Fahrplan](/isms-nis2/fahrplan-iso-27001/) als bestimmt. Die Seite **Schutzbedarfs-Analyse** zeigt alle Assets mit ihren Stufen und der Begründung.

## Vorschlag aus dem Verarbeitungsverzeichnis

Den Vorschlag gibt es ab ISMS Professional. Ist ein Asset mindestens einer Verarbeitung zugeordnet, vergleicht Hugo die Einstufung mit diesen drei Regeln:

- Die Verarbeitung enthält **besondere Kategorien nach Art. 9 DSGVO**, etwa Gesundheitsdaten: Vertraulichkeit mindestens hoch.
- Daten gehen in ein **Drittland**: Vertraulichkeit mindestens hoch.
- Das Asset ist ein **externer Dienstleister**: Verfügbarkeit mindestens hoch.

Nutzen mehrere Verarbeitungen dasselbe Asset, zählt der höchste Wert (Maximum-Prinzip). Mit **Vorschlag übernehmen**
speichern Sie Stufe und Begründung. Steht in der Zeile „Keine VVT-Verknüpfung“, ordnen Sie dem Asset im Register zuerst
eine Verarbeitung zu.

## Wie es weitergeht

Mit dem Schutzbedarf wissen Sie, welche Assets Sie im [Risiko-Register](/isms-nis2/risiko-register/) zuerst betrachten.
Risiken und Maßnahmen legen Sie dort selbst an, Hugo erzeugt sie nicht aus der Einstufung.

## Tipps

- **Stufen Sie nicht alles hoch ein.** Sonst sagt die Liste nicht mehr, wo Sie anfangen sollen.
- **Sprechen Sie „sehr hoch“ mit der Geschäftsführung ab.** Diese Assets brauchen Budget.
