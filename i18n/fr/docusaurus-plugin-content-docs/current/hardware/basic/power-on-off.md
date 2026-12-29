---
title: "Mise en marche et arrêt"
description: "Comment démarrer et arrêter chaque modèle INDEVOLT"
---

# Mise en marche et arrêt

Vérifiez votre modèle et localisez l'interrupteur ou le bouton dans les illustrations.

## Démarrage de l'unité

### Série BK1600

Sur les modèles BK1600 et BK1600 Ultra, placez l’**interrupteur à bascule 1** sur **ON**. Utilisez ensuite le **sélecteur rotatif 2** pour choisir le mode réseau (**ON-GRID**) ou le mode portable (**PORTABLE**).

<img src={require("../overview/img/switch-only-bk1600.png").default} alt="Panneau BK1600. 1 interrupteur à bascule, 2 interrupteur rotatif" className="power-switch-single" />

### Séries SF1200, SF/PF2000, SF/PF3000 et SF3600 {#séries-sf1000-sfpf2000-sfpf3000-et-sf3600}

Utiliser la méthode appropriée ci-dessous.

| Mode de démarrage | Conditions | Description |
| --- | --- | --- |
| Démarrage par alimentation solaire | Modèle compatible avec panneaux directement raccordés à l’entrée PV en courant continu <a href="#pv-wakeup-note" title="Voir la note">ⓘ</a> | L’appareil démarre automatiquement dès que la tension PV dépasse le seuil défini. |
| Démarrage sur secteur | Entrée secteur raccordée | L’appareil démarre automatiquement dès son raccordement au réseau. |
| Démarrage manuel | Bouton ON/OFF | Lorsque l’appareil est éteint, maintenez le bouton enfoncé pendant 2 secondes, puis relâchez-le pour démarrer sur batterie. |

<span id="pv-wakeup-note" style={{scrollMarginTop: "1rem"}} />

:::note

- **Les modèles Eco et AC ne disposent pas d’entrée PV directe en courant continu et ne permettent pas le démarrage par alimentation solaire.**
- Utilisez le démarrage manuel si ni l'énergie solaire ni le réseau ne sont connectés.

:::

Lorsque l’appareil est éteint, maintenez le bouton ON/OFF indiqué enfoncé pendant 2 secondes, puis relâchez-le.

<div className="power-switch-diagrams">
  <figure id="power-button-1200">
    <img src={require("../overview/img/switch-only-1200.png").default} alt="SF1200 bouton ON/OFF 1" />
    <figcaption>SF1200 · 1</figcaption>
  </figure>
  <figure id="power-button-2000">
    <img src={require("../overview/img/switch-only-2000.png").default} alt="SF/PF2000 bouton ON/OFF 2" />
    <figcaption>SF/PF2000 (y compris Eco) · 2</figcaption>
  </figure>
  <figure id="power-button-3000">
    <img src={require("../overview/img/switch-only-3000.png").default} alt="SF/PF3000 bouton ON/OFF 2" />
    <figcaption>SF/PF3000 · 2</figcaption>
  </figure>
  <figure id="power-button-3600-ac">
    <img src={require("../overview/img/switch-only-3600-ac.png").default} alt="Bouton d'alimentation AC SolidFlex 3600 2" />
    <figcaption>SF3600 · 2</figcaption>
  </figure>
</div>

## Arrêt

### Quand arrêter

L'arrêt est recommandé dans les situations suivantes.

- Entretien, nettoyage ou câblage
- Périodes prolongées d'inactivité
- Débranchement sûr des sources d'énergie externes

### Arrêt selon le modèle

#### Série BK1600

1. Tournez le **sélecteur rotatif 2** de la position **ON-GRID** ou **PORTABLE** vers la position centrale **OFF**.
2. Vérifiez que le voyant d’alimentation est éteint. Pour forcer l’arrêt ou empêcher un redémarrage via le sélecteur rotatif, placez l’**interrupteur à bascule 1** sur **OFF**.

#### Séries SF1200, SF/PF2000, SF/PF3000 et SF3600 {#séries-sf1000-sfpf2000-sfpf3000-et-sf3600-1}

1. Déconnectez les entrées indiquées pour votre modèle si elles sont raccordées.

   | Unité principale | Entrées à déconnecter avant l’arrêt |
   | --- | --- |
   | SolidFlex 1200 | Réseau, panneaux PV raccordés directement, onduleur couplé en courant alternatif |
   | SolidFlex 2000 | Réseau, panneaux PV raccordés directement, onduleur couplé en courant alternatif |
   | PowerFlex 2000 | Réseau, panneaux PV raccordés directement, onduleur couplé en courant alternatif |
   | SolidFlex 2000 Eco | Réseau, onduleur couplé en courant alternatif |
   | PowerFlex 2000 Eco | Réseau, onduleur couplé en courant alternatif |
   | SolidFlex 3000 Hybrid | Réseau, panneaux PV raccordés directement, onduleur couplé en courant alternatif |
   | PowerFlex 3000 Hybrid | Réseau, panneaux PV raccordés directement, onduleur couplé en courant alternatif |
   | SolidFlex 3000 Hybrid Pro | Réseau, panneaux PV raccordés directement, onduleur couplé en courant alternatif |
   | SolidFlex 3000 AC | Réseau, onduleur couplé en courant alternatif |
   | PowerFlex 3000 AC | Réseau, onduleur couplé en courant alternatif |
   | SolidFlex 3000 AC Pro | Réseau, onduleur couplé en courant alternatif |
   | SolidFlex 3600 AC | Réseau, onduleur couplé en courant alternatif |

2. Après avoir déconnecté toutes les entrées, attendez **au moins 20 secondes** pour que l’appareil détecte la coupure de l’alimentation externe.
3. Maintenez le bouton **ON/OFF** correspondant enfoncé pendant **3 secondes**, puis relâchez-le. Attendez **3 à 5 secondes**, le temps que l’animation d’arrêt se termine et que tous les voyants d’état s’éteignent.

## Vérifier l’état de l’appareil

Vérifiez l’état de votre appareil à l’aide du [guide des voyants](../overview/appearance-interface.md) correspondant à votre modèle.

:::info

- Ne pas appuyer sur le bouton d'alimentation à plusieurs reprises pendant le démarrage ou l'arrêt.
- Avant toute intervention de maintenance, de nettoyage ou de câblage, vérifiez que l’appareil est à l’arrêt. Isolez toutes les sources raccordées, y compris le réseau, les panneaux PV et les sources couplées en courant alternatif. Un électricien qualifié doit isoler les circuits fixes et vérifier l’absence de tension. Ne branchez ni ne débranchez jamais les connecteurs PV sous charge.
- Pour le BK1600 et le BK1600 Ultra, attendez au moins **10 minutes** après l’arrêt et l’isolement des sources externes avant de toucher l’onduleur.
- En cas d’inutilisation prolongée, éteignez l’appareil et isolez toutes les entrées externes pour éviter un redémarrage par le réseau ou les panneaux PV.

:::
