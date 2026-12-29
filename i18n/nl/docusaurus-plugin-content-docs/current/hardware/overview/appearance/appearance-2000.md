---
title: "SF/PF2000-serie"
description: "SolidFlex en PowerFlex 2000 lay-out, poorten, knoppen en LED's inclusief Eco modellen"
---

Van toepassing op SolidFlex 2000, PowerFlex 2000, SolidFlex 2000 Eco en PowerFlex 2000 Eco. De afbeelding toont het standaardmodel.

<div className="appearance-port-layout">

<img src={require("../img/appearance.png").default} width="480"/>

| Nr. | Functie                                      |
| ---- | ----------------------------------------- |
| 1    | Bedrijfsstatus LED                               |
| 2    | Aan/uit-knop                                 |
| 3    | Draadloze module                                  |
| 4    | MC4 PV-input 1                          |
| 5    | MC4 PV-input 2                          |
| 6    | MC4 PV-input 3                          |
| 7    | MC4 PV-input 4                          |
| 8    | Netaansluiting                                  |
| 9    | Noodstroomaansluiting                                  |
| 10   | Schroefgat voor aardgeleider (minimale doorsnede 4 mm²) |
| 11   | Bevestigingsgat voor de beugel                                |

</div>

:::info
SolidFlex 2000 Eco en PowerFlex 2000 Eco hebben geen DC-zonne-ingangen 4–7. Controleer de aanduidingen op het apparaat voor de overige poorten.
:::

**schakels en knoppen**

| Onderdeel | Opmerking |
| --- | --- |
| Aan-uitknop | Drukknop met veer. Houd 2 seconden ingedrukt om in of uit te schakelen. |
| Bluetooth en Wi-Fi resetten | Houd met de unit 10 seconden de voedingsknop aan. |
| Knopindicator | Groen geeft een normale werking aan. Rood geeft een fout aan in het batterijbeheersysteem (BMS). |

<span id="panel-controls-and-indicators" />

### LED-patronen (inclusief Eco)

De dimbare LED-strip maakt gebruik van individueel gestuurde LED's om de staat van lading (SOC) en statusanimaties weer te geven.

| Status | LED-kleur | LED-patroon | Gedrag tonen |
| --- | --- | --- | --- |
| Starten | Blauw | <img src={require("../img/led-starting.png").default} alt="Blauw LEDs licht van het centrum naar buiten" width="160" /> | Lichten van het centrum naar buiten een keer (2,5 seconden). |
| Stand-by | Blauw | — | Lichten van onderen naar boven volgens de staat van lading. |
| Opladen | Groen | <img src={require("../img/led-charging.png").default} alt="Groene LED's licht naar boven vanaf het huidige laadniveau" width="160" /> | Lichten naar boven vanaf het huidige laadniveau. |
| Ontladen | Blauw | <img src={require("../img/led-discharging.png").default} alt="Blauwe LED's gaan naar beneden vanaf het huidige laadniveau" width="160" /> | De leds doven vanaf het huidige laadniveau naar beneden. |
| Afsluiten | Blauw | <img src={require("../img/led-shutdown.png").default} alt="Blauwe LED's komen vanuit beide uiteinden samen" width="160" /> | Verplaatst van beide uiteinden naar het centrum één keer (2,5 seconden). |
| Verbinding met de cloud verbroken | Geel | <img src={require("../img/led-iot-failure.png").default} alt="Gele strook wanneer losgekoppeld van de wolk" width="47" /> | In stand-by toont de strip de lading van onder naar boven. Tijdens het laden of lossen blijft het bijbehorende patroon. |
| Reset geslaagd | Blauw | <img src={require("../img/led-reset.png").default} alt="Blauw LED's flits na succesvolle reset" width="47" /> | Flitsen 3 keer met een interval van 500 ms. |
| Fout | Rood | <img src={require("../img/led-fault.png").default} alt="Rood strookje geeft een fout aan" width="47" /> | Een lading van onderen, foutmeldingen hebben de hoogste prioriteit. |

:::info[Opmerking]

Een volledige cyclus duurt 5 seconden, met een minimale duur van 2 seconden.

:::
