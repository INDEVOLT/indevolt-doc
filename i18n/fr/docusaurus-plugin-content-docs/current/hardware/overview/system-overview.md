---
title: "Composants du système et fonctionnement"
description: "Composants et principes de fonctionnement des systèmes de stockage INDEVOLT"
---

# Composants du système et fonctionnement

INDEVOLT fournit un stockage d'énergie intelligent pour les maisons et les petites installations.

- Avoir un espace limité pour le stockage de l'énergie  
- Avoir ou prévoir d'installer des panneaux solaires et vouloir utiliser l'énergie de jour la nuit  
- Vous souhaitez bénéficier des tarifs du temps d'utilisation sans panneaux solaires  
- Voulant un meilleur contrôle sur la consommation des ménages  

Entreposez l'électricité maintenant et utilisez-la quand elle est la plus utile.

## Comment fonctionne le système?

Le diagramme utilise **SolidFlex 2000 avec une batterie d'extension SFA1800** pour illustrer les composants, les connexions et les flux d'énergie. Les ports et les caractéristiques varient par modèle. [tableau de compatibilité du modèle](#model-module-compatibility) et comparez votre modèle avec le diagramme pour identifier les connexions et les fonctionnalités supportées.

<div style={{overflowX:"auto"}}>
<svg viewBox="0 0 3840 1578" role="img" aria-label="Flux d'énergie avec entrée solaire directe ou un micro-onduleur sur un port de secours compatible couplé à l'AC." style={{width:"100%",minWidth:"760px",display:"block",background:"white"}}>
  <image href={require("./img/solidflex-2000-energy-flow-v2.png").default} width="3840" height="1578" />
  <g fill="#343b42" fontFamily="Arial, sans-serif" textAnchor="middle">
    <rect x="705" y="205" width="810" height="90" fill="white" />
    <text x="1110" y="267" fontSize="43">Batterie supplémentaire (option)</text>
    <rect x="1960" y="362" width="660" height="90" fill="white" />
    <text x="2290" y="424" fontSize="58">Charge / décharge</text>
    <rect x="985" y="535" width="500" height="90" fill="white" />
    <text x="1235" y="597" fontSize="58">Entrée CC</text>
    <rect x="2360" y="535" width="500" height="90" fill="white" />
    <text x="2610" y="597" fontSize="58">Port réseau</text>
    <rect x="110" y="935" width="780" height="90" fill="white" />
    <text x="500" y="997" fontSize="58">Panneaux PV (option)</text>
    <rect x="2820" y="935" width="550" height="90" fill="white" />
    <text x="3095" y="997" fontSize="52">Circuit domestique</text>
    <rect x="3380" y="935" width="360" height="90" fill="white" />
    <text x="3560" y="997" fontSize="58">Réseau</text>
    <rect x="1820" y="1110" width="590" height="90" fill="white" />
    <text x="2115" y="1172" fontSize="58">Couplage CA</text>
    <rect x="2600" y="1110" width="320" height="90" fill="white" />
    <text x="2760" y="1172" fontSize="58">Secours</text>
    <rect x="1140" y="1418" width="810" height="90" fill="white" />
    <text x="1545" y="1480" fontSize="58">Micro-onduleur</text>
    <rect x="2690" y="1418" width="740" height="90" fill="white" />
    <text x="3060" y="1480" fontSize="58">Prise de secours</text>
    <rect x="3430" y="1418" width="410" height="90" fill="white" />
    <text x="3635" y="1480" fontSize="41">Charge de secours</text>
  </g>
</svg>
</div>

### tableau de compatibilité du modèle {#model-module-compatibility}

| Modèle | Entrée PV directe | Couplage CA | Batterie d'extension | Puissance de secours (EPS) |
| --- | :---: | :---: | :---: | :---: |
| BK1600 | ✅ | ❌ | ❌ | ❌ |
| BK1600 Ultra | ✅ | ✅ | ❌ | ✅ |
| SolidFlex 1200 | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 2000 | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 2000 Eco | ❌ | ✅ | ✅ | ✅ |
| PowerFlex 2000 | ✅ | ✅ | ✅ | ✅ |
| PowerFlex 2000 Eco | ❌ | ✅ | ✅ | ✅ |
| SolidFlex 3000 Hybrid | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 3000 AC | ❌ | ✅ | ✅ | ✅ |
| PowerFlex 3000 Hybrid | ✅ | ✅ | ✅ | ✅ |
| PowerFlex 3000 AC | ❌ | ✅ | ✅ | ✅ |
| SolidFlex 3000 Hybrid Pro | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 3000 AC Pro | ❌ | ✅ | ✅ | ✅ |
| SolidFlex 3600 AC | ❌ | ✅ | ✅ | ✅ |

:::info[Remarque]

✅ Pris en charge, ❌ Non pris en charge. Pour le câblage, les modes de fonctionnement et les limites de puissance voir [Démarrage rapide](../quick-start.md). Pour les cotes de sortie EPS voir [Caractéristiques de l’unité principale](../tech-specs/power-tech-specs.md).

:::

## Composantes du système

Le système comprend les éléments principaux suivants.

:::tip
Les configurations des ports varient. Vérifiez votre modèle spécifique.
:::

### 1. Unité principale

L'unité principale contrôle l'utilisation de l'énergie.

Principales fonctions

- Convertir DC des panneaux solaires ou batteries en AC pour les appareils ménagers
- Décider s'il faut utiliser l'énergie immédiatement, le stocker ou décharger la batterie
- Contrôle en temps réel pour des performances sûres et stables
- Appliquer les limites de puissance et les paramètres de contrôle du réseau
- Communiquer avec l'application via Wi-Fi pour recevoir les paramètres et télécharger les données

### 2. Module de batterie

Les modules de batterie stockent et libèrent de l'énergie.

- Stocker les surplus de production solaire
- Approvisionnement en énergie la nuit, les jours nuageux ou pendant la demande de pointe
- Développer progressivement la capacité avec des modules supplémentaires
- Modules empilables avec l'unité principale pour une installation compacte

Les unités principales compatibles acceptent les batteries d'expansion. BK1600 et BK1600 Ultra ont des batteries intégrées et ne peuvent pas accepter les batteries distantes.

### 3. Panneaux solaires (facultatif)

Les panneaux solaires convertissent la lumière du soleil en électricité et constituent une source d'énergie essentielle.

- Installez-vous sur un balcon ensoleillé, une terrasse ou un autre site approprié
- Approvisionnement des charges domestiques d'abord pendant la journée et stockage de l'énergie excédentaire
- Réduire la dépendance au réseau et réduire les factures d'électricité

Pour les options de connexion solaire par modèle voir [tableau de compatibilité du modèle](#model-module-compatibility).

:::info
Tous les modèles peuvent être utilisés pour le stockage sans panneaux solaires.
:::


### 4. INDEVOLT App

L'application INDEVOLT est l'interface principale de votre système de stockage.

Utilisez l'application pour

- Production de piste, consommation d'énergie et charge de batterie en temps réel
- Définir des stratégies énergétiques telles que les priorités d'autoconsommation et les calendriers de tarification
- Gérer les appareils et mettre à jour le firmware
- Fonctionnement du système de surveillance à tout moment

### 5. Accessoires et composants auxiliaires

Accessoires pour un fonctionnement sûr et stable

- Câbles d'alimentation pour prises de courant. L'alimentation est limitée par la conception du système et les règlements de réseau local.
- Supports de montage et fixations pour une installation sécurisée

Tous les accessoires correspondent à la conception du système pour une compatibilité et un fonctionnement sûr.
