---
title: Remplacement d’un accessoire
description: Vérifiez la compatibilité du module UbiHub, remplacez le module de communication et transférez les paramètres et l’historique dans l’application INDEVOLT.
---

# Remplacement d’un accessoire

## Vérifier la compatibilité avec l’unité principale

Avant tout achat ou démontage, vérifiez que votre modèle figure dans la liste de compatibilité du module UbiHub à installer.

| N° | Accessoire | Modèles compatibles |
| --- | --- | --- |
| 1 | UbiHub | SolidFlex 2000, SolidFlex 2000 Eco, PowerFlex 2000, PowerFlex 2000 Eco |

:::warning

- **Le remplacement du module UbiHub modifie le numéro de série (SN) de l’unité principale.** Notez le SN d’origine avant le remplacement. Remplacez ensuite les deux étiquettes comme indiqué à l’[étape 4](#sn-labels). L’application identifiera l’appareil à l’aide du **nouveau SN**.
- Les premières versions des PowerFlex 2000 et SolidFlex 2000 ne permettent pas de remplacer le module UbiHub. En cas de doute, communiquez le modèle et le SN d’origine à l’[assistance INDEVOLT](https://www.indevolt.com/pages/contact-us) et attendez la confirmation de compatibilité avant de procéder.
:::

## Découvrir le module UbiHub

Ce guide explique comment remplacer le module de communication UbiHub de l’unité principale, mettre à jour les informations de l’accessoire et transférer les paramètres et l’historique dans l’application INDEVOLT.

### Contenu de l’emballage

Vérifiez que l’emballage est intact. À l’aide de l’illustration, contrôlez le modèle, les quantités, le tournevis et les nouvelles étiquettes de numéro de série.

<img src={require("./img/packing_list.png").default} alt="Contenu de l’emballage" width="960"/>

### Ports et modes de communication

Vu de face, le module UbiHub présente en bas le port **LAN** à gauche et le port **RS485** à droite. Les deux prises sont de type RJ45. Vérifiez les marquages pour éviter toute confusion.

<div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'1rem 2rem',marginBottom:'1.5rem'}}>
  <div style={{flex:'1 1 14rem',display:'flex',justifyContent:'center',overflow:'hidden',background:'white',borderRadius:'0.5rem'}}>
    <img src={require("./img/ubihub_front.jpg").default} alt="Ports et modes de communication" style={{width:'14rem',height:'22rem',objectFit:'cover',transform:'scale(1.48)'}} />
  </div>
  <div style={{flex:'3 1 24rem',minWidth:0}}>
    {[
      ['LAN','Connexion par câble à un routeur ou à un commutateur','Connexion filaire','#lan'],
      ['RS485','Connexion par câble à d’autres appareils INDEVOLT compatibles RS485','Câblage','#rs485'],
      ['Wi-Fi','Connexion au réseau Wi-Fi domestique','Configurer le réseau','https://docs.indevolt.com/fr/docs/app/add-device/#%C3%A9tape-3--configurez-le-r%C3%A9seau'],
      ['LoRa','Connexion sans fil à des appareils LoRa tels que des compteurs','Associer les appareils','https://docs.indevolt.com/fr/docs/hardware/technical-note/lora/#proc%C3%A9dure'],
      ['Bluetooth LE','Connexion directe au téléphone via Bluetooth LE sans réseau domestique','Connexion directe','https://docs.indevolt.com/fr/docs/app/profile/#8-connexion-directe-%C3%A0-lappareil']
    ].map(([name,usage,label,url],i) => (
      <div key={name} style={{padding:'0.75rem 0',borderTop:i?'1px solid var(--ifm-color-emphasis-200)':'none'}}>
        <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',flexWrap:'wrap',gap:'0.5rem'}}>
          <strong>{name}</strong>
          <a href={url} style={{fontSize:"0.9rem",whiteSpace:"nowrap"}}>{label} <span aria-hidden="true">→</span></a>
        </div>
        <div style={{marginTop:'0.15rem',color:'var(--ifm-color-emphasis-800)'}}>{usage}</div>
      </div>
    ))}
  </div>
</div>

## Procédure de remplacement

### Étape 1. Préparation

:::warning[Coupez l’alimentation avant le démontage]
Suivez les consignes d’arrêt de votre modèle dans [Mise en marche et arrêt](../basic/power-on-off.md) pour déconnecter les entrées externes et éteindre l’appareil. Vérifiez qu’il est hors tension avant le démontage.
:::

### Étape 2. Retirer l’ancien module

**1. Retirer les six vis**

Retirez les six vis de fixation avec le tournevis fourni.

> Conservez les vis pour installer le nouveau module.

<img src={require("./img/remove_screws.png").default} alt="Retirer les six vis" width="360"/>

**2. Retirer l’ancien module**

Tirez doucement le module dans l’axe du logement.

<img src={require("./img/remove_module.png").default} alt="Retirer l’ancien module" width="360"/>

**3. Débrancher le câble de communication**

Maintenez la languette du connecteur enfoncée et débranchez doucement le câble.

<img src={require("./img/unplug_cable.png").default} alt="Débrancher le câble de communication" width="360"/>

:::tip
Vérifiez que les trous de fixation du nouveau module correspondent à ceux du logement. Sinon, interrompez l’installation et contactez l’assistance. Ne forcez pas.

<img src={require("./img/model_confirmation.png").default} alt="Vérifiez que les trous de fixation du nouveau module correspondent à ceux du logement" width="360"/>
:::

### Étape 3. Installer le nouveau module

**1. Brancher le câble de communication**

Branchez le câble au port correspondant du nouveau module et vérifiez sa fixation.

<img src={require("./img/connect_cable.png").default} alt="Brancher le câble de communication" width="360"/>

**2. Insérer le nouveau module**

Alignez le module avec le logement et poussez-le doucement jusqu’au fond.

<img src={require("./img/install_module.png").default} alt="Insérer le nouveau module" width="360"/>

**3. Fixer le module**

Remettez les six vis en place et serrez-les avec le tournevis.

<img src={require("./img/fasten_screws.png").default} alt="Fixer le module" width="360"/>

**4. Vérifier l’installation**

Vérifiez les points suivants.

* Le module est entièrement inséré.
* Toutes les vis sont bien serrées.
* Le couvercle est bien fixé et ne bouge pas.

<img src={require("./img/check_installation.png").default} alt="Vérifier l’installation" width="360"/>

### Étape 4. Apposer les nouvelles étiquettes de numéro de série {#sn-labels}

Recouvrez le numéro de série (SN) d’origine aux deux emplacements ci-dessous avec les étiquettes fournies. Laissez les autres informations de la plaque signalétique visibles. L’application utilisera le nouveau SN pour identifier l’appareil.

* Étiquette d’origine en haut à droite de l’appareil

  <img src={require("./img/cover_sn1.png").default} alt="Étiquette d’origine en haut à droite de l’appareil" width="720"/>

* SN d’origine sur la plaque signalétique latérale

  <img src={require("./img/cover_sn2.png").default} alt="SN d’origine sur la plaque signalétique latérale" width="600"/>


## Terminer le remplacement dans l’application

Après avoir vérifié la fixation, rallumez l’appareil selon les instructions de votre modèle. Activez le Bluetooth du téléphone et gardez-le près de l’appareil pendant toute l’opération.

### 1. Mettre à jour les informations de l’accessoire

1. Dans l’application INDEVOLT, ouvrez les paramètres de l’appareil concerné et appuyez sur **Accessory Replacement** (Remplacement d’un accessoire).
2. Scannez le **code QR du nouveau module**.
3. Appuyez sur **Next** (Suivant), vérifiez les informations sur l’écran **Replacement Confirmation** (Confirmation du remplacement) et appuyez sur **OK** si elles sont exactes.
4. Attendez que le système mette à jour les informations de l’accessoire et transfère automatiquement les paramètres de l’appareil, y compris ceux du groupe, de la source de charge et des appareils associés.
5. Une fois la mise à jour confirmée, appuyez sur **Next** (Suivant).

<img src={require("./img/accessory_replacement.png").default} alt="Remplacement d’un accessoire" width="240"/>
<img src={require("./img/scan_qr_code.png").default} alt="Scannez le code QR du nouveau module" width="240"/>
<img src={require("./img/accessory_info.png").default} alt="Mettre à jour les informations de l’accessoire" width="240"/>
<img src={require("./img/confirm_replacement.png").default} alt="Appuyez sur Next (Suivant), vérifiez les informations sur l’écran Replacement Confirmation (Confirmation du remplacement) et appuyez sur OK si elles sont exactes" width="240"/>
<img src={require("./img/connect_accessory.png").default} alt="Attendez que le système mette à jour les informations de l’accessoire et transfère automatiquement les paramètres de l’appareil, y compris ceux du groupe, de la source de charge et des appareils associés" width="240"/>
<img src={require("./img/connect_accessory_success.png").default} alt="Une fois la mise à jour confirmée, appuyez sur Next (Suivant)" width="240"/>

### 2. Transférer l’historique

Le transfert de l’historique est distinct de celui des paramètres. Choisissez une option.

- **Transférer maintenant.** Appuyez sur **Start Migration** (Démarrer la migration). Le transfert se fait automatiquement dans le cloud. Vous pouvez quitter cette page.
- **Transférer plus tard.** Appuyez sur **Skip** (Ignorer). Lancez ensuite le transfert depuis l’[historique des remplacements](#history).

<img src={require("./img/data_sync.png").default} alt="Transférer l’historique" width="240"/>
<img src={require("./img/skip_data_sync.png").default} alt="Transférer plus tard" width="240"/>

### 3. Reconnecter l’appareil au réseau

Pour le Wi-Fi, saisissez le nom du réseau (SSID) et le mot de passe, appuyez sur **Set Up** (Configurer) et attendez la confirmation de connexion.

Pour un réseau filaire, consultez [Connexion LAN](#lan).

<img src={require("./img/wifi_settings.png").default} alt="Reconnecter l’appareil au réseau" width="240"/>
<img src={require("./img/wifi_connected.png").default} alt="Reconnecter l’appareil au réseau" width="240"/>

### 4. Vérifier le remplacement et consulter l’historique {#history}

Dans **Settings** > **Accessory Replacement**, ouvrez **Replacement History** (Historique des remplacements).

- Repérez l’opération à l’aide de son horodatage et vérifiez que les paramètres ont bien été transférés.
- Vérifiez ici la progression et le résultat du transfert de l’historique. Si vous l’avez ignoré, appuyez sur **Start Migration** dans l’entrée correspondante.
- Revenez à la page de l’appareil. Vérifiez sa connexion, les paramètres du groupe, la source de charge et les appareils associés.

<img src={require("./img/replacement_history.png").default} alt="Vérifier le remplacement et consulter l’historique" width="240"/>

## Connexion de périphériques

Seuls les ports LAN et RS485 nécessitent un câblage. Avec un câble préassemblé adapté aux deux ports, aucun sertissage n’est nécessaire.

:::warning[Coupez l’alimentation avant le câblage]
Vérifiez que l’appareil est hors tension avant le câblage. Ne le rallumez qu’une fois le câblage terminé. Vérifiez les marquages et ne confondez jamais LAN et RS485.
:::

### 1. Connexion LAN {#lan}

Reliez le port **LAN** du module UbiHub à un routeur ou à un commutateur avec un câble Ethernet. Après la remise en marche, vérifiez la connexion réseau.

Pour lire les données ou commander l’appareil sur le réseau local, consultez [Utilisation de Modbus](https://docs.indevolt.com/fr/docs/hardware/open-data/modbus/#4-utilisation).

### 2. Connexion RS485 {#rs485}

Reliez le port **RS485** du module UbiHub au port **RS485** d’un autre appareil INDEVOLT compatible RS485.

#### Brochage du port RS485 (RJ45) {#rs485-pins}

Consultez cette section uniquement pour fabriquer ou rallonger un câble RS485. **Ce tableau concerne uniquement le port RS485 du module UbiHub et ne s’applique pas au port LAN.**

Broches RJ45 et couleurs T568B

> De gauche à droite figurent les couleurs par broche, l’orientation des broches 1 à 8 et les huit conducteurs du câble.

Affectation des broches

| Broche | Désignation | Fonction |
| --- | --- | --- |
| 1 | GND | Masse du blindage |
| 2 | GND | Masse du blindage |
| 3 | N.C. | Non utilisée |
| 4 | RS485 A | Signal différentiel RS485 A |
| 5 | RS485 B | Signal différentiel RS485 B |
| 6 | N.C. | Non utilisée |
| 7 | DC 5 V | Alimentation externe, courant de fonctionnement maximal de 200 mA |
| 8 | DC 5 V | Alimentation externe, courant de fonctionnement maximal de 200 mA |

:::note
Les couleurs illustrées suivent la convention T568B à titre d’exemple. Vérifiez les numéros et reliez les broches 4 (A) et 5 (B) respectivement aux bornes A et B de l’appareil externe.

Un câble à paires torsadées blindé est recommandé. Les broches 1 et 2 servent à la mise à la masse du blindage.
:::
