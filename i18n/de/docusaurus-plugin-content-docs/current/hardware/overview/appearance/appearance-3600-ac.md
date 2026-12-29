---
title: "SF3600-Serie"
description: "SolidFlex 3600 AC Layout, Ports, Tasten und LEDs"
---

### SolidFlex 3600 AC

<div className="appearance-port-layout">

<img src={require("../img/appearance-3600-ac.png").default} alt="SolidFlex 3600 AC Layout und Portnummern" width="520" />

| Nr. | Funktion |
| --- | --- |
| 1 | Status-LED |
| 2 | Ein-/Aus-Taste |
| 3 | LAN-Port |
| 4 | RS485-Anschluss |
| 5 | Netzanschluss |
| 6 | PV-IN AC (AC-Kopplungseingang) |
| 7 | Backup-Port |
| 8 | Bohrung für die Schutzerdung |

</div>

**Schalter und Knöpfe**

| Position | Anmerkung: |
| --- | --- |
| Ein-/Aus-Taste | Taster mit Federrückstellung. Zum Ein- oder Ausschalten 2 Sekunden lang gedrückt halten. Die Anzeige erlischt nach dem vollständigen Abschalten. |
| Sonstige Startmethoden | Das Gerät kann über den AC-Anschluss aktiviert werden. |

<span id="panel-controls-and-indicators" />

### SolidFlex 3600 AC LEDs

Der LED-Streifen zeigt Lade-, Entlade- und Ladezustand (SOC).

| Status | LED-Farbe | LED-Muster | Anzeigeverhalten |
| --- | --- | --- | --- |
| Entladen | Blau | <img src={require("../img/led-3600-ac-discharge.png").default} alt="Blaue LEDs verblassen während der Entladung nach unten" width="80" /> | Die LEDs erlöschen vom aktuellen Ladezustand aus nach unten ab. |
| Laden | Grün | <img src={require("../img/led-3600-ac-charge.png").default} alt="Grüne LEDs leuchten beim Laden nach oben" width="80" /> | Leuchtet von der aktuellen Ladestufe auf 100% nach oben. |
| Startvorgang | Blau | <img src={require("../img/led-3600-ac-start.png").default} alt="Blaue Lichter breiten sich beim Start aus dem Zentrum aus" width="80" /> | Lichter von der Mitte nach außen. |
| Abschaltung | Blau | <img src={require("../img/led-3600-ac-shutdown.png").default} alt="Blaue Lichter bewegen sich beim Abschalten nach innen" width="80" /> | Lichter von beiden Enden in Richtung Zentrum. |
| Standby | Blau | <img src={require("../img/led-3600-ac-standby.png").default} alt="Blau zeigt den Ladezustand im Standby an" width="60" /> | Zeigt die aktuelle Ladung an. |
| Tiefenstandby | Blau (gedimmt) | <img src={require("../img/led-3600-ac-deep-standby.png").default} alt="Blaue LEDs dimmen im tiefen Standby" width="60" /> | Das Gerät geht in den Tiefschlaf, der Streifen verdunkelt sich und der Stromverbrauch sinkt. |
| Niedrige Batterie | Blau | <img src={require("../img/led-3600-ac-low-battery.png").default} alt="Blaues Licht an der Unterseite zeigt niedrige Ladung" width="60" /> | Die Batterie ist fast leer, lade so schnell wie möglich auf. |
| Fehler | rot | <img src={require("../img/led-3600-ac-fault.png").default} alt="Roter Streifen während eines Fehlers" width="60" /> | Überprüfen Sie die INDEVOLT-App auf Fehlerdetails. |

#### Statusindikatoren

| Indikator | Icon | Stetig | Ausgeschaltet | blinkend |
| --- | --- | --- | --- | --- |
| Wi-Fi/LAN | <img src={require("../img/led-3600-wifi.png").default} alt="Wi-Fi/LAN-Icon" width="56" /> | Wi-Fi oder LAN verbunden | Wi-Fi oder LAN getrennt | OTA Update in Arbeit |
| Betrieb mit Netzanschluss | <img src={require("../img/led-3600-grid.png").default} alt="Netzsymbol" width="56" /> | Netzanschluss | Netz getrennt | Netzfehler |
| Backup/PV-IN AC | <img src={require("../img/led-3600-backup.png").default} alt="Backup/PV-IN AC Icon" width="56" /> | Normalbetrieb | Abgeschlossen oder deaktiviert | Fehler bei der Ausgabe oder Eingabe |
| Messgerät/CT | <img src={require("../img/led-3600-meter.png").default} alt="Meter/CT-Symbol" width="56" /> | Messgerät oder CT angeschlossen | Messgerät oder CT abgeschaltet | — |
