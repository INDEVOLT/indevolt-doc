---
title: "Glossary"
description: "Common terms in INDEVOLT energy storage systems"
---

# Glossary

## Main unit

The central unit integrates an inverter and controller for power conversion, energy management and protection.

## Battery module

A stackable unit that stores energy. Add modules to increase capacity.

## Zero export

Limits feed-in power to prevent electricity flowing back into the public grid.

## Load

An appliance or the total household demand, including lighting and other devices.

## Load profile

Target power set by the user for different times of day.

## Critical loads

Essential devices connected to the bypass port. In this mode the system powers only these loads and does not discharge to the grid.


## Backup port

An AC port on the main unit. See [Bypass port guide](./technical-note/bypass.md) for the alternative term “bypass port”. During an outage the battery can power devices plugged directly into this port, such as a router or lamp. Some models also accept a microinverter here. Follow the wiring instructions for your model.

## PV module

Converts sunlight into electricity. Typically installed on a sunny balcony, roof or terrace.

## PV

Short for photovoltaic. Connect solar modules to the DC inputs marked PV.

## Open-circuit voltage (Voc)

Voltage in volts (V) across the terminals of an illuminated PV module with no load connected. Before connecting a module or string, check that its open-circuit voltage at the lowest expected ambient temperature meets the PV input requirements.

## Short-circuit current (Isc)

Current in amperes (A) through the shorted output terminals of an illuminated PV module. Check the module data sheet to ensure the short-circuit current of each module or string meets the requirements of its PV input.

## MPPT

Maximum Power Point Tracking. The device adjusts the operating voltage and current of the PV modules as sunlight and temperature change to maximize output power.

## Dynamic tariff optimization

The system uses the price thresholds you set to decide when to charge, discharge or remain idle to reduce costs.


## Grid export

Supplying electricity to the public grid.


## Inverter

Converts direct current (DC) from batteries or solar panels into alternating current (AC) for household use.

## Real-time control

Manually switch the device to charging, discharging or standby immediately.

## Emergency reserve
 
Energy reserved for critical loads during a power outage.

## AC output

The inverter converts battery DC into AC for the grid or backup port. AC output power is the rate of energy delivery in watts (W).

## AC coupling

An AC connection between a PV inverter and a storage system. The inverter converts DC from the solar panels into AC before supplying the main unit. For port and power requirements see [AC coupling in Quick Start](./quick-start.md#ac-coupling-connection).

## Grid-connected operation

The storage unit or PV inverter operates on the public grid via household wiring. The grid can cover a shortfall. Export to the grid depends on device settings and feed-in limits.

## Off-grid operation

The main unit operates independently of the grid. During a power outage, compatible models can power appliances such as routers or lamps directly through the backup port.

## Maximum AC output power

Maximum permissible discharge power.

## Maximum AC input power

Maximum permissible charging power. It affects how fast the battery charges from solar power or the grid.

## Custom charging and discharging schedule

Specify when to charge, discharge or remain idle.

## Self-consumption priority

Solar power supplies household loads first. Surplus energy charges the battery to minimize grid imports and exports.

## Digest authentication

An authentication method that protects local API calls by avoiding transmission of the password in plain text.

## OpenData

A local HTTP interface for users and third-party systems to read device data and send commands.

## SoC

State of charge. The remaining battery charge expressed as a percentage from 0% to 100%.
