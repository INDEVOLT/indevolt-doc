---
title: "Guide de connexion LoRa"
description: "Connexion des périphériques LoRa à votre système de stockage"
---

# Guide de connexion LoRa

## Qu'est-ce que LoRa?

LoRa (Long Range) est une technologie de réseau étendu de faible puissance (LPWAN). La modulation du spectre transmet des signaux sur une bande de fréquences plus large pour une sensibilité élevée au récepteur et une forte résistance aux interférences.

LoRa permet aux appareils de communiquer sur de longues distances sans réseau domestique ni configuration complexe. Il fournit une liaison sans fil dédiée entre les appareils.  

Par exemple, un compteur envoie les données de consommation des ménages au système de stockage, qui ajuste la charge et la décharge en arrière-plan.

**Principales caractéristiques**

- Longue portée. Dans des conditions idéales comme la campagne ouverte, les signaux peuvent parcourir de 10 à 20 km ou plus.
- Faible puissance. Les batteries de capteurs peuvent durer plusieurs années ou même une décennie.
- Une passerelle peut servir des milliers d'appareils.
- Faible coût du module et du déploiement du réseau.


## LoRa et Wi-Fi

Home Wi-Fi fournit Internet rapide pour la navigation et la vidéo, mais utilise plus de puissance. De nombreux appareils perdent la fonctionnalité si le réseau échoue.  

LoRa envoie de petites quantités de données telles que l'utilisation de l'énergie et l'état de l'appareil. Il est plus lent mais a une portée plus longue, utilise peu de puissance et fonctionne même lorsque le réseau domestique est en panne.

Wi-Fi fournit un accès Internet tandis que LoRa permet aux appareils de communiquer directement.


## Cas d'utilisation

- Faible réseau ou couverture Wi-Fi limitée, comme les sous-sols et les greniers
- Brouillage intense, tels que les salles d'équipement et les centrales électriques


## Dispositifs pris en charge

Si le firmware est plus ancien que la version minimale du tableau, mettez-le à jour dans les paramètres de l'appareil dans l'application INDEVOLT.

<table><thead>
  <tr>
    <th>Dispositifs</th>
    <th>Modèle</th>
    <th>Version firmware minimale</th>
  </tr></thead>
<tbody>
  <tr>
    <td rowSpan="5">Unité de stockage</td>
    <td>BK1600</td>
    <td>CMS: V1406.0B.1047</td>
  </tr>
  <tr>
    <td>SolidFlex 1200</td>
    <td>CMS: V140B.09.2035</td>
  </tr>
  <tr>
    <td>SolidFlex 2000<br />PowerFlex 2000<br />SolidFlex 2000 Eco<br />PowerFlex 2000 Eco</td>
    <td>CMS: V1406.07.002B</td>
  </tr>
  <tr>
    <td>PowerFlex 3000 Hybrid<br />PowerFlex 3000 AC<br />SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC</td>
    <td>CMS: V140C.09.3038</td>
  </tr>
  <tr>
    <td>SolidFlex 3600 AC</td>
    <td>CMS: V140C.09.3038</td>
  </tr>
  <tr>
    <td rowSpan="2">Compteur</td>
    <td>MR1-D5-WR</td>
    <td>V1.4.09_R00B.082_M051A_00000037</td>
  </tr>
  <tr>
    <td>MR3-D5-WR</td>
    <td>V1.4.09_R01C.0D2_M0515_00000016</td>
  </tr>
  <tr>
    <td>Lecteur de compteurs infrarouges</td>
    <td>NIR-3</td>
    <td>V1.4.09_R016.082_M0000_0000001E</td>
  </tr>
  <tr>
    <td>Lecteur de compteurs P1</td>
    <td>P1-2WR</td>
    <td>V1.4.06_R021.0B2_MP12WR_000000061</td>
  </tr>
</tbody>
</table>


## Procédure


### Connectez un appareil LoRa

:::info Préparation
Vérifiez d'abord ces conditions.
- L'unité de stockage a été ajoutée dans l'application INDEVOLT et est activée et en ligne.  
- L'appareil LoRa est installé et alimenté.  
:::

1. Dans l'application INDEVOLT, appuyez sur + en haut à droite des appareils et sélectionnez l'appareil à ajouter. Cet exemple utilise un compteur.
   
   <img src={require("./img/click_add_device.png").default} width="200"/>
   <img src={require("./img/select_lora_device.png").default} width="200"/>

2. Scanner le code QR sur le compteur. Une fois reconnu, appuyez sur **Connexion de l'appareil**.
   <img src={require("./img/scan_qr_code.png").default} width="200"/>
   <img src={require("./img/connect_device.png").default} width="200"/>

3. Sélectionner **Connexion sans fil LoRa**, choisissez l'unité de stockage à relier, appuyez sur **Lien** et attendre la connexion.  

   <img src={require("./img/select_lora.png").default} width="210"/>
   <img src={require("./img/select_bind_device.png").default} width="200"/>
   <img src={require("./img/connecting_device.png").default} width="200"/>
   <img src={require("./img/connected_device.png").default} width="200"/>


4. Vérifier la connexion

   Appuyez sur le compteur sous Appareils, puis ouvrez les paramètres en haut à droite<img src={require("./img/settings_icon.png").default} width="30" style={{verticalAlign: "middle"}}/>et sélectionner **Paramètres du réseau**. Vérifier que la méthode de connexion est **Connexion sans fil LoRa**.

   <img src={require("./img/tap_device.png").default} width="210"/>
   <img src={require("./img/device_setting.png").default} width="200"/>
   <img src={require("./img/network_setting.png").default} width="200"/>
   <img src={require("./img/network_info_lora.png").default} width="200"/>

   L'icône en haut à droite de la carte de périphérique indique également Wi-Fi ou LoRa.
   <img src={require("./img/lora_icon.png").default} width="210"/>


### Passer du Wi-Fi à LoRa et inversement

Suivez ces étapes pour changer la connexion.

1. Ouvrez le compteur sous Appareils et touchez les paramètres en haut à droite<img src={require("./img/settings_icon.png").default} width="30" style={{verticalAlign: "middle"}}/>et sélectionner **Paramètres du réseau**. Au robinet inférieur **Modifier la méthode de connexion**.
    <img src={require("./img/tap_device.png").default} width="210"/>
    <img src={require("./img/device_setting.png").default} width="200"/>
    <img src={require("./img/network_setting.png").default} width="200"/>
    <img src={require("./img/switch_connection_method.png").default} width="200"/>

2. Appuyez sur **Connexion de l'appareil** et sélectionner **Connexion Wi-Fi**.
   <img src={require("./img/connect_device.png").default} width="200"/>
   <img src={require("./img/select_wifi.png").default} width="210"/>

3. Choisissez un réseau Wi-Fi, une configuration complète et attendez la connexion.
   <img src={require("./img/configure_wifi.png").default} width="200"/>
   <img src={require("./img/connecting_wifi.png").default} width="200"/>
   <img src={require("./img/connected_wifi.png").default} width="200"/>

4. Retourner aux détails de l'appareil et ouvrir **Paramètres du réseau** pour confirmer que la connexion est maintenant Wi-Fi. 
   <img src={require("./img/network_info_wifi.png").default} width="200"/>
