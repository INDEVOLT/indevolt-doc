---
title: "SF3600 series"
description: "SF3600 firmware release history"
---

# SF3600 series

:::info[Applicable models]
This page covers the following SF3600 model.

**SolidFlex 3600 AC**

The package includes CMS, Pfile, EMS, PCS, BMS MB and DCDC MB firmware. Each module has its own version history. SF3600 and SF/PF3000 share CMS and Pfile firmware.
:::

### CMS


| Release date  | Version        | Changes                                                     |
| --------- | ------------- | ------------------------------------------------------------ |
| 2026/11/3 | V1500.0B.3041 | 1. Fixed intermittent data loss after pairing a LoRa meter. <br />2. Improved P1 meter communication reliability. <br />3. Improved communication logic. |
| 2026/9/16 | V140F.0A.303E | 1. Improved local integration of third-party inverters. <br /> 2. Improved OpenData and LoRa operation. |
| 2026/6/25 | V140C.09.3038 | 1. Improved operating logic. <br />2. Added LoRa meter support.                    |
| 2026/4/15 | V1409.08.3034 | 1. Fixed third-party meter connection issues.                                |
| 2026/4/1  | V1408.08.3033 | /                                                            |

### Pfile

| Release date   | Version    | Changes        |
| ---------- | --------- | --------------- |
| 2026/10/20 | V0D.00.25 | 1. Added parameters. |
| 2026/10/19 | V0D.00.24 | 1. Added parameters. |
| 2026/9/20  | V0D.00.23 | 1. Adjusted parameters. |
| 2026/6/30  | V0D.00.20 | 1. Adjusted parameters. |
| 2025/5/6   | V0D.00.14 | /               |

### EMS

| Release date | Version | Changes |
| -------- | ------ | -------- |
| 2026/11/24 | V1.00.08 | Improved update compatibility with E4000-S and E4000-SPV batteries. Added inverter update failure reports. Fixed missing low battery indication, missing energy counts on the second bypass, misaligned readings and intermittent bypass activation failures in deep standby. |
| 2026/11/17 | V1.96.05 | Fixed unintended low power commands during efficiency tests above 1000 W charging or discharging power. |
| 2026/9/30 | V1.99.05 | Improved low power charging and discharging of multiple batteries without PV input. |
| 2026/9/18 | V1.99.06 | Added online updates and PV data and fault reporting for E4000-SPV. Fixed missing low battery indication, excessive voltage at full charge and missing energy counts on the second bypass. |
| 2026/8/9 | V1.00.04 | — |
| 2026/8/4 | V1.00.03 | — |

### PCS

| Release date | Version | Changes |
| -------- | ------ | -------- |
| 2026/11/17 | V4.14 | Raised maximum charge and discharge power from 3600 W to 3680 W. Improved grid transitions and fixed excessive current when switching from standby to grid operation. |
| 2026/9/20 | V4.11 | Added measurement calibration parameters. Revised the power calculation for the AC coupling port. |
| 2026/8/9 | V4.09 | — |
| 2026/8/4 | V4.08 | — |

### BMS MB

| Release date | Version | Changes |
| -------- | ------ | -------- |
| 2026/9/30 | V1.60.05 | Updated charge estimation for 314 semi-solid cells and 315 cells. Stop balancing when switching to discharge. Set charging strategy 2 for 315 cells to 100%. |
| 2026/8/31 | V1.60.04 | Added recognition of 315 cells. By default these use the charge estimation, fault and power limit parameters of 314 cells. |
| 2026/8/4 | V1.60.03 | Set project type reported by BMS via CAN to 7. |
| 2026/7/1 | V1.60.02 | Use the DCDC discharge current limit when it is lower than the BMS limit. Report current limiting via CAN. |
| 2026/6/1 | V1.60.01 | The microcontroller now measures and calibrates cell voltage and current. Updated charge management for 314 semi-solid cells. |

### DCDC MB

| Release date | Version | Changes |
| -------- | ------ | -------- |
| 2026/11/20 | V2.10.13 | Adapted startup to hardware versions and reduced cell voltage differences near full charge. |
| 2026/11/17 | V2.10.12 | Added high efficiency mode and improved charging and startup control. Changed DCX frequency on test units to 105 kHz. |
| 2026/11/16 | V2.12.06 | Fixed bus undervoltage and improved startup protection. |
| 2026/8/9 | V2.10.06 | Extended startup delay, reduced charging noise and stabilized voltage reports. |
| 2026/8/4 | V2.10.05 | — |
