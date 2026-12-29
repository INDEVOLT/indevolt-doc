---
title: "Série BK1600"
description: "BK1600 et BK1600 Ultra disposition, ports, commandes et indicateurs"
---

S'applique à BK1600 et BK1600 Ultra.

<div className="appearance-port-layout">

<img src={require("../img/appearance-bk1600.png").default} alt="Numéros de disposition et de port BK1600" width="520" />

| Nº | Fonction |
| --- | --- |
| 1 | Interrupteur à bascule |
| 2 | Interrupteur rotatif |
| 3 | Sortie CA |
| 4 | Deux entrées PV |
| 5 | Port de raccordement au réseau |
| 6 | Indicateurs DEL |
| 7 | Poignée |

</div>

**Interrupteurs et boutons**

Pour démarrer l’appareil, placez l’interrupteur à bascule sur ON, puis tournez le sélecteur rotatif sur ON-GRID ou PORTABLE. Pour arrêter l’appareil, tournez le sélecteur rotatif sur OFF. Pour forcer l’arrêt, placez l’interrupteur à bascule sur OFF.

### Indicateurs du Groupe

<img src={require("../img/bk1600-manual-led.png").default} alt="BK1600 indicateurs de panneaux 1 à 7" width="480" />

| Nº | Dénomination | Remarque |
| --- | --- | --- |
| 1 | Indicateur de charge | Chaque segment représente 25 % de la charge (0–25 %, 26–50 %, 51–75 % et 76–100 %). Pendant la charge, les segments correspondants clignotent successivement. Pendant la décharge, seul le segment du niveau actuel clignote. |
| 2 | Indicateur solaire | Le voyant reste allumé pendant la charge solaire et éteint le reste du temps. |
| 3 | Voyant de raccordement au réseau | Le voyant reste allumé en mode raccordé au réseau. Il est éteint lorsque l’appareil est à l’arrêt ou hors réseau. |
| 4 | Voyant de décharge CA (BK1600) / voyant de prise CA (BK1600 Ultra) | BK1600 : le voyant reste allumé pendant la décharge en mode PORTABLE.<br />BK1600 Ultra : il s’allume lorsque la prise CA est disponible. |
| 5 | Indicateur du compteur | Le voyant reste allumé lorsque le compteur est connecté, clignote pendant la connexion et s’éteint en cas d’échec. |
| 6 | Voyant IoT | Le voyant reste allumé si la connexion est établie. En cas d’échec, il reste éteint ou clignote. |
| 7 | Indicateur de puissance | Le voyant reste vert en fonctionnement normal et rouge en cas de défaut. Il est éteint lorsque l’appareil est à l’arrêt. |
