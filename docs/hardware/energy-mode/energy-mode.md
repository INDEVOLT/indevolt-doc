---
title: Energy Management
description: Understand how the energy storage system manages electricity and choose the most suitable operating mode for your needs
---

# Energy Management

:::note
The energy modes in this chapter apply to all micro storage models.
:::

Energy management is used to control the charging and discharging behavior of the energy storage system under different time periods and load conditions.

By selecting an appropriate energy usage mode, you can determine **where electricity comes from, when it is used, and how it is distributed**, thereby improving energy efficiency and reducing electricity costs.

## What Can Energy Management Do?

Through energy management, you can:

- Prioritize the use of household solar PV generation and reduce grid electricity consumption  
- Charge or discharge the battery at optimal times  
- Optimize energy costs based on usage habits or electricity pricing changes  
- Manually or automatically control system operating behavior when needed  

The system provides multiple energy modes to meet different household scenarios.

## Energy Mode Overview

The INDEVOLT energy storage system offers two types of energy management modes.

import DocCardList from '@theme/DocCardList';
import useBaseUrl from '@docusaurus/useBaseUrl';

export function ModeCards({modes}) {
  const base = useBaseUrl('/docs/hardware/energy-mode/');
  const items = modes.map(([id, label]) => ({
    type: 'link',
    docId: 'hardware/energy-mode/' + id,
    href: base + id,
    label,
  }));
  return <DocCardList items={items} />;
}

**Standard modes (local)**

<ModeCards modes={[
  ['self-consumption', 'Self-consumption priority'],
  ['charge-discharge-schedule', 'Charge and discharge schedule'],
  ['real-time-control', 'Real-Time Control'],
]} />

**Smart modes (cloud-based)**

<ModeCards modes={[
  ['price-strategy', 'Dynamic Pricing Mode'],
  ['AI-strategy', 'AI Strategy'],
]} />
