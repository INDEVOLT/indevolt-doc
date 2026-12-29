---
title: "Dispositifs de surveillance de la charge"
description: "Configurez la surveillance de la charge afin qu'INDEVOLT puisse ajuster la sortie à la demande en temps réel."
---

# Dispositifs de surveillance de la charge

Les prises intelligentes, les compteurs intelligents ou les lecteurs de compteurs fournissent des données de consommation en temps réel afin que le système de stockage puisse ajuster la charge et la décharge au fur et à mesure que la demande change.

## Pourquoi surveiller les charges ?

Sans surveillance, le système n'a pas de données de charge en temps réel et fonctionne à une puissance définie ou selon un calendrier.

- Il ne peut pas ajuster automatiquement l'énergie au fur et à mesure que la demande des ménages change.  
- Le chargement et la décharge suivent des réglages d'alimentation fixes ou un calendrier.   

Effets possibles

- **Décharge excessive** → L'énergie retourne au réseau. 
- **Décharge insuffisante** → Le ménage puise toujours l'énergie du réseau alors que la capacité de la batterie ne fonctionne pas.

:::tip
La rétroaction de charge en temps réel permet au système d'ajuster la charge et la puissance de décharge.
:::

## Quels appareils peuvent surveiller les charges? {#supported-http-devices}

Choisissez un appareil en fonction des charges que vous souhaitez surveiller.

### Prises intelligentes

| Marque | Type | Modèle |
| --- | --- | --- |
| Shelly | Socket | Shelly Plug<br />Shelly Plug S Gen3 |
| SOLARMAN | Socket | SP-2W-EU |
| INDEVOLT | Socket | SP16 |

Pour un contrôle précis **un seul circuit ou certains appareils** Seulement.

**Fonctions**

- Mesurer la consommation à la prise en temps réel  
- Puissance de décharge correspondant à la charge connectée  
- Ne fournir que les appareils sur cette prise sans affecter les autres circuits  

### Compteurs intelligents {#smart-meter}

| Marque | Type | Modèle |
| --- | --- | --- |
| Shelly | Compteur monophasé | Shelly Pro EM |
| SOLARMAN | Compteur monophasé | MR1-D5-WR<br />MR1-D5-W |
| Shelly | Compteur triphasé | Shelly 3EM<br />Shelly Pro 3 EM (400)<br />Shelly Pro 3EM 3CT 63 |
| SOLARMAN | Compteur triphasé | MR3-D5-WR<br />MR3-D5-W<br />MR3-D4-WRE<br />MR3-D4-WE |
| INDEVOLT | Compteur monophasé | SMD1 |
| INDEVOLT | Compteur triphasé | SMD3 |

Pour les utilisateurs qui veulent gérer **consommation d'énergie dans toute la maison**. - Oui.

**Fonctions**

- Mesurer la demande totale des ménages en temps réel  
- Identifier les importations et les exportations du réseau  
- Régler automatiquement la puissance à partir des lectures du compteur pour atteindre **exportation zéro** ou maximisez l'autoconsommation


### Lecteurs de compteurs

| Marque | Type | Modèle |
| --- | --- | --- |
| Ecotracker | Lecteur de compteurs infrarouges | EcoTracker IR |
| Stromleser | Lecteur de compteurs infrarouges | stormleser.one |
| SOLARMAN | Lecteur de compteurs infrarouges | NIR-12-EU<br />NIR-32-EU |
| Homewizard | Lecteur de compteurs P1 | HWE-P1 |
| SOLARMAN | Lecteur de compteurs P1 | P1-2W<br />P1-2W-C |

Une option pour les compteurs sans connexion directe au réseau.

**Comment ça marche**

- Le système de stockage n'a pas de connexion directe au compteur.  
- Un lecteur récupère les données du compteur.  
- Le système ajuste la puissance en fonction de ces lectures.  

## Mise en place d'une surveillance de la charge {#link-devices}

:::info Préparation
Avant de relier les appareils, vérifiez les conditions suivantes.

- L'unité de stockage et l'appareil à relier (branche intelligente, compteur ou lecteur) **appartiennent à la même maison**
- Tous les périphériques liés **sont allumés et en ligne**

Pour ajouter un périphérique, voir [Ajouter un périphérique](../../app/add-device.md)
:::

1. Dans l'application INDEVOLT, ouvrir **Dispositifs** et appuyez sur l'unité de stockage pour ouvrir **Détails du périphérique**
2. En bas, tapotez **+ Ajouter un sous-appareil**
3. Sélectionnez l'appareil dans la liste des appareils disponibles.
4. Appuyez sur **Lien** et attendre que l'installation se termine.

<img src={require("../energy-mode/img/select_device.png").default} width="240"/>
<img src={require("../energy-mode/img/device_info.png").default} width="240"/>
<img src={require("./img/link_device.png").default} width="240"/>


Le périphérique lié apparaît au bas de la page de détails. Appuyez sur sa carte pour voir la puissance en temps réel, le statut d'exploitation et les données historiques.
<img src={require("./img/device_linked.png").default} width="240"/>
