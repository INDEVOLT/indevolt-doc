---
title: Standby-Verbrauch
description: Überblick über den Eigenverbrauch des Systems in verschiedenen Betriebszuständen und dessen Einfluss auf den Energiebedarf
---

# Standby-Verbrauch

<p>Wenn Sie die Einführung überspringen und die Leistungsaufnahme Ihres Geräts abschätzen möchten, <a href="#standby-calculator">öffnen Sie direkt den Leistungsrechner ↓</a>.</p>

Im täglichen Betrieb kann es vorkommen, dass die Batterie langsam entladen wird, obwohl weder geladen noch entladen wird. In den meisten Fällen handelt es sich dabei um ein normales Betriebsverhalten des Systems.

**Warum verbraucht das Gerät auch im „inaktiven“ Zustand Energie?**

Ein Energiespeichersystem arbeitet nicht nur während des Lade- oder Entladevorgangs. Auch im Ruhezustand müssen interne Komponenten aktiv bleiben, z. B. das Steuerungssystem im Bereitschaftsmodus, das Batteriemanagementsystem (BMS) zur kontinuierlichen Überwachung sowie Kommunikationsmodule, die dauerhaft verbunden bleiben.

Solange das Gerät eingeschaltet ist, verbrauchen diese Module eine geringe Menge an Energie. Dieser Verbrauch kann als „Betriebserhaltungsenergie“ verstanden werden. Ein geringer Standby-Verbrauch ist daher normal.

## Hauptfaktoren, die den Standby-Verbrauch beeinflussen

Der Standby-Verbrauch ist kein fester Wert, sondern hängt von Systemkonfiguration und Betriebsbedingungen ab. Die wichtigsten Einflussfaktoren sind:

### 1. Netzanschluss (On-Grid / Off-Grid)

**Netzbetrieb (On-Grid)**
Wenn das Gerät an das Stromnetz angeschlossen ist, können bestimmte Funktionen über das Netz betrieben werden. Dadurch ist der Energieverbrauch in der Regel geringer.

**Inselbetrieb (Off-Grid)**
Im Inselbetrieb muss das System die Versorgung eigenständig sicherstellen. Daher bleiben mehr Module aktiv, was zu einem höheren Standby-Verbrauch führt.

Kurz gesagt:

- On-Grid: Nutzung des Stromnetzes → geringerer Verbrauch
- Off-Grid: Eigenständige Versorgung → höherer Verbrauch


### 2. Bypass-Funktion

Ist der Bypass aktiviert, kann die Last direkt über das Stromnetz oder die Batterie des Hauptgeräts versorgt werden. In diesem Fall bleiben hauptsächlich Steuer-, Mess- und Bypass-Schaltungen aktiv. Der Verbrauch liegt typischerweise unter dem eines aktiven Inselbetriebs, aber über dem im tiefen Standby.

Ist der Bypass deaktiviert und das System im Inselbetrieb, wechselt das Gerät automatisch in den tiefen Standby und spart dadurch Energie.

Kurz gesagt:

- Bypass aktiv: Netz versorgt die Last direkt, System im Bereitschaftsmodus
- Bei deaktiviertem Bypass muss der Wechselrichterpfad eher betriebsbereit oder in Betrieb bleiben.


### 3. Tiefer Standby

Wenn der tiefe Standby aktiviert ist, arbeitet das System im Energiesparmodus. Bei fehlender Lade- oder Entladeanforderung werden hochverbrauchende Komponenten (z. B. der Wechselrichter) in den Ruhezustand versetzt. Nur Basisfunktionen wie Überwachung und Kommunikation bleiben aktiv.

Kurz gesagt:

- Tiefer Standby aktiviert: Energiesparmodus
- Tiefer Standby deaktiviert: jederzeit betriebsbereit, höherer Verbrauch


### 4. AC-Hilfsversorgung

Die AC-Hilfsversorgung ist ein internes Netzteil. Die folgenden Modelle sind in Hardwareversionen mit diesem Netzteil erhältlich.

| Baureihe | Modelle mit AC-Hilfsversorgung |
| --- | --- |
| SF1200 | SolidFlex 1200 |
| SF/PF2000 | PowerFlex 2000, SolidFlex 2000, PowerFlex 2000Eco, SolidFlex 2000Eco |
| SF/PF3000 | PowerFlex 3000 AC, PowerFlex 3000 Hybrid, SolidFlex 3000 AC, SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC Pro, SolidFlex 3000 Hybrid Pro |
| SF3600 | SolidFlex 3600 AC |

:::note[Anmerkung]
Frühe Versionen von PowerFlex 2000 und SolidFlex 2000 verfügen über keine AC-Hilfsversorgung.

Eine künftige Version der INDEVOLT App soll automatisch erkennen und anzeigen, ob das Hauptgerät über ein AC-Hilfsversorgungsmodul verfügt.
:::

:::info[Welche Komponenten versorgt die AC-Hilfsversorgung?]

- Im tiefen Standby mit Netzanschluss kann die AC-Hilfsversorgung **Hauptgerät und LED-Streifen** zusammen mit bis zu **8 W** versorgen.
- **Tiefer Standby** — **Die AC-Hilfsversorgung versorgt keine Erweiterungsakkus.** Rechnen Sie deren Verbrauch separat ein, auch wenn Hauptgerät und LED-Streifen zusammen weniger als 8 W benötigen.
- Die AC-Hilfsversorgung liefert keinen Strom, wenn das Hauptgerät vom Netz getrennt ist, aktiv ist oder sich im normalen Standby befindet.

:::

Die Bedingungen für den tiefen Standby finden Sie unter [Netzbetrieb](#grid-connected).

---

## Leistungsaufnahme nach Betriebszustand {#leistungsaufnahme-in-verschiedenen-betriebszuständen}

Die Tabellen zeigen die Leistungsaufnahme der Hauptgeräte der Baureihen SF1200, SF/PF2000, SF/PF3000 und SF3600.

:::note

Die Angaben sind typische Richtwerte. Der tatsächliche Verbrauch hängt von der Umgebungstemperatur, dem Kommunikationsstatus, dem Betriebszustand der Module im Hauptgerät, der Helligkeit der Anzeigen sowie von Typ und Anzahl der Erweiterungsakkus ab.

:::

### Netzbetrieb {#grid-connected}

:::info[Hinweise zu den Tabellen]

- Die **Gesamtleistung des Hauptgeräts** umfasst weder LED-Streifen noch Erweiterungsakkus oder externe Verbraucher.
- **Tiefer Standby** — Bei der Schätzung mit maximaler Versorgungsleistung deckt die AC-Hilfsversorgung den gemeinsamen Bedarf von Hauptgerät und LED-Streifen bis zu **8 W**. Den darüber hinausgehenden Bedarf decken die Akkus.
- „—“ bedeutet, dass die AC-Hilfsversorgung in diesem Zustand keine Leistung liefert.

:::

#### Bypass aktiviert

Bei angeschlossenem Netz und eingeschaltetem Bypass kann das Netz die Verbraucher versorgen. Das Hauptgerät kann aktiv sein oder sich im normalen oder tiefen Standby befinden. Im normalen Standby bleiben einige interne Module aktiv. Daher kann das Hauptgerät ebenso viel Leistung aufnehmen wie im aktiven Betrieb.

| Baureihe | Betriebszustand des Hauptgeräts | Gesamtleistung des Hauptgeräts (W) | AC-Hilfsversorgung |
| --- | --- | ---: | ---: |
| SF1200, SF/PF2000 | Aktiv | **18,1** | — |
| SF1200, SF/PF2000 | Normaler Standby | **18,1** | — |
| SF1200, SF/PF2000 | Tiefer Standby | **18,1** | Bis zu 8 W |
| SF/PF3000 | Aktiv | **18,1** | — |
| SF/PF3000 | Normaler Standby | **18,1** | — |
| SF/PF3000 | Tiefer Standby | **6,1** | Bis zu 8 W |
| SF3600 | Aktiv | **34** | — |
| SF3600 | Normaler Standby | **34** | — |
| SF3600 | Tiefer Standby | **6** | Bis zu 8 W |

#### Bypass deaktiviert

Die Werte gelten, sobald sich das Gerät **im tiefen Standby** befindet. Bei der Serie SF/PF3000 steuert das Stromnetz im Netzbetrieb das Bypassrelais direkt an. Daher lässt sich der Bypass nicht deaktivieren.

| Baureihe | Betriebszustand des Hauptgeräts | Gesamtleistung des Hauptgeräts (W) | AC-Hilfsversorgung |
| --- | --- | ---: | ---: |
| SF1200, SF/PF2000 | Tiefer Standby | **5,1** | Bis zu 8 W |
| SF3600 | Tiefer Standby | **5** | Bis zu 8 W |

### Inselbetrieb

Im Inselbetrieb liefert die AC-Hilfsversorgung keine Leistung. Bei aktiviertem Bypass und betriebsbereitem Wechselrichter benötigt das Hauptgerät in der Regel mehr Leistung als im tiefen Standby bei deaktiviertem Bypass.

#### Bypass aktiviert

Die Werte gelten bei aktivem Batteriemodul im Hauptgerät.

| Baureihe | Betriebszustand des Hauptgeräts | Gesamtleistung des Hauptgeräts (W) |
| --- | --- | ---: |
| SF1200, SF/PF2000, SF/PF3000 | Aktiv | **25,1** |
| SF3600 | Aktiv | **41** |

:::note

Bei PowerFlex 2000 und SolidFlex 2000 kann der Verbrauch im Inselbetrieb mit aktiviertem Bypass auf das Niveau bei deaktiviertem Bypass sinken, sobald der „Countdown zur Abschaltung im Standby“ unter „Ruhemodus“ abgelaufen ist.

:::

#### Bypass deaktiviert

Im Inselbetrieb kann das Gerät bei deaktiviertem Bypass in den tiefen Standby wechseln. Die Werte gelten, sobald sich das Gerät **im tiefen Standby** befindet.

| Baureihe | Betriebszustand des Hauptgeräts | Gesamtleistung des Hauptgeräts (W) |
| --- | --- | ---: |
| SF1200, SF/PF2000, SF/PF3000 | Tiefer Standby | **5,1** |
| SF3600 | Tiefer Standby | **5** |

### Anzeigen und Erweiterungsakkus

Die Werte für die Anzeigen gelten für die **Baureihen SF/PF2000, SF/PF3000 und SF3600**. Die Serie SF1200 (SolidFlex 1200) hat keinen LED-Streifen. Setzen Sie dafür 0 W an.

| Helligkeit | Leistung (W) |
| --- | ---: |
| Volle Helligkeit | 3 |
| Halbe Helligkeit | 1,5 |
| Aus | 0 |

| Erweiterungsakku (je Akku) | Aktiv (W) | Standby (W) |
| --- | ---: | ---: |
| SFA/PFA, SFA/PFA_G2 | 12 | 2 |
| SFA/PFA_G3, SFA/PFA_G3_PV | 22 | 2,3 |

[Erweiterungsakkus nach Generation](../overview/product-models.md#battery-pack-generations)

### Leistungsaufnahme des Systems abschätzen

import StandbyCalculator from "@site/src/components/StandbyCalculator";

<p className="calc-jump"><a href="#standby-calculator">Direkt zum Leistungsrechner ↓</a></p>

#### 1. Gesamtleistung des Systems berechnen

**Gesamtleistung = Leistung des Hauptgeräts + Leistung des LED-Streifens + Leistung der Erweiterungsakkus**

- **Hauptgerät** – Lesen Sie die Leistung für Ihr Modell und den Betriebszustand ab.
- **LED-Streifen** – Verwenden Sie den Wert für die eingestellte Helligkeit.
- **Erweiterungsakkus** – Berücksichtigen Sie Modell, Anzahl und Betriebszustand der Akkus.

:::note[Hinweis]

Im normalen Standby mit Netzanschluss und eingeschaltetem Bypass versorgen die Akkus abwechselnd das Speichersystem. Der Verbrauch des Gleichstrommoduls wird daher unabhängig von der Anzahl der Erweiterungsakkus nur einmal berücksichtigt.

:::

#### 2. Leistungsentnahme aus den Akkus berechnen

**Leistungsentnahme aus den Akkus = Gesamtleistung − tatsächlich von der AC-Hilfsversorgung gelieferte Leistung**

Im tiefen Standby mit Netzanschluss kann die AC-Hilfsversorgung, sofern vorhanden, das Hauptgerät und den LED-Streifen zusammen mit bis zu 8 W aus dem Netz versorgen. Setzen Sie in allen anderen Fällen für die AC-Hilfsversorgung 0 W an.

#### 3. Rechenbeispiel

Ein Hauptgerät der Baureihe SF/PF3000 mit AC-Hilfsversorgung ist im Netzbetrieb bei aktiviertem Bypass im tiefen Standby. Ein angeschlossener G2-Erweiterungsakku ist im Standby.

Für dieses Beispiel wird der größtmögliche Beitrag der AC-Hilfsversorgung angenommen. Hauptgerät und LED-Streifen benötigen bei ausgeschaltetem Streifen zusammen 6,1 W und bei halber Helligkeit 6,1 W + 1,5 W = 7,6 W. Beide Werte liegen unter 8 W. Die Akkus müssen daher nur die **2 W** für den G2-Erweiterungsakku im Standby bereitstellen.

| Verbraucher | LED-Streifen aus | Halbe Helligkeit |
| --- | ---: | ---: |
| Gesamtleistung des Hauptgeräts | 6,1 W | 6,1 W |
| Leistungsaufnahme des LED-Streifens | 0 W | 1,5 W |
| G2-Erweiterungsakku (1 Akku im Standby) | 2 W | 2 W |
| **Gesamtleistung im Standby** | **8,1 W** | **9,6 W** |
| AC-Hilfsversorgung (maximaler Beitrag) | 6,1 W | 7,6 W |
| **Akkuleistung im Standby** | 8,1 − 6,1 = **2 W** | 9,6 − 7,6 = **2 W** |

**Die AC-Hilfsversorgung liefert höchstens 8 W.** Ziehen Sie für die Akkuleistung nur den tatsächlichen Beitrag ab. Im Inselbetrieb oder ohne AC-Hilfsversorgung beträgt dieser 0 W.

#### 4. Leistungsrechner

Wählen Sie unten Ihre Gerätekonfiguration und den Betriebszustand aus, um die Gesamtleistung des Systems und die von den Akkus bereitgestellte Leistung zu schätzen.

<StandbyCalculator />

### Ausgeschalteter Zustand

Im ausgeschalteten Zustand beträgt die Stromaufnahme des Hauptgeräts und jedes Erweiterungsakkus jeweils typischerweise **100 μA**.
