---
title: "Démarrage rapide"
description: "Installation et première utilisation des systèmes de stockage d'énergie INDEVOLT"
---

# Démarrage rapide

Suivez les instructions d'installation et de démarrage du modèle sur la plaque signalétique.

- [Série BK1600](#quick-start-bk1600)
- [Série SF1200](#quick-start-1200)
- [Séries SF/PF2000 et SF/PF3000](#quick-start-2000-3000)
- [Série SF3600](#quick-start-3600)

:::warning[Attention]
Avant de commencer, lisez [Informations de sécurité](./safety.md).
:::

## Série BK1600 {#quick-start-bk1600}

Les deux BK1600 et BK1600 Ultra ont une batterie intégrée.

### Contenu de l’emballage {#packing-list-bk1600}

BK1600 et BK1600 Ultra comprennent l'unité principale, le manuel d'utilisation, le câble d'alimentation AC, le câble MC4 à PV et l'outil de suppression MC4. L'illustration montre BK1600.

<div style={{ position: 'relative', width: '480px', maxWidth: '100%', containerType: 'inline-size' }}>
  <img src={require("./img/packing-bk1600.png").default} alt="BK1600 et accessoires" style={{ display: 'block', width: '100%', margin: 0 }} />
  <figure style={{ position: 'absolute', inset: '0 4% 0 56%', margin: 0, textAlign: 'center' }}>
    <img src={require("./img/cigarette-lighter-to-pv-cable.png").default} alt="" style={{ position: 'absolute', top: '83%', left: '50%', transform: 'translate(-50%, -50%)', width: '82%', margin: 0 }} />
    <figcaption style={{ position: 'absolute', top: '92.5%', width: '100%', color: 'var(--ifm-color-emphasis-700)', fontSize: '2.65cqw', lineHeight: 1.2 }}>
      Cigarette lighter to PV cable*1 (BK1600 only)
    </figcaption>
  </figure>
</div>

### Installation

#### Dimensions {#dimensions-bk1600}

BK1600 et BK1600 Ultra mesure 300 × 215 × 250 mm (largeur × profondeur × hauteur).

<img src={require("./overview/img/appearance-bk1600.png").default} alt="Dimensions BK1600, 300 × 215 × 250 mm" width="520" />

#### Étapes d'installation {#installation-bk1600}

1. Choisissez un endroit abrité, ventilé intérieur ou extérieur. Évitez le soleil direct, la pluie et l'accumulation de neige.
2. Placez l'appareil debout sur une surface dure et plane. Vérifiez la stabilité avant le câblage.

<img src={require("./img/install-bk1600-placement.png").default} alt="BK1600 placement avec abri extérieur" width="580" style={{ maxWidth: '100%', height: 'auto' }} />

### Connexions de câbles

Les étapes de raccordement au réseau s’appliquent aux modèles BK1600 et BK1600 Ultra. Les illustrations montrent le BK1600.

#### Étape 1. Raccorder l’appareil au réseau domestique

Repérez le **port réseau électrique (Grid in/out)**, indiqué par le numéro **5** sur le [schéma des ports](#dimensions-bk1600). Reliez-le à une prise domestique avec le câble CA d’origine. Le type de fiche varie selon la région. Privilégiez un circuit peu chargé.

:::warning[Avant le câblage]
Avant de raccorder le câble AC, assurez-vous que l'appareil est éteint et que les entrées PV sont déconnectées.
:::

<img src={require("./img/bk1600-connect-grid.png").default} alt="Câble AC original du port réseau BK1600 à la prise de ménage" width="420" />

#### Étape 2. Connectez les panneaux solaires

1. Montez les panneaux solaires d'abord. Utilisez les câbles PV fournis pour les connecter aux entrées PV.
2. Avant le câblage, vérifiez que la tension en circuit ouvert (Voc) de chaque entrée PV est **inférieure à 60 V**. Le courant maximal par entrée est de **16 A**. La puissance recommandée des panneaux par entrée est de **350 à 550 W**.
3. Les panneaux de chaque groupe doivent avoir des tensions et des courants de fonctionnement maximaux correspondants. Pour les connexions parallèles, l'ensemble du groupe doit rester dans les limites de tension et de courant d'une seule entrée. **Ne jamais connecter deux ou plusieurs panneaux en série**. La tension pourrait dépasser 60 V et endommager l'unité.

<img src={require("./img/bk1600-connect-pv.png").default} alt="Panneaux solaires connectés à l'entrée BK1600 PV en utilisant les câbles fournis" width="420" />

### Couplage CA

Sur le réseau BK1600 Ultra, la sortie AC d'un micro-onduleur peut se connecter au **Prise secteur hors réseau (Socket AC)**. Voir [diagramme de port](#dimensions-bk1600), position **3**. La sortie CA du micro-onduleur ne doit pas dépasser **800 W**. L'unité se déconnecte si cette limite est dépassée.

### Mise en marche {#power-on-bk1600}

Placez l’interrupteur à bascule sur **ON**. Réglez ensuite le sélecteur rotatif sur **ON-GRID** pour le fonctionnement sur réseau ou sur **PORTABLE** pour le fonctionnement hors réseau.

| Étape 1. Activer le démarrage | Étape 2. Sélectionnez le mode raccordé au réseau | Sinon, sélectionnez l'opération hors réseau |
| --- | --- | --- |
| ![Interrupteur à bascule sur ON](./img/bk1600-manual-rocker-on.png) | ![Sélecteur rotatif sur ON-GRID](./img/bk1600-manual-on-grid.png) | ![Sélecteur rotatif sur PORTABLE](./img/bk1600-manual-portable.png) |
| Réglez l’interrupteur à bascule sur **ON** | Réglez le sélecteur rotatif sur **ON-GRID** | Réglez le sélecteur rotatif sur **PORTABLE** |

Après le démarrage, ajoutez le périphérique dans l'application INDEVOLT et vérifiez son état.

### INDEVOLT App {#indevolt-app-bk1600}

Dans l'application INDEVOLT vous pouvez

- État et puissance de l'appareil de surveillance en temps réel
- Vérifier l'état de charge et de décharge de la batterie
- Voir statistiques de production et de consommation quotidiennes, hebdomadaires, mensuelles et annuelles
- Configurer les stratégies énergétiques, planifier les tâches et mettre à jour le firmware

Avant la première utilisation, compléter [Téléchargement de l'application, enregistrement et configuration du périphérique](../app/installation.md).

---

## Série SF1200 {#quick-start-1200}

S'applique à **SolidFlex 1200**.

### Contenu de l’emballage

SolidFlex 1200 comprend l'unité principale, manuel d'utilisation, câble d'alimentation AC de 3 m, antenne Wi-Fi, outil de retrait MC4, supports muraux, pieds réglables et vis.

{[
  {
    title: 'Power Module',
    items: [
      ['Power module × 1', 260, 160],
      ['AC power cable × 1 (3 m)', 770, 160],
      ['User manual × 1', 1170, 160, 140],
      ['Mounting brackets × 2', 1500, 160],
      ['MC4 connector removal tool (excluding AC models)', 1945, 160],
      ['Adjustable feet × 4', 245, 575],
      ['M5 × 60 self-drilling screws × 2', 765, 575],
      ['M4 × 20 screws × 2', 1180, 575],
      ['M4 × 8 screws × 3', 1485, 575, 140],
      ['Wi-Fi antenna', 1835, 575],
    ],
  },
  {
    title: 'Expansion Battery (Optional)',
    items: [
      ['Expansion battery × 1', 275, 1300],
      ['Mounting brackets × 2', 825, 1300],
      ['M5 × 60 self-drilling screws × 2', 1290, 1300],
      ['M4 × 20 screws × 2', 1645, 1300],
      ['M4 × 8 screws × 3', 1945, 1300, 140],
    ],
  },
].map(({title, items}) => (
  <div key={title} lang="en" style={{ maxWidth: '740px', margin: '1.25rem 0' }}>
    <p style={{ fontWeight: 700, marginBottom: '0.75rem' }}>{title}</p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem 0.5rem' }}>
      {items.map(([label, x, y, cropInset = 0]) => (
        <figure key={label} style={{ margin: 0, textAlign: 'center' }}>
          <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '480 / 310', maxWidth: '150px', margin: '0 auto 0.35rem' }}>
            <div style={{ position: 'absolute', inset: y === 575 ? '23% 0 0' : 0, overflow: 'hidden', clipPath: `inset(0 ${Number(cropInset) / 480 * 100}%)` }}>
              <img
                src={require("./img/packing-solidflex-1200.png").default}
                alt=""
                style={{ position: 'absolute', width: `${2180 / 480 * 100}%`, maxWidth: 'none', left: `${(240 - Number(x)) / 480 * 100}%`, top: 0, transform: `translateY(-${(Number(y) + (y === 575 ? 71 : 0)) / 1833 * 100}%)`, margin: 0 }}
              />
            </div>
          </div>
          <figcaption style={{ fontSize: '0.875rem', lineHeight: 1.3 }}>{label}</figcaption>
        </figure>
      ))}
    </div>
  </div>
))}

### Installation

#### Choix d'un emplacement

- Évitez le soleil direct, les flammes, les matières explosives et les zones inondables. Altitude recommandée inférieure à 2000 m.
- Laisser de l'espace pour toute la pile. Dimensions de l'unité principale **425 × 195 × 260 mm**. Délimitation minimale entre l'évier de chaleur arrière et la paroi **30 mm**.
- Préparer un tournevis Phillips, marteau, perceuse électrique avec un **8 mm** foret bit et un niveau d'esprit.

<img src={require("./img/solidflex-1200-clearance.png").default} alt="Laisser au moins 30 mm entre l'évier et la paroi" width="340" />

#### Mise en place et sécurisation des unités

1. Montez quatre pieds sous la batterie d’extension inférieure. Réglez-les à l’aide d’un niveau à bulle jusqu’à ce que la batterie soit horizontale.

   <img src={require("./img/solidflex-1200-feet.png").default} alt="Installez quatre pieds sous la batterie inférieure" width="310" />

   <img src={require("./img/solidflex-1200-level.png").default} alt="Vérifiez et ajustez les pieds avec un niveau d'esprit" width="420" />
2. Retirez les couvercles du connecteur sous l'unité principale et des deux côtés (haut et bas) de la batterie intermédiaire. Laissez les couvercles sous la batterie inférieure en place.

   <img src={require("./img/solidflex-1200-covers.png").default} alt="Couvertures de connecteur à enlever sur l'unité principale et la batterie intermédiaire" width="570" />
3. Empilez deux batteries d'extension et placez l'unité principale sur le dessus. Aligner et connecter les connecteurs correspondants sur les modules adjacents.

   <img src={require("./img/solidflex-1200-stack.png").default} alt="Deux batteries de dilatation sous l'unité principale" width="310" />
4. Fixez les équerres murales de chaque côté de la batterie juste sous l’unité principale avec des vis cruciformes M4. Fixez l’unité principale et les batteries supplémentaires avec des vis cruciformes M4.

   <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '700px', margin: '1rem auto' }}>
     <figure style={{ width: '190px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-brackets.png").default} alt="Positions de la pile sur la batterie" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Sécuriser les supports en L</figcaption>
     </figure>
     <figure style={{ width: '430px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-module-fixing.png").default} alt="Positions de vis M4 des deux côtés de l'unité principale et des batteries" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Sécuriser l'unité principale et les batteries d'expansion</figcaption>
     </figure>
   </div>
5. Marquez les trous des deux côtés du mur. Utilisez un foret avec un diamètre de **8 mm** pour percer des trous approximativement **60 mm** profond. Tapez dans les bouchons muraux en plastique. Utilisez un tournevis Phillips pour conduire le **M5 × 60** visses à travers les supports dans le mur.

   <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '700px', margin: '1rem auto' }}>
     <figure style={{ width: '330px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-wall.png").default} alt="Marquer les trous muraux à travers les deux supports" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Marquer les trous du mur</figcaption>
     </figure>
     <figure style={{ width: '330px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-wall-fastening.png").default} alt="Conduire les vis M5 × 60 à travers les supports dans la paroi" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Placer les crochets sur le mur</figcaption>
     </figure>
   </div>

### Branchements électriques

Identifier les ports de l'unité principale dans le diagramme avant le câblage.

<img src={require("./overview/img/led-1200-switch-diagram.png").default} alt="Numéros de port des deux côtés de SolidFlex 1200" width="520" />


#### Connectez l'antenne Wi-Fi, le réseau et les panneaux solaires

1. Adapter l'antenne Wi-Fi à **port 2**. Gardez la zone autour de l'antenne dégagée.
2. Utilisez le câble CA fourni pour relier **le connecteur réseau nº 7** à **une prise domestique reliée à la terre**. Un électricien peut aussi mettre le boîtier à la terre via le **point de mise à la terre nº 10**. Avant de retirer le connecteur CA côté appareil, coupez l’alimentation, puis déverrouillez le loquet à l’aide d’un tournevis plat.

   <img src={require("./img/solidflex-1200-ac-wifi.png").default} alt="Antenne Wi-Fi et connexion par câble AC" width="560" />
3. Avant de raccorder les panneaux, vérifiez chaque entrée. La tension en circuit ouvert doit respecter **Voc < 60 V** et le courant de court-circuit **Isc < 20 A**. Pour limiter les pertes, la longueur maximale recommandée du câble PV est de **3 m**.
4. Connectez les panneaux à **Ports PV 3–6 (PV1 à PV4)**. Chaque entrée a un MPPT indépendant. Pour quatre panneaux, connectez un panneau par entrée. Connectez les deux pôles aux terminaux MC4 correspondants de la même entrée.

   <img src={require("./img/solidflex-1200-pv.png").default} alt="Quatre panneaux reliés individuellement à PV1 à PV4" width="520" />

Les schémas montrent le raccordement à une installation domestique monophasée ou triphasée. En mode raccordé au réseau, la puissance de sortie CA est limitée par défaut à **800 W**. Pour la porter à **1200 W**, faites d’abord vérifier l’installation par un électricien qualifié, puis envoyez votre demande dans l’application INDEVOLT.

<figure style={{ maxWidth: '620px', margin: '1rem auto', textAlign: 'center' }}>
  <img src={require("./img/solidflex-1200-grid-single-phase-diagram.png").default} alt="Connexion à un foyer en une seule phase" width="620" />
  <figcaption>Connexion à un foyer en une seule phase</figcaption>
</figure>

<figure style={{ maxWidth: '620px', margin: '1rem auto', textAlign: 'center' }}>
  <img src={require("./img/solidflex-1200-grid-three-phase-diagram.png").default} alt="Connexions domestiques en trois phases" width="620" />
  <figcaption>Connexions domestiques en trois phases</figcaption>
</figure>

#### Connexion d'un micro-onduleur existant

En mode connecté au réseau, connectez la sortie AC du micro-onduleur à **port de sauvegarde 8 (Retour en arrière)**. Seuil de déconnexion **2400 W**. Ajuster ce seuil dans l'application INDEVOLT. L'unité déconnecte le micro-onduleur lorsque sa sortie dépasse le seuil.

<img src={require("./img/solidflex-1200-coupling.png").default} alt="Sortie AC d'un micro-onduleur connecté au port de sauvegarde" width="620" />

### Mise en marche

Avec l'unité éteinte, appuyez et maintenez le **Bouton marche/arrêt** pendant 2 secondes.

<div style={{ position: 'relative', width: '600px', maxWidth: '100%' }}>
  <img src={require("./img/power-on-1200.png").default} alt="Démarrage SolidFlex 1200. Maintenez allumé/arrêt jusqu'au démarrage. Le feu vert reste allumé." style={{ display: 'block', width: '100%', margin: 0 }} />
  <svg aria-hidden="true" viewBox="0 0 1774 887" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
    <path d="M 553 326 L 368 497 L 582 405 L 580 350 L 558 326 Z" fill="white" />
    <path d="M 553 326 L 368 497 L 582 405" fill="none" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
</div>

Après le démarrage, vérifiez l'état dans l'application INDEVOLT.

### INDEVOLT App {#indevolt-app-1200}

Dans l'application INDEVOLT vous pouvez

- État et puissance de l'appareil de surveillance en temps réel
- Vérifier l'état de charge et de décharge de la batterie
- Voir statistiques de production et de consommation quotidiennes, hebdomadaires, mensuelles et annuelles
- Configurer les stratégies énergétiques, planifier les tâches et mettre à jour le firmware

Avant la première utilisation, compléter [Téléchargement de l'application, enregistrement et configuration du périphérique](../app/installation.md).

---

## Séries SF/PF2000 et SF/PF3000 {#quick-start-2000-3000}

S'applique aux modèles SF/PF2000, y compris les modèles Eco et SF/PF3000 Hybrid, AC et les modèles Pro correspondants.

### Contenu de l’emballage

**Module d'alimentation**

<img src={require("./img/power-packing-list.png").default} width="800"/>

**Module de batterie (facultatif)**

<img src={require("./img/battery-packing-list.png").default} width="800"/>

> 💡 **Différences entre les modèles**: **Modèles sans ports PV**(AC et Eco) n'incluent pas d'outil MC4.

---

### Installation

L'exemple ci-dessous montre comment empiler les modèles qui prennent en charge les batteries d'expansion. Consultez la liste des pièces, dimensions et attaches pour votre modèle.

#### Choix d'un emplacement

- Tenir tous les modules à l'écart de la lumière du soleil, des flammes et des matières explosives.
- Éviter les risques d'inondation et d'autres dangers.
- Altitude d'exploitation recommandée inférieure à 2000 m.

#### Vérification des autorisations

Laisser suffisamment d'espace pour le refroidissement et l'isolation électrique.

1. Choisissez un emplacement avec suffisamment d'espace pour votre configuration.

<img src={require("./img/system-size.png").default} width="720"/>

:::info Calcul de la capacité par modèle

L'illustration suppose une batterie intégrée de 2016 Wh et 0–5 piles supplémentaires PFA2000 ou PFA4000. Elle utilise 2016 Wh par PFA2000 et 4032 Wh par Pfa4000.

**Autres modèles** · [Unités principales et capacités de batteries intégrées](./overview/product-models.md#main-unit-models) · [Modèles et capacités de batterie d'extension](./overview/product-models.md#battery-pack-generations)

Vérifiez la capacité de votre modèle et de votre version. Pour le nombre maximum de piles, voir les spécifications de l'unité principale.

:::

2. Dimensions

<img src={require("./img/device-size.png").default} width="600"/>


Les éléments suivants ne sont pas inclus. Préparez-les avant l'installation et le câblage.

<img src={require("./img/tools.png").default} width="480"/>

#### Étapes d'installation

Cet exemple utilise un module d'alimentation et deux modules de batterie.

1. S'adapte à quatre pieds sous la batterie d'expansion.
   <img src={require("./img/installation-step1.png").default} width="360"/>

2. Laisser au moins 30 mm derrière l'évier pour la ventilation et le refroidissement.
   <img src={require("./img/installation-step2.png").default} width="360"/>

3. Réglez les quatre pieds et vérifiez avec un niveau d'esprit.
   <img src={require("./img/installation-step3.png").default} width="480"/>

4. Retirez le couvercle inférieur du module d'alimentation et les couvercles supérieurs et inférieurs du module de batterie intermédiaire.

   <img src={require("./img/installation-step4.png").default} width="600"/>

   :::warning

   Gardez les bouchons en caoutchouc de la batterie inférieure en place pour éviter les dommages à l'eau.

   Ne retirez pas le couvercle de protection sous la batterie inférieure, ce qui pourrait endommager l'équipement.
   :::

5. Empilez les batteries d'expansion, placez le module d'alimentation sur le dessus et ajustez les deux connecteurs correspondants.
   <img src={require("./img/installation-step5.png").default} width="300"/>

6. Utilisez les vis à tête de pan M4 Phillips pour fixer les supports muraux en forme de L des deux côtés de la première batterie sous le module d'alimentation.
   <img src={require("./img/installation-step6.png").default} width="300"/>

7. Sécurisez le module d'alimentation et le module de batterie avec les vis à tête de moule M4 Phillips.

   <img src={require("./img/installation-step7.png").default} width="480"/>

8. Marquez les trous des deux côtés. Utilisez une perceuse de 8 mm pour percer des trous de 60 mm de profondeur.

   <img src={require("./img/installation-step8.png").default} width="480"/>

9. Marteau dans les bouchons en plastique pour les vis auto-tappantes M5 × 60. Raccordez les vis à travers les supports avec un tournevis Phillips.
   <img src={require("./img/installation-step9.png").default} width="480"/>

   L’appareil est équipé d’un transformateur à double isolation conforme aux exigences de sécurité. Il n’est pas nécessaire de mesurer la résistance d’isolement du champ photovoltaïque par rapport à la terre ni de détecter les courants de défaut du champ photovoltaïque.

:::info

Pour éviter tout risque de choc électrique, utilisez une prise reliée à la terre. Vous pouvez également mettre le boîtier à la terre au point indiqué ci-dessous.

<img src={require("./img/installation-step10.png").default} width="240"/>

:::

### Branchements électriques

#### Connexions de câbles

:::info Différences entre les modèles

Ces instructions ne s'appliquent qu'aux unités avec des ports PV.

Pour les modèles Eco et AC, voir ci-dessous le couplage AC.


:::

Cet exemple utilise quatre panneaux solaires.

<img src={require("./img/connect-cables.png").default} width="960"/>

:::info Limites d'exportation du réseau par modèle

Limite de sortie standard AC pour les modèles ci-dessous **800 W**. Après qu'un électricien qualifié confirme la conformité aux exigences de sécurité actuelles, demandez une augmentation de l'application INDEVOLT.

- **SolidFlex 3000 Hybrid, SolidFlex 3000 AC, SolidFlex 3000 Hybrid Pro et SolidFlex 3000 AC Pro** peut demander une augmentation de **3000 W**.

- **SolidFlex 2000/Eco et PowerFlex 2000 /Eco** soutenir une augmentation de **2400 W**.
:::

#### Étape 1. Raccorder l’appareil au réseau

1. Connectez le module d'alimentation à une prise de courant à l'aide du câble fourni avec une fiche de sécurité.

<img src={require("./img/connect-grid.png").default} alt="Câble AC du module d'alimentation à une prise de courant" width="720" style={{clipPath: "polygon(0 0, 55% 0, 55% 34%, 100% 34%, 100% 100%, 0 100%)"}} />

#### Étape 2. Connectez les panneaux solaires

L'exemple montre quatre entrées PV, chacune avec MPPT indépendant pour réguler la sortie solaire. Voir [Caractéristiques de l’unité principale](./tech-specs/power-tech-specs.md) pour le nombre d'entrées et les limites de votre modèle.

- Tension en circuit ouvert (Voc) inférieure à 60 V par entrée PV
- Courant court-circuit (ISc) inférieur à 20 A par entrée de PV

:::info Différences entre les modèles

- **SolidFlex 3000 Hybrid, SolidFlex 3000 Hybrid Pro** nécessite un courant de court-circuit (IC) par entrée PV ci-dessous **22 A**.

:::

- Conserver les câbles solaires à 3 m ou moins pour minimiser les pertes.

- Connectez les terminaux positifs (+) et négatifs (−) d'un panneau à la même entrée PV.

  <img src={require("./img/connect-pv.png").default} width="480"/>

:::warning

Attention
Un défaut du module de batterie verrouille le système. Il ne peut pas se réinitialiser automatiquement. Le personnel de service qualifié doit vérifier le système et confirmer qu'il satisfait aux exigences avant de restaurer le fonctionnement.

:::


#### Système électrique

L'unité prend en charge les systèmes ménagers monophasés et triphasés.

<img src={require("./img/electricity-system.png").default} width="720"/>

### Couplage CA {#ac-coupling-connection}

Utilisez le couplage AC pour connecter la sortie AC d'un micro-onduleur existant à une unité principale compatible. Vérifiez le port, le mode d'exploitation et les limites de puissance de votre modèle. La puissance d'entrée nominale et maximale sont distinctes du seuil de déconnexion. Vérifiez les conditions de déconnectivité pour votre modèle.

:::info[Remarque]
Les modèles AC et Eco n'ont pas d'entrée solaire DC. Connectez les panneaux solaires via un micro-onduleur.
:::

| Modèle | Port utilisé | Cote d'entrée ou limite de connexion du couplage à courant alternatif |
| --- | --- | --- |
| SolidFlex 2000 et PowerFlex 2000 (y compris Eco) | Sortie de secours | Entrée nominale **2400 W** |
| SolidFlex 3000 Hybrid, SolidFlex 3000 AC, PowerFlex 3000 Hybrid, PowerFlex 3000 AC, SolidFlex 3000 Hybrid Pro, SolidFlex 3000 AC Pro | Sortie de secours | Entrée nominale connectée au réseau **3000 W**, entrée hors réseau nominale **1200 W** |

<img src={require("./img/AC-coupled Connection 1.png").default} width="480"/>

<img src={require("./img/AC-coupled Connection 2.png").default} width="480"/>
### Mise en marche

Avec l'unité éteinte, maintenez ON/OFF pendant 2 secondes. Les illustrations montrent la série SF/PF2000.

<img src={require("./img/power-on.png").default} alt="SF/PF2000 bouton d'alimentation" width="360" />
<img src={require("./img/power-on-led-state.png").default} alt="Barre LED SF/PF2000 pendant le démarrage" width="240" />

### INDEVOLT App {#indevolt-app-2000-3000}

Dans l'application INDEVOLT vous pouvez

- État et puissance de l'appareil de surveillance en temps réel
- Vérifier l'état de charge et de décharge de la batterie
- Voir statistiques de production et de consommation quotidiennes, hebdomadaires, mensuelles et annuelles
- Configurer les stratégies énergétiques, planifier les tâches et mettre à jour le firmware

Avant la première utilisation, compléter [Téléchargement de l'application, enregistrement et configuration du périphérique](../app/installation.md).

---

## Série SF3600 {#quick-start-3600}

Ces instructions d'installation et de câblage s'appliquent à : **SolidFlex 3600 AC**.

### Contenu de l’emballage {#packing-list-3600-ac}

**Unité principale et accessoires**

Unité principale, manuel, câble CA de 3 m, supports muraux, pieds réglables, vis autotaraudeuses M5 × 60, vis M4 × 20 et M4 × 8 et borne CA PV-IN.

![Contenu de l’emballage du SolidFlex 3600 AC](./img/packing-3600-ac.png)

**Piles et accessoires de dilatation en option**

Pile d'extension, supports muraux et vis. Vérifiez les quantités par rapport à la liste d'emballage fournie avec la batterie.

![Module de batterie en option pour SolidFlex 3600 AC](./img/packing-3600-ac-battery.png)

### Installation

Choisissez un endroit sec et abrité, loin du soleil direct, des flammes et de l'eau stagnante.

#### Dimensions {#dimensions-3600-ac}

**Unité principale de SolidFlex 3600 AC** dimensions **425 × 260 × 300 mm**(largeur × profondeur × hauteur).

![Dimensions du SolidFlex 3600 AC](./img/dimensions-3600-ac.png)

#### Étapes d'installation {#installation-3600-ac}

Cet exemple utilise une batterie SolidFlex 3600 AC et deux batteries d'extension.

1. Installez quatre pieds sous la batterie inférieure.

   ![Installez les quatre pieds](./img/install-3600-ac-feet.png)

2. Espace libre minimal entre l ' évier thermique arrière et la paroi **30 mm**. Si le guide d'installation fourni spécifie un dégagement plus grand, suivez ce guide.

   ![Espacement arrière de la ventilation](./img/install-3600-ac-clearance.png)

3. Réglez les quatre pieds jusqu'à ce que l'unité soit stable et à niveau. Vérifiez avec un niveau d'esprit.
4. Enlevez les couvercles de connecteur sous l'unité principale et au dessus et au bas de la batterie intermédiaire. Gardez le couvercle en caoutchouc sous la batterie inférieure en place.
5. Alignez les connecteurs, empilez les batteries et placez l'unité principale sur le dessus.

   <img src={require("./img/install-3600-ac-stack.png").default} alt="Unité principale au-dessus de deux batteries d'expansion" width="250" />

6. Utilisez des vis M4 Phillips pour fixer les supports muraux en L des deux côtés de la batterie immédiatement sous l'unité principale. Sécurisez les modules adjacents avec des vis M4.
7. Marquer les trous muraux des deux côtés. **8 mm** , profondeur de forage **60 mm** . - Oui.
8. Monter les bouchons en plastique dans les trous et fixer les supports sur le mur avec des vis M5 × 60 auto-tappantes.

   <img src={require("./img/install-3600-ac-bracket-v3.png").default} alt="Placer les supports en L sur le mur" width="560" />

### Branchements électriques

Un électricien qualifié doit faire les connexions électriques. Connectez la terre protectrice d'abord, puis connectez-vous au réseau via **port 5 (GRID IN/OUT)** . Pour les modules PV raccordés par un onduleur, utilisez le port d'accouplement CA approprié.

<img src={require("./overview/img/appearance-3600-ac.png").default} alt="Ports du SolidFlex 3600 AC. 2 ON/OFF, 5 réseau, 6 PV-IN AC, 7 sortie de secours." width="520" />

### Couplage CA

Pour un onduleur solaire à réseau monophasé de tiers, utiliser **port 6 (PV-IN AC)**.

La puissance d’entrée maximale en couplage CA est de **4600 W** en mode raccordé au réseau et de **1800 W** en mode hors réseau.

L'onduleur PV convertit DC des panneaux solaires sur la droite en courant alternatif. **PV-IN AC** vers la SolidFlex 3600 AC sur la gauche.

<img src={require("./img/ac-coupling-3600-ac.png").default} alt="Raccordement AC avec SolidFlex 3600 AC, onduleur PV connecté par réseau tiers, panneaux solaires et charges domestiques" width="600" />


### Mise en marche {#power-on-3600-ac}

Vérifiez le câblage et les fixations. Lorsque l’appareil est éteint, maintenez le **bouton ON/OFF** illustré enfoncé pendant 2 secondes.

<img src={require("./img/power-on-3600-ac.png").default} alt="Mise en marche du SolidFlex 3600 AC. Appuyez sur ON/OFF. Les LED bleues s’allument du centre vers l’extérieur." width="600" />

Après le démarrage, vérifiez l'état dans l'application INDEVOLT.

<span id="indevolt-app"></span>

### INDEVOLT App

Dans l'application INDEVOLT vous pouvez

- État et puissance de l'appareil de surveillance en temps réel
- Vérifier l'état de charge et de décharge de la batterie
- Voir statistiques de production et de consommation quotidiennes, hebdomadaires, mensuelles et annuelles
- Configurer les stratégies énergétiques, planifier les tâches et mettre à jour le firmware

Avant la première utilisation, compléter [Téléchargement de l'application, enregistrement et configuration du périphérique](../app/installation.md).
