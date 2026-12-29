---
title: Consommation en veille
description: Comprendre la consommation propre de l’appareil selon les différents modes de fonctionnement et son impact sur la consommation réelle
---

# Consommation en veille

<p>Pour estimer la consommation de votre appareil sans lire la présentation, <a href="#standby-calculator">accédez directement au calculateur de puissance ↓</a>.</p>

Dans l’utilisation quotidienne, il peut arriver que vous observiez une situation où l’appareil ne charge ni ne décharge, mais que le niveau de batterie diminue lentement. Dans la plupart des cas, il s’agit d’un comportement normal du système.

**Pourquoi l’appareil consomme-t-il de l’énergie alors qu’il est en veille ?**

Un système de stockage d’énergie ne fonctionne pas uniquement pendant les phases de charge ou de décharge. Même sans alimentation active vers l’extérieur, plusieurs modules internes restent actifs : le système de contrôle doit rester en veille permanente, le système de gestion de batterie (BMS) surveille en continu l’état des cellules, et les modules de communication restent connectés.

Dès que l’appareil est sous tension, ces modules consomment une faible quantité d’énergie. Cette consommation peut être considérée comme un “coût de maintien en fonctionnement”. Il est donc normal d’observer une consommation en mode veille.

---

## Facteurs de consommation en veille

La consommation en veille n’est pas une valeur fixe. Elle varie selon la configuration et les conditions de fonctionnement.

### 1. Connexion au réseau

**Mode connecté au réseau (on-grid)**
Lorsque l’appareil est connecté au réseau électrique, certaines fonctions peuvent être supportées par le réseau, ce qui réduit généralement la consommation.

**Mode hors réseau (off-grid)**
Lorsque l’appareil fonctionne hors réseau, il doit assurer lui-même son alimentation, ce qui nécessite davantage de modules actifs et augmente la consommation en veille.

En résumé :

- Connecté au réseau : consommation plus faible grâce au support du réseau
- Hors réseau : consommation plus élevée car l’appareil doit s’auto-alimenter

### 2. Activation du bypass

Lorsque le bypass est activé et que le réseau est disponible, la charge peut être alimentée directement par le réseau et la batterie de l’unité principale. Dans ce cas, le système ne maintient que les circuits de commande, de surveillance et de bypass, ce qui entraîne une consommation généralement plus faible qu’en mode hors réseau actif, mais supérieure au mode veille profonde.

Lorsque le bypass est désactivé en mode hors réseau, l’appareil passe automatiquement en veille profonde afin de réduire la consommation.

En résumé :

- Bypass activé : alimentation directe par le réseau, système en “mode supervision”
- Lorsque le bypass est désactivé, le système est plus susceptible de devoir maintenir le circuit de l’onduleur en veille ou en fonctionnement.


### 3. Activation de la veille profonde

Lorsque la veille profonde est activée, le système passe en mode basse consommation. Sans besoin de charge ou de décharge, certains modules à forte consommation (comme l’onduleur) passent en sommeil, ne laissant actifs que les fonctions de base (surveillance et communication), ce qui réduit fortement la consommation.

En résumé :

- Veille profonde activée : mode économie d’énergie
- Veille profonde désactivée : système prêt à répondre immédiatement, consommation plus élevée


### 4. Présence d’une alimentation auxiliaire AC

L’alimentation auxiliaire AC est un module interne. Les modèles suivants existent dans des versions matérielles équipées de ce module.

| Série | Modèles avec alimentation auxiliaire AC |
| --- | --- |
| SF1200 | SolidFlex 1200 |
| SF/PF2000 | PowerFlex 2000, SolidFlex 2000, PowerFlex 2000Eco, SolidFlex 2000Eco |
| SF/PF3000 | PowerFlex 3000 AC, PowerFlex 3000 Hybrid, SolidFlex 3000 AC, SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC Pro, SolidFlex 3000 Hybrid Pro |
| SF3600 | SolidFlex 3600 AC |

:::note[Remarque]
Les premières versions des modèles PowerFlex 2000 et SolidFlex 2000 ne disposent pas d’alimentation auxiliaire AC.

Une prochaine version de l’application INDEVOLT devrait détecter et indiquer automatiquement si l’unité principale est équipée d’un module d’alimentation auxiliaire AC.
:::

:::info[Éléments alimentés par l’alimentation auxiliaire AC]

- En veille profonde sur réseau, l’alimentation auxiliaire AC peut fournir au total jusqu’à **8 W** à **l’unité principale et au bandeau LED**.
- **Veille profonde** — **L’alimentation auxiliaire AC n’alimente pas les batteries d’extension.** Comptez leur consommation séparément, même si l’unité principale et le bandeau LED consomment ensemble moins de 8 W.
- L’alimentation auxiliaire AC ne fournit aucune puissance lorsque l’unité principale est hors réseau, en fonctionnement ou en veille normale.

:::

Voir les conditions de veille profonde dans la section [Fonctionnement sur réseau](#grid-connected).

---

## Consommation selon le mode de fonctionnement {#consommation-par-état}

Les tableaux détaillent la puissance consommée par les unités principales des séries SF1200, SF/PF2000, SF/PF3000 et SF3600.

:::note

Ces valeurs sont indicatives. La consommation réelle varie selon la température ambiante, l’état des communications et des modules de l’unité principale, la luminosité des voyants ainsi que le type et le nombre de batteries d’extension.

:::

### Fonctionnement sur réseau {#grid-connected}

:::info[Lecture des tableaux]

- La **puissance totale de l’unité principale** exclut le bandeau LED, les batteries d’extension et les charges externes.
- **Veille profonde** — Dans une estimation à capacité maximale, l’alimentation auxiliaire AC couvre les besoins cumulés de l’unité principale et du bandeau LED jusqu’à **8 W**. Les batteries fournissent le complément.
- Le tiret « — » indique que l’alimentation auxiliaire AC ne fournit aucune puissance dans cet état.

:::

#### Bypass activé

Lorsque l’unité principale est raccordée au réseau et que le bypass est activé, le réseau peut alimenter les charges. L’unité principale peut être en fonctionnement, en veille normale ou en veille profonde. En veille normale, certains modules internes restent actifs. L’unité principale peut donc consommer autant qu’en fonctionnement.

| Série | État de l’unité principale | Puissance totale de l’unité principale (W) | Alimentation auxiliaire AC |
| --- | --- | ---: | ---: |
| SF1200, SF/PF2000 | En fonctionnement | **18,1** | — |
| SF1200, SF/PF2000 | Veille normale | **18,1** | — |
| SF1200, SF/PF2000 | Veille profonde | **18,1** | 8 W max. |
| SF/PF3000 | En fonctionnement | **18,1** | — |
| SF/PF3000 | Veille normale | **18,1** | — |
| SF/PF3000 | Veille profonde | **6,1** | 8 W max. |
| SF3600 | En fonctionnement | **34** | — |
| SF3600 | Veille normale | **34** | — |
| SF3600 | Veille profonde | **6** | 8 W max. |

#### Bypass désactivé

Ces valeurs s’appliquent une fois l’appareil **en veille profonde**. Lorsque les appareils SF/PF3000 sont raccordés au réseau, celui-ci commande directement le relais de bypass. Il est donc impossible de désactiver le bypass.

| Série | État de l’unité principale | Puissance totale de l’unité principale (W) | Alimentation auxiliaire AC |
| --- | --- | ---: | ---: |
| SF1200, SF/PF2000 | Veille profonde | **5,1** | 8 W max. |
| SF3600 | Veille profonde | **5** | 8 W max. |

### Fonctionnement hors réseau

Hors réseau, l’alimentation auxiliaire AC est inactive. Lorsque le bypass est activé et que l’onduleur est prêt à fonctionner, l’unité principale consomme généralement plus qu’en veille profonde avec le bypass désactivé.

#### Bypass activé

Ces valeurs s’appliquent lorsque le module de batterie de l’unité principale est actif.

| Série | État de l’unité principale | Puissance totale de l’unité principale (W) |
| --- | --- | ---: |
| SF1200, SF/PF2000, SF/PF3000 | En fonctionnement | **25,1** |
| SF3600 | En fonctionnement | **41** |

:::note

Sur les modèles PowerFlex 2000 et SolidFlex 2000, hors réseau avec le bypass activé, la consommation peut revenir au niveau observé avec le bypass désactivé à la fin du « Compte à rebours avant arrêt en veille » dans les « Paramètres de veille ».

:::

#### Bypass désactivé

Hors réseau, l’appareil peut passer en veille profonde lorsque le bypass est désactivé. Ces valeurs s’appliquent une fois l’appareil **en veille profonde**.

| Série | État de l’unité principale | Puissance totale de l’unité principale (W) |
| --- | --- | ---: |
| SF1200, SF/PF2000, SF/PF3000 | Veille profonde | **5,1** |
| SF3600 | Veille profonde | **5** |

### Voyants et batteries d’extension

Les valeurs des voyants s’appliquent aux **séries SF/PF2000, SF/PF3000 et SF3600**. La série SF1200 (SolidFlex 1200) ne possède pas de bandeau LED. Comptez 0 W pour le bandeau.

| Luminosité | Puissance (W) |
| --- | ---: |
| Luminosité maximale | 3 |
| Demi-luminosité | 1,5 |
| Éteints | 0 |

| Série de batteries d’extension (par batterie) | En fonctionnement (W) | En veille (W) |
| --- | ---: | ---: |
| SFA/PFA, SFA/PFA_G2 | 12 | 2 |
| SFA/PFA_G3, SFA/PFA_G3_PV | 22 | 2,3 |

[Batteries supplémentaires par génération](../overview/product-models.md#battery-pack-generations)

### Estimer la puissance consommée par le système

import StandbyCalculator from "@site/src/components/StandbyCalculator";

<p className="calc-jump"><a href="#standby-calculator">Accéder au calculateur de puissance ↓</a></p>

#### 1. Calculer la puissance totale du système

**Puissance totale du système = puissance de l’unité principale + puissance du bandeau LED + puissance des batteries d’extension**

- **Unité principale** – Relevez la puissance correspondant au modèle et à son état de fonctionnement.
- **Bandeau LED** – Utilisez la valeur correspondant à la luminosité réglée.
- **Batteries d’extension** – Tenez compte du modèle, du nombre et de l’état de fonctionnement des batteries.

:::note[Remarque]

En veille normale sur réseau avec le bypass activé, les batteries alimentent le système de stockage à tour de rôle. La consommation du module à courant continu est donc comptée une seule fois, quel que soit le nombre de batteries d’extension.

:::

#### 2. Calculer la puissance fournie par les batteries

**Puissance fournie par les batteries = puissance totale du système − puissance réellement fournie par l’alimentation auxiliaire AC**

En veille profonde sur réseau, l’alimentation auxiliaire AC, si elle est présente, peut fournir à l’unité principale et au bandeau LED jusqu’à 8 W au total à partir du réseau. Dans tous les autres cas, comptez 0 W pour cette alimentation.

#### 3. Exemple de calcul

Une unité SF/PF3000 équipée d’une alimentation auxiliaire AC est raccordée au réseau, en veille profonde avec le bypass activé. Une batterie d’extension G2 est en veille.

Dans cet exemple, on suppose que l’alimentation auxiliaire AC fournit le maximum possible. L’unité principale et le bandeau LED consomment ensemble 6,1 W lorsque le bandeau est éteint et 6,1 W + 1,5 W = 7,6 W à mi-luminosité. Dans les deux cas, la consommation reste inférieure à 8 W. Seuls les **2 W** de la batterie d’extension G2 en veille sont donc prélevés sur les batteries.

| Poste | Bandeau éteint | Bandeau à mi-luminosité |
| --- | ---: | ---: |
| Puissance totale de l’unité principale | 6,1 W | 6,1 W |
| Consommation du bandeau LED | 0 W | 1,5 W |
| Batterie d’extension G2 (1 en veille) | 2 W | 2 W |
| **Puissance totale en veille** | **8,1 W** | **9,6 W** |
| Alimentation auxiliaire AC (contribution maximale estimée) | 6,1 W | 7,6 W |
| **Puissance fournie par les batteries en veille** | 8,1 − 6,1 = **2 W** | 9,6 − 7,6 = **2 W** |

**L’alimentation auxiliaire AC fournit au maximum 8 W.** Pour estimer la puissance fournie par les batteries, déduisez uniquement la contribution réelle de l’alimentation auxiliaire. Hors réseau ou en son absence, cette contribution est de 0 W.

#### 4. Calculateur de puissance

Sélectionnez ci-dessous votre configuration et le mode de fonctionnement pour estimer la puissance totale du système et la puissance fournie par les batteries.

<StandbyCalculator />

### Appareil éteint

À l’arrêt, le courant typique est de **100 μA** pour l’unité principale et de **100 μA** pour chaque batterie d’extension.
