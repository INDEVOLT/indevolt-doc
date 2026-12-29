---
title: Accessoire vervangen
description: Controleer de compatibiliteit van de UbiHub, vervang de communicatiemodule en zet instellingen en historische gegevens over in de INDEVOLT-app.
---

# Accessoire vervangen

## Compatibiliteit met de hoofdeenheid controleren

Controleer vóór aankoop of demontage of uw model op de compatibiliteitslijst van de te installeren UbiHub staat.

| Nr. | Accessoire | Compatibele modellen |
| --- | --- | --- |
| 1 | UbiHub | SolidFlex 2000, SolidFlex 2000 Eco, PowerFlex 2000, PowerFlex 2000 Eco |

:::warning

- **Door de UbiHub te vervangen verandert het serienummer (SN) van de hoofdeenheid.** Noteer vooraf het oorspronkelijke SN. Vervang daarna beide SN-labels volgens [stap 4](#sn-labels). De app herkent het apparaat vervolgens aan het **nieuwe SN**.
- Bij vroege versies van de PowerFlex 2000 en SolidFlex 2000 kan de UbiHub niet worden vervangen. Geef bij twijfel het model en het oorspronkelijke SN door aan [INDEVOLT-ondersteuning](https://www.indevolt.com/pages/contact-us). Wacht met vervangen tot de compatibiliteit is bevestigd.
:::

## Kennismaken met de UbiHub

Hier leest u hoe u de UbiHub-communicatiemodule van de hoofdeenheid vervangt, de accessoiregegevens in de INDEVOLT-app bijwerkt en apparaatinstellingen en historische gegevens overzet.

### Inhoud van de verpakking

Controleer of de verpakking intact is. Controleer aan de hand van de afbeelding het model, de aantallen, de schroevendraaier en de nieuwe serienummerlabels.

<img src={require("./img/packing_list.png").default} alt="Inhoud van de verpakking" width="960"/>

### Poorten en communicatiemogelijkheden

Van voren gezien zit onderaan links de **LAN**-poort en rechts de **RS485**-poort. Beide zijn RJ45-aansluitingen. Controleer de opschriften om verwisseling te voorkomen.

<div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'1rem 2rem',marginBottom:'1.5rem'}}>
  <div style={{flex:'1 1 14rem',display:'flex',justifyContent:'center',overflow:'hidden',background:'white',borderRadius:'0.5rem'}}>
    <img src={require("./img/ubihub_front.jpg").default} alt="Poorten en communicatiemogelijkheden" style={{width:'14rem',height:'22rem',objectFit:'cover',transform:'scale(1.48)'}} />
  </div>
  <div style={{flex:'3 1 24rem',minWidth:0}}>
    {[
      ['LAN','Via een netwerkkabel verbinden met een router of switch','Bekabelde verbinding','#lan'],
      ['RS485','Andere INDEVOLT-apparaten met RS485 via een kabel aansluiten','Bedrading','#rs485'],
      ['Wi-Fi','Verbinden met uw wifi-thuisnetwerk','Netwerk instellen','https://docs.indevolt.com/nl/docs/app/add-device/#stap-3-netwerkconfiguratie'],
      ['LoRa','Draadloos verbinden met LoRa-apparaten zoals meters','Apparaten koppelen','https://docs.indevolt.com/nl/docs/hardware/technical-note/lora/#procedure'],
      ['Bluetooth LE','Rechtstreeks verbinden met uw telefoon via Bluetooth LE zonder thuisnetwerk','Directe verbinding','https://docs.indevolt.com/nl/docs/app/profile/#8-directe-apparaatverbinding']
    ].map(([name,usage,label,url],i) => (
      <div key={name} style={{padding:'0.75rem 0',borderTop:i?'1px solid var(--ifm-color-emphasis-200)':'none'}}>
        <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',flexWrap:'wrap',gap:'0.5rem'}}>
          <strong>{name}</strong>
          <a href={url} style={{fontSize:"0.9rem",whiteSpace:"nowrap"}}>{label} <span aria-hidden="true">→</span></a>
        </div>
        <div style={{marginTop:'0.15rem',color:'var(--ifm-color-emphasis-800)'}}>{usage}</div>
      </div>
    ))}
  </div>
</div>

## Vervangingsprocedure

### Stap 1. Voorbereiding

:::warning[Schakel de voeding uit vóór demontage]
Koppel de externe ingangen los en schakel het apparaat uit volgens de instructies voor uw model in [In- en uitschakelen](../basic/power-on-off.md). Controleer vóór demontage of het apparaat spanningsloos is.
:::

### Stap 2. Oude module verwijderen

**1. Zes schroeven verwijderen**

Verwijder de zes bevestigingsschroeven met de meegeleverde schroevendraaier.

> Bewaar de schroeven voor de nieuwe module.

<img src={require("./img/remove_screws.png").default} alt="Zes schroeven verwijderen" width="360"/>

**2. Oude module verwijderen**

Trek de module voorzichtig recht uit de sleuf.

<img src={require("./img/remove_module.png").default} alt="Oude module verwijderen" width="360"/>

**3. Communicatiekabel loskoppelen**

Houd het lipje van de stekker ingedrukt en trek de kabel voorzichtig los.

<img src={require("./img/unplug_cable.png").default} alt="Communicatiekabel loskoppelen" width="360"/>

:::tip
Controleer of de schroefgaten van de nieuwe module overeenkomen met die van de sleuf. Zo niet, stop dan en neem contact op met de technische ondersteuning. Forceer de module nooit.

<img src={require("./img/model_confirmation.png").default} alt="Controleer of de schroefgaten van de nieuwe module overeenkomen met die van de sleuf" width="360"/>
:::

### Stap 3. Nieuwe module installeren

**1. Communicatiekabel aansluiten**

Steek de kabel in de juiste poort van de nieuwe module en controleer of deze goed vastzit.

<img src={require("./img/connect_cable.png").default} alt="Communicatiekabel aansluiten" width="360"/>

**2. Nieuwe module plaatsen**

Lijn de module uit met de sleuf en schuif deze voorzichtig helemaal naar binnen.

<img src={require("./img/install_module.png").default} alt="Nieuwe module plaatsen" width="360"/>

**3. Module vastzetten**

Plaats de zes schroeven terug en draai ze vast met de schroevendraaier.

<img src={require("./img/fasten_screws.png").default} alt="Module vastzetten" width="360"/>

**4. Installatie controleren**

Controleer de volgende punten.

* De module is volledig geplaatst.
* Alle schroeven zijn stevig aangedraaid.
* De afdekking zit stevig vast en beweegt niet.

<img src={require("./img/check_installation.png").default} alt="Installatie controleren" width="360"/>

### Stap 4. Nieuwe serienummerlabels aanbrengen {#sn-labels}

Plak de meegeleverde labels op beide plaatsen over het oude serienummer (SN). Laat de overige gegevens op het typeplaatje zichtbaar. De app herkent het apparaat aan het nieuwe SN.

* Oorspronkelijk label rechtsboven op het apparaat

  <img src={require("./img/cover_sn1.png").default} alt="Oorspronkelijk label rechtsboven op het apparaat" width="720"/>

* Oorspronkelijk SN op het typeplaatje aan de zijkant

  <img src={require("./img/cover_sn2.png").default} alt="Oorspronkelijk SN op het typeplaatje aan de zijkant" width="600"/>


## Vervanging afronden in de app

Controleer de bevestiging en schakel het apparaat weer in volgens de instructies voor uw model. Schakel Bluetooth in en houd uw telefoon tijdens het hele proces bij het apparaat.

### 1. Accessoiregegevens bijwerken

1. Open in de INDEVOLT-app de instellingen van het betreffende apparaat en tik op **Accessory Replacement** (Accessoire vervangen).
2. Scan de **QR-code op de nieuwe module**.
3. Tik op **Next** (Volgende), controleer de gegevens in **Replacement Confirmation** (Vervanging bevestigen) en tik op **OK** als alles klopt.
4. Wacht tot het systeem de accessoiregegevens heeft bijgewerkt en de apparaatinstellingen automatisch heeft overgezet, inclusief de clusterinstellingen, de belastingsbron en de gekoppelde apparaten.
5. Tik na bevestiging van de update op **Next** (Volgende).

<img src={require("./img/accessory_replacement.png").default} alt="Accessoire vervangen" width="240"/>
<img src={require("./img/scan_qr_code.png").default} alt="Scan de QR-code op de nieuwe module" width="240"/>
<img src={require("./img/accessory_info.png").default} alt="Accessoiregegevens bijwerken" width="240"/>
<img src={require("./img/confirm_replacement.png").default} alt="Tik op Next (Volgende), controleer de gegevens in Replacement Confirmation (Vervanging bevestigen) en tik op OK als alles klopt" width="240"/>
<img src={require("./img/connect_accessory.png").default} alt="Wacht tot het systeem de accessoiregegevens heeft bijgewerkt en de apparaatinstellingen automatisch heeft overgezet, inclusief de clusterinstellingen, de belastingsbron en de gekoppelde apparaten" width="240"/>
<img src={require("./img/connect_accessory_success.png").default} alt="Tik na bevestiging van de update op Next (Volgende)" width="240"/>

### 2. Historische gegevens overzetten

Historische gegevens worden apart van de instellingen overgezet. Kies een optie.

- **Nu overzetten.** Tik op **Start Migration** (Migratie starten). De overdracht verloopt automatisch in de cloud. U kunt deze pagina verlaten.
- **Later overzetten.** Tik op **Skip** (Overslaan). Start de overdracht later vanuit de [vervangingsgeschiedenis](#history).

<img src={require("./img/data_sync.png").default} alt="Historische gegevens overzetten" width="240"/>
<img src={require("./img/skip_data_sync.png").default} alt="Later overzetten" width="240"/>

### 3. Opnieuw verbinden met het netwerk

Voer voor wifi de netwerknaam (SSID) en het wachtwoord in, tik op **Set Up** (Instellen) en wacht op de verbindingsbevestiging.

Zie [LAN aansluiten](#lan) voor een bekabelde verbinding.

<img src={require("./img/wifi_settings.png").default} alt="Opnieuw verbinden met het netwerk" width="240"/>
<img src={require("./img/wifi_connected.png").default} alt="Opnieuw verbinden met het netwerk" width="240"/>

### 4. Vervanging controleren en geschiedenis bekijken {#history}

Ga naar **Settings** > **Accessory Replacement** en open **Replacement History** (Vervangingsgeschiedenis).

- Zoek de vermelding op tijdstip en controleer of de apparaatinstellingen zijn overgezet.
- Bekijk hier de voortgang en het resultaat van de overdracht van historische gegevens. Hebt u deze overgeslagen, tik dan bij de juiste vermelding op **Start Migration**.
- Ga terug naar de apparaatpagina. Controleer of het apparaat online is en controleer de clusterinstellingen, de belastingsbron en de gekoppelde apparaten.

<img src={require("./img/replacement_history.png").default} alt="Vervanging controleren en geschiedenis bekijken" width="240"/>

## Randapparatuur aansluiten

Alleen LAN en RS485 vereisen kabels. Bij een kant-en-klare kabel die op beide poorten past, hoeft u geen stekkers aan te krimpen.

:::warning[Schakel de voeding uit vóór het aansluiten]
Controleer of het apparaat spanningsloos is voordat u kabels aansluit. Schakel het pas na het aansluiten weer in. Controleer de opschriften en verwissel LAN en RS485 nooit.
:::

### 1. LAN aansluiten {#lan}

Verbind de **LAN**-poort van de UbiHub via een netwerkkabel met een router of switch. Controleer na het inschakelen de netwerkverbinding.

Zie [Modbus gebruiken](https://docs.indevolt.com/nl/docs/hardware/open-data/modbus/#4-gebruik) om gegevens uit te lezen of het apparaat via het lokale netwerk te bedienen.

### 2. RS485 aansluiten {#rs485}

Verbind de **RS485**-poort van de UbiHub met de **RS485**-poort van een ander INDEVOLT-apparaat dat RS485 ondersteunt.

#### Pinbezetting van RS485 (RJ45) {#rs485-pins}

Raadpleeg dit gedeelte alleen als u zelf een RS485-kabel maakt of verlengt. **De tabel geldt alleen voor de RS485-poort van de UbiHub en niet voor de LAN-poort.**

RJ45-pinnen en T568B-draadkleuren

> Van links naar rechts ziet u de draadkleuren per pin, de volgorde van pinnen 1–8 en de acht afzonderlijke aders.

Pinbezetting

| Pin | Aanduiding | Functie |
| --- | --- | --- |
| 1 | GND | Aarding van de afscherming |
| 2 | GND | Aarding van de afscherming |
| 3 | N.C. | Niet gebruikt |
| 4 | RS485 A | RS485-differentieelsignaal A |
| 5 | RS485 B | RS485-differentieelsignaal B |
| 6 | N.C. | Niet gebruikt |
| 7 | DC 5 V | Voeding voor externe apparaten, maximale bedrijfsstroom 200 mA |
| 8 | DC 5 V | Voeding voor externe apparaten, maximale bedrijfsstroom 200 mA |

:::note
De afbeelding toont de T568B-kleurvolgorde als voorbeeld. Controleer de pinnummers en verbind pin 4 (A) met klem A en pin 5 (B) met klem B van het externe apparaat.

Een afgeschermde twistedpairkabel wordt aanbevolen. Pinnen 1 en 2 dienen voor de aarding van de afscherming.
:::
