---
title: "Série SF3600"
description: "Ports, boutons et voyants du SolidFlex 3600 AC"
---

### SolidFlex 3600 AC

<div className="appearance-port-layout">

<img src={require("../img/appearance-3600-ac.png").default} alt="Disposition et numérotation des ports du SolidFlex 3600 AC" width="520" />

| Nº | Fonction |
| --- | --- |
| 1 | LED d'état |
| 2 | Bouton d'alimentation |
| 3 | Port LAN |
| 4 | Port RS485 |
| 5 | Port de raccordement au réseau |
| 6 | PV-IN AC (entrée de couplage CA) |
| 7 | Sortie de secours |
| 8 | Trou de mise à la terre de protection |

</div>

**Interrupteurs et boutons**

| Point | Remarque |
| --- | --- |
| Bouton d'alimentation | Bouton à rappel par ressort. Maintenez-le enfoncé pendant 2 secondes pour allumer ou éteindre l’appareil. L'indicateur s'éteint après une fermeture complète. |
| Autres méthodes de démarrage | Réveillez-vous via AC supporté. |

<span id="panel-controls-and-indicators" />

### Voyants du SolidFlex 3600 AC

La bande LED montre charge, décharge et état de charge (SOC).

| État | Couleur LED | Modèle LED | Affichage du comportement |
| --- | --- | --- | --- |
| Décharge | Bleu | <img src={require("../img/led-3600-ac-discharge.png").default} alt="Les LED bleues s'évanouissent pendant la décharge" width="80" /> | Fades vers le bas par rapport au niveau de charge actuel. |
| Chargement | Vert | <img src={require("../img/led-3600-ac-charge.png").default} alt="LEDs vertes lumière vers le haut pendant la charge" width="80" /> | Allume à 100 % du niveau de charge actuel. |
| Démarrage | Bleu | <img src={require("../img/led-3600-ac-start.png").default} alt="Les lumières bleues se sont répandues du centre au démarrage" width="80" /> | Lumières du centre vers l'extérieur. |
| Arrêt | Bleu | <img src={require("../img/led-3600-ac-shutdown.png").default} alt="Les feux bleus se déplacent vers l'intérieur à l'arrêt" width="80" /> | Lumières des deux extrémités vers le centre. |
| Veille | Bleu | <img src={require("../img/led-3600-ac-standby.png").default} alt="Bleu indique le niveau de charge en attente" width="60" /> | Affiche la charge actuelle. |
| Veille profonde | Bleu (dimm.) | <img src={require("../img/led-3600-ac-deep-standby.png").default} alt="LED bleues dim en attente profonde" width="60" /> | L'appareil entre dans le sommeil profond, la bande diminue et la consommation d'énergie diminue. |
| Batterie basse | Bleu | <img src={require("../img/led-3600-ac-low-battery.png").default} alt="La lumière bleue au bas indique une faible charge" width="60" /> | Batterie presque vide. Recharger dès que possible. |
| Défaut | Rouge | <img src={require("../img/led-3600-ac-fault.png").default} alt="Bande rouge lors d'un défaut" width="60" /> | Consultez l'application INDEVOLT pour connaître les détails des défauts. |

#### Indicateurs de situation

| Indicateur | Icône | Stabilité | Éteint | Flashing |
| --- | --- | --- | --- | --- |
| Wi-Fi/LAN | <img src={require("../img/led-3600-wifi.png").default} alt="Icône Wi-Fi/LAN" width="56" /> | Connexion Wi-Fi ou réseau local | Wi-Fi ou réseau local déconnecté | Mise à jour en cours de l'OTA |
| Fonctionnement connecté au réseau | <img src={require("../img/led-3600-grid.png").default} alt="Icône du réseau électrique" width="56" /> | Réseau connecté | Réseau déconnecté | Défaut du réseau |
| Secours/PV-IN AC | <img src={require("../img/led-3600-backup.png").default} alt="Icône de sauvegarde/PV-IN AC" width="56" /> | Fonctionnement normal | Déconnecté ou désactivé | Défaut de sortie ou d'entrée |
| Compteur/CT | <img src={require("../img/led-3600-meter.png").default} alt="Icône compteur/CT" width="56" /> | Compteur ou CT connecté | Compteur ou CT déconnecté | — |
