---
title: Dokumenten-Vorlagen
description: Über 35 fertige Master-Templates für Einwilligungen, Vereinbarungen, Nachweise, Schulungs-Belege.
---

![Vorlagen-Galerie](/screenshots/datenschutz/dokumente.png)

Sie brauchen eine Mitarbeiter-Einwilligung für Foto-Veröffentlichung? Eine Verschwiegenheitsverpflichtung? Eine DSB-Bestellungsurkunde? Hier finden Sie fertige Vorlagen.

## Was drin ist (Auswahl)

**Mitarbeiter-Bereich:**
- Verschwiegenheitsverpflichtung
- Datenschutz-Belehrung (Anhang zum Arbeitsvertrag)
- Schulungs-Nachweis
- Einwilligung Foto/Video für Marketing
- Einwilligung Daten an Konzernschwestern
- Telefon-/E-Mail-Privat-Nutzung

**Geschäftsbeziehungen:**
- AVV-Vertrag (Master, falls Anbieter keinen eigenen hat)
- Datenschutz-Vereinbarung Joint Controllership (Art. 26)
- Geheimhaltungsvereinbarung (NDA) — Datenschutz-Variante
- Lieferanten-Verpflichtung TOMs

**Behörden:**
- DSB-Bestellungsurkunde
- DSB-Abberufung
- 72-h-Meldung Datenpanne (Vorbefüllt mit Ihren Daten)
- Antwort an Aufsichtsbehörde

**Betroffenenrechte:**
- Auskunfts-Antwort-Brief (Art. 15)
- Löschungs-Bestätigung (Art. 17)
- Berichtigung-Nachweis (Art. 16)
- Datenkopie-Übergabeprotokoll

## Wie nutzen

1. Vorlage suchen (Filter oder Suche).
2. „Anpassen“ — Hugo macht ein neues Dokument aus der Vorlage, befüllt mit Ihren Firmendaten.
3. Im Editor anpassen.
4. PDF/Word herunterladen, drucken, unterschreiben.

## Elektronisch unterschreiben lassen

Unter **Meine Dokumente** schicken Sie ein erstelltes Dokument mit **E-Sign anfordern** zur Unterschrift:

1. E-Mail-Adresse und Namen der Person eintragen, **Link senden**.
2. Die Person öffnet den Link (14 Tage gültig), liest das Dokument, bestätigt E-Mail-Adresse und Namen und klickt **Verbindlich unterzeichnen**.
3. Hugo erzeugt das PDF, bildet eine SHA-256-Prüfsumme und holt einen RFC-3161-Zeitstempel. Zeitpunkt, IP-Adresse und Browser werden protokolliert.
4. Über **Öffentlich verifizieren** lässt sich die Unterschrift später jederzeit nachprüfen.

Das ist eine Unterschrift in **Textform nach § 126b BGB**. Sie reicht für Verpflichtungserklärungen, Richtlinien-Bestätigungen und die meisten Verträge ohne Formvorschrift. Eine qualifizierte elektronische Signatur (QES) bietet Hugo nicht. Wo das Gesetz Schriftform verlangt, brauchen Sie einen QES-Dienst oder eine Unterschrift auf Papier.

## Hochgeladene Dateien bestätigen lassen

Geben Sie Mitarbeitenden eine eigene Word- oder PDF-Datei zur Bestätigung frei, hält Hugo beim Bestätigen Dateiname, Größe und
SHA-256-Prüfsumme der Datei fest. Die Angaben stehen im Nachweis-PDF und in der CSV-Liste. So können Sie später zeigen, welche
Fassung der Datei die Person bestätigt hat. Heben Sie die Datei dafür auf: Hugo speichert die Prüfsumme, keine zweite Kopie.
Bei Bestätigungen vor dem 24. Dezember 2026 fehlt die Prüfsumme.

## Eigene Vorlagen

„+ Neue Vorlage“ oben rechts — Sie können eigene Templates speichern, mit Variablen (z.B. `{{firma}}`, `{{datum}}`, `{{mitarbeitername}}`).

## Branding

Alle Vorlagen werden automatisch mit Ihrem Logo, Firmenkopfzeile und Footer befüllt (Einstellungen → Firmendaten → Logo).
