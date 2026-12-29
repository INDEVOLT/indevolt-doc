---
title: "SF/PF3000-serie"
description: "SolidFlex en PowerFlex 3000 lay-out, poorten, knoppen en leds (Hybrid, AC en Pro)"
---

Van toepassing op SolidFlex 3000 Hybrid, PowerFlex 3000 Hybrid, SolidFlex 3000 Hybrid Pro, SolidFlex 3000 AC, PowerFlex 3000 AC en SolidFlex 3000 AC Pro.

<div className="appearance-port-layout">

<img src={require("../img/appearance-3000.png").default} alt="SF/PF3000-lay-out en poortnummers" width="520" />

| Nr. | Functie |
| --- | --- |
| 1 | Statusled |
| 2 | Aan-uitknop |
| 3 | Draadloze module |
| 4 | Oplaadpoort voor PV |
| 5 | Oplaadpoort voor PV |
| 6 | Oplaadpoort voor PV |
| 7 | Oplaadpoort voor PV |
| 8 | Netaansluiting |
| 9 | Noodstroomaansluiting |
| 10 | Aardingspunt |
| 11 | Bevestigingsgat voor de beugel |
| 12 | LAN-poort |
| 13 | RS485-poort |

</div>

:::info
De afbeelding toont het Hybrid-model. AC en AC Pro hebben geen DC-zonne-ingangen 4–7. Controleer de markeringen op het apparaat.
:::

**schakels en knoppen**

| Onderdeel | Opmerking |
| --- | --- |
| Aan-uitknop | Terugverende drukknop. Houd deze 2 seconden ingedrukt om het apparaat in of uit te schakelen. De LED strip toont de bijbehorende animatie. |
| Knopindicator | Groen geeft een normale werking aan. Rood geeft een fout aan in het batterijbeheersysteem (BMS). |

<span id="panel-controls-and-indicators" />

### LED-patroon

Van toepassing op SolidFlex 3000 Hybrid, SolidFlex 3000 AC, PowerFlex 3000 Hybrid, PowerFlex 3000 AC, SolidFlex 3000 Hybrid Pro en SolidFlex 3000 AC Pro. De afbeelding toont SolidFlex 3000 Hybrid.

| Status | LED-kleur | LED-patroon | Gedrag tonen |
| --- | --- | --- | --- |
| Starten | Blauw | <img src={require("../img/led-3000-start.png").default} alt="Blauw LEDs licht van het centrum naar buiten" width="160" /> | Lichten van het centrum naar buiten een keer (2,5 seconden). |
| Opladen | Groen | <img src={require("../img/led-3000-charge.png").default} alt="Groene LED's stijgen vanaf het huidige laadniveau" width="160" /> | Lichten naar boven vanaf het huidige laadniveau. |
| Ontladen | Blauw | <img src={require("../img/led-3000-discharge.png").default} alt="Blauwe LED's bewegen naar beneden van het huidige laadniveau" width="160" /> | De leds doven vanaf het huidige laadniveau naar beneden. |
| Afsluiten | Blauw | <img src={require("../img/led-3000-shutdown.png").default} alt="Blauwe LED's komen vanuit beide uiteinden samen" width="160" /> | Verplaatst van beide uiteinden naar het centrum één keer (2,5 seconden). |
| Fout | Rood | <img src={require("../img/led-3000-fault.png").default} alt="Rode LED's geven een fout aan" width="40" /> | Toont de staat van lading (SOC) vanaf de onderkant. Fault-indicaties hebben de hoogste prioriteit. |

:::info[Opmerking]

Een volledige cyclus duurt 5 seconden, met een minimale duur van 2 seconden.

:::
