---
title: Risiko-Register
description: Risiken nach Eintrittswahrscheinlichkeit und Schaden bewerten, 47 Gefährdungen des BSI übernehmen und die Behandlung festhalten.
---

![Risiko-Register mit Heat-Map](/screenshots/isms-nis2/risiko-register.png)

Hier steht, **was schiefgehen kann**, wie wahrscheinlich es ist und was Sie dagegen tun.

## Mit den Gefährdungen des BSI beginnen

Mit **47 BSI-Gefährdungen importieren** übernehmen Sie die elementaren Gefährdungen des BSI (G 0.1 bis G 0.47) als
Risiken. Hugo trägt Startwerte ein. Das sind Platzhalter: Gehen Sie jedes Risiko durch und bewerten Sie es für Ihren
Betrieb. Ein zweiter Import legt nichts doppelt an.

## Ein Risiko anlegen oder bewerten

- **Bedrohung** aus der Liste des BSI
- **Schwachstelle / Kontext**: warum es bei Ihnen passieren könnte und welche Systeme betroffen wären
- **Eintrittswahrscheinlichkeit** von 1 bis 5
- **Schaden** von 1 bis 5, getrennt für Vertraulichkeit, Integrität und Verfügbarkeit
- **Behandlung**, zum Beispiel reduzieren oder akzeptieren (ab ISMS Professional)
- **Status**: offen, in Behandlung, akzeptiert oder erledigt (ab ISMS Professional)

Der Risikowert ist die Eintrittswahrscheinlichkeit mal dem höchsten der drei Schadenswerte. Ab 9 zählt ein Risiko als hoch.

## Matrix und Filter

Die 5×5-Matrix zeigt, wie sich Ihre Risiken verteilen. Über die Kennzahlen darüber filtern Sie auf hohe Risiken,
ab ISMS Professional auch auf offene. Die Matrix gibt es unter [Berichte](/isms-nis2/isms-reports/) auch zum Herunterladen.

## Was Sie selbst festhalten

Hugo speichert je Risiko einen Wert, kein gesondertes Restrisiko. Hat eine Maßnahme gewirkt, bewerten Sie das Risiko neu
und ändern den Status. An die nächste Bewertung erinnert Hugo nicht, legen Sie dafür einen festen Termin im Jahr fest.
Ein älteres Risiko-Register aus Excel können Sie am Ende der Seite als Dokument ablegen.

## Tipps

- **Streichen Sie, was nicht passt.** Ein kurzes Register, das Sie pflegen, hilft mehr als ein vollständiges, das veraltet.
- **Bewerten Sie zu zweit.** IT und Fachabteilung schätzen Schaden oft unterschiedlich ein.
- **Löschen mit Bedacht:** Mit dem Risiko verschwinden auch die ihm zugeordneten Maßnahmen.
