---
title: Schnittstelle (REST-API)
description: Zulieferer und Ergebnisse aus Hugo Shield in die eigene Software holen und Zulieferer von dort einladen.
---

Über die Schnittstelle holt Ihre Software Zulieferer und Ergebnisse selbst ab, zum Beispiel ein ISMS oder die Einkaufssoftware. Sie kann auch neue Zulieferer einladen. Die Schnittstelle gehört zum Tarif **Enterprise**.

## Schlüssel anlegen

1. Öffnen Sie in der Lieferkette die **Einstellungen**. Den Abschnitt **Schnittstelle (REST-API)** sehen nur Hauptadministratoren.
2. Geben Sie dem Schlüssel den Namen des Systems, das ihn benutzt, und klicken Sie auf **Schlüssel anlegen**.
3. Kopieren Sie den Schlüssel sofort. Er wird nur dieses eine Mal angezeigt, wir speichern ihn nicht im Klartext.

Sie können bis zu fünf Schlüssel haben. Nehmen Sie für jedes System einen eigenen, dann sperren Sie bei Bedarf nur diesen einen. Ein gesperrter Schlüssel gilt sofort nicht mehr.

Wer den Schlüssel hat, sieht die Ergebnisse Ihrer Zulieferer und kann in Ihrem Namen einladen. Er gehört auf einen Server und nie in den Quelltext einer Website.

## Aufruf

Die Adresse beginnt immer mit `https://supabase.cuttofame.com/functions/v1/api-v1`. Der Schlüssel steht in der Kopfzeile `X-API-Key`. In den Beispielen kommt er aus der Umgebungsvariable `HUGO_SCHLUESSEL`, so landet er in keinem Skript:

```bash
curl https://supabase.cuttofame.com/functions/v1/api-v1/suppliers \
  -H "X-API-Key: $HUGO_SCHLUESSEL"
```

| Aufruf | Ergebnis |
|---|---|
| `GET /suppliers` | Alle Zulieferer, die ihr Ergebnis freigegeben haben, mit dem letzten Ergebnis |
| `GET /suppliers/<id>` | Ein Zulieferer mit Verlauf und Veränderung zum vorigen Ergebnis |
| `GET /report` | Überblick: Anzahl, Durchschnitt, Verteilung der Stufen, Durchschnitt je Kategorie |
| `POST /invitations` | Zulieferer einladen, die E-Mail geht sofort raus |

Antworten kommen als JSON. So sieht ein Zulieferer in der Liste aus:

```json
{
  "id": "4b1c…",
  "name": "Muster Logistik GmbH",
  "industry": "Logistik",
  "size": null,
  "connected_at": "2026-12-01T09:12:00+00:00",
  "latest_assessment": {
    "score": 78,
    "grade": "B",
    "category_scores": { "lieferkette": 81.3 },
    "completed_at": "2026-12-15T10:00:00+00:00",
    "valid_until": "2027-03-15T10:00:00+00:00",
    "expired": false
  }
}
```

Hat ein Zulieferer noch kein Ergebnis, ist `latest_assessment` leer (`null`). Zieht er seine Freigabe zurück, fehlt er ab dann in allen Antworten. Einzelne Antworten auf den Fragebogen gibt die Schnittstelle nicht heraus, sie bleiben beim Zulieferer.

## Zulieferer einladen

```bash
curl -X POST https://supabase.cuttofame.com/functions/v1/api-v1/invitations \
  -H "X-API-Key: $HUGO_SCHLUESSEL" \
  -H "Content-Type: application/json" \
  -d '{"email": "it@muster-logistik.example", "company_name": "Muster Logistik GmbH"}'
```

Pflicht ist nur `email`. Freiwillig sind `company_name` (Firma), `contact_name` (Ansprechpartner), `industry` (Branche) und `note` (Hinweis, steht in der E-Mail). Der Zulieferer bekommt dieselbe E-Mail wie bei einer [Einladung aus der App](/lieferkette/zulieferer/). Steht in der Antwort `"delivered": false`, kam an diese Adresse schon früher keine E-Mail an.

## Wenn etwas nicht klappt

Jede Fehlermeldung enthält `error` (Kürzel für Ihre Software) und meistens `message` (Erklärung auf Deutsch).

| Code | Bedeutung |
|---|---|
| 400 | Die Angaben stimmen nicht, zum Beispiel eine ungültige E-Mail-Adresse |
| 401 | Schlüssel fehlt, ist falsch oder gesperrt |
| 403 | Ihr Tarif enthält die Schnittstelle nicht |
| 404 | Den Zulieferer oder den Pfad gibt es nicht |
| 409 | Für diese Adresse gibt es schon eine Einladung |
| 429 | Mehr als 100 Anfragen in einer Stunde. `Retry-After` nennt die Wartezeit in Sekunden |

Die 100 Anfragen gelten für Ihre Firma insgesamt, nicht je Schlüssel. Für einen Abgleich einmal am Tag reicht ein einziger Aufruf von `/suppliers`.
