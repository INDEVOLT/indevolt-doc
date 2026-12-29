---
title: "SF/PF3000 series"
description: "SolidFlex and PowerFlex 3000 layout, ports, buttons and LEDs (Hybrid, AC and Pro)"
---

Applies to SolidFlex 3000 Hybrid, PowerFlex 3000 Hybrid, SolidFlex 3000 Hybrid Pro, SolidFlex 3000 AC, PowerFlex 3000 AC and SolidFlex 3000 AC Pro.

<div className="appearance-port-layout">

<img src={require("../img/appearance-3000.png").default} alt="SF/PF3000 layout and port numbers" width="520" />

| No. | Function |
| --- | --- |
| 1 | Status LED |
| 2 | Power button |
| 3 | Wireless module |
| 4 | PV charging port |
| 5 | PV charging port |
| 6 | PV charging port |
| 7 | PV charging port |
| 8 | Grid port |
| 9 | Backup port |
| 10 | Protective grounding hole |
| 11 | Bracket mounting hole |
| 12 | LAN port |
| 13 | RS485 port |

</div>

:::info
The illustration shows a Hybrid model. AC and AC Pro models lack DC solar inputs 4–7. Check the markings on your unit for the other ports.
:::

**Switches and buttons**

| Item | Note |
| --- | --- |
| Power button | Spring-return button. Hold for 2 seconds to switch on or off. The LED strip shows the corresponding animation. |
| Button indicator | Green indicates normal operation. Red indicates a battery management system (BMS) fault. |

<span id="panel-controls-and-indicators" />

### LED pattern

Applies to SolidFlex 3000 Hybrid, SolidFlex 3000 AC, PowerFlex 3000 Hybrid, PowerFlex 3000 AC, SolidFlex 3000 Hybrid Pro and SolidFlex 3000 AC Pro. The illustration shows SolidFlex 3000 Hybrid.

| Status | LED color | LED pattern | Display behavior |
| --- | --- | --- | --- |
| Starting | Blue | <img src={require("../img/led-3000-start.png").default} alt="Blue LEDs light from the center outwards" width="160" /> | Lights from the center outwards once (2.5 seconds). |
| Charging | Green | <img src={require("../img/led-3000-charge.png").default} alt="Green LEDs move up from the current charge level" width="160" /> | Lights upwards from the current charge level. |
| Discharging | Blue | <img src={require("../img/led-3000-discharge.png").default} alt="Blue LEDs move down from the current charge level" width="160" /> | Goes out downwards from the current charge level. |
| Shutting down | Blue | <img src={require("../img/led-3000-shutdown.png").default} alt="Blue LEDs converge from both ends" width="160" /> | Moves from both ends to the center once (2.5 seconds). |
| Fault | Red | <img src={require("../img/led-3000-fault.png").default} alt="Red LEDs indicate a fault" width="40" /> | Shows state of charge (SOC) from the bottom up. Fault indications have highest priority. |

:::info[Note]

Charging and discharging animations repeat. A full cycle lasts 5 seconds, with a minimum duration of 2 seconds.

:::
