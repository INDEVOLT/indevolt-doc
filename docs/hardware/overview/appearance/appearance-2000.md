---
title: "SF/PF2000 series"
description: "SolidFlex and PowerFlex 2000 layout, ports, buttons and LEDs including Eco models"
---

Applies to SolidFlex 2000, PowerFlex 2000, SolidFlex 2000 Eco and PowerFlex 2000 Eco. The illustration shows the standard model.

<div className="appearance-port-layout">

<img src={require("../img/appearance.png").default} width="480"/>

| No. | Function                                      |
| ---- | ----------------------------------------- |
| 1    | Operating status LED                               |
| 2    | ON/OFF button                                 |
| 3    | Wireless module                                  |
| 4    | MC4 PV input 1                          |
| 5    | MC4 PV input 2                          |
| 6    | MC4 PV input 3                          |
| 7    | MC4 PV input 4                          |
| 8    | Grid port                                  |
| 9    | Backup port                                  |
| 10   | Protective conductor screw hole (minimum cross section 4 mm²) |
| 11   | Bracket mounting hole                                |

</div>

:::info
SolidFlex 2000 Eco and PowerFlex 2000 Eco lack DC solar inputs 4–7. Check the markings on your unit for the other ports.
:::

**Switches and buttons**

| Item | Note |
| --- | --- |
| Power button | Spring-return button. Hold for 2 seconds to turn the unit on or off. |
| Reset Bluetooth and Wi-Fi | With the unit on, hold the power button for 10 seconds. |
| Button indicator | Green indicates normal operation. Red indicates a battery management system (BMS) fault. |

<span id="panel-controls-and-indicators" />

### LED patterns (including Eco)

The dimmable LED strip uses individually controlled LEDs to display state of charge (SOC) and status animations.

| Status | LED color | LED pattern | Display behavior |
| --- | --- | --- | --- |
| Starting | Blue | <img src={require("../img/led-starting.png").default} alt="Blue LEDs light from the center outwards" width="160" /> | Lights from the center outwards once (2.5 seconds). |
| Standby | Blue | — | Lights from the bottom up according to the state of charge. |
| Charging | Green | <img src={require("../img/led-charging.png").default} alt="Green LEDs light upwards from the current charge level" width="160" /> | Lights upwards from the current charge level. |
| Discharging | Blue | <img src={require("../img/led-discharging.png").default} alt="Blue LEDs go out downwards from the current charge level" width="160" /> | Goes out downwards from the current charge level. |
| Shutting down | Blue | <img src={require("../img/led-shutdown.png").default} alt="Blue LEDs converge from both ends" width="160" /> | Moves from both ends to the center once (2.5 seconds). |
| Cloud disconnected | Yellow | <img src={require("../img/led-iot-failure.png").default} alt="Yellow strip when disconnected from the cloud" width="47" /> | In standby the strip shows charge from the bottom up. During charging or discharging it continues to show the corresponding pattern. |
| Reset successful | Blue | <img src={require("../img/led-reset.png").default} alt="Blue LEDs flash after successful reset" width="47" /> | Flashes 3 times at 500 ms intervals. |
| Fault | Red | <img src={require("../img/led-fault.png").default} alt="Red strip indicating a fault" width="47" /> | Shows charge from the bottom up. Fault indications have highest priority. |

:::info[Note]

Charging and discharging animations repeat. A full cycle lasts 5 seconds, with a minimum duration of 2 seconds.

:::
