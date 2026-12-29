---
title: Gestion de l’énergie
description: Comprendre comment le système de stockage gère l’énergie et choisir le mode d’utilisation adapté
---

# Gestion de l’énergie

:::note
Les modes de gestion de l’énergie de ce chapitre s’appliquent à tous les modèles de microstockage.
:::

La gestion de l’énergie permet de contrôler le comportement de charge et de décharge du système de stockage en fonction des différents moments et conditions de consommation.

En choisissant le mode d’utilisation approprié, vous pouvez définir **d’où provient l’énergie, quand elle est utilisée et comment elle est répartie**, afin d’optimiser l’efficacité énergétique et de réduire les coûts d’électricité.


## Que permet la gestion de l’énergie ?

Grâce à la gestion de l’énergie, vous pouvez :

- Prioriser l’utilisation de l’énergie solaire produite par votre installation et réduire l’achat d’électricité au réseau  
- Charger ou décharger la batterie au moment le plus approprié  
- Optimiser les coûts énergétiques en fonction des habitudes de consommation ou des variations tarifaires  
- Contrôler le fonctionnement du système manuellement ou automatiquement selon les besoins  

Le système propose plusieurs modes d’utilisation afin de répondre aux différents besoins des foyers et scénarios d’usage.


## Aperçu des modes d’utilisation

Le système de stockage d’énergie INDEVOLT propose deux catégories de modes de gestion de l’énergie.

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

**Modes standard (en local)**

<ModeCards modes={[
  ['self-consumption', 'Autoconsommation'],
  ['charge-discharge-schedule', 'Plan de charge/décharge'],
  ['real-time-control', 'Contrôle en temps réel'],
]} />

**Modes intelligents (dans le cloud)**

<ModeCards modes={[
  ['price-strategy', 'Mode de tarification dynamique'],
  ['AI-strategy', 'Stratégie IA'],
]} />
