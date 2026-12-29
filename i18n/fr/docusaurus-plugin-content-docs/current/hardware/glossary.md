---
title: "Glossaire"
description: "Termes communs dans les systèmes de stockage d'énergie INDEVOLT"
---

# Glossaire

## Unité principale

L'unité centrale intègre un onduleur et un contrôleur pour la conversion de puissance, la gestion de l'énergie et la protection.

## Module de batterie

Une unité empilable qui stocke l'énergie. Ajouter des modules pour augmenter la capacité.

## Exportation zéro

Limiter l'alimentation électrique pour empêcher le retour de l'électricité dans le réseau public.

## Charger

Un appareil ou la demande totale des ménages, y compris l'éclairage et d'autres dispositifs.

## Profil de charge

Puissance de la cible définie par l'utilisateur pour différents moments de la journée.

## Charges critiques

Dispositifs essentiels connectés au port de contournement. Dans ce mode, le système n'alimente que ces charges et n’injecte aucune énergie dans le réseau.


## Sortie de secours

Un port AC sur l'unité principale. Voir [Guide du port de contournement](./technical-note/bypass.md) pendant une panne la batterie peut alimenter les appareils directement branchés dans ce port, comme un routeur ou une lampe. Certains modèles acceptent également un micro-onduleur ici. Suivez les instructions de câblage pour votre modèle.

## Module PV

Convertit la lumière du soleil en électricité. Généralement installé sur un balcon ensoleillé, un toit ou une terrasse.

## PV

Short pour photovoltaïque. Connectez les modules solaires aux entrées DC marquées PV.

## Tension en circuit ouvert (Voc)

Avant de connecter un module ou une chaîne, vérifiez que sa tension en circuit ouvert à la température ambiante la plus basse prévue répond aux exigences d'entrée du PV.

## Courant court-circuit (ISc)

Courant dans ampères (A) à travers les bornes de sortie raccourcies d'un module PV éclairé. Vérifiez la fiche de données du module pour vous assurer que le courant court-circuité de chaque module ou chaîne répond aux exigences de son entrée PV.

## MPPT

Suivi maximal du point de puissance. L'appareil ajuste la tension de fonctionnement et le courant des modules PV comme la lumière du soleil et le changement de température pour maximiser la puissance de sortie.

## Optimisation dynamique des tarifs

Le système utilise les seuils de prix que vous fixez pour décider quand facturer, décharger ou rester inactif pour réduire les coûts.


## Injection dans le réseau

Fourniture d'électricité au réseau public.


## Onduleur

Convertit le courant direct (DC) des batteries ou des panneaux solaires en courant alternatif (AC) pour usage domestique.

## Contrôle en temps réel

Changez manuellement l'appareil pour recharger, décharger ou maintenir en veille immédiatement.

## Réserve d ' urgence
 
Énergie réservée aux charges critiques lors d'une panne de courant.

## Sortie CA

L'onduleur convertit la batterie DC en courant alternatif pour le réseau ou le port de secours. La puissance de sortie AC est le taux de distribution d'énergie en watts (W).

## Couplage CA

Une connexion AC entre un onduleur PV et un système de stockage. L'onduleur convertit DC des panneaux solaires en AC avant de fournir l'unité principale. [Raccordement AC en démarrage rapide](./quick-start.md#ac-coupling-connection).

## Fonctionnement connecté au réseau

L'unité de stockage ou l'onduleur PV fonctionne sur le réseau public via le câblage domestique. Le réseau peut couvrir un déficit. L'exportation vers le réseau dépend des paramètres de l'appareil et des limites d'alimentation.

## Opérations hors réseau

L'unité principale fonctionne indépendamment du réseau. Lors d'une panne de courant, les modèles compatibles peuvent alimenter des appareils tels que les routeurs ou les lampes directement via le port de secours.

## Puissance de sortie maximale en courant alternatif

Puissance de décharge maximale admissible.

## Puissance maximale d'entrée en courant alternatif

Puissance de charge maximale admissible. Elle affecte la vitesse de charge de la batterie à partir de l'énergie solaire ou du réseau.

## Chargement personnalisé et calendrier de décharge

Préciser quand charger, décharger ou rester au ralenti.

## Priorité de l'autoconsommation

L'énergie solaire fournit d'abord des charges domestiques. L'énergie excédentaire charge la batterie pour minimiser les importations et les exportations du réseau.

## Authentification du répertoire

Une méthode d'authentification qui protège les appels d'API locaux en évitant la transmission du mot de passe en texte simple.

## OpenData

Une interface HTTP locale pour les utilisateurs et les systèmes tiers pour lire les données des périphériques et envoyer des commandes.

## SoC

État de charge. Le reste de la charge de batterie exprimée en pourcentage de 0% à 100%.
