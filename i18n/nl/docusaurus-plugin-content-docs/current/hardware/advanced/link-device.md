---
title: "Controleapparatuur voor de belasting"
description: "Configureer belastingsbewaking zodat INDEVOLT de output kan aanpassen aan de real-time vraag."
---

# Controleapparatuur voor de belasting

Slimme stekkers, slimme meters of meterlezers bieden real-time verbruiksgegevens zodat het opslagsysteem het laden en lossen kan aanpassen als de vraag verandert.

## Waarom het verbruik bewaken?

Zonder monitoring heeft het systeem geen realtime laadgegevens en draait het op een ingesteld vermogen of op een schema.

- Het kan de stroom niet automatisch aanpassen naarmate de vraag van het huishouden verandert.  
- Opladen en lossen volgens vaste stroominstellingen of een schema.   

Mogelijke effecten

- **Overmatige lozing** → Energie stroomt terug naar het net. 
- **Onvoldoende lozing** → Het huishouden trekt nog steeds netstroom terwijl de batterijcapaciteit ongebruikt blijft.

:::tip
Met real-time belastingsfeedback kan het systeem het laad- en ontladingsvermogen aanpassen.
:::

## Welke apparaten kunnen het verbruik bewaken? {#supported-http-devices}

Kies een apparaat volgens de belastingen die u wilt monitoren.

### Slimme stekkers

| Merk | Type | Model |
| --- | --- | --- |
| Shelly | Socket | Shelly Plug<br />Shelly Plug S Gen3 |
| SOLARMAN | Socket | SP-2W-EU |
| INDEVOLT | Socket | SP16 |

Voor een nauwkeurige controle van **een enkel circuit of een geselecteerde inrichting** Alleen.

**Functies**

- Meet het verbruik aan het stopcontact in real time  
- Match ontlading vermogen naar de aangesloten belasting  
- Alleen de toestellen op dat stopcontact leveren zonder andere circuits te beïnvloeden  

### Slimme meter {#smart-meter}

| Merk | Type | Model |
| --- | --- | --- |
| Shelly | Eenfasemeter | Shelly Pro EM |
| SOLARMAN | Eenfasemeter | MR1-D5-WR<br />MR1-D5-W |
| Shelly | Driefasenmeter | Shelly 3EM<br />Shelly Pro 3 EM (400)<br />Shelly Pro 3EM 3CT 63 |
| SOLARMAN | Driefasenmeter | MR3-D5-WR<br />MR3-D5-W<br />MR3-D4-WRE<br />MR3-D4-WE |
| INDEVOLT | Eenfasemeter | SMD1 |
| INDEVOLT | Driefasenmeter | SMD3 |

Voor gebruikers die willen beheren **energieverbruik in het hele huis**.

**Functies**

- Meten van de totale vraag van huishoudens in real time  
- In- en uitvoer van het net identificeren  
- Automatisch aanpassen van het vermogen van metermetingen te bereiken **nul-export** of het zelfgebruik te maximaliseren


### Meterlezers

| Merk | Type | Model |
| --- | --- | --- |
| Ecotracker | Infraroodmeterlezer | EcoTracker IR |
| Stromleser | Infraroodmeterlezer | stormleser.one |
| SOLARMAN | Infraroodmeterlezer | NIR-12-EU<br />NIR-32-EU |
| Homewizard | P1 meter-lezer | HWE-P1 |
| SOLARMAN | P1 meter-lezer | P1-2W<br />P1-2W-C |

Een optie voor meters zonder directe netwerkverbinding.

**Hoe het werkt**

- Het opslagsysteem heeft geen directe verbinding met de meter.  
- Een lezer haalt metergegevens op.  
- Het systeem past het vermogen aan op basis van deze metingen.  

## Instellen van belastingscontrole {#link-devices}

:::info Voorbereiding
Controleer voordat u de apparaten koppelt de volgende voorwaarden.

- De opslageenheid en het apparaat om te verbinden (slimme stekker, meter of lezer) **behoren tot hetzelfde huis**
- Alle gekoppelde apparaten **zijn ingeschakeld en online**

Om eerst een apparaat toe te voegen, zie [Een apparaat toevoegen](../../app/add-device.md)
:::

1. In de INDEVOLT-app, open **Apparaten** en tik op de opslageenheid om te openen **Details apparaat**
2. Onderaan, tik **+ Subapparaat toevoegen**
3. Selecteer het apparaat uit de lijst met beschikbare apparaten.
4. Tik op **Verband** en wachten tot de setup klaar is.

<img src={require("../energy-mode/img/select_device.png").default} width="240"/>
<img src={require("../energy-mode/img/device_info.png").default} width="240"/>
<img src={require("./img/link_device.png").default} width="240"/>


Het gekoppelde apparaat verschijnt onderaan de pagina met details. Tik op de kaart om real-time stroom, bedrijfsstatus en historische gegevens te zien.
<img src={require("./img/device_linked.png").default} width="240"/>
