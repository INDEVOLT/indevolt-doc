---
title: "SF3600 series"
description: "SolidFlex 3600 AC layout, ports, buttons and LEDs"
---

### SolidFlex 3600 AC

<div className="appearance-port-layout">

<img src={require("../img/appearance-3600-ac.png").default} alt="SolidFlex 3600 AC layout and port numbers" width="520" />

| No. | Function |
| --- | --- |
| 1 | Status LED |
| 2 | Power button |
| 3 | LAN port |
| 4 | RS485 port |
| 5 | Grid port |
| 6 | PV-IN AC (AC coupling input) |
| 7 | Backup port |
| 8 | Protective grounding hole |

</div>

**Switches and buttons**

| Item | Note |
| --- | --- |
| Power button | Spring-return button. Hold for 2 seconds to turn on or off. The indicator goes out after complete shutdown. |
| Other startup methods | Wake-up via AC supported. |

<span id="panel-controls-and-indicators" />

### SolidFlex 3600 AC LEDs

The LED strip shows charging, discharging and state of charge (SOC).

| Status | LED color | LED pattern | Display behavior |
| --- | --- | --- | --- |
| Discharging | Blue | <img src={require("../img/led-3600-ac-discharge.png").default} alt="Blue LEDs fade downwards during discharge" width="80" /> | Fades downwards from the current charge level. |
| Charging | Green | <img src={require("../img/led-3600-ac-charge.png").default} alt="Green LEDs light upwards during charging" width="80" /> | Lights upwards from the current charge level to 100%. |
| Starting | Blue | <img src={require("../img/led-3600-ac-start.png").default} alt="Blue lights spread from the center at startup" width="80" /> | Lights from the center outwards. |
| Shutting down | Blue | <img src={require("../img/led-3600-ac-shutdown.png").default} alt="Blue lights move inwards at shutdown" width="80" /> | Lights from both ends towards the center. |
| Standby | Blue | <img src={require("../img/led-3600-ac-standby.png").default} alt="Blue indicates the charge level in standby" width="60" /> | Shows current charge. |
| Deep standby | Blue (dimmed) | <img src={require("../img/led-3600-ac-deep-standby.png").default} alt="Blue LEDs dim in deep standby" width="60" /> | The device enters deep sleep, the strip dims and power consumption drops. |
| Low battery | Blue | <img src={require("../img/led-3600-ac-low-battery.png").default} alt="Blue light at the bottom indicates low charge" width="60" /> | Battery nearly empty. Recharge as soon as possible. |
| Fault | Red | <img src={require("../img/led-3600-ac-fault.png").default} alt="Red strip during a fault" width="60" /> | Check the INDEVOLT app for fault details. |

#### Status indicators

| Indicator | Icon | Steady | Off | Flashing |
| --- | --- | --- | --- | --- |
| Wi-Fi/LAN | <img src={require("../img/led-3600-wifi.png").default} alt="Wi-Fi/LAN icon" width="56" /> | Wi-Fi or LAN connected | Wi-Fi or LAN disconnected | OTA update in progress |
| Grid-connected operation | <img src={require("../img/led-3600-grid.png").default} alt="Grid icon" width="56" /> | Grid connected | Grid disconnected | Grid fault |
| Backup/PV-IN AC | <img src={require("../img/led-3600-backup.png").default} alt="Backup/PV-IN AC icon" width="56" /> | Normal operation | Disconnected or disabled | Output or input fault |
| Meter/CT | <img src={require("../img/led-3600-meter.png").default} alt="Meter/CT icon" width="56" /> | Meter or CT connected | Meter or CT disconnected | — |
