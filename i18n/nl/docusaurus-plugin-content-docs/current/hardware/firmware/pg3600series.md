---
title: "SF3600-serie"
description: "SF3600 firmware release geschiedenis"
---

# SF3600-serie

:::info[Toepasselijke modellen]
Deze pagina heeft betrekking op het volgende SF3600 model.

**SolidFlex 3600 AC**

Het pakket omvat CMS, Pfile, EMS, PCS, BMS MB en DCDC MB firmware. Elke module heeft zijn eigen versie geschiedenis. SF3600 en SF/PF3000 delen CMS en Pfile firmwares.
:::

### CMS


| Uitgavedatum  | Versie        | Wijzigingen                                                     |
| --------- | ------------- | ------------------------------------------------------------ |
| 2026/11/3 | V1500.0B.3041 | 1. Vaste intermitterende gegevensverlies na het koppelen van een LoRa meter. <br />2. Verbeterde P1 meter communicatie betrouwbaarheid. <br />3. Verbeterde communicatielogica. |
| 2026/9/16 | V140F.0A.303E | 1. Verbeterde lokale integratie van inverters van derden. <br /> 2. Verbeterde OpenData en LoRa operatie. |
| 2026/6/25 | V140C.09.3038 | 1. Verbeterde bedrijfslogica. <br />2. Toegevoegd LoRa meter ondersteuning.                    |
| 2026/4/15 | V1409.08.3034 | 1. Vaste derden meter verbinding problemen.                                |
| 2026/4/1  | V1408.08.3033 | /                                                            |

### Pfile

| Uitgavedatum   | Versie    | Wijzigingen        |
| ---------- | --------- | --------------- |
| 2026/10/20 | V0D.00.25 | 1. Toegevoegd parameters. |
| 2026/10/19 | V0D.00.24 | 1. Toegevoegd parameters. |
| 2026/9/20  | V0D.00.23 | 1. Aangepaste parameters. |
| 2026/6/30  | V0D.00.20 | 1. Aangepaste parameters. |
| 2025/5/6   | V0D.00.14 | /               |

### EMS

| Uitgavedatum | Versie | Wijzigingen |
| -------- | ------ | -------- |
| 2026/11/24 | V1.00.08 | Verbeterde updatecompatibiliteit met E4000-S en E4000-SPV-batterijen. Inverter-updaterapporten toegevoegd. Vaste lage batterijindicatie, ontbrekende energie telt op de tweede bypass, foutieve metingen en intermitterende bypass activatiestoringen in diepe stand-by. |
| 2026/11/17 | V1.96.05 | Vaste onbedoelde low power commando's tijdens efficiëntietests van meer dan 1000 W opladen of lossen van vermogen. |
| 2026/9/30 | V1.99.05 | Verbeterd laag vermogen laden en lossen van meerdere batterijen zonder PV-ingang. |
| 2026/9/18 | V1.99.06 | Toegevoegd online updates en PV-gegevens en foutmelding voor E4000-SPV. Vaste ontbrekende lage batterijindicatie, overmatige spanning bij volledige lading en ontbrekende energie telt op de tweede bypass. |
| 2026/8/9 | V1.00.04 | — |
| 2026/8/4 | V1.00.03 | — |

### PCS

| Uitgavedatum | Versie | Wijzigingen |
| -------- | ------ | -------- |
| 2026/11/17 | V4.14 | Verhoogd maximum laad- en ontladingsvermogen van 3600 W tot 3680 W. Verbeterde netwerkovergangen en vaste overmatige stroom bij het overschakelen van stand-by naar grid. |
| 2026/9/20 | V4.11 | Toegevoegde meetkalibratieparameters. Herzien van de vermogensberekening voor de AC-koppelingspoort. |
| 2026/8/9 | V4.09 | — |
| 2026/8/4 | V4.08 | — |

### BMS MB

| Uitgavedatum | Versie | Wijzigingen |
| -------- | ------ | -------- |
| 2026/9/30 | V1.60.05 | Bijgewerkte schatting van de lading voor 314 semi-vaste cellen en 315 cellen. Stop met balanceren bij het overschakelen op ontlading. Stel laadstrategie 2 in voor 315 cellen tot 100%. |
| 2026/8/31 | V1.60.04 | Toegevoegde herkenning van 315 cellen. Standaard gebruiken deze de lading schatting, fout en stroomlimiet parameters van 314 cellen. |
| 2026/8/4 | V1.60.03 | Stel het projecttype in dat door BMS wordt gerapporteerd via CAN tot 7. |
| 2026/7/1 | V1.60.02 | Gebruik de DCDC ontladingsstroomlimiet wanneer deze lager is dan de BMS-limiet. Meld de huidige limiet via CAN. |
| 2026/6/1 | V1.60.01 | De microcontroller meet en kalibreert nu celspanning en -stroom. Bijgewerkt laadbeheer voor 314 semi-vaste cellen. |

### DCDC MB

| Uitgavedatum | Versie | Wijzigingen |
| -------- | ------ | -------- |
| 2026/11/20 | V2.10.13 | Aangepaste opstart naar hardwareversies en verminderde celspanningsverschillen in de buurt van volledige lading. |
| 2026/11/17 | V2.10.12 | Toegevoegd hoge efficiëntie modus en verbeterde opladen en opstarten controle. Veranderde DCX frequentie op testeenheden naar 105 kHz. |
| 2026/11/16 | V2.12.06 | Vaste busonderspanning en verbeterde opstartbeveiliging. |
| 2026/8/9 | V2.10.06 | Uitgebreide opstartvertraging, verminderde laadgeluid en gestabiliseerde spanningsrapporten. |
| 2026/8/4 | V2.10.05 | — |
