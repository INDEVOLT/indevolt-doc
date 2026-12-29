---
title: "SF/PF2000-Serie"
description: "SolidFlex und PowerFlex 2000 Layout, Ports, Tasten und LEDs einschließlich Eco-Modelle"
---

Gilt für SolidFlex 2000, PowerFlex 2000, SolidFlex 2000 Eco und PowerFlex 2000 Eco. Die Abbildung zeigt das Standardmodell.

<div className="appearance-port-layout">

<img src={require("../img/appearance.png").default} width="480"/>

| Nr. | Funktion                                      |
| ---- | ----------------------------------------- |
| 1    | Betriebsstatus-LED                               |
| 2    | ON/OFF-Taste                                 |
| 3    | Drahtloses Modul                                  |
| 4    | MC4-PV-Eingang 1                          |
| 5    | MC4-PV-Eingang 2                          |
| 6    | MC4 PV-Eingang 3                          |
| 7    | MC4 PV-Eingang 4                          |
| 8    | Netzanschluss                                  |
| 9    | Backup-Port                                  |
| 10   | Schrauböffnung für Schutzleiter (mindestens 4 mm²) |
| 11   | Befestigungsloch für den Bügel                                |

</div>

:::info
SolidFlex 2000 Eco und PowerFlex 2000 Öko fehlen DC-Solareingänge 4-7. Überprüfen Sie die Markierungen auf Ihrem Gerät für die anderen Anschlüsse.
:::

**Schalter und Knöpfe**

| Position | Anmerkung: |
| --- | --- |
| Ein-/Aus-Taste | Federrückschlagtaste: 2 Sekunden lang halten, um das Gerät ein- oder auszuschalten. |
| Bluetooth und Wi-Fi zurücksetzen | Wenn das Gerät eingeschaltet ist, halten Sie den Netzschalter 10 Sekunden lang. |
| Tastenanzeige | Grün zeigt den normalen Betrieb an, Rot zeigt einen Fehler des Batteriemanagementsystems (BMS). |

<span id="panel-controls-and-indicators" />

### LED-Muster (einschließlich Eco)

Der dimmbare LED-Streifen verwendet individuell gesteuerte LEDs, um Ladezustands- (SOC) und Statusanimationen anzuzeigen.

| Status | LED-Farbe | LED-Muster | Anzeigeverhalten |
| --- | --- | --- | --- |
| Startvorgang | Blau | <img src={require("../img/led-starting.png").default} alt="Blaue LEDs Licht von der Mitte nach außen" width="160" /> | Lichter von der Mitte nach außen einmal (2,5 Sekunden). |
| Standby | Blau | — | Licht von unten nach oben entsprechend dem Ladezustand. |
| Laden | Grün | <img src={require("../img/led-charging.png").default} alt="Grüne LEDs leuchten vom aktuellen Ladepegel nach oben" width="160" /> | Leuchtet vom aktuellen Ladepegel nach oben. |
| Entladen | Blau | <img src={require("../img/led-discharging.png").default} alt="Blaue LEDs gehen nach unten aus dem aktuellen Ladestand" width="160" /> | Die LEDs erlöschen vom aktuellen Ladezustand aus nach unten. |
| Abschaltung | Blau | <img src={require("../img/led-shutdown.png").default} alt="Blaue LEDs konvergieren von beiden Enden" width="160" /> | Bewegt sich von beiden Enden einmal (2,5 Sekunden) in die Mitte. |
| Cloud getrennt | Gelb | <img src={require("../img/led-iot-failure.png").default} alt="Gelber Streifen, wenn er von der Cloud getrennt ist" width="47" /> | Im Bereitschaftszustand zeigt der Streifen von unten nach oben Ladung, während er beim Laden oder Entladen weiterhin das entsprechende Muster zeigt. |
| Zurücksetzen erfolgreich | Blau | <img src={require("../img/led-reset.png").default} alt="Blaue LEDs blinken nach erfolgreichem Reset" width="47" /> | Blinkt 3 mal im Abstand von 500 ms. |
| Fehler | rot | <img src={require("../img/led-fault.png").default} alt="Roter Streifen, der auf einen Fehler hinweist" width="47" /> | Zeigt Ladung von unten nach oben. Fehleranzeigen haben höchste Priorität. |

:::info[Anmerkung:]

Das Laden und Entladen von Animationen wird wiederholt. Ein voller Zyklus dauert 5 Sekunden, mit einer Mindestdauer von 2 Sekunden.

:::
