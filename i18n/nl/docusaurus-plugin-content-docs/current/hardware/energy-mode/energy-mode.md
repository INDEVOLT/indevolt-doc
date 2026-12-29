---
title: Energiebeheer
description: Begrijp hoe het opslagsysteem energie beheert en kies de juiste gebruiksmodus
---

# Energiebeheer

:::note
De energiemodi in dit hoofdstuk gelden voor alle modellen voor micro-opslag.
:::

Energiebeheer bepaalt hoe het opslagsysteem op verschillende momenten en onder verschillende verbruiksomstandigheden laadt en ontlaadt.  
Door de juiste gebruiksmodus te kiezen, bepaal je **waar de energie vandaan komt, wanneer deze wordt gebruikt en hoe deze wordt verdeeld**, waardoor de energie-efficiëntie wordt verhoogd en energiekosten worden verlaagd.

## Wat kan energiebeheer voor je doen?

Met energiebeheer kun je:

- Zonne-energie van je eigen installatie eerst gebruiken om netverbruik te verminderen  
- De batterij op het juiste moment laden of ontladen  
- Energieverbruik optimaliseren op basis van gebruikspatroon of dynamische tarieven  
- Het systeem handmatig of automatisch laten sturen wanneer nodig  

Het systeem biedt meerdere gebruiksmodi om aan verschillende huishoudelijke en toepassingsscenario’s te voldoen.

## Overzicht van gebruiksmodi

Het INDEVOLT-energieopslagsysteem biedt twee soorten energiemodi.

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

**Standaardmodi (lokaal)**

<ModeCards modes={[
  ['self-consumption', 'Eigen verbruik'],
  ['charge-discharge-schedule', 'Laad- en ontlaadschema'],
  ['real-time-control', 'Realtime-Regeling'],
]} />

**Slimme modi (via de cloud)**

<ModeCards modes={[
  ['price-strategy', 'Dynamische prijsmodus'],
  ['AI-strategy', 'AI-strategie'],
]} />
