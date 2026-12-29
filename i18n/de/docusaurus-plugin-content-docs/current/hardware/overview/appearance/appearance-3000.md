---
title: "SF/PF3000-Serie"
description: "SolidFlex und PowerFlex 3000 Layout, Ports, Tasten und LEDs (Hybrid, AC und Pro)"
---

Gilt für SolidFlex 3000 Hybrid, PowerFlex 3000 Hybrid, SolidFlex 3000 Hybrid Pro, SolidFlex 3000 AC, PowerFlex 3000 AC und SolidFlex 3000 AC Pro.

<div className="appearance-port-layout">

<img src={require("../img/appearance-3000.png").default} alt="SF/PF3000 Layout und Portnummern" width="520" />

| Nr. | Funktion |
| --- | --- |
| 1 | Status-LED |
| 2 | Ein-/Aus-Taste |
| 3 | Drahtloses Modul |
| 4 | PV-Ladeanschluss |
| 5 | PV-Ladeanschluss |
| 6 | PV-Ladeanschluss |
| 7 | PV-Ladeanschluss |
| 8 | Netzanschluss |
| 9 | Backup-Port |
| 10 | Bohrung für die Schutzerdung |
| 11 | Befestigungsloch für den Bügel |
| 12 | LAN-Port |
| 13 | RS485-Anschluss |

</div>

:::info
Abgebildet ist das Hybridmodell. AC und AC Pro haben keine PV-Eingänge 4–7. Beachten Sie die Beschriftung am Gerät.
:::

**Schalter und Knöpfe**

| Position | Anmerkung: |
| --- | --- |
| Ein-/Aus-Taste | Taster mit Federrückstellung. Zum Ein- oder Ausschalten 2 Sekunden gedrückt halten. Der LED-Streifen zeigt die entsprechende Animation. |
| Tastenanzeige | Grün zeigt den normalen Betrieb an, Rot zeigt einen Fehler des Batteriemanagementsystems (BMS). |

<span id="panel-controls-and-indicators" />

### LED-Muster

Gilt für SolidFlex 3000 Hybrid, SolidFlex 3000 AC, PowerFlex 3000 Hybrid, PowerFlex 3000 AC, SolidFlex 3000 Hybrid Pro und SolidFlex 3000 AC Pro. Die Abbildung zeigt SolidFlex 3000 Hybrid.

| Status | LED-Farbe | LED-Muster | Anzeigeverhalten |
| --- | --- | --- | --- |
| Startvorgang | Blau | <img src={require("../img/led-3000-start.png").default} alt="Blaue LEDs Licht von der Mitte nach außen" width="160" /> | Lichter von der Mitte nach außen einmal (2,5 Sekunden). |
| Laden | Grün | <img src={require("../img/led-3000-charge.png").default} alt="Grüne LEDs bewegen sich vom aktuellen Ladepegel nach oben" width="160" /> | Leuchtet vom aktuellen Ladepegel nach oben. |
| Entladen | Blau | <img src={require("../img/led-3000-discharge.png").default} alt="Blaue LEDs bewegen sich vom aktuellen Ladepegel nach unten" width="160" /> | Die LEDs erlöschen vom aktuellen Ladezustand aus nach unten. |
| Abschaltung | Blau | <img src={require("../img/led-3000-shutdown.png").default} alt="Blaue LEDs konvergieren von beiden Enden" width="160" /> | Bewegt sich von beiden Enden einmal (2,5 Sekunden) in die Mitte. |
| Fehler | rot | <img src={require("../img/led-3000-fault.png").default} alt="Rote LEDs weisen auf einen Fehler hin" width="40" /> | Zeigt Ladezustand (SOC) von unten nach oben. Fehleranzeigen haben höchste Priorität. |

:::info[Anmerkung:]

Das Laden und Entladen von Animationen wird wiederholt. Ein voller Zyklus dauert 5 Sekunden, mit einer Mindestdauer von 2 Sekunden.

:::
