---
title: "Lastüberwachungseinrichtungen"
description: "Konfigurieren Sie die Lastüberwachung, damit INDEVOLT den Output an die Echtzeitnachfrage anpassen kann."
---

# Lastüberwachungseinrichtungen

Intelligente Stecker, intelligente Zähler oder Zählerleser liefern Echtzeit-Verbrauchsdaten, so dass das Speichersystem das Laden und Entladen anpassen kann, wenn sich die Nachfrage ändert.

## Warum Lasten überwachen?

Ohne Überwachung verfügt das System über keine Echtzeit-Ladedaten und läuft mit einer festgelegten Leistung oder nach einem Zeitplan.

- Es kann die Leistung nicht automatisch anpassen, wenn sich die Nachfrage der Haushalte ändert.  
- Das Aufladen und Entladen erfolgt nach festen Stromeinstellungen oder einem Zeitplan.   

Mögliche Auswirkungen

- **Übermäßige Entlastung** → Energie fließt zurück ins Netz. 
- **Unzureichende Ableitung** → Der Haushalt bezieht immer noch Netzstrom, während die Batteriekapazität ungenutzt bleibt.

:::tip
Die Echtzeit-Lastrückmeldung ermöglicht es dem System, die Lade- und Entladeleistung anzupassen.
:::

## Welche Geräte können Lasten überwachen? {#supported-http-devices}

Wählen Sie ein Gerät entsprechend den Lasten, die Sie überwachen möchten.

### Intelligente Stecker

| Marke | Typ | Modell |
| --- | --- | --- |
| Shelly | Socket | Shelly Plug<br />Shelly Plug S Gen3 |
| SOLARMAN | Socket | SP-2W-EU |
| INDEVOLT | Socket | SP16 |

Für eine präzise Kontrolle von **einem einzigen Schaltkreis oder ausgewählten Geräten** nur.

**Funktionen**

- Verbrauch an der Steckdose in Echtzeit messen  
- Entladeleistung für die angeschlossene Last  
- Liefern Sie nur die Geräte auf dieser Steckdose, ohne andere Schaltungen zu beeinflussen  

### Intelligente Zähler {#smart-meter}

| Marke | Typ | Modell |
| --- | --- | --- |
| Shelly | Einphasenzähler | Shelly Pro EM |
| SOLARMAN | Einphasenzähler | MR1-D5-WR<br />MR1-D5-W |
| Shelly | Dreiphasenzähler | Shelly 3EM<br />Shelly Pro 3 EM (400)<br />Shelly Pro 3EM 3CT 63 |
| SOLARMAN | Dreiphasenzähler | MR3-D5-WR<br />MR3-D5-W<br />MR3-D4-WRE<br />MR3-D4-WE |
| INDEVOLT | Einphasenzähler | SMD1 |
| INDEVOLT | Dreiphasenzähler | SMD3 |

Für Benutzer, die verwalten möchten **Energieverbrauch im gesamten Haushalt**.

**Funktionen**

- Gesamtnachfrage der Haushalte in Echtzeit messen  
- Identifizieren Sie Netzimporte und -exporte  
- Automatisches Anpassen der Leistung von Messgeräten, um zu erreichen **Nullausfuhren** oder Maximierung des Eigenverbrauchs


### Zählerlesegeräte

| Marke | Typ | Modell |
| --- | --- | --- |
| Ecotracker | Infrarotzählerleser | EcoTracker IR |
| Stromleser | Infrarotzählerleser | stormleser.one |
| SOLARMAN | Infrarotzählerleser | NIR-12-EU<br />NIR-32-EU |
| Homewizard | P1-Meter-Lesegerät | HWE-P1 |
| SOLARMAN | P1-Meter-Lesegerät | P1-2W<br />P1-2W-C |

Eine Option für Zähler ohne direkte Netzwerkverbindung.

**Wie es funktioniert**

- Das Speichersystem hat keine direkte Verbindung zum Zähler.  
- Ein Reader ruft Meterdaten ab.  
- Das System passt die Leistung basierend auf diesen Messwerten an.  

## Einrichtung der Lastüberwachung {#link-devices}

:::info Zubereitung
Bevor Sie Geräte verknüpfen, überprüfen Sie die folgenden Bedingungen.

- Die Speichereinheit und das Gerät zum Verbinden (Smart Plug, Meter oder Reader) **gehören zum selben Haus**
- Alle verknüpften Geräte **eingeschaltet und online**

👉 Um zuerst ein Gerät hinzuzufügen, siehe [Hinzufügen eines Geräts](../../app/add-device.md)
:::

1. In der INDEVOLT App öffnen **Geräte** und tippen Sie auf die Speichereinheit zum Öffnen **Angaben zum Gerät**
2. An der Unterseite, Tap **+ Subdevice hinzufügen**
3. Wählen Sie das Gerät aus der Liste der verfügbaren Geräte aus.
4. Tape **Link** Warten Sie, bis das Setup abgeschlossen ist.

<img src={require("../energy-mode/img/select_device.png").default} width="240"/>
<img src={require("../energy-mode/img/device_info.png").default} width="240"/>
<img src={require("./img/link_device.png").default} width="240"/>


Das verknüpfte Gerät erscheint am Ende der Detailseite und tippt auf seine Karte, um Echtzeit-Leistung, Betriebsstatus und historische Daten zu sehen.
<img src={require("./img/device_linked.png").default} width="240"/>
