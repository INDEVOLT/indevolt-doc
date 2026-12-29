---
title: "Notes de publication sur l'intégration"
description: "Historique de publication de l'intégration INDEVOLT dans Home Assistant Core."
toc_max_heading_level: 2
---

## Notes de version de l’intégration Home Assistant {#integration-release-notes}

Le tableau énumère les modifications apportées à l'intégration d'INDEVOLT intégrée par la version Core de Home Assistant.

| Date de sortie | Version | Changements |
| --- | --- | --- |
| 2026-12-02 | 2026.12 | État de chauffage corrigé pour les batteries principales et les batteries d'expansion sur les unités de deuxième génération. |
| 2026-11-04 | 2026.11 | Limites configurables augmentées pour une sortie AC maximale, une entrée d'onduleur et une exportation de réseau sur des unités de deuxième génération. La puissance disponible dépend du matériel et de la configuration parallèle. |
| 2026-09-02 | 2026.9 | Augmentation des limites de charge et de décharge en temps réel sur les unités de deuxième génération. Amélioration de la stabilité du réseau local. |
| 2026-08-05 | 2026.8 | Affichage du temps de charge ou de décharge restant estimé sur les appareils de deuxième génération. Harmonisation des libellés et des unités du nombre de cycles de la batterie. |
| 2026-07-01 | 2026.7 | Rafraîchir l'état immédiatement après les commandes. Charge en temps réel et décharge maintenant accepter 0 W. |
| 2026-06-03 | 2026.6 | Ajout de la découverte locale. Surveillance de batterie, solaire et AC pour BK1600 et BK1600 Ultra, plus l'état de contrôle en temps réel, cycles de batterie et température pour les unités de deuxième génération. |
| 2026-05-06 | 2026.5 | Ajout d'actions de charge et de décharge en temps réel, de connexion au compteur et d'état de chauffage de la batterie. Correction du niveau de décharge minimum sur les unités de première génération. |
| 2026-04-01 | 2026.4 | Ajout du bouton de veille, de la reconfiguration de l'adresse IP et de l'exportation diagnostique. |
| 2026-03-04 | 2026.3 | INDEVOLT est maintenant intégré dans Home Assistant Core. Surveiller la production, la consommation et l'état de la batterie sur le réseau local et les appareils de contrôle, y compris la sélection du mode énergie. |
