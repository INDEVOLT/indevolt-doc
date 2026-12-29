---
title: "SF3600-serie"
description: "SolidFlex 3600 AC lay-out, poorten, knoppen en leds"
---

### SolidFlex 3600 AC

<div className="appearance-port-layout">

<img src={require("../img/appearance-3600-ac.png").default} alt="SolidFlex 3600 AC lay-out en poortnummers" width="520" />

| Nr. | Functie |
| --- | --- |
| 1 | Statusled |
| 2 | Aan-uitknop |
| 3 | LAN-poort |
| 4 | RS485-poort |
| 5 | Netaansluiting |
| 6 | PV-IN AC (ingang voor AC-koppeling) |
| 7 | Noodstroomaansluiting |
| 8 | Aardingspunt |

</div>

**schakels en knoppen**

| Onderdeel | Opmerking |
| --- | --- |
| Aan-uitknop | Terugverende drukknop. Houd deze 2 seconden ingedrukt om het apparaat in of uit te schakelen. De indicator gaat uit na volledige uitschakeling. |
| Andere opstartmethoden | Activering via AC wordt ondersteund. |

<span id="panel-controls-and-indicators" />

### SolidFlex 3600 AC LED's

De LED strip toont het laden, lossen en de staat van lading (SOC).

| Status | LED-kleur | LED-patroon | Gedrag tonen |
| --- | --- | --- | --- |
| Ontladen | Blauw | <img src={require("../img/led-3600-ac-discharge.png").default} alt="Blauwe LED's vervagen naar beneden tijdens het lossen" width="80" /> | Vervaagt naar beneden van het huidige laadniveau. |
| Opladen | Groen | <img src={require("../img/led-3600-ac-charge.png").default} alt="Groene LED's licht omhoog tijdens het laden" width="80" /> | Lichten omhoog van het huidige laadniveau tot 100%. |
| Starten | Blauw | <img src={require("../img/led-3600-ac-start.png").default} alt="Blauw licht verspreid vanuit het centrum bij opstarten" width="80" /> | Lichten van het midden naar buiten. |
| Afsluiten | Blauw | <img src={require("../img/led-3600-ac-shutdown.png").default} alt="Blauwlicht gaat naar binnen bij afsluiten" width="80" /> | Lichten van beide uiteinden naar het centrum. |
| Stand-by | Blauw | <img src={require("../img/led-3600-ac-standby.png").default} alt="Blauw geeft het laadniveau in stand-by aan" width="60" /> | Toont de huidige lading. |
| Diepe stand-by | Blauw (gedimd) | <img src={require("../img/led-3600-ac-deep-standby.png").default} alt="Blauwe LED's dimmen in diepe stand-by" width="60" /> | Het apparaat komt diep in slaap, de strip dims en het energieverbruik daalt. |
| Lage batterij | Blauw | <img src={require("../img/led-3600-ac-low-battery.png").default} alt="Blauw licht aan de onderkant duidt op lage lading" width="60" /> | Batterij bijna leeg. Opladen zo snel mogelijk. |
| Fout | Rood | <img src={require("../img/led-3600-ac-fault.png").default} alt="Rode strip tijdens een storing" width="60" /> | Controleer de INDEVOLT-app voor foutgegevens. |

#### Status-indicatoren

| Indicator | Pictogram | Rustig | Uit | Flitsen |
| --- | --- | --- | --- | --- |
| Wi-Fi/LAN | <img src={require("../img/led-3600-wifi.png").default} alt="Wi-Fi/LAN-pictogram" width="56" /> | Wi-Fi of LAN aangesloten | Wi-Fi of LAN afgesloten | OTA-update in uitvoering |
| Netbedrijf | <img src={require("../img/led-3600-grid.png").default} alt="Netpictogram" width="56" /> | Verbonden met het net | Niet verbonden met het net | Netstoring |
| Back-up/PV-IN AC | <img src={require("../img/led-3600-backup.png").default} alt="Pictogram voor back-up/PV-IN wisselstroom" width="56" /> | Normale werking | Verbinding verbroken of uitgeschakeld | Uitvoer- of invoerfout |
| Meter/CT | <img src={require("../img/led-3600-meter.png").default} alt="Meter/CT-pictogram" width="56" /> | Meter of CT verbonden | Meter of CT afgesloten | — |
