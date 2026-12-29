---
title: "BK1600 series"
description: "BK1600 and BK1600 Ultra layout, ports, controls and indicators"
---

Applies to BK1600 and BK1600 Ultra.

<div className="appearance-port-layout">

<img src={require("../img/appearance-bk1600.png").default} alt="BK1600 layout and port numbers" width="520" />

| No. | Function |
| --- | --- |
| 1 | Rocker switch |
| 2 | Rotary switch |
| 3 | AC outlet |
| 4 | Two PV inputs |
| 5 | Grid port |
| 6 | LED indicators |
| 7 | Handle |

</div>

**Switches and buttons**

Set the rocker switch to ON and turn the rotary switch to ON-GRID or PORTABLE to start. Turn the rotary switch to OFF to shut down. Set the rocker switch to OFF to force shutdown.

### Panel indicators

<img src={require("../img/bk1600-manual-led.png").default} alt="BK1600 panel indicators 1–7" width="480" />

| No. | Name | Note |
| --- | --- | --- |
| 1 | Charge indicator | Each segment represents 25% charge. The ranges are 0–25%, 26–50%, 51–75% and 76–100%. During charging the corresponding segments flash in sequence. During discharge only the current segment flashes. |
| 2 | Solar indicator | Steady during solar charging, off otherwise. |
| 3 | Grid indicator | Steady in grid mode. Off when the unit is off or operating off-grid. |
| 4 | AC discharge indicator (BK1600) / AC socket indicator (BK1600 Ultra) | BK1600 lights steadily when discharging in PORTABLE mode.<br />BK1600 Ultra lights when the AC socket is available. |
| 5 | Meter indicator | Steady when connected, off if connection fails, flashing while connecting. |
| 6 | IoT indicator | Steady when connected. Off or flashing if connection fails. |
| 7 | Power indicator | Steady green for normal operation, steady red for a fault and off when the device is off. |
