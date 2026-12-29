---
title: "Gids voor integratie"
description: "Verbind INDEVOLT met Home Assistant voor lokale monitoring en automatisering."
toc_max_heading_level: 2
---

:::info[Opmerking]

Home Assistant legt technische termen uit met stippelde onderstrepingen. Voorbeelden voor opslagsystemen volgen.

| Termijn | Opmerking |
| --- | --- |
| SOC | Resterende batterijlading als percentage van de bruikbare capaciteit. |
| MPPT | Maximale tracking van het stroompunt optimaliseert de zonne-energie. |
| Voc | Open-circuit spanning van een zonnepaneel zonder belasting aangesloten. |
| CT | Huidige transformator voor het meten van lijnstroom. |
| AC-koppeling | Verbinding tussen een zonneinstallatie en opslag via de AC-zijde. |
| Bypass | Het net laadt direct wanneer de bedrijfsomstandigheden het toelaten. |

:::

## Vereisten {#prerequisite}

### 1. Home Assistant omgeving

Home Assistant installeren na de [officiële installatiegids](https://www.home-assistant.io/installation/) voordat de procedure wordt voortgezet.


### 2️⃣ Hetzelfde lokale netwerk

Het apparaat en de Home Assistant server moeten een lokaal netwerk delen.


### 3️⃣ Het IP-adres van het apparaat vinden

Power op het INDEVOLT-apparaat en controleer of het een IP-adres heeft. Gebruik een van de volgende methoden.

**Methode 1 Router**

Meld je aan bij de router en vind het IP-adres in de lijst met aangesloten apparaten.


**Methode 2 - INDEVOLT-app**

Open apparaatinstellingen in de app.

<img src={require("../img/select-network.png").default} width="240"/>
<img src={require("../img/view_ip.png").default} width="240"/>


**Methode 3 UDP-uitzendingen (geavanceerd)**

1. Sluit de computer aan op hetzelfde lokale netwerk als het Wi-Fi-apparaat.  
2. Open het netwerk debugprogramma.  
3. Selecteren **UDP** protocol.  
4. Selecteer lokale host-addr.  
5. Lokale hostpoort instellen op **10000**.  
6. Tik op **Open**.  

<img src={require("../img/udp-settings.png").default} width="120"/>

7. Voer onder Remote het adres en de poort van de uitzending in. **255.255.255.255:8099**  

<img src={require("../img/set-udp-remote.png").default} width="480"/>

8. Voer het AT-commando in in het berichtenvak. **AT+IGDEVICEIP**  
9. Tik op **Send**.  

<img src={require("../img/send-at-command.png").default} width="360"/>

10. INDEVOLT apparaten op hetzelfde netwerk geven hun IP-adres en serienummer (SN).

<img src={require("../img/udp-message.png").default} width="360"/>


### 4• Schakel de lokale API in

Controleer of de lokale API is ingeschakeld op het INDEVOLT-apparaat.

OpenData heeft drie modi. Deze integratie ondersteunt momenteel alleen **HTTP** modus.

- HTTP
- HTTP Digest
- HTTPS (nog niet ondersteund)

Configureer de lokale API in de INDEVOLT app.

<img src={require("../img/profile_page.png").default} width="200"/>
<img src={require("../img/scan_qr_code.png").default} width="200"/>
<img src={require("../img/connect_device.png").default} width="200"/>
<img src={require("../img/device_connected.png").default} width="200"/>
<img src={require("../img/select_local_api2.png").default} width="200"/>
<img src={require("../img/select_http.png").default} width="200"/>
<img src={require("../img/http.png").default} width="200"/>


### 5• Firmware eisen

Controleer of uw firmware voldoet of de minimumversies overschrijdt.

| Model | Minimaal ondersteunde firmware |
| ---- | ---------------- |
| BK1600 / BK1600 Ultra          | V1.3.0A_R006.072_M4848_00000039     |
| SolidFlex 1200 | CMS: V140B.09.2035 |
| SolidFlex 2000/PowerFlex 2000 | CMS: V1406.07.002E   |
| SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC<br />PowerFlex 3000 Hybrid<br />PowerFlex 3000 AC<br />SolidFlex 3000 AC Pro<br />SolidFlex 3000 Hybrid Pro | CMS: V140E.09.303D |


## Stap 1. Download de INDEVOLT integratie {#step1}

1. Bezoek aan de [GitHub repository](https://github.com/INDEVOLT/homeassistant-indevolt).
2. 2. Klik **Code** > **Download ZIP**.  
    <img src={require("../img/download-zip.png").default} width="240"/>

3. Het ZIP-bestand lokaal uitpakken.

## Stap 2. Zoek de configuratiemap {#step2}

- Home Assistant OS slaat configuratie op in `/config`.
- Voor Home Assistant Container, lokaliseren `configuration.yaml` om de configuratiemap te vinden.

:::tip

De map moet de `configuration.yaml` bestand.

```
configuration directory/
└── configuration.yaml
```
:::


## Stap 3. Maak de aangepaste integratie directory {#step3}

1. Open `config directory`.
2. Creëer de `custom_components` directory indien ontbreekt.

```
config directory/
├── custom_components/
└── configuration.yaml
```

:::info
Plaats alle aangepaste integraties onder `custom_components` zodat Home Assistant ze kan vinden.
:::

## Stap 4. Integratiebestanden toevoegen {#step4}

Kopieer de gehele indevolt-map naar `custom_components` .

```
config directory/
└── custom_components/
    ├── indevolt/
       ├── __init__.py
       ├── manifest.json
       ├── ...
```

## Stap 5. Home Assistant herstarten {#step5}

1. In de webinterface selecteren **Settings** > **System**.
   <img src={require("../img/select-ha-settings.png").default} width="720"/>

2. Klik op het pictogram voor herstart rechtsboven.
    <img src={require("../img/click-restart-icon.png").default} width="480"/>

3. Tik op **Restart Home Assistant**.
    <img src={require("../img/restart-ha.png").default} width="360"/>
   
4. Tik op **RESTART**.
    <img src={require("../img/click-restart.png").default} width="360"/>
   

## Stap 6. Voeg de integratie toe aan Home Assistant {#step6}

1. Na herstart, open de webinterface en selecteer **Settings** > **Devices & services**.
   <img src={require("../img/select-device-service.png").default} width="720"/>

2. Klik rechtsonder **+ADD INTEGRATION**.
   <img src={require("../img/add-integration.png").default} width="180"/>

3. Zoeken naar integratie **indevolt**.
   <img src={require("../img/search-integration.png").default} width="360"/>

4. Configuratie
   - **host** Apparaat IP-adres van de router of app.
   - **scan_interval** Update-interval. Aanbevolen 5–30 seconden, standaard 30 seconden.

    <img src={require("../img/set-integration.png").default} width="300"/>

5. Tik op **Submit** Maak de installatie af.  

6. De voedingsmodule en de batterij details verschijnen. Klik **Skip and Finish** Om de opstelling af te maken.  

   - Elke voedingsmodule ondersteunt maximaal 5 batterijen.  
   - Velden voor vermiste batterijen tonen geen.  
   - Aangesloten batterijen geven hun serienummers (SN) voor identificatie weer.  

   <img src={require("../img/finish.png").default} width="360"/>

## Integratie bekijken {#view-integration}

Open de INDEVOLT integratie. Na een succesvolle installatie ziet u apparaten en entiteiten.
  <img src={require("../img/view-integration.png").default} width="360"/>
  <img src={require("../img/view-device.png").default} width="720"/>


## De integratie bijwerken

1. Download het laatste integratiepakket.  
2. Bestanden vervangen in `custom_components`/`indevolt` .  
3. Open het drie-punts menu naast het bestaande apparaat en selecteer **Delete** om het apparaat te verwijderen.  

   <img src={require("../img/delete-device.png").default} width="720"/>

4. Start Home Assistant opnieuw.  
5. Tik op **Add Entry** en herhaal de instelling procedure om het apparaat opnieuw toe te voegen.


## Een automatisering creëren voor real-time controle

1. Open **Settings** > **Automations & Scenes**.  

   <img src={require("../img/automation.png").default} width="720"/>

2. Klik op de knop rechtsonder **+ Create Automation**.  

   <img src={require("../img/create-automation1.png").default} width="720"/>

3. Selecteren **Create New Automation**.  

   <img src={require("../img/create-automation2.png").default} width="360"/>

4. Tik op **+ Add Trigger** en stel triggers in zoals vereist.  

   <img src={require("../img/new-automation.png").default} width="540"/>

5. Tik op **+ Add Action** Configureer de actie van het apparaat.  

6. Zoeken naar &quot;mode&quot; en selecteren **Set SolidFlex2000/PowerFlex2000 Work Mode**(voorbeeld).  

   <img src={require("../img/search-mode.png").default} width="360"/>

7. Onder **Target** klik **+ Choose Device** en selecteer het apparaat uit de lijst.  

   <img src={require("../img/choose-target1.png").default} width="720"/>
   <img src={require("../img/choose-target2.png").default} width="360"/>

8. Onder **Work Mode** selecteren **Real-Time Control** en configureren **Status**, **Power** en **Target SOC**.  

   <img src={require("../img/set-mode1.png").default} width="360"/>
   <img src={require("../img/set-mode2.png").default} width="360"/>

9. Tik op **Save** om de automatisering af te ronden.


## FAQ

| Onderwerp             | Oplossing                                                                 |
| -------------------- | -------------------------------------------------------------------------- |
| Integratie ontbreekt in zoekresultaten | Mappad controleren `custom_components`/`indevolt`                             |
| Apparaat onbereikbaar         | 1. Controleer het IP-adres.<br />2. Controleer netwerkconnectiviteit.                                 |
| Geen entiteitsgegevens           | 1. Controleer apparaat vermogen.<br />2. Controleer netwerkconnectiviteit.<br />3. Controleer logs op fouten. |
