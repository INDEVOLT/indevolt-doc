---
title: "System components and operation"
description: "Components and operating principles of INDEVOLT storage systems"
---

# System components and operation

INDEVOLT provides smart energy storage for homes and small installations. It suits households that

- Have limited space for energy storage  
- Have or plan to install solar panels and want to use daytime energy at night  
- Want to benefit from time-of-use tariffs without solar panels  
- Want better control over household consumption  

Store electricity now and use it when it is most useful.

## How does the system work?

The diagram uses a **SolidFlex 2000 with an SFA1800 expansion battery** to illustrate components, connections and energy flows. Ports and features vary by model. Check the [model compatibility table](#model-module-compatibility) and compare your model with the diagram to identify supported connections and features.

<div style={{overflowX:"auto"}}>
<svg viewBox="0 0 3840 1578" role="img" aria-label="Energy flow with direct solar input or a microinverter on a compatible AC-coupled backup port." style={{width:"100%",minWidth:"760px",display:"block",background:"white"}}>
  <image href={require("./img/solidflex-2000-energy-flow-v2.png").default} width="3840" height="1578" />
  <g fill="#343b42" fontFamily="Arial, sans-serif" textAnchor="middle">
    <rect x="705" y="205" width="810" height="90" fill="white" />
    <text x="1110" y="267" fontSize="53">Optional expansion battery</text>
    <rect x="1960" y="362" width="660" height="90" fill="white" />
    <text x="2290" y="424" fontSize="58">Charge / discharge</text>
    <rect x="985" y="535" width="500" height="90" fill="white" />
    <text x="1235" y="597" fontSize="58">DC input</text>
    <rect x="2360" y="535" width="500" height="90" fill="white" />
    <text x="2610" y="597" fontSize="58">Grid port</text>
    <rect x="110" y="935" width="780" height="90" fill="white" />
    <text x="500" y="997" fontSize="58">PV panels (optional)</text>
    <rect x="2820" y="935" width="550" height="90" fill="white" />
    <text x="3095" y="997" fontSize="58">Home circuits</text>
    <rect x="3380" y="935" width="360" height="90" fill="white" />
    <text x="3560" y="997" fontSize="58">Grid</text>
    <rect x="1820" y="1110" width="590" height="90" fill="white" />
    <text x="2115" y="1172" fontSize="58">AC coupling</text>
    <rect x="2600" y="1110" width="320" height="90" fill="white" />
    <text x="2760" y="1172" fontSize="50">Backup port</text>
    <rect x="1140" y="1418" width="810" height="90" fill="white" />
    <text x="1545" y="1480" fontSize="58">Microinverter</text>
    <rect x="2690" y="1418" width="740" height="90" fill="white" />
    <text x="3060" y="1480" fontSize="58">Backup socket</text>
    <rect x="3430" y="1418" width="410" height="90" fill="white" />
    <text x="3635" y="1480" fontSize="58">Backup load</text>
  </g>
</svg>
</div>

### model compatibility table {#model-module-compatibility}

| Model | Direct PV input | AC coupling | Expansion battery | Emergency power (EPS) |
| --- | :---: | :---: | :---: | :---: |
| BK1600 | ✅ | ❌ | ❌ | ❌ |
| BK1600 Ultra | ✅ | ✅ | ❌ | ✅ |
| SolidFlex 1200 | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 2000 | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 2000 Eco | ❌ | ✅ | ✅ | ✅ |
| PowerFlex 2000 | ✅ | ✅ | ✅ | ✅ |
| PowerFlex 2000 Eco | ❌ | ✅ | ✅ | ✅ |
| SolidFlex 3000 Hybrid | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 3000 AC | ❌ | ✅ | ✅ | ✅ |
| PowerFlex 3000 Hybrid | ✅ | ✅ | ✅ | ✅ |
| PowerFlex 3000 AC | ❌ | ✅ | ✅ | ✅ |
| SolidFlex 3000 Hybrid Pro | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 3000 AC Pro | ❌ | ✅ | ✅ | ✅ |
| SolidFlex 3600 AC | ❌ | ✅ | ✅ | ✅ |

:::info[Note]

✅ Supported, ❌ Unsupported. For wiring, operating modes and power limits see [Quick Start](../quick-start.md). For EPS output ratings see [Main unit specifications](../tech-specs/power-tech-specs.md).

:::

## System components

The system includes the following main components.

:::tip
Port configurations vary. Check your specific model.
:::

### 1. Main unit

The main unit controls how energy is used.

Main functions

- Convert DC from solar panels or batteries to AC for household appliances
- Decide whether to use power immediately, store it or discharge the battery
- Monitor operation in real time for safe and stable performance
- Apply power limits and grid control settings
- Communicate with the app over Wi-Fi to receive settings and upload data

### 2. Battery module

Battery modules store and release energy.

- Store surplus solar generation
- Supply energy at night, on cloudy days or during peak demand
- Expand capacity gradually with additional modules
- Stack modules with the main unit for compact installation

Compatible main units accept expansion batteries. BK1600 and BK1600 Ultra have built-in batteries and cannot accept expansion batteries.

### 3. Solar panels (optional)

Solar panels convert sunlight into electricity and are a key source of energy.

- Install on a sunny balcony, terrace or other suitable site
- Supply household loads first during the day and store surplus energy
- Reduce reliance on the grid and lower electricity bills

For solar connection options by model see [model compatibility table](#model-module-compatibility).

:::info
All models can be used for storage without solar panels.
:::


### 4. INDEVOLT App

The INDEVOLT app is the main interface for your storage system.

Use the app to

- Track generation, power consumption and battery charge in real time
- Set energy strategies such as self-consumption priority and charging schedules
- Manage devices and update firmware
- Monitor system operation at any time

### 5. Accessories and auxiliary components

Accessories for safe, stable operation include

- Power cables for household sockets. Power is limited by system design and local grid regulations.
- Mounting brackets and fasteners for secure installation

All accessories match the system design for compatibility and safe operation.
