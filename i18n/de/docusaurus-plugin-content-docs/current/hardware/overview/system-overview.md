---
title: "Systemkomponenten und -betrieb"
description: "Komponenten und Funktionsprinzipien von INDEVOLT-Speichersystemen"
---

# Systemkomponenten und -betrieb

INDEVOLT bietet intelligente Energiespeicher für Haushalte und kleine Anlagen.

- Begrenzter Platz für die Energiespeicherung  
- Haben oder planen Sie, Solarmodule zu installieren und möchten nachts Tagesenergie verwenden  
- Möchten Sie von Time-of-Use-Tarifen ohne Solarmodule profitieren  
- Bessere Kontrolle über den Haushaltsverbrauch  

Speichern Sie jetzt Strom und verwenden Sie ihn, wenn er am nützlichsten ist.

## Wie funktioniert das System?

Das Diagramm verwendet eine **SolidFlex 2000 mit einer SFA1800 Erweiterungsbatterie** zur Veranschaulichung von Komponenten, Verbindungen und Energieflüssen. Ports und Merkmale variieren je nach Modell. [Modellkompatibilitätstabelle](#model-module-compatibility) Vergleichen Sie Ihr Modell mit dem Diagramm, um unterstützte Verbindungen und Funktionen zu identifizieren.

<div style={{overflowX:"auto"}}>
<svg viewBox="0 0 3840 1578" role="img" aria-label="Energiefluss mit direktem Solareingang oder einem Mikroinverter an einem kompatiblen AC-gekoppelten Backup-Anschluss." style={{width:"100%",minWidth:"760px",display:"block",background:"white"}}>
  <image href={require("./img/solidflex-2000-energy-flow-v2.png").default} width="3840" height="1578" />
  <g fill="#343b42" fontFamily="Arial, sans-serif" textAnchor="middle">
    <rect x="705" y="205" width="810" height="90" fill="white" />
    <text x="1110" y="267" fontSize="58">Optionaler Zusatzakku</text>
    <rect x="1960" y="362" width="660" height="90" fill="white" />
    <text x="2290" y="424" fontSize="58">Laden / Entladen</text>
    <rect x="985" y="535" width="500" height="90" fill="white" />
    <text x="1235" y="597" fontSize="58">DC-Eingang</text>
    <rect x="2360" y="535" width="500" height="90" fill="white" />
    <text x="2610" y="597" fontSize="58">Netzanschluss</text>
    <rect x="110" y="935" width="780" height="90" fill="white" />
    <text x="500" y="997" fontSize="58">PV-Module (optional)</text>
    <rect x="2820" y="935" width="550" height="90" fill="white" />
    <text x="3095" y="997" fontSize="58">Hausstromkreis</text>
    <rect x="3380" y="935" width="360" height="90" fill="white" />
    <text x="3560" y="997" fontSize="58">Stromnetz</text>
    <rect x="1820" y="1110" width="590" height="90" fill="white" />
    <text x="2115" y="1172" fontSize="58">AC-Kopplung</text>
    <rect x="2600" y="1110" width="320" height="90" fill="white" />
    <text x="2760" y="1172" fontSize="58">Notstrom</text>
    <rect x="1140" y="1418" width="810" height="90" fill="white" />
    <text x="1545" y="1480" fontSize="58">Mikrowechselrichter</text>
    <rect x="2690" y="1418" width="740" height="90" fill="white" />
    <text x="3060" y="1480" fontSize="58">Notstromsteckdose</text>
    <rect x="3430" y="1418" width="410" height="90" fill="white" />
    <text x="3635" y="1480" fontSize="58">Notstromlast</text>
  </g>
</svg>
</div>

### Modellkompatibilitätstabelle {#model-module-compatibility}

| Modell | Direkteinspeisung | AC-Kopplung | Expansionsbatterie | Notstrom (EPS) |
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

:::info[Anmerkung:]

✅ Unterstützt, ❌ Nicht unterstützt. [Schnellstart](../quick-start.md). Für EPS-Ausgaben siehe [Spezifikationen für die Haupteinheiten](../tech-specs/power-tech-specs.md).

:::

## Systemkomponenten

Das System umfasst die folgenden Hauptkomponenten.

:::tip
Port-Konfigurationen variieren. Überprüfen Sie Ihr spezifisches Modell.
:::

### 1. Haupteinheit

Die Haupteinheit steuert, wie Energie verwendet wird.

Hauptfunktionen

- Umwandeln von Gleichstrom aus Solarpaneelen oder Batterien in Wechselstrom für Haushaltsgeräte
- Entscheiden Sie, ob Sie sofort Strom verbrauchen, speichern oder die Batterie entladen möchten
- Überwachung des Betriebs in Echtzeit für eine sichere und stabile Leistung
- Anwendung von Leistungsgrenzwerten und Netzsteuerungseinstellungen
- Kommunizieren Sie mit der App über Wi-Fi, um Einstellungen zu erhalten und Daten hochzuladen

### 2. Batteriemodul

Batteriemodule speichern und geben Energie frei.

- Überschüssige Solarenergie
- Versorgungsenergie in der Nacht, an bewölkten Tagen oder während der Spitzennachfrage
- Ausbau der Kapazitäten schrittweise mit zusätzlichen Modulen
- Stackmodule mit Haupteinheit zur Kompaktinstallation

Kompatible Hauptgeräte akzeptieren Erweiterungsbatterien. BK1600 und BK1600 Ultra haben eingebaute Batterien und können keine Erweiterungsbatterie akzeptieren.

### 3. Solarpaneele (fakultativ)

Sonnenkollektoren wandeln Sonnenlicht in Elektrizität um und sind eine wichtige Energiequelle.

- Installieren Sie auf einem sonnigen Balkon, einer Terrasse oder einem anderen geeigneten Ort
- Versorgen Sie die Haushaltslasten zuerst während des Tages und speichern Sie überschüssige Energie
- Reduzieren Sie die Abhängigkeit vom Netz und senken Sie die Stromrechnungen

Solaranschlussoptionen nach Modell siehe [Modellkompatibilitätstabelle](#model-module-compatibility).

:::info
Alle Modelle können für die Lagerung ohne Sonnenkollektoren verwendet werden.
:::


### 4. INDEVOLT App

Die INDEVOLT App ist die Hauptschnittstelle für Ihr Speichersystem.

Verwenden Sie die App zum

- Spurerzeugung, Stromverbrauch und Batterieladung in Echtzeit
- Festlegung von Energiestrategien wie Eigenverbrauchspriorität und Ladeplänen
- Geräte verwalten und Firmware aktualisieren
- Systembetrieb jederzeit überwachen

### 5. Zubehör und Hilfsteile

Zubehör für einen sicheren, stabilen Betrieb umfasst

- Stromkabel für Haushaltssteckdosen: Die Stromversorgung ist durch die Systemgestaltung und die lokalen Netzvorschriften begrenzt.
- Befestigungskonsolen und Befestigungselemente für den sicheren Einbau

Alle Zubehörteile entsprechen dem Systemdesign für Kompatibilität und sicheren Betrieb.
