---
title: "Integrationsleitfaden"
description: "Verbinden Sie INDEVOLT mit dem Home Assistant für die lokale Überwachung und Automatisierung."
toc_max_heading_level: 2
---

:::info[Anmerkung:]

Home Assistant erläutert Fachbegriffe mit gestrichelten Unterstrichen. Beispiele für Speichersysteme folgen.

| Laufzeit | Anmerkung: |
| --- | --- |
| SOC | Verbleibende Batterieladung als Prozentsatz der nutzbaren Kapazität. |
| MPPT | Maximum Power Point Tracking optimiert die Solarleistung. |
| Voc | Leerlaufspannung eines Solarpanels ohne Last. |
| CT | Stromwandler zur Messung des Leitungsstroms. |
| AC-Kopplung | Verbindung zwischen Solaranlage und Speicher über die AC-Seite. |
| Umleitung | Das Netz ist direkt geladen, wenn die Betriebsbedingungen es zulassen. |

:::

## Voraussetzungen {#prerequisite}

### 1😱 Home Assistant Umgebung

Installieren Sie Home Assistant nach dem [Offizielle Installationsanleitung](https://www.home-assistant.io/installation/) vor dem Verfahren.


### 2😁 Gleiches lokales Netzwerk

Das Gerät und der Home Assistant-Server müssen sich ein lokales Netzwerk teilen.


### 3️� Finden Sie die IP-Adresse des Geräts

Schalten Sie das INDEVOLT-Gerät ein und überprüfen Sie, ob es eine IP-Adresse hat. Verwenden Sie eine der folgenden Methoden.

**🧩 Methode 1 – Router**

Melden Sie sich beim Router an und finden Sie die IP-Adresse in der Liste der angeschlossenen Geräte.


**🧩 Methode 2 – INDEVOLT App**

Geräteeinstellungen in der App öffnen.

<img src={require("../img/select-network.png").default} width="240"/>
<img src={require("../img/view_ip.png").default} width="240"/>


**🧩 Methode 3 – UDP Broadcast (fortgeschritten)**

1. Verbinden Sie den Computer mit dem gleichen lokalen Netzwerk wie das Wi-Fi-Gerät.  
2. Öffnen Sie das Netzwerk-Debugging-Tool.  
3. Wählen **UDP** Protokoll.  
4. Wählen Sie Local Host Addr.  
5. Lokaler Host-Port zum **10000**.  
6. Tape **Open**.  

<img src={require("../img/udp-settings.png").default} width="120"/>

7. Geben Sie unter Remote die Broadcast-Adresse und den Port ein. **255.255.255.255:8099**  

<img src={require("../img/set-udp-remote.png").default} width="480"/>

8. Geben Sie den Befehl AT in das Nachrichtenfeld ein. **AT+IGDEVICEIP**  
9. Tape **Send**.  

<img src={require("../img/send-at-command.png").default} width="360"/>

10. INDEVOLT-Geräte im selben Netzwerk geben ihre IP-Adresse und Seriennummer (SN) zurück.

<img src={require("../img/udp-message.png").default} width="360"/>


### 4😠 Lokale API aktivieren

Stellen Sie sicher, dass die lokale API auf dem INDEVOLT-Gerät aktiviert ist.

OpenData hat drei Modi. Diese Integration unterstützt derzeit nur **HTTP** Modus.

- HTTP
- HTTP Digest
- HTTPS (noch nicht unterstützt)

Konfigurieren Sie die lokale API in der INDEVOLT App.

<img src={require("../img/profile_page.png").default} width="200"/>
<img src={require("../img/scan_qr_code.png").default} width="200"/>
<img src={require("../img/connect_device.png").default} width="200"/>
<img src={require("../img/device_connected.png").default} width="200"/>
<img src={require("../img/select_local_api2.png").default} width="200"/>
<img src={require("../img/select_http.png").default} width="200"/>
<img src={require("../img/http.png").default} width="200"/>


### 5😠 Firmware-Anforderungen

Überprüfen Sie, ob Ihre Firmware die unten aufgeführten Mindestversionen erfüllt oder überschreitet.

| Modell | Unterstützte Firmware |
| ---- | ---------------- |
| BK1600 / BK1600 Ultra          | V1.3.0A_R006.072_M4848_00000039     |
| SolidFlex 1200 | CMS: V140B.09.2035 |
| SolidFlex 2000/PowerFlex 2000 | CMS: V1406.07.002E   |
| SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC<br />PowerFlex 3000 Hybrid<br />PowerFlex 3000 AC<br />SolidFlex 3000 AC Pro<br />SolidFlex 3000 Hybrid Pro | CMS: V140E.09.303D |


## Schritt 1. Laden Sie die INDEVOLT Integration herunter {#step1}

1. Besuch der [GitHub-Repository](https://github.com/INDEVOLT/homeassistant-indevolt).
2. 2. Klicken **Code** > **Download ZIP**.  
    <img src={require("../img/download-zip.png").default} width="240"/>

3. Extrahieren Sie die ZIP-Datei lokal.

## Schritt 2. Suchen Sie das Konfigurationsverzeichnis {#step2}

- Home Assistant OS speichert die Konfiguration in `/config`.
- Für Home Assistant Container, finden Sie `configuration.yaml` um das Konfigurationsverzeichnis zu finden.

:::tip

Das Verzeichnis sollte die `configuration.yaml` Datei.

```
configuration directory/
└── configuration.yaml
```
:::


## Schritt 3. Erstellen des Verzeichnisses für benutzerdefinierte Integrationen {#step3}

1. Offen `config directory`.
2. Erschaffen Sie `custom_components` Verzeichnis, wenn es fehlt.

```
config directory/
├── custom_components/
└── configuration.yaml
```

:::info
Alle benutzerdefinierten Integrationen unter `custom_components` So kann Home Assistant sie finden.
:::

## Schritt 4. Hinzufügen von Integrationsdateien {#step4}

Kopieren Sie den gesamten extrahierten Indevolt-Ordner in `custom_components` .

```
config directory/
└── custom_components/
    ├── indevolt/
       ├── __init__.py
       ├── manifest.json
       ├── ...
```

## Schritt 5. Starten Sie den Home Assistant neu {#step5}

1. Im Web-Interface select **Settings** > **System**.
   <img src={require("../img/select-ha-settings.png").default} width="720"/>

2. Klicken Sie oben rechts auf das Neustartsymbol.
    <img src={require("../img/click-restart-icon.png").default} width="480"/>

3. Tape **Restart Home Assistant**.
    <img src={require("../img/restart-ha.png").default} width="360"/>
   
4. Tape **RESTART**.
    <img src={require("../img/click-restart.png").default} width="360"/>
   

## Schritt 6. Fügen Sie die Integration zu Home Assistant hinzu {#step6}

1. Öffnen Sie nach dem Neustart das Webinterface und wählen Sie **Settings** > **Devices & services**.
   <img src={require("../img/select-device-service.png").default} width="720"/>

2. Unten rechts klicken **+ADD INTEGRATION**.
   <img src={require("../img/add-integration.png").default} width="180"/>

3. Suche nach Integration **indevolt**.
   <img src={require("../img/search-integration.png").default} width="360"/>

4. Konfiguration
   - **host** IP-Adresse des Geräts vom Router oder der App.
   - **scan_interval** Updateintervall: Empfohlen 5–30 Sekunden, standardmäßig 30 Sekunden.

    <img src={require("../img/set-integration.png").default} width="300"/>

5. Tape **Submit** Schließen Sie die Installation ab.  

6. Die Leistungsmodul- und Batteriedetails werden angezeigt. Klicken **Skip and Finish** um das Setup zu beenden.  

   - Jedes Leistungsmodul unterstützt bis zu 5 Batterien.  
   - Felder für fehlende Batterien zeigen Keine.  
   - Angeschlossene Batterien zeigen ihre Seriennummern (SN) zur Identifikation an.  

   <img src={require("../img/finish.png").default} width="360"/>

## View Integration {#view-integration}

Öffnen Sie die INDEVOLT-Integration. Nach erfolgreicher Einrichtung sehen Sie Geräte und Entitäten.
  <img src={require("../img/view-integration.png").default} width="360"/>
  <img src={require("../img/view-device.png").default} width="720"/>


## Aktualisieren der Integration

1. Laden Sie das neueste Integrationspaket herunter.  
2. Ersetzen Sie die Dateien in `custom_components`/`indevolt` .  
3. Öffnen Sie das Drei-Punkt-Menü neben dem vorhandenen Gerät und wählen **Delete** um das Gerät zu entfernen.  

   <img src={require("../img/delete-device.png").default} width="720"/>

4. Starten Sie den Home Assistant neu.  
5. Tape **Add Entry** und wiederholen Sie den Einrichtungsvorgang, um das Gerät erneut hinzuzufügen.


## Erstellen einer Automatisierung für die Echtzeit-Kontrolle

1. Offen **Settings** > **Automations & Scenes**.  

   <img src={require("../img/automation.png").default} width="720"/>

2. Klicken Sie auf den Button unten rechts **+ Create Automation**.  

   <img src={require("../img/create-automation1.png").default} width="720"/>

3. Wählen **Create New Automation**.  

   <img src={require("../img/create-automation2.png").default} width="360"/>

4. Tape **+ Add Trigger** und die Trigger nach Bedarf konfigurieren.  

   <img src={require("../img/new-automation.png").default} width="540"/>

5. Tape **+ Add Action** Konfigurieren Sie die Geräteaktion.  

6. Suchen Sie nach &quot;Modus&quot; und wählen Sie **Set SolidFlex2000/PowerFlex2000 Work Mode**(Beispiel).  

   <img src={require("../img/search-mode.png").default} width="360"/>

7. Unter **Target** Klicken **+ Choose Device** und wählen Sie das Gerät aus der Liste aus.  

   <img src={require("../img/choose-target1.png").default} width="720"/>
   <img src={require("../img/choose-target2.png").default} width="360"/>

8. Unter **Work Mode** wählen **Real-Time Control** und konfigurieren **Status**, **Power** und **Target SOC**.  

   <img src={require("../img/set-mode1.png").default} width="360"/>
   <img src={require("../img/set-mode2.png").default} width="360"/>

9. Tape **Save** Um die Automatisierung zu beenden.


## FAQ

| Thema             | Lösung                                                                 |
| -------------------- | -------------------------------------------------------------------------- |
| Integration fehlt in den Suchergebnissen | Überprüfen Sie den Ordnerpfad `custom_components`/`indevolt`                             |
| Gerät unerreichbar         | 1. Überprüfen Sie die IP-Adresse.<br />2. Netzanbindung überprüfen.                                 |
| Keine Entitätsdaten           | 1. Prüfen Sie die Leistung des Geräts.<br />2. Netzanbindung überprüfen.<br />3. Logs auf Fehler überprüfen. |
