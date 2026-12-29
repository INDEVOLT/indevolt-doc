---
title: "Série SF3600"
description: "SF3600 firmware historique de sortie"
---

# Série SF3600

:::info[Modèles applicables]
Cette page couvre le modèle SF3600 suivant.

**SolidFlex 3600 AC**

Le paquet comprend CMS, Pfile, EMS, PCS, BMS MB et DCDC MB firmware. Chaque module a sa propre histoire de version. SF3600 et SF/PF3000 partagent CMS et Pfile firmware .
:::

### CMS


| Date de sortie  | Version        | Changements                                                     |
| --------- | ------------- | ------------------------------------------------------------ |
| 2026/11/3 | V1500.0B.3041 | 1. Correction de la perte de données intermittentes après appariement d'un compteur LoRa. <br />2. Amélioration de la fiabilité de la communication avec les compteurs P1. <br />3. Amélioration de la logique de communication. |
| 2026/9/16 | V140F.0A.303E | 1. Amélioration de l ' intégration locale des onduleurs tiers. <br /> 2. Amélioration de l'exploitation OpenData et LoRa. |
| 2026/6/25 | V140C.09.3038 | 1. Amélioration de la logique opérationnelle. <br />2. Ajout du support de compteur LoRa.                    |
| 2026/4/15 | V1409.08.3034 | 1. Correction de problèmes de connexion de compteurs tiers.                                |
| 2026/4/1  | V1408.08.3033 | /                                                            |

### Pfile

| Date de sortie   | Version    | Changements        |
| ---------- | --------- | --------------- |
| 2026/10/20 | V0D.00.25 | 1. Ajout de paramètres. |
| 2026/10/19 | V0D.00.24 | 1. Ajout de paramètres. |
| 2026/9/20  | V0D.00.23 | 1. Paramètres ajustés. |
| 2026/6/30  | V0D.00.20 | 1. Paramètres ajustés. |
| 2025/5/6   | V0D.00.14 | /               |

### EMS

| Date de sortie | Version | Changements |
| -------- | ------ | -------- |
| 2026/11/24 | V1.00.08 | Compatibilité améliorée des mises à jour avec les batteries E4000-S et E4000 SPV. Ajout de rapports de défaillance de mise à jour de l'onduleur. Fixe faible indication de la batterie manquante, compte d'énergie manquante sur le second contournement, lectures mal alignées et défaillances intermittentes d'activation de contournement en attente profonde. |
| 2026/11/17 | V1.96.05 | Commandes fixes de faible puissance non intentionnelles lors des essais d'efficacité au-dessus de 1000 W de charge ou de décharge. |
| 2026/9/30 | V1.99.05 | Amélioration de la charge et de la décharge de plusieurs batteries sans entrée de PV. |
| 2026/9/18 | V1.99.06 | Ajout de mises à jour en ligne et de données PV et rapport de panne pour E4000-SPV. Correction de faible indication de batterie manquante, tension excessive à pleine charge et compte d'énergie manquante sur le second contournement. |
| 2026/8/9 | V1.00.04 | — |
| 2026/8/4 | V1.00.03 | — |

### PCS

| Date de sortie | Version | Changements |
| -------- | ------ | -------- |
| 2026/11/17 | V4.14 | Augmentation de la charge maximale et de la puissance de décharge de 3600 W à 3680 W. Amélioration des transitions du réseau et du courant excessif fixe lors du passage de l'exploitation de secours au réseau. |
| 2026/9/20 | V4.11 | Ajout de paramètres d'étalonnage de mesure. Révision du calcul de la puissance pour le port d'accouplement à courant alternatif. |
| 2026/8/9 | V4.09 | — |
| 2026/8/4 | V4.08 | — |

### BMS MB

| Date de sortie | Version | Changements |
| -------- | ------ | -------- |
| 2026/9/30 | V1.60.05 | Mise à jour de l’estimation de charge pour les cellules semi-solides 314 et les cellules 315. Arrêt de l’équilibrage au passage en décharge. Stratégie de charge 2 des cellules 315 réglée à 100 %. |
| 2026/8/31 | V1.60.04 | Ajout de la reconnaissance de 315 cellules. Par défaut, celles-ci utilisent les paramètres d'estimation de charge, de défaut et de limite de puissance de 314 cellules. |
| 2026/8/4 | V1.60.03 | Définir le type de projet signalé par BMS via CAN à 7. |
| 2026/7/1 | V1.60.02 | Utiliser la limite de courant de décharge DCDC si elle est inférieure à celle du BMS. Signaler la limitation via CAN. |
| 2026/6/1 | V1.60.01 | Le microcontrôleur mesure et étalonne maintenant la tension et le courant des cellules. Gestion de charge mise à jour pour 314 cellules semi-solides. |

### DCDC MB

| Date de sortie | Version | Changements |
| -------- | ------ | -------- |
| 2026/11/20 | V2.10.13 | Démarrage adapté aux versions matérielles et réduction des différences de tension cellulaire près de la pleine charge. |
| 2026/11/17 | V2.10.12 | Ajout d'un mode haute efficacité et amélioration du contrôle de charge et de démarrage. Changement de la fréquence DCX sur les unités de test à 105 kHz. |
| 2026/11/16 | V2.12.06 | Sous-tension fixe du bus et meilleure protection de démarrage. |
| 2026/8/9 | V2.10.06 | Délai de démarrage prolongé, bruit de charge réduit et rapports de tension stabilisés. |
| 2026/8/4 | V2.10.05 | — |
