---
title: "Série SF/PF2000"
description: "SolidFlex et PowerFlex 2000 layout, ports, boutons et LED y compris les modèles Eco"
---

Modèles concernés : SolidFlex 2000, PowerFlex 2000, SolidFlex 2000 Eco et PowerFlex 2000 Eco. La figure montre le modèle standard.

<div className="appearance-port-layout">

<img src={require("../img/appearance.png").default} width="480"/>

| Nº | Fonction                                      |
| ---- | ----------------------------------------- |
| 1    | Voyant de fonctionnement                               |
| 2    | Bouton marche/arrêt                                 |
| 3    | Module sans fil                                  |
| 4    | Entrée MC4 PV 1                          |
| 5    | Entrée MC4 PV 2                          |
| 6    | Entrée MC4 PV 3                          |
| 7    | Entrée MC4 PV 4                          |
| 8    | Port de raccordement au réseau                                  |
| 9    | Sortie de secours                                  |
| 10   | Trou de vis du conducteur de protection (section minimale de 4 mm²) |
| 11   | Trou de fixation du support                                |

</div>

:::info
SolidFlex 2000 Eco et PowerFlex 2000 Éco manquent d'entrées solaires DC 4-7. Vérifiez les marquages sur votre appareil pour les autres ports.
:::

**Interrupteurs et boutons**

| Point | Remarque |
| --- | --- |
| Bouton d'alimentation | Maintenez pendant 2 secondes pour activer ou désactiver l'appareil. |
| Réinitialiser Bluetooth et Wi-Fi | Avec l'appareil allumé, maintenez le bouton d'alimentation pendant 10 secondes. |
| Voyant du bouton | Le vert indique un fonctionnement normal. Le rouge signale un défaut du système de gestion de la batterie (BMS). |

<span id="panel-controls-and-indicators" />

### Modèles LED (y compris Eco)

La bande de LED variable utilise des LED à commande individuelle pour afficher l'état de charge (SOC) et les animations d'état.

| État | Couleur LED | Modèle LED | Affichage du comportement |
| --- | --- | --- | --- |
| Démarrage | Bleu | <img src={require("../img/led-starting.png").default} alt="Lumière LED bleue du centre vers l'extérieur" width="160" /> | Lumières du centre vers l'extérieur une fois (2,5 secondes). |
| Veille | Bleu | — | Lumières du bas vers le haut selon l'état de charge. |
| Chargement | Vert | <img src={require("../img/led-charging.png").default} alt="LEDs vertes lumière vers le haut du niveau de charge actuelle" width="160" /> | Lumières vers le haut du niveau de charge actuel. |
| Décharge | Bleu | <img src={require("../img/led-discharging.png").default} alt="Les LED bleues sortent vers le bas du niveau de charge actuel" width="160" /> | Les LED s’éteignent vers le bas à partir du niveau de charge actuel. |
| Arrêt | Bleu | <img src={require("../img/led-shutdown.png").default} alt="Les LED bleues convergent des deux extrémités" width="160" /> | Se déplace des deux extrémités vers le centre une fois (2,5 secondes). |
| Connexion au cloud interrompue | Jaune | <img src={require("../img/led-iot-failure.png").default} alt="Bande jaune déconnectée du nuage" width="47" /> | En attente, la bande affiche la charge du bas vers le haut. Pendant la charge ou la décharge, elle continue à afficher le motif correspondant. |
| Réinitialisation réussie | Bleu | <img src={require("../img/led-reset.png").default} alt="Blue LEDs flash après réinitialisation réussie" width="47" /> | Clignote 3 fois à des intervalles de 500 ms. |
| Défaut | Rouge | <img src={require("../img/led-fault.png").default} alt="Bande rouge indiquant une faille" width="47" /> | Affiche la charge du bas vers le haut. Les indications de défaillance ont la plus haute priorité. |

:::info[Remarque]

Le chargement et la décharge des animations se répètent. Un cycle complet dure 5 secondes, avec une durée minimale de 2 secondes.

:::
