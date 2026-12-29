---
title: "Load monitoring devices"
description: "Configure load monitoring so INDEVOLT can adjust output to real-time demand."
---

# Load monitoring devices

Smart plugs, smart meters or meter readers provide real-time consumption data so the storage system can adjust charging and discharging as demand changes.

## Why monitor loads?

Without monitoring, the system has no real-time load data and runs at a set power or on a schedule.

- It cannot adjust power automatically as household demand changes.  
- Charging and discharging follow fixed power settings or a schedule.   

Possible effects

- **Excessive discharge** → Energy flows back to the grid. 
- **Insufficient discharge** → The household still draws grid power while battery capacity goes unused.

:::tip
Real-time load feedback allows the system to adjust charge and discharge power.
:::

## Which devices can monitor loads? {#supported-http-devices}

Choose a device according to the loads you want to monitor.

### Smart plugs

| Brand | Type | Model |
| --- | --- | --- |
| Shelly | Socket | Shelly Plug<br />Shelly Plug S Gen3 |
| SOLARMAN | Socket | SP-2W-EU |
| INDEVOLT | Socket | SP16 |

For precise control of **a single circuit or selected appliances** only.

**Functions**

- Measure consumption at the socket in real time  
- Match discharge power to the connected load  
- Supply only the appliances on that socket without affecting other circuits  

### Smart meters {#smart-meter}

| Brand | Type | Model |
| --- | --- | --- |
| Shelly | Single-phase meter | Shelly Pro EM |
| SOLARMAN | Single-phase meter | MR1-D5-WR<br />MR1-D5-W |
| Shelly | Three-phase meter | Shelly 3EM<br />Shelly Pro 3 EM (400)<br />Shelly Pro 3EM 3CT 63 |
| SOLARMAN | Three-phase meter | MR3-D5-WR<br />MR3-D5-W<br />MR3-D4-WRE<br />MR3-D4-WE |
| INDEVOLT | Single-phase meter | SMD1 |
| INDEVOLT | Three-phase meter | SMD3 |

For users who want to manage **energy use throughout the home**.

**Functions**

- Measure total household demand in real time  
- Identify grid imports and exports  
- Automatically adjust power from meter readings to achieve **zero export** or maximize self-consumption


### Meter readers

| Brand | Type | Model |
| --- | --- | --- |
| Ecotracker | Infrared meter reader | EcoTracker IR |
| Stromleser | Infrared meter reader | stormleser.one |
| SOLARMAN | Infrared meter reader | NIR-12-EU<br />NIR-32-EU |
| Homewizard | P1 meter reader | HWE-P1 |
| SOLARMAN | P1 meter reader | P1-2W<br />P1-2W-C |

An option for meters without a direct network connection.

**How it works**

- The storage system has no direct connection to the meter.  
- A reader retrieves meter data.  
- The system adjusts power based on these readings.  

## Setting up load monitoring {#link-devices}

:::info Preparation
Before linking devices, check the following conditions.

- The storage unit and the device to link (smart plug, meter or reader) **belong to the same home**
- All linked devices **are switched on and online**

👉 To add a device first, see [Add a device](../../app/add-device.md)
:::

1. In the INDEVOLT app, open **Devices** and tap the storage unit to open **Device details**
2. At the bottom, tap **+ Add subdevice**
3. Select the device from the list of available devices.
4. Tap **Link** and wait for setup to finish.

<img src={require("../energy-mode/img/select_device.png").default} width="240"/>
<img src={require("../energy-mode/img/device_info.png").default} width="240"/>
<img src={require("./img/link_device.png").default} width="240"/>


The linked device appears at the bottom of the details page. Tap its card to see real-time power, operating status and historical data.
<img src={require("./img/device_linked.png").default} width="240"/>
