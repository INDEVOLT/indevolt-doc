---
title: Standby Power Consumption
description: Understand the device’s internal power consumption under different operating modes and its impact on actual energy usage.
---

# Standby Power Consumption

<p>To skip the introduction and estimate your device’s power consumption, <a href="#standby-calculator">go straight to the power calculator ↓</a>.</p>

During normal use, you may notice that the battery level slowly decreases even when the device is not charging or discharging. In most cases, this is normal.

**Why does the device consume power even when it seems “inactive”?**

Energy storage devices do not operate only during charging or discharging. Even when no power is delivered externally, the system must maintain basic internal operations. For example, the control system must remain ready, the Battery Management System (BMS) continuously monitors battery status, and the communication module stays online.

As long as the device is powered on, these modules consume a small amount of energy. This energy usage can be considered the device’s operational maintenance cost. Therefore, seeing a small amount of power consumption in standby mode is normal.



## Main Factors

Standby power consumption is not a single fixed value. It may vary depending on system configuration and operating conditions. The main factors include:

### 1. Grid Connection Status (Grid-tied / Off-grid)

**Grid-tied mode**

When the device is connected to the grid, some functions can rely on the grid for operation. As a result, system power consumption is usually lower.

**Off-grid mode**

When operating off-grid, the system must maintain its own power supply capability. More modules remain active, resulting in higher standby power consumption.

In simple terms:

- Grid-tied: the system can rely on the grid, resulting in lower consumption.
- Off-grid: the system must maintain its own supply capability, resulting in higher consumption.



### 2. Whether Bypass Mode Is Enabled

When bypass is enabled and the grid is available, loads can be powered directly by the grid and the main unit battery. In this case, the system mainly maintains control, monitoring, and bypass-related circuits, so the power consumption is typically lower than maintaining inverter operation in off-grid mode but higher than deep standby.

When bypass is disabled and the system is off-grid, the device automatically enters deep standby mode to reduce power consumption.

In simple terms:

- Bypass enabled: the grid directly powers the load while the system remains on standby.
- With bypass disabled, the system is more likely to need the inverter circuit on standby or in operation.



### 3. Whether Deep Standby Is Enabled

When the deep standby function is enabled, the system enters a low-power mode. If there is no charging or discharging demand, some high-power modules (such as the inverter) enter sleep mode, while only basic monitoring and communication functions remain active.

In simple terms:

- Deep standby enabled: the device enters a power-saving mode
- Deep standby disabled: the device remains ready to respond at any time, resulting in higher power consumption



### 4. Whether an AC Auxiliary Power Supply Is Available

The AC auxiliary supply is an internal power module. The following models are available in hardware versions equipped with this module.

| Series | Main unit models with an AC auxiliary supply |
| --- | --- |
| SF1200 | SolidFlex 1200 |
| SF/PF2000 | PowerFlex 2000, SolidFlex 2000, PowerFlex 2000Eco, SolidFlex 2000Eco |
| SF/PF3000 | PowerFlex 3000 AC, PowerFlex 3000 Hybrid, SolidFlex 3000 AC, SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC Pro, SolidFlex 3000 Hybrid Pro |
| SF3600 | SolidFlex 3600 AC |

:::note[Note]
Early versions of the PowerFlex 2000 and SolidFlex 2000 do not have an AC auxiliary supply.

A future version of the INDEVOLT App will automatically detect and show whether the main unit has an AC auxiliary supply module.
:::

:::info[What the AC auxiliary supply powers]

- In grid-connected deep standby, the AC auxiliary supply can provide up to **8 W** in total to the **main unit and LED strip**.
- **Deep standby** — **The AC auxiliary supply does not power expansion battery packs.** Count their consumption separately even when the main unit and LED strip together use less than 8 W.
- The AC auxiliary supply provides no power when the main unit is off-grid, active or in normal standby.

:::

See [grid-connected operation](#grid-connected) for the applicable deep standby conditions.

---

## Power consumption by operating mode {#different-operating-states}

The tables show the power used by the main unit in the SF1200, SF/PF2000, SF/PF3000 and SF3600 series.

:::note

These are typical values. Actual consumption varies with ambient temperature, communication status, the operating state of the main unit’s modules, indicator brightness and the type and number of expansion battery packs.

:::

### Grid-connected operation {#grid-connected}

:::info[How to read the tables]

- **Total main unit power** excludes the LED strip, expansion battery packs and external loads.
- **Deep standby** — When estimating at maximum capacity, the AC auxiliary supply can cover the combined demand of the main unit and LED strip up to **8 W**. The batteries cover any excess.
- A dash (—) means the AC auxiliary supply provides no power in this state.

:::

#### Bypass enabled

When the main unit is connected to the grid and bypass is enabled, the grid can power the loads. The main unit can be active, in normal standby or in deep standby. In normal standby, some internal modules remain active, so the main unit may draw as much power as it does when active.

<table><thead>
  <tr>
    <th>Series</th>
    <th>Main unit operating state</th>
    <th>Total main unit power (W)</th>
    <th>AC auxiliary supply</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td rowSpan="3">SF1200, SF/PF2000</td>
    <td>Active</td>
    <td>**18.1**</td>
    <td>—</td>
  </tr>
  <tr>
    <td>Normal standby</td>
    <td>**18.1**</td>
    <td>—</td>
  </tr>
  <tr>
    <td>Deep standby</td>
    <td>**18.1**</td>
    <td>Up to 8 W</td>
  </tr>
  <tr>
    <td rowSpan="3">SF/PF3000</td>
    <td>Active</td>
    <td>**18.1**</td>
    <td>—</td>
  </tr>
  <tr>
    <td>Normal standby</td>
    <td>**18.1**</td>
    <td>—</td>
  </tr>
  <tr>
    <td>Deep standby</td>
    <td>**6.1**</td>
    <td>Up to 8 W</td>
  </tr>
  <tr>
    <td rowSpan="3">SF3600</td>
    <td>Active</td>
    <td>**34**</td>
    <td>—</td>
  </tr>
  <tr>
    <td>Normal standby</td>
    <td>**34**</td>
    <td>—</td>
  </tr>
  <tr>
    <td>Deep standby</td>
    <td>**6**</td>
    <td>Up to 8 W</td>
  </tr>
</tbody></table>

#### Bypass disabled

These values apply once the unit **has entered deep standby**. On SF/PF3000 units, the grid directly drives the bypass relay when connected, so bypass cannot be disabled.

| Series | Main unit operating state | Total main unit power (W) | AC auxiliary supply |
| --- | --- | ---: | ---: |
| SF1200, SF/PF2000 | Deep standby | **5.1** | Up to 8 W |
| SF3600 | Deep standby | **5** | Up to 8 W |

### Off-grid operation

Off-grid, the AC auxiliary supply is inactive. With bypass enabled and the inverter ready, the main unit typically uses more power than in deep standby with bypass disabled.

#### Bypass enabled

These values apply when the main unit’s battery module is active.

| Series | Main unit operating state | Total main unit power (W) |
| --- | --- | ---: |
| SF1200, SF/PF2000, SF/PF3000 | Active | **25.1** |
| SF3600 | Active | **41** |

:::note

On PowerFlex 2000 and SolidFlex 2000 units operating off-grid with bypass enabled, consumption can drop to the bypass-disabled level when the “Standby shutdown countdown” under “Sleep settings” expires.

:::

#### Bypass disabled

Off-grid, the unit can enter deep standby when bypass is disabled. These values apply once the unit **has entered deep standby**.

| Series | Main unit operating state | Total main unit power (W) |
| --- | --- | ---: |
| SF1200, SF/PF2000, SF/PF3000 | Deep standby | **5.1** |
| SF3600 | Deep standby | **5** |

### Indicators and expansion battery packs

The indicator values apply to the **SF/PF2000, SF/PF3000 and SF3600 series**. The SF1200 series (SolidFlex 1200) has no LED strip. Count 0 W for the strip.

| LED strip brightness | Power (W) |
| --- | ---: |
| Full brightness | 3 |
| Half brightness | 1.5 |
| Off | 0 |

| Expansion battery series (per pack) | Active (W) | Standby (W) |
| --- | ---: | ---: |
| SFA/PFA, SFA/PFA_G2 | 12 | 2 |
| SFA/PFA_G3, SFA/PFA_G3_PV | 22 | 2.3 |

[Expansion battery models by generation](../overview/product-models.md#battery-pack-generations)

### How to estimate system power consumption

import StandbyCalculator from "@site/src/components/StandbyCalculator";

<p className="calc-jump"><a href="#standby-calculator">Go directly to the power calculator ↓</a></p>

#### 1. Calculate total system power

**Total system power = main unit power + LED strip power + expansion battery pack power**

- **Main unit** — Look up the power for your model and operating state.
- **LED strip** — Use the power for the current brightness.
- **Expansion battery packs** — Account for the model, quantity and operating state of the packs.

:::note[Note]

In grid-connected normal standby with bypass enabled, the battery packs take turns powering the storage system. Count the power used by the DC module only once, regardless of the number of expansion battery packs.

:::

#### 2. Calculate power drawn from the batteries

**Power drawn from the batteries = total system power − actual AC auxiliary output**

In grid-connected deep standby, the AC auxiliary supply, if fitted, can draw power from the grid to supply up to 8 W in total to the main unit and LED strip. Use 0 W for the AC auxiliary output in all other cases.

#### 3. Example

A grid-connected SF/PF3000 unit with an AC auxiliary supply is in deep standby with bypass enabled. One G2 expansion battery pack is in standby.

This example assumes the AC auxiliary supply covers as much of the demand as possible. The main unit and LED strip together use 6.1 W with the strip off and 6.1 W + 1.5 W = 7.6 W at half brightness. Both values are below 8 W, so only the **2 W** used by the G2 expansion pack in standby comes from the batteries.

| Component | LED strip off | LED strip at half brightness |
| --- | ---: | ---: |
| Total main unit power | 6.1 W | 6.1 W |
| LED strip power consumption | 0 W | 1.5 W |
| G2 expansion battery (1 pack in standby) | 2 W | 2 W |
| **Total system standby power** | **8.1 W** | **9.6 W** |
| AC auxiliary power (maximum contribution assumed) | 6.1 W | 7.6 W |
| **Standby power drawn from the batteries** | 8.1 − 6.1 = **2 W** | 9.6 − 7.6 = **2 W** |

**8 W is the maximum output of the AC auxiliary supply.** Subtract only its actual contribution when estimating battery demand. Use 0 W off-grid or if no auxiliary supply is fitted.

#### 4. Power calculator

Select your equipment configuration and operating state below to estimate total system power and battery draw.

<StandbyCalculator />

### Power off

The typical current when switched off is **100 μA** for the main unit and **100 μA** for each expansion pack.
