---
title: Asset-Register
description: Alle Werte, die Sie schützen müssen, in acht Kategorien, mit Vorschlägen aus Ihrem Verarbeitungsverzeichnis.
---

![Asset-Register Liste](/screenshots/isms-nis2/asset-register.png)

Bevor Sie etwas schützen können, müssen Sie wissen, was Sie haben. Schutzbedarf, Risiken und die
Anwendbarkeitserklärung bauen auf diesem Register auf.

## Die acht Kategorien

| Kategorie | Beispiele |
|---|---|
| **System** | Server, Laptops, Netzwerkgeräte |
| **Software** | Warenwirtschaft, Zeiterfassung, Betriebssysteme |
| **Personenbez. Daten** | Kundenstamm, Personalakten |
| **Prozess** | Bestellung, Auslieferung, Rechnungsstellung |
| **Standort** | Büro, Lager, Serverraum |
| **Dokument** | Verträge, Konstruktionszeichnungen |
| **Cloud** | Microsoft 365, Cloud-Speicher |
| **Externer Dienstleister** | IT-Systemhaus, Lohnbüro |

## Asset anlegen

Öffnen Sie das Asset-Register und legen Sie ein Asset an. Sie geben an:

- **Name** und **Kategorie** (Pflicht)
- **Beschreibung** und **verantwortliche Abteilung**
- den **Schutzbedarf** für Vertraulichkeit, Integrität und Verfügbarkeit mit einer kurzen **Begründung**, siehe
  [Schutzbedarf](/isms-nis2/schutzbedarf/)
- ab ISMS Professional unter **Verarbeitungen, die dieses Asset nutzen** die passenden Einträge aus Ihrem
  [Verarbeitungsverzeichnis](/datenschutz/vvt/). Aus dieser Zuordnung leitet Hugo den Vorschlag zum Schutzbedarf ab.

## Vorschläge aus dem Verarbeitungsverzeichnis

Ab ISMS Professional: Mit **Aus VVT vorschlagen lassen** liest Hugo die Empfänger aus Ihrem Verarbeitungsverzeichnis und schlägt sie als
Assets vor. Übernehmen Sie einen Vorschlag, ist das Asset gleich den Verarbeitungen zugeordnet, in denen es vorkommt.

Geräte, Netzwerke und Cloud-Konten liest Hugo nicht automatisch ein. Eine vorhandene Inventarliste können Sie am Ende
der Seite als Dokument ablegen.

:::note[Assets nicht nur erfassen, sondern betreiben]
Das Register hält Ihre Hardware, Software und Dienste fest. Das laufende **Betreiben** dieser Geräte (Updates,
Austausch, Lizenzpflege) übernimmt bei Unternehmen ohne eigene IT ein Managed-IT-Dienstleister wie
[kjello](https://www.kjello.de/funktionen/geraete-management).
:::

## Wie viele Assets möglich sind

ISMS Starter enthält 50 Assets. Unter den Kennzahlen steht, wie viele davon belegt sind. Sind alle belegt, können Sie die
vorhandenen weiter bearbeiten, aber kein neues anlegen. Ab ISMS Professional gibt es keine Grenze.

## Liste ausgeben

Unter [Berichte](/isms-nis2/isms-reports/) laden Sie das Inventar als CSV-Datei herunter.

## Tipps

- **Nicht alles aufnehmen.** Der Bürostuhl gehört nicht hinein. Maßstab ist, ob ein Ausfall oder ein Datenabfluss Folgen hätte.
- **Fragen Sie die Abteilungen.** IT, Personal und Buchhaltung kennen Systeme, die in keiner Liste stehen.
- **Fassen Sie zusammen.** „Alle Bürorechner“ als ein Asset genügt meist.
