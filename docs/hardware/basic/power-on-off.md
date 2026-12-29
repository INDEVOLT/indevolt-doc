---
title: "Powering on and off"
description: "How to start and shut down each INDEVOLT model"
---

# Powering on and off

Check your model and locate the switch or button in the illustrations.

## Starting the unit

### BK1600 series

BK1600 and BK1600 Ultra use **rocker switch 1** and **rotary switch 2**. Set switch 1 to ON, then turn switch 2 to select grid or portable operation.

<img src={require("../overview/img/switch-only-bk1600.png").default} alt="BK1600 panel. 1 rocker switch, 2 rotary switch" className="power-switch-single" />

### SF1200, SF/PF2000, SF/PF3000 and SF3600 series {#sf1000-sfpf2000-sfpf3000-and-sf3600-series}

Use the appropriate method below.

| Startup method | Conditions | Note |
| --- | --- | --- |
| Solar wake-up | Compatible models with panels directly connected to the DC PV input <a href="#pv-wakeup-note" title="See note">ⓘ</a> | The unit starts automatically when PV voltage exceeds the preset threshold. |
| Grid wake-up | Grid input connected | The unit starts automatically when connected to the grid. |
| Manual startup | ON/OFF button | With the unit off, hold the button for 2 seconds and release to start on battery power. |

<span id="pv-wakeup-note" style={{scrollMarginTop: "1rem"}} />

:::note

- **Eco and AC models have no direct DC solar input and do not support solar wake-up.**
- Use manual startup if neither solar nor grid power is connected.

:::

With the unit off, hold the indicated ON/OFF button for 2 seconds, then release.

<div className="power-switch-diagrams">
  <figure id="power-button-1200">
    <img src={require("../overview/img/switch-only-1200.png").default} alt="SF1200 ON/OFF button 1" />
    <figcaption>SF1200 · 1</figcaption>
  </figure>
  <figure id="power-button-2000">
    <img src={require("../overview/img/switch-only-2000.png").default} alt="SF/PF2000 ON/OFF button 2" />
    <figcaption>SF/PF2000 (including Eco) · 2</figcaption>
  </figure>
  <figure id="power-button-3000">
    <img src={require("../overview/img/switch-only-3000.png").default} alt="SF/PF3000 ON/OFF button 2" />
    <figcaption>SF/PF3000 · 2</figcaption>
  </figure>
  <figure id="power-button-3600-ac">
    <img src={require("../overview/img/switch-only-3600-ac.png").default} alt="SolidFlex 3600 AC power button 2" />
    <figcaption>SF3600 · 2</figcaption>
  </figure>
</div>

## Shutting down

### When to shut down

Shutdown is recommended in the following situations.

- Maintenance, cleaning or wiring
- Extended periods of inactivity
- Safe disconnection of external power sources

### Shutdown by model

#### BK1600 series

1. Turn **rotary switch 2** from **ON-GRID** (grid) or **PORTABLE** (portable) to the center **OFF** (off) position.
2. Check that the power light is off. To force shutdown or prevent restart via the rotary switch, set **rocker switch 1** to **OFF**.

#### SF1200, SF/PF2000, SF/PF3000 and SF3600 series {#sf1000-sfpf2000-sfpf3000-and-sf3600-series-1}

1. Disconnect the applicable inputs listed below.

   | Main unit model | Inputs to disconnect before shutdown (if connected) |
   | --- | --- |
   | SolidFlex 1200 | Grid, direct PV, AC-coupled inverter |
   | SolidFlex 2000 | Grid, direct PV, AC-coupled inverter |
   | PowerFlex 2000 | Grid, direct PV, AC-coupled inverter |
   | SolidFlex 2000 Eco | Grid, AC-coupled inverter |
   | PowerFlex 2000 Eco | Grid, AC-coupled inverter |
   | SolidFlex 3000 Hybrid | Grid, direct PV, AC-coupled inverter |
   | PowerFlex 3000 Hybrid | Grid, direct PV, AC-coupled inverter |
   | SolidFlex 3000 Hybrid Pro | Grid, direct PV, AC-coupled inverter |
   | SolidFlex 3000 AC | Grid, AC-coupled inverter |
   | PowerFlex 3000 AC | Grid, AC-coupled inverter |
   | SolidFlex 3000 AC Pro | Grid, AC-coupled inverter |
   | SolidFlex 3600 AC | Grid, AC-coupled inverter |

2. After disconnecting all inputs, wait **at least 20 seconds** for the device to detect the loss of external power.
3. Press and hold the corresponding **ON/OFF** button for **3 seconds**, then release it. Wait **3–5 seconds** for the shutdown light sequence to finish and all status LEDs to go out.

## Checking device status

Check the status using the [indicator guide](../overview/appearance-interface.md) for your model.

:::info

- Do not press the power button repeatedly during startup or shutdown.
- Before maintenance, cleaning or wiring, confirm the unit has stopped and isolate all grid, solar and AC-coupled sources. A qualified electrician must isolate fixed wiring and verify the absence of voltage. Never connect or disconnect PV connectors under load.
- After shutting down BK1600 or BK1600 Ultra and isolating external power, wait at least **10 minutes** before touching the inverter.
- For extended storage, shut down and isolate all external inputs to prevent grid or solar power from restarting the unit.

:::
