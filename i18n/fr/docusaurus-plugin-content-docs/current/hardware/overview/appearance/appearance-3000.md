---
title: "Série SF/PF3000"
description: "SolidFlex et PowerFlex 3000 mise en page, ports, boutons et LED (Hybrid, AC et Pro)"
---

Modèles concernés : SolidFlex 3000 Hybrid, PowerFlex 3000 Hybrid, SolidFlex 3000 Hybrid Pro, SolidFlex 3000 AC, PowerFlex 3000 AC et SolidFlex 3000 AC Pro.

<div className="appearance-port-layout">

<img src={require("../img/appearance-3000.png").default} alt="SF/PF3000 numéros de disposition et de port" width="520" />

| Nº | Fonction |
| --- | --- |
| 1 | LED d'état |
| 2 | Bouton d'alimentation |
| 3 | Module sans fil |
| 4 | Port de recharge PV |
| 5 | Port de recharge PV |
| 6 | Port de recharge PV |
| 7 | Port de recharge PV |
| 8 | Port de raccordement au réseau |
| 9 | Sortie de secours |
| 10 | Trou de mise à la terre de protection |
| 11 | Trou de fixation du support |
| 12 | Port LAN |
| 13 | Port RS485 |

</div>

:::info
La figure montre le modèle Hybrid. Les modèles AC et AC Pro n’ont pas d’entrées PV CC 4–7. Vérifiez les marquages de l’appareil.
:::

**Interrupteurs et boutons**

| Point | Remarque |
| --- | --- |
| Bouton d'alimentation | Maintenez pendant 2 secondes pour activer ou désactiver. La bande LED montre l'animation correspondante. |
| Voyant du bouton | Le vert indique un fonctionnement normal. Le rouge signale un défaut du système de gestion de la batterie (BMS). |

<span id="panel-controls-and-indicators" />

### Modèle LED

Modèles concernés : SolidFlex 3000 Hybrid, SolidFlex 3000 AC, PowerFlex 3000 Hybrid, PowerFlex 3000 AC, SolidFlex 3000 Hybrid Pro et SolidFlex 3000 AC Pro. La figure montre SolidFlex 3000 Hybrid.

| État | Couleur LED | Modèle LED | Affichage du comportement |
| --- | --- | --- | --- |
| Démarrage | Bleu | <img src={require("../img/led-3000-start.png").default} alt="Lumière LED bleue du centre vers l'extérieur" width="160" /> | Lumières du centre vers l'extérieur une fois (2,5 secondes). |
| Chargement | Vert | <img src={require("../img/led-3000-charge.png").default} alt="Les LED vertes se déplacent à partir du niveau de charge actuel" width="160" /> | Lumières vers le haut du niveau de charge actuel. |
| Décharge | Bleu | <img src={require("../img/led-3000-discharge.png").default} alt="Les LED bleues descendent du niveau de charge actuel" width="160" /> | Les LED s’éteignent vers le bas à partir du niveau de charge actuel. |
| Arrêt | Bleu | <img src={require("../img/led-3000-shutdown.png").default} alt="Les LED bleues convergent des deux extrémités" width="160" /> | Se déplace des deux extrémités vers le centre une fois (2,5 secondes). |
| Défaut | Rouge | <img src={require("../img/led-3000-fault.png").default} alt="Les LED rouges indiquent un défaut" width="40" /> | Affiche l'état de charge (SOC) de bas en haut. Les indications de défaillance ont la plus haute priorité. |

:::info[Remarque]

Le chargement et la décharge des animations se répètent. Un cycle complet dure 5 secondes, avec une durée minimale de 2 secondes.

:::
