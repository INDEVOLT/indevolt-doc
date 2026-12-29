---
title: "Integration release notes"
description: "Release history of the INDEVOLT integration in Home Assistant Core."
toc_max_heading_level: 2
---

## Home Assistant integration release notes {#integration-release-notes}

The table lists changes to the built-in INDEVOLT integration by Home Assistant Core version.

| Release date | Version | Changes |
| --- | --- | --- |
| 2026-12-02 | 2026.12 | Corrected heating status for main and expansion batteries on second-generation units. |
| 2026-11-04 | 2026.11 | Raised configurable limits for maximum AC output, inverter input and grid export on second-generation units. Available power depends on the hardware and parallel configuration. |
| 2026-09-02 | 2026.9 | Raised real-time charging and discharging limits on second-generation units. Improved local network stability. |
| 2026-08-05 | 2026.8 | Added estimated remaining charging or discharging time for second-generation units. Standardized cycle count labels and units. |
| 2026-07-01 | 2026.7 | Refresh status immediately after commands. Real-time charging and discharging now accept 0 W. |
| 2026-06-03 | 2026.6 | Added local discovery. Added battery, solar and AC monitoring for BK1600 and BK1600 Ultra, plus real-time control status, battery cycles and temperature for second-generation units. |
| 2026-05-06 | 2026.5 | Added real-time charging and discharging actions, meter connection and battery heating status. Corrected the minimum discharge level on first-generation units. |
| 2026-04-01 | 2026.4 | Added standby button, IP address reconfiguration and diagnostic export. Restored cumulative generation for second-generation units. |
| 2026-03-04 | 2026.3 | INDEVOLT is now built into Home Assistant Core. Monitor generation, consumption and battery status over the local network and control devices including energy mode selection. |
