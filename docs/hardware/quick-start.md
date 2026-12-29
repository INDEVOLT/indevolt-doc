---
title: "Quick Start"
description: "Installation and first use of INDEVOLT energy storage systems"
---

# Quick Start

Follow the installation and startup instructions for the model on the nameplate.

- [BK1600 series](#quick-start-bk1600)
- [SF1200 series](#quick-start-1200)
- [SF/PF2000 and SF/PF3000 series](#quick-start-2000-3000)
- [SF3600 series](#quick-start-3600)

:::warning[Caution]
Before you start, read [Safety information](./safety.md).
:::

## BK1600 series {#quick-start-bk1600}

Both BK1600 and BK1600 Ultra have a built-in battery.

### Package contents {#packing-list-bk1600}

BK1600 and BK1600 Ultra include the main unit, user manual, AC power cable, MC4 to PV cable and MC4 removal tool. The illustration shows BK1600.

<div style={{ position: 'relative', width: '480px', maxWidth: '100%', containerType: 'inline-size' }}>
  <img src={require("./img/packing-bk1600.png").default} alt="BK1600 and accessories" style={{ display: 'block', width: '100%', margin: 0 }} />
  <figure style={{ position: 'absolute', inset: '0 4% 0 56%', margin: 0, textAlign: 'center' }}>
    <img src={require("./img/cigarette-lighter-to-pv-cable.png").default} alt="" style={{ position: 'absolute', top: '83%', left: '50%', transform: 'translate(-50%, -50%)', width: '82%', margin: 0 }} />
    <figcaption style={{ position: 'absolute', top: '92.5%', width: '100%', color: 'var(--ifm-color-emphasis-700)', fontSize: '2.65cqw', lineHeight: 1.2 }}>
      Cigarette lighter to PV cable*1 (BK1600 only)
    </figcaption>
  </figure>
</div>

### Installation

#### Dimensions {#dimensions-bk1600}

BK1600 and BK1600 Ultra measure 300 × 215 × 250 mm (width × depth × height).

<img src={require("./overview/img/appearance-bk1600.png").default} alt="BK1600 dimensions, 300 × 215 × 250 mm" width="520" />

#### Installation steps {#installation-bk1600}

1. Choose a sheltered, ventilated indoor or outdoor location. Avoid direct sunlight, rain and snow accumulation.
2. Place the unit upright on a hard, level surface. Check stability before wiring.

<img src={require("./img/install-bk1600-placement.png").default} alt="BK1600 placement with shelter outdoors" width="580" style={{ maxWidth: '100%', height: 'auto' }} />

### Cable connections

These grid connection steps apply to BK1600 and BK1600 Ultra. The illustrations show BK1600.

#### Step 1. Connect to household power

Locate the **Grid in/out port**. See the [port diagram](#dimensions-bk1600), position **5**. Use the original AC cable to connect it to a household socket. Plug types vary by region. Choose a lightly loaded circuit if possible.

:::warning[Before wiring]
Before connecting the AC cable, make sure the unit is off and the PV inputs are disconnected.
:::

<img src={require("./img/bk1600-connect-grid.png").default} alt="Original AC cable from BK1600 grid port to household socket" width="420" />

#### Step 2. Connect the solar panels

1. Mount the solar panels first. Use the supplied PV cables to connect them to the PV inputs.
2. Before wiring, verify that the open-circuit voltage (Voc) at each PV input is **below 60 V**. Maximum input current per PV input **16 A**. Recommended panel power per input **350–550 W**.
3. Panels in each group must have matching maximum operating voltages and currents. For parallel connections, the entire group must stay within the voltage and current limits of a single input. **Never connect two or more panels in series**. The voltage could exceed 60 V and damage the unit.

<img src={require("./img/bk1600-connect-pv.png").default} alt="Solar panels connected to the BK1600 PV input using the supplied cables" width="420" />

### AC coupling

On the grid-connected BK1600 Ultra, the AC output of a microinverter can connect to the **off-grid AC socket (AC Socket)**. See the [port diagram](#dimensions-bk1600), position **3**. The AC output of the microinverter must not exceed **800 W**. The unit disconnects if this limit is exceeded.

### Power on {#power-on-bk1600}

Set the rocker switch to **ON**, then select the operating mode with the rotary switch. Select **ON-GRID** for grid operation or **PORTABLE** for off-grid operation.

| Step 1. Enable startup | Step 2. Select grid operation | Alternatively, select off-grid operation |
| --- | --- | --- |
| ![Rocker switch set to ON](./img/bk1600-manual-rocker-on.png) | ![Rotary switch set to ON-GRID](./img/bk1600-manual-on-grid.png) | ![Rotary switch set to PORTABLE](./img/bk1600-manual-portable.png) |
| Set the rocker switch to **ON** | Set the rotary switch to **ON-GRID** | Set the rotary switch to **PORTABLE** |

After startup, add the device in the INDEVOLT app and check its status.

### INDEVOLT App {#indevolt-app-bk1600}

In the INDEVOLT app you can

- Monitor device status and power in real time
- Check battery charge and charging or discharging status
- View daily, weekly, monthly and annual generation and consumption statistics
- Configure energy strategies, schedule tasks and update firmware

📥 Before first use, complete [app download, registration and device setup](../app/installation.md).

---

## SF1200 series {#quick-start-1200}

Applies to **SolidFlex 1200**.

### Package contents

SolidFlex 1200 includes the main unit, user manual, 3 m AC power cable, Wi-Fi antenna, MC4 removal tool, wall brackets, adjustable feet and screws.

{[
  {
    title: 'Power Module',
    items: [
      ['Power module × 1', 260, 160],
      ['AC power cable × 1 (3 m)', 770, 160],
      ['User manual × 1', 1170, 160, 140],
      ['Mounting brackets × 2', 1500, 160],
      ['MC4 connector removal tool (excluding AC models)', 1945, 160],
      ['Adjustable feet × 4', 245, 575],
      ['M5 × 60 self-drilling screws × 2', 765, 575],
      ['M4 × 20 screws × 2', 1180, 575],
      ['M4 × 8 screws × 3', 1485, 575, 140],
      ['Wi-Fi antenna', 1835, 575],
    ],
  },
  {
    title: 'Expansion Battery (Optional)',
    items: [
      ['Expansion battery × 1', 275, 1300],
      ['Mounting brackets × 2', 825, 1300],
      ['M5 × 60 self-drilling screws × 2', 1290, 1300],
      ['M4 × 20 screws × 2', 1645, 1300],
      ['M4 × 8 screws × 3', 1945, 1300, 140],
    ],
  },
].map(({title, items}) => (
  <div key={title} lang="en" style={{ maxWidth: '740px', margin: '1.25rem 0' }}>
    <p style={{ fontWeight: 700, marginBottom: '0.75rem' }}>{title}</p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem 0.5rem' }}>
      {items.map(([label, x, y, cropInset = 0]) => (
        <figure key={label} style={{ margin: 0, textAlign: 'center' }}>
          <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '480 / 310', maxWidth: '150px', margin: '0 auto 0.35rem' }}>
            <div style={{ position: 'absolute', inset: y === 575 ? '23% 0 0' : 0, overflow: 'hidden', clipPath: `inset(0 ${Number(cropInset) / 480 * 100}%)` }}>
              <img
                src={require("./img/packing-solidflex-1200.png").default}
                alt=""
                style={{ position: 'absolute', width: `${2180 / 480 * 100}%`, maxWidth: 'none', left: `${(240 - Number(x)) / 480 * 100}%`, top: 0, transform: `translateY(-${(Number(y) + (y === 575 ? 71 : 0)) / 1833 * 100}%)`, margin: 0 }}
              />
            </div>
          </div>
          <figcaption style={{ fontSize: '0.875rem', lineHeight: 1.3 }}>{label}</figcaption>
        </figure>
      ))}
    </div>
  </div>
))}

### Installation

#### Choosing a location

- Avoid direct sunlight, flames, explosive materials and areas prone to flooding. Recommended altitude below 2000 m.
- Allow space for the entire stack. Main unit dimensions **425 × 195 × 260 mm**. Minimum clearance between the rear heat sink and the wall **30 mm**.
- Prepare a Phillips screwdriver, hammer, electric drill with a **8 mm** drill bit and a spirit level.

<img src={require("./img/solidflex-1200-clearance.png").default} alt="Leave at least 30 mm between the heat sink and the wall" width="340" />

#### Stacking and securing the units

1. Fit four feet under the bottom expansion battery. Adjust the feet using a spirit level until the battery is level.

   <img src={require("./img/solidflex-1200-feet.png").default} alt="Install four feet under the bottom battery" width="310" />

   <img src={require("./img/solidflex-1200-level.png").default} alt="Check and adjust the feet with a spirit level" width="420" />
2. Remove the connector covers underneath the main unit and on both sides (top and bottom) of the intermediate battery. Leave the covers underneath the bottom battery in place.

   <img src={require("./img/solidflex-1200-covers.png").default} alt="Connector covers to remove on the main unit and intermediate battery" width="570" />
3. Stack two expansion batteries and place the main unit on top. Align and connect the matching connectors on adjacent modules.

   <img src={require("./img/solidflex-1200-stack.png").default} alt="Two expansion batteries below the main unit" width="310" />
4. Use M4 Phillips screws to secure the L-shaped wall brackets to both sides of the battery directly below the main unit. Secure the main unit and expansion batteries with M4 Phillips screws.

   <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '700px', margin: '1rem auto' }}>
     <figure style={{ width: '190px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-brackets.png").default} alt="Bracket positions on the battery" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Secure the L-shaped brackets</figcaption>
     </figure>
     <figure style={{ width: '430px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-module-fixing.png").default} alt="M4 screw positions on both sides of the main unit and batteries" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Secure the main unit and expansion batteries</figcaption>
     </figure>
   </div>
5. Mark the holes on both sides of the wall. Use a drill bit with a diameter of **8 mm** to drill holes approximately **60 mm** deep. Tap in the plastic wall plugs. Use a Phillips screwdriver to drive the **M5 × 60** screws through the brackets into the wall.

   <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '700px', margin: '1rem auto' }}>
     <figure style={{ width: '330px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-wall.png").default} alt="Mark wall holes through both brackets" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Mark the wall holes</figcaption>
     </figure>
     <figure style={{ width: '330px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-wall-fastening.png").default} alt="Drive M5 × 60 screws through the brackets into the wall" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Secure the brackets to the wall</figcaption>
     </figure>
   </div>

### Electrical connections

Identify the ports on the main unit in the diagram before wiring.

<img src={require("./overview/img/led-1200-switch-diagram.png").default} alt="Port numbers on both sides of SolidFlex 1200" width="520" />


#### Connect the Wi-Fi antenna, grid and solar panels

1. Fit the Wi-Fi antenna to **port 2**. Keep the area around the antenna clear.
2. Use the supplied AC cable to connect **grid port 7** to **a grounded household socket**. An electrician can also ground the enclosure via **grounding point 10**. Disconnect power before releasing the latch on the device-side AC connector with a flat screwdriver and removing it.

   <img src={require("./img/solidflex-1200-ac-wifi.png").default} alt="Wi-Fi antenna and AC cable connection" width="560" />
3. Before connecting panels, check each input. Open-circuit voltage **Voc < 60 V**, short-circuit current **Isc < 20 A**. Recommended maximum PV cable length **3 m** to reduce transmission losses.
4. Connect panels to **PV ports 3–6 (PV1 to PV4)**. Each input has independent MPPT. For four panels, connect one panel per input. Connect both poles to the matching MC4 terminals of the same input.

   <img src={require("./img/solidflex-1200-pv.png").default} alt="Four panels connected individually to PV1 to PV4" width="520" />

The diagrams show single-phase and three-phase installations. Default grid-connected AC output limit **800 W**. To request an increase to **1200 W**, have a qualified electrician check the installation first, then apply in the INDEVOLT app.

<figure style={{ maxWidth: '620px', margin: '1rem auto', textAlign: 'center' }}>
  <img src={require("./img/solidflex-1200-grid-single-phase-diagram.png").default} alt="Single-phase household connection" width="620" />
  <figcaption>Single-phase household connection</figcaption>
</figure>

<figure style={{ maxWidth: '620px', margin: '1rem auto', textAlign: 'center' }}>
  <img src={require("./img/solidflex-1200-grid-three-phase-diagram.png").default} alt="Three-phase household connection" width="620" />
  <figcaption>Three-phase household connection</figcaption>
</figure>

#### Connecting an existing microinverter

In grid-connected mode, connect the AC output of the microinverter to **backup port 8 (Backup)**. Disconnection threshold **2400 W**. Adjust this threshold in the INDEVOLT app. The unit disconnects the microinverter when its output exceeds the threshold.

<img src={require("./img/solidflex-1200-coupling.png").default} alt="AC output of a microinverter connected to the backup port" width="620" />

### Power on

With the unit off, press and hold the **ON/OFF button** for 2 seconds.

<div style={{ position: 'relative', width: '600px', maxWidth: '100%' }}>
  <img src={require("./img/power-on-1200.png").default} alt="SolidFlex 1200 startup. Hold ON/OFF until startup. The green light stays on." style={{ display: 'block', width: '100%', margin: 0 }} />
  <svg aria-hidden="true" viewBox="0 0 1774 887" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
    <path d="M 553 326 L 368 497 L 582 405 L 580 350 L 558 326 Z" fill="white" />
    <path d="M 553 326 L 368 497 L 582 405" fill="none" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
</div>

After startup, check the status in the INDEVOLT app.

### INDEVOLT App {#indevolt-app-1200}

In the INDEVOLT app you can

- Monitor device status and power in real time
- Check battery charge and charging or discharging status
- View daily, weekly, monthly and annual generation and consumption statistics
- Configure energy strategies, schedule tasks and update firmware

📥 Before first use, complete [app download, registration and device setup](../app/installation.md).

---

## SF/PF2000 and SF/PF3000 series {#quick-start-2000-3000}

Applies to SF/PF2000 models including Eco and to SF/PF3000 Hybrid, AC and corresponding Pro models.

### Package contents

**Power module**

<img src={require("./img/power-packing-list.png").default} width="800"/>

**Battery module (optional)**

<img src={require("./img/battery-packing-list.png").default} width="800"/>

> 💡 **Model differences**: **Models without PV ports**(AC and Eco) do not include an MC4 tool.

---

### Installation

The example below shows how to stack models that support expansion batteries. Check the parts list, dimensions and fasteners for your model.

#### Choosing a location

- Keep all modules away from direct sunlight, flames and explosive materials.
- Avoid flood risks and other hazards.
- Recommended operating altitude below 2000 m.

#### Check clearances

Allow enough space for cooling and electrical insulation.

1. Choose a location with enough space for your configuration.

<img src={require("./img/system-size.png").default} width="720"/>

:::info 💡 Capacity calculation by model

The illustration assumes a built-in battery of 2016 Wh and 0–5 additional PFA2000 or PFA4000 batteries. It uses 2016 Wh per PFA2000 and 4032 Wh per PFA4000.

**Other models** · [Main units and built-in battery capacities](./overview/product-models.md#main-unit-models) · [Expansion battery models and capacities](./overview/product-models.md#battery-pack-generations)

Check the capacity for your model and version. For the maximum number of batteries, see the specifications of the main unit.

:::

2. Dimensions

<img src={require("./img/device-size.png").default} width="600"/>


The following items are not included. Prepare them before installation and wiring.

<img src={require("./img/tools.png").default} width="480"/>

#### Installation steps

This example uses one power module and two battery modules.

1. Fit four feet under the expansion battery.
   <img src={require("./img/installation-step1.png").default} width="360"/>

2. Leave at least 30 mm behind the heat sink for ventilation and cooling.
   <img src={require("./img/installation-step2.png").default} width="360"/>

3. Adjust the four feet and check with a spirit level.
   <img src={require("./img/installation-step3.png").default} width="480"/>

4. Remove the bottom cover of the power module and both the upper and lower covers of the intermediate battery module.

   <img src={require("./img/installation-step4.png").default} width="600"/>

   :::warning

   Keep the rubber plugs of the bottom battery in place to prevent water damage.

   Do not remove the protective cover underneath the bottom battery. This could damage the equipment.
   :::

5. Stack the expansion batteries, place the power module on top and mate the two matching connectors.
   <img src={require("./img/installation-step5.png").default} width="300"/>

6. Use M4 Phillips pan head screws to attach the L-shaped wall brackets on both sides of the first battery below the power module.
   <img src={require("./img/installation-step6.png").default} width="300"/>

7. Secure the power module and battery module together with M4 Phillips pan head screws.

   <img src={require("./img/installation-step7.png").default} width="480"/>

8. Mark the holes on both sides. Use an 8 mm drill bit to drill holes 60 mm deep.

   <img src={require("./img/installation-step8.png").default} width="480"/>

9. Hammer in the plastic plugs for the M5 × 60 self-tapping screws. Tighten the screws through the brackets with a Phillips screwdriver.
   <img src={require("./img/installation-step9.png").default} width="480"/>

   The product has a double isolation transformer that meets safety requirements. No measurement of array insulation resistance to ground or array fault current detection is required.

:::info

Use a grounded power outlet to avoid electric shock. Alternatively, ground the enclosure at the point shown below.

<img src={require("./img/installation-step10.png").default} width="240"/>

:::

### Electrical connections

#### Cable connections

:::info 💡 Model differences

These PV instructions apply only to units with PV ports.

For Eco and AC models see AC coupling below.


:::

This example uses four solar panels.

<img src={require("./img/connect-cables.png").default} width="960"/>

:::info 💡 Grid export limits by model

Standard AC output limit for the models below **800 W**. After a qualified electrician confirms compliance with current safety requirements, request an increase in the INDEVOLT app.

- **SolidFlex 3000 Hybrid, SolidFlex 3000 AC, SolidFlex 3000 Hybrid Pro and SolidFlex 3000 AC Pro** can request an increase to **3000 W**.

- **SolidFlex 2000/Eco and PowerFlex 2000/Eco** support an increase to **2400 W**.
:::

#### Step 1. Connect to the grid

1. Connect the power module to a household socket using the supplied cable with safety plug.

<img src={require("./img/connect-grid.png").default} alt="AC cable from the power module to a household socket" width="720" style={{clipPath: "polygon(0 0, 55% 0, 55% 34%, 100% 34%, 100% 100%, 0 100%)"}} />

#### Step 2. Connect solar panels

The example shows four PV inputs, each with independent MPPT to regulate solar output. See [Main unit specifications](./tech-specs/power-tech-specs.md) for the number of inputs and limits on your model.

- Open-circuit voltage (Voc) below 60 V per PV input
- Short-circuit current (Isc) below 20 A per PV input

:::info 💡 Model differences

- **SolidFlex 3000 Hybrid, SolidFlex 3000 Hybrid Pro** requires a short-circuit current (Isc) per PV input below **22 A**.

:::

- Keep solar cables at or below 3 m to minimize losses.

- Connect both the positive (+) and negative (−) terminals of a panel to the same PV input.

  <img src={require("./img/connect-pv.png").default} width="480"/>

:::warning

Caution
A battery module fault locks the system. It cannot reset automatically. Qualified service personnel must check the system and confirm that it meets the requirements before restoring operation.

:::


#### Electrical system

The unit supports single-phase and three-phase household systems.

<img src={require("./img/electricity-system.png").default} width="720"/>

### AC coupling {#ac-coupling-connection}

Use AC coupling to connect the AC output of an existing microinverter to a compatible main unit. Check the port, operating mode and power limits for your model. Rated and maximum input power are distinct from the disconnection threshold. Check the disconnection conditions for your model.

:::info[Note]
AC and Eco models have no DC solar input. Connect solar panels via a microinverter.
:::

| Model | Port used | AC coupling input rating or connection limit |
| --- | --- | --- |
| SolidFlex 2000 and PowerFlex 2000 (including Eco) | Backup port | Rated input **2400 W** |
| SolidFlex 3000 Hybrid, SolidFlex 3000 AC, PowerFlex 3000 Hybrid, PowerFlex 3000 AC, SolidFlex 3000 Hybrid Pro, SolidFlex 3000 AC Pro | Backup port | Rated grid-connected input **3000 W**, rated off-grid input **1200 W** |

<img src={require("./img/AC-coupled Connection 1.png").default} width="480"/>

<img src={require("./img/AC-coupled Connection 2.png").default} width="480"/>
### Power on

With the unit off, hold ON/OFF for 2 seconds. The illustrations show the SF/PF2000 series.

<img src={require("./img/power-on.png").default} alt="SF/PF2000 power button" width="360" />
<img src={require("./img/power-on-led-state.png").default} alt="SF/PF2000 LED bar during startup" width="240" />

### INDEVOLT App {#indevolt-app-2000-3000}

In the INDEVOLT app you can

- Monitor device status and power in real time
- Check battery charge and charging or discharging status
- View daily, weekly, monthly and annual generation and consumption statistics
- Configure energy strategies, schedule tasks and update firmware

📥 Before first use, complete [app download, registration and device setup](../app/installation.md).

---

## SF3600 series {#quick-start-3600}

These installation and wiring instructions apply to **SolidFlex 3600 AC**.

### Package contents {#packing-list-3600-ac}

**Main unit and accessories**

Main unit, user manual, 3 m AC cable, wall brackets, adjustable feet, M5 × 60 self-tapping screws, M4 × 20 screws, M4 × 8 screws and PV-IN AC terminal.

![SolidFlex 3600 AC package contents](./img/packing-3600-ac.png)

**Optional expansion batteries and accessories**

Expansion battery, wall brackets and screws. Check quantities against the packing list supplied with the battery.

![Optional battery module for SolidFlex 3600 AC](./img/packing-3600-ac-battery.png)

### Installation

Choose a dry, sheltered location away from direct sunlight, flames and standing water.

#### Dimensions {#dimensions-3600-ac}

**SolidFlex 3600 AC main unit** dimensions **425 × 260 × 300 mm**(width × depth × height).

![SolidFlex 3600 AC dimensions](./img/dimensions-3600-ac.png)

#### Installation steps {#installation-3600-ac}

This example uses one SolidFlex 3600 AC and two expansion batteries.

1. Install four feet under the bottom battery.

   ![Install the four feet](./img/install-3600-ac-feet.png)

2. Minimum clearance between the rear heat sink and the wall **30 mm**. If the supplied installation guide specifies a larger clearance, follow that guide.

   ![Rear ventilation clearance](./img/install-3600-ac-clearance.png)

3. Adjust all four feet until the unit is stable and level. Check with a spirit level.
4. Remove the connector covers under the main unit and at the top and bottom of the intermediate battery. Keep the rubber cover underneath the bottom battery in place.
5. Align the connectors, stack the batteries and place the main unit on top.

   <img src={require("./img/install-3600-ac-stack.png").default} alt="Main unit above two expansion batteries" width="250" />

6. Use M4 Phillips screws to attach the L-shaped wall brackets on both sides of the battery immediately below the main unit. Secure adjacent modules with M4 Phillips screws.
7. Mark the wall holes on both sides. Drill bit diameter **8 mm** , drilling depth **60 mm** .
8. Fit plastic plugs in the holes and secure the brackets to the wall with M5 × 60 self-tapping screws.

   <img src={require("./img/install-3600-ac-bracket-v3.png").default} alt="Secure the L-shaped brackets to the wall" width="560" />

### Electrical connections

A qualified electrician must make the electrical connections. Connect protective earth first, then connect to the grid via **port 5 (GRID IN/OUT)** . For PV modules connected through an inverter, use the appropriate AC coupling port.

<img src={require("./overview/img/appearance-3600-ac.png").default} alt="SolidFlex 3600 AC ports. 2 ON/OFF, 5 grid, 6 PV-IN AC, 7 backup." width="520" />

### AC coupling

For a third-party single-phase grid-connected solar inverter, use **port 6 (PV-IN AC)**.

Maximum AC coupling input power on the grid **4600 W**, off the grid **1800 W**.

The PV inverter converts DC from the solar panels on the right into AC. The power flows through **PV-IN AC** to the SolidFlex 3600 AC on the left.

<img src={require("./img/ac-coupling-3600-ac.png").default} alt="AC coupling with SolidFlex 3600 AC, third-party grid-connected PV inverter, solar panels and household loads" width="600" />


### Power on {#power-on-3600-ac}

Check all wiring and fasteners. With the unit off, press and hold the **ON/OFF button** for 2 seconds.

<img src={require("./img/power-on-3600-ac.png").default} alt="SolidFlex 3600 AC startup. Press ON/OFF. Blue LEDs light up from the center outwards." width="600" />

After startup, check the status in the INDEVOLT app.

<span id="indevolt-app"></span>

### INDEVOLT App

In the INDEVOLT app you can

- Monitor device status and power in real time
- Check battery charge and charging or discharging status
- View daily, weekly, monthly and annual generation and consumption statistics
- Configure energy strategies, schedule tasks and update firmware

📥 Before first use, complete [app download, registration and device setup](../app/installation.md).
