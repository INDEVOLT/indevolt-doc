---
title: "SF3600-Serie"
description: "SF3600 Firmware Release History"
---

# SF3600-Serie

:::info[Anwendbare Modelle]
Diese Seite behandelt das folgende SF3600-Modell.

**SolidFlex 3600 AC**

Das Paket enthält CMS, Pfile, EMS, PCS, BMS MB und DCDC MB Firmware. Jedes Modul hat seine eigene Versionshistorie. SF3600 und SF/PF3000 teilen sich CMS und Pfile Firmware.
:::

### CMS


| Veröffentlichungsdatum  | Fassung        | Änderungen                                                     |
| --------- | ------------- | ------------------------------------------------------------ |
| 2026/11/3 | V1500.0B.3041 | 1. Behebung des intermittierenden Datenverlusts nach dem Pairing eines LoRa-Meters. <br />2. Verbesserte P1-Meter-Kommunikationszuverlässigkeit. <br />3. Verbesserte Kommunikationslogik. |
| 2026/9/16 | V140F.0A.303E | 1. Verbesserte lokale Integration von Wechselrichtern Dritter. <br /> 2. Verbesserter OpenData- und LoRa-Betrieb. |
| 2026/6/25 | V140C.09.3038 | 1. Verbesserte Betriebslogik. <br />2. Zusätzliche LoRa-Meter-Unterstützung.                    |
| 2026/4/15 | V1409.08.3034 | 1. Fixed Drittanbieter-Meter-Verbindung Probleme.                                |
| 2026/4/1  | V1408.08.3033 | /                                                            |

### Pfile

| Veröffentlichungsdatum   | Fassung    | Änderungen        |
| ---------- | --------- | --------------- |
| 2026/10/20 | V0D.00.25 | 1. Zusätzliche Parameter. |
| 2026/10/19 | V0D.00.24 | 1. Zusätzliche Parameter. |
| 2026/9/20  | V0D.00.23 | 1. Angepasste Parameter. |
| 2026/6/30  | V0D.00.20 | 1. Angepasste Parameter. |
| 2025/5/6   | V0D.00.14 | /               |

### EMS

| Veröffentlichungsdatum | Fassung | Änderungen |
| -------- | ------ | -------- |
| 2026/11/24 | V1.00.08 | Verbesserte Update-Kompatibilität mit E4000-S- und E4000S-SPV-Batterien, hinzugefügte Fehlermeldungen über Wechselrichter-Updates, Fehler bei fehlender niedriger Batterieanzeige, fehlender Energie beim zweiten Bypass, falsch ausgerichtete Messwerte und intermittierende Bypass-Aktivierungsfehler im tiefen Bereitschaftszustand. |
| 2026/11/17 | V1.96.05 | Feste unbeabsichtigte Befehle mit geringer Leistungsaufnahme bei Effizienzprüfungen über 1000 W Lade- oder Entladeleistung. |
| 2026/9/30 | V1.99.05 | Verbessertes Laden und Entladen mehrerer Batterien ohne PV-Eingang mit geringem Strom. |
| 2026/9/18 | V1.99.06 | Hinzugefügt Online-Updates und PV-Daten und Fehlermeldung für E4000-SPV. Behebt fehlende niedrige Batterieanzeige, übermäßige Spannung bei voller Ladung und fehlende Energie zählt auf den zweiten Bypass. |
| 2026/8/9 | V1.00.04 | — |
| 2026/8/4 | V1.00.03 | — |

### PCS

| Veröffentlichungsdatum | Fassung | Änderungen |
| -------- | ------ | -------- |
| 2026/11/17 | V4.14 | Erhöhte maximale Lade- und Entladeleistung von 3600 W auf 3680 W. Verbesserte Netzübergänge und feste Überströme beim Umschalten vom Standby- in den Netzbetrieb. |
| 2026/9/20 | V4.11 | Hinzugefügte Parameter für die Kalibrierung der Messung; überarbeitete Leistungsberechnung für den Wechselstromanschluss. |
| 2026/8/9 | V4.09 | — |
| 2026/8/4 | V4.08 | — |

### BMS MB

| Veröffentlichungsdatum | Fassung | Änderungen |
| -------- | ------ | -------- |
| 2026/9/30 | V1.60.05 | Aktualisierte Ladungsschätzung für 314 halbfeste Zellen und 315 Zellen. Stoppen Sie den Balancing beim Umschalten auf Entladung. Setzen Sie die Ladestrategie 2 für 315 Zellen auf 100%. |
| 2026/8/31 | V1.60.04 | Addierte Erkennung von 315 Zellen, standardmäßig verwenden diese die Parameter Ladungsschätzung, Fehler und Leistungsgrenzwert von 314 Zellen. |
| 2026/8/4 | V1.60.03 | Setzen Sie die Projektart, die von BMS über CAN gemeldet wird, auf 7. |
| 2026/7/1 | V1.60.02 | Die DCDC-Entladestromgrenze ist zu verwenden, wenn sie niedriger als die BMS-Grenze ist, und die Strombegrenzung über CAN zu melden. |
| 2026/6/1 | V1.60.01 | Der Mikrocontroller misst und kalibriert nun Zellspannung und -strom. Aktualisiertes Ladungsmanagement für 314 halbfeste Zellen. |

### DCDC MB

| Veröffentlichungsdatum | Fassung | Änderungen |
| -------- | ------ | -------- |
| 2026/11/20 | V2.10.13 | Angepasstes Starten an Hardware-Versionen und reduzierte Zellspannungsunterschiede nahezu vollständig. |
| 2026/11/17 | V2.10.12 | Hocheffizienter Modus hinzugefügt und verbesserte Lade- und Startsteuerung; DCX-Frequenz auf Testgeräten auf 105 kHz geändert. |
| 2026/11/16 | V2.12.06 | Feste Busunterspannung und verbesserter Startschutz. |
| 2026/8/9 | V2.10.06 | Verlängerte Startverzögerung, reduziertes Ladegeräusch und stabilisierte Spannungsmeldungen. |
| 2026/8/4 | V2.10.05 | — |
