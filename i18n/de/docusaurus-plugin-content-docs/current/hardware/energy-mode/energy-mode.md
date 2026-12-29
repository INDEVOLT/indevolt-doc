---
title: Energiemanagement
description: Erfahre, wie das Energiespeichersystem elektrische Energie verwaltet und wähle den passenden Betriebsmodus für deinen Energieverbrauch.
---

# Energiemanagement

:::note
Die Energiemodi in diesem Kapitel gelten für alle Mikrospeichermodelle.
:::

Das Energiemanagement steuert, wie das Energiespeichersystem zu unterschiedlichen Zeiten und unter verschiedenen Verbrauchsbedingungen lädt und entlädt.  
Durch die Wahl eines geeigneten Betriebsmodus kannst du festlegen, **woher die Energie kommt, wann sie genutzt wird und wie sie verteilt wird**, um die Energieeffizienz zu steigern und Stromkosten zu senken.

## Was kann das Energiemanagement für dich tun?

Mit dem Energiemanagement kannst du:

- Deinen eigenen PV-Strom bevorzugt nutzen und den Netzbezug reduzieren  
- Den Akku zu optimalen Zeiten laden oder entladen  
- Energieverbrauchskosten basierend auf Verbrauchsverhalten oder Strompreisen optimieren  
- Das System bei Bedarf manuell oder automatisch steuern  

Das System bietet mehrere Betriebsmodi, um unterschiedliche Haushalte und Anwendungsszenarien zu unterstützen.

## Überblick über die Betriebsmodi

Das INDEVOLT-Energiespeichersystem bietet zwei Arten von Betriebsmodi.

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

**Standardmodi (lokal)**

<ModeCards modes={[
  ['self-consumption', 'Eigenverbrauch'],
  ['charge-discharge-schedule', 'Lade-/Entladeplan'],
  ['real-time-control', 'Echtzeit-Steuerung'],
]} />

**Intelligente Modi (cloudbasiert)**

<ModeCards modes={[
  ['price-strategy', 'Dynamischer Tarifmodus'],
  ['AI-strategy', 'AI-Strategie'],
]} />
