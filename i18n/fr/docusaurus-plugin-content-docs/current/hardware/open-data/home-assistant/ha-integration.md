---
title: "Guide de l'intégration"
description: "Connectez INDEVOLT à Home Assistant pour la surveillance et l'automatisation locales."
toc_max_heading_level: 2
---

:::info[Remarque]

Home Assistant explique les termes techniques avec des accents pointillés. Des exemples pour les systèmes de stockage suivent.

| Durée | Remarque |
| --- | --- |
| SOC | Charge de batterie restante en pourcentage de la capacité utilisable. |
| MPPT | Le suivi maximal du point de puissance optimise la sortie solaire. |
| Voc | Tension en circuit ouvert d'un panneau solaire sans charge connectée. |
| CT | Transformateur de courant pour mesurer le courant de ligne. |
| Couplage CA | Connexion entre une installation solaire et un stockage via le côté AC. |
| Dépassement | Les puissances du réseau se chargent directement lorsque les conditions d'exploitation le permettent. |

:::

## Préalables {#prerequisite}

### 1️⃣ Environnement Home Assistant

Installez Home Assistant en suivant le [guide officiel de l'installation](https://www.home-assistant.io/installation/) avant de poursuivre.


### 2️⃣ Même réseau local

L'appareil et le serveur Home Assistant doivent partager un réseau local.


### 3️⃣ Trouver l’adresse IP de l’appareil

Puissance sur le dispositif INDEVOLT et vérifier qu'il a une adresse IP. Utilisez l'une des méthodes suivantes.

**Méthode 1 – Routeur**

Connectez-vous au routeur et trouvez l'adresse IP dans la liste des appareils connectés.


**Méthode 2 – Application INDEVOLT**

Ouvrez les paramètres de l'appareil dans l'application.

<img src={require("../img/select-network.png").default} width="240"/>
<img src={require("../img/view_ip.png").default} width="240"/>


**Méthode 3 – Diffusion UDP (avancée)**

1. Connectez l'ordinateur au même réseau local que l'appareil Wi-Fi.  
2. Ouvrez l'outil de débogage réseau.  
3. Sélectionner **UDP** Protocole.  
4. Sélectionnez l'ajout local d'hôte.  
5. Définir le port hôte local à **10000**.  
6. Appuyez sur **Open**.  

<img src={require("../img/udp-settings.png").default} width="120"/>

7. Sous Remote, entrez l'adresse et le port de diffusion. **255.255.255.255:8099**  

<img src={require("../img/set-udp-remote.png").default} width="480"/>

8. Saisissez la commande AT dans la boîte de message. **AT+IGDEVICEIP**  
9. Appuyez sur **Send**.  

<img src={require("../img/send-at-command.png").default} width="360"/>

10. Les périphériques INDEVOLT sur le même réseau retournent leur adresse IP et leur numéro de série (SN).

<img src={require("../img/udp-message.png").default} width="360"/>


### 4️⃣ Activer l’API locale

Vérifiez que l'API locale est activée sur le périphérique INDEVOLT.

OpenData a trois modes. Cette intégration ne prend actuellement en charge que **HTTP** mode.

- HTTP
- HTTP Digest
- HTTPS (pas encore pris en charge)

Configurez l'API locale dans l'application INDEVOLT.

<img src={require("../img/profile_page.png").default} width="200"/>
<img src={require("../img/scan_qr_code.png").default} width="200"/>
<img src={require("../img/connect_device.png").default} width="200"/>
<img src={require("../img/device_connected.png").default} width="200"/>
<img src={require("../img/select_local_api2.png").default} width="200"/>
<img src={require("../img/select_http.png").default} width="200"/>
<img src={require("../img/http.png").default} width="200"/>


### 5️⃣ Versions de micrologiciel requises

Vérifiez que votre firmware répond ou dépasse les versions minimales ci-dessous.

| Modèle | firmware minimum supporté |
| ---- | ---------------- |
| BK1600 / BK1600 Ultra          | V1.3.0A_R006.072_M4848_00000039     |
| SolidFlex 1200 | CMS: V140B.09.2035 |
| SolidFlex 2000/PowerFlex 2000 | CMS: V1406.07.002E   |
| SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC<br />PowerFlex 3000 Hybrid<br />PowerFlex 3000 AC<br />SolidFlex 3000 AC Pro<br />SolidFlex 3000 Hybrid Pro | CMS: V140E.09.303D |


## Étape 1. Télécharger l'intégration INDEVOLT {#step1}

1. Visitez le [Dépôt GitHub](https://github.com/INDEVOLT/homeassistant-indevolt).
2. 2. Cliquez sur **Code** > **Download ZIP**.  
    <img src={require("../img/download-zip.png").default} width="240"/>

3. Extraire localement le fichier ZIP.

## Étape 2. Localiser le répertoire de configuration {#step2}

- Home Assistant OS enregistre la configuration dans `/config`.
- Pour Home Assistant Container, localisez `configuration.yaml` pour trouver le répertoire de configuration.

:::tip

Le répertoire doit contenir le `configuration.yaml` fichier.

```
configuration directory/
└── configuration.yaml
```
:::


## Étape 3. Créer le répertoire d'intégrations personnalisées {#step3}

1. Ouvrir `config directory`.
2. Crée la `custom_components` répertoire si manquant.

```
config directory/
├── custom_components/
└── configuration.yaml
```

:::info
Placez toutes les intégrations personnalisées sous `custom_components` pour que Home Assistant les détecte.
:::

## Étape 4. Ajouter des fichiers d'intégration {#step4}

Copier l'intégralité du dossier indevolt extrait dans `custom_components` . - Oui.

```
config directory/
└── custom_components/
    ├── indevolt/
       ├── __init__.py
       ├── manifest.json
       ├── ...
```

## Étape 5. Redémarrer Home Assistant {#step5}

1. Dans l'interface web, sélectionnez **Settings** > **System**.
   <img src={require("../img/select-ha-settings.png").default} width="720"/>

2. Cliquez sur l'icône de redémarrage en haut à droite.
    <img src={require("../img/click-restart-icon.png").default} width="480"/>

3. Appuyez sur **Restart Home Assistant**.
    <img src={require("../img/restart-ha.png").default} width="360"/>
   
4. Appuyez sur **RESTART**.
    <img src={require("../img/click-restart.png").default} width="360"/>
   

## Étape 6. Ajouter l’intégration à Home Assistant {#step6}

1. Après le redémarrage, ouvrez l'interface web et sélectionnez **Settings** > **Devices & services**.
   <img src={require("../img/select-device-service.png").default} width="720"/>

2. En bas à droite, cliquez **+ADD INTEGRATION**.
   <img src={require("../img/add-integration.png").default} width="180"/>

3. Rechercher l'intégration **indevolt**.
   <img src={require("../img/search-integration.png").default} width="360"/>

4. Configuration
   - **host** Adresse IP du périphérique depuis le routeur ou l'application.
   - **scan_interval** Intervalle de mise à jour. Recommandé 5 à 30 secondes, par défaut 30 secondes.

    <img src={require("../img/set-integration.png").default} width="300"/>

5. Appuyez sur **Submit** Terminez l'installation.  

6. Le module d'alimentation et les détails de la batterie apparaissent. **Skip and Finish** pour terminer l'installation.  

   - Chaque module d'alimentation supporte jusqu'à 5 batteries.  
   - Les champs pour les piles manquantes ne montrent aucun.  
   - Les piles connectées affichent leurs numéros de série (SN) pour identification.  

   <img src={require("../img/finish.png").default} width="360"/>

## Intégration de la vue {#view-integration}

Ouvrez l'intégration INDEVOLT. Après une configuration réussie, vous verrez des périphériques et des entités.
  <img src={require("../img/view-integration.png").default} width="360"/>
  <img src={require("../img/view-device.png").default} width="720"/>


## Mettre à jour l'intégration

1. Téléchargez le dernier paquet d'intégration.  
2. Remplacer les fichiers dans `custom_components`/`indevolt` . - Oui.  
3. Ouvrez le menu à trois points à côté de l'appareil existant et sélectionnez **Delete** pour enlever l'appareil.  

   <img src={require("../img/delete-device.png").default} width="720"/>

4. Redémarrez Home Assistant.  
5. Appuyez sur **Add Entry** et répétez la procédure de configuration pour ajouter le périphérique à nouveau.


## Créer une automatisation pour le contrôle en temps réel

1. Ouvrir **Settings** > **Automations & Scenes**.  

   <img src={require("../img/automation.png").default} width="720"/>

2. Cliquez sur le bouton en bas à droite **+ Create Automation**.  

   <img src={require("../img/create-automation1.png").default} width="720"/>

3. Sélectionner **Create New Automation**.  

   <img src={require("../img/create-automation2.png").default} width="360"/>

4. Appuyez sur **+ Add Trigger** et configurer les déclencheurs selon les besoins.  

   <img src={require("../img/new-automation.png").default} width="540"/>

5. Appuyez sur **+ Add Action** Configurez l'action du périphérique.  

6. Recherche pour le mode et sélection **Set SolidFlex2000/PowerFlex2000 Work Mode**(exemple).  

   <img src={require("../img/search-mode.png").default} width="360"/>

7. Sous **Target** cliquer **+ Choose Device** et sélectionnez l'appareil dans la liste.  

   <img src={require("../img/choose-target1.png").default} width="720"/>
   <img src={require("../img/choose-target2.png").default} width="360"/>

8. Sous **Work Mode** Sélectionner **Real-Time Control** et configurer **Status**, **Power** et **Target SOC**.  

   <img src={require("../img/set-mode1.png").default} width="360"/>
   <img src={require("../img/set-mode2.png").default} width="360"/>

9. Appuyez sur **Save** pour terminer l'automatisation.


## FAQ

| Numéro             | Solution                                                                 |
| -------------------- | -------------------------------------------------------------------------- |
| Intégration manquante des résultats de recherche | Vérifiez le chemin du dossier `custom_components`/`indevolt`                             |
| Périphérique inaccessible         | 1. Vérifier l'adresse IP.<br />2. Vérifier la connectivité du réseau.                                 |
| Aucune donnée d'entité           | 1. Vérifier la puissance du dispositif.<br />2. Vérifier la connectivité du réseau.<br />3. Vérifier les journaux pour détecter les erreurs. |
