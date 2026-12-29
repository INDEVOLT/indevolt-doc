---
title: "LoRa verbindingshandleiding"
description: "LoRa-apparaten verbinden met uw opslagsysteem"
---

# LoRa verbindingshandleiding

## Wat is LoRa?

LoRa (Long Range) is een technologie met een laag vermogen voor het brede gebied (LPWAN) -netwerk. Spread spectrummodulatie zendt signalen over een bredere frequentieband voor een hoge gevoeligheid van de ontvanger en een sterke weerstand tegen interferentie.

Met LoRa kunnen apparaten over lange afstanden communiceren zonder een thuisnetwerk of complexe setup. Het biedt een speciale draadloze verbinding tussen apparaten.  

Apparaten wisselen automatisch informatie uit. Bijvoorbeeld, een meter stuurt verbruiksgegevens naar het opslagsysteem, dat het laden en lossen op de achtergrond aanpast.

**Belangrijkste kenmerken**

- Groot bereik. Onder ideale omstandigheden, zoals in het open veld, is 10–20 km of meer mogelijk.
- Sensorbatterijen kunnen enkele jaren of zelfs tien jaar meegaan.
- Een gateway kan duizenden apparaten bedienen.
- Lage kosten voor de invoering van modules en netwerken.


## LoRa en Wi-Fi

Home Wi-Fi biedt snel internet voor surfen en video, maar gebruikt meer stroom. Veel apparaten verliezen functionaliteit als het netwerk uitvalt.  

LoRa stuurt kleine hoeveelheden gegevens zoals energieverbruik en apparaatstatus. Het is langzamer, maar heeft een groter bereik, gebruikt weinig stroom en werkt zelfs als het thuisnetwerk uitvalt.

Wi-Fi biedt internettoegang terwijl LoRa apparaten rechtstreeks laat communiceren.


## Toepassingen

- Zwak netwerk of beperkte Wi-Fi dekking, zoals kelders en zolders
- Sterke interferentie, zoals apparatuurruimtes en elektriciteitscentrales


## Ondersteunde apparaten

Als firmware ouder is dan de minimale versie in de tabel, update het dan in apparaatinstellingen in de INDEVOLT-app.

<table><thead>
  <tr>
    <th>Apparaten</th>
    <th>Model</th>
    <th>Minimale firmwareversie</th>
  </tr></thead>
<tbody>
  <tr>
    <td rowSpan="5">Opslageenheid</td>
    <td>BK1600</td>
    <td>CMS: V1406.0B.1047</td>
  </tr>
  <tr>
    <td>SolidFlex 1200</td>
    <td>CMS: V140B.09.2035</td>
  </tr>
  <tr>
    <td>SolidFlex 2000<br />PowerFlex 2000<br />SolidFlex 2000 Eco<br />PowerFlex 2000 Eco</td>
    <td>CMS: V1406.07.002B</td>
  </tr>
  <tr>
    <td>PowerFlex 3000 Hybrid<br />PowerFlex 3000 AC<br />SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC</td>
    <td>CMS: V140C.09.3038</td>
  </tr>
  <tr>
    <td>SolidFlex 3600 AC</td>
    <td>CMS: V140C.09.3038</td>
  </tr>
  <tr>
    <td rowSpan="2">Meter</td>
    <td>MR1-D5-WR</td>
    <td>V1.4.09_R00B.082_M051A_00000037</td>
  </tr>
  <tr>
    <td>MR3-D5-WR</td>
    <td>V1.4.09_R01C.0D2_M0515_00000016</td>
  </tr>
  <tr>
    <td>Bijna-infrarood meterlezer</td>
    <td>NIR-3</td>
    <td>V1.4.09_R016.082_M0000_0000001E</td>
  </tr>
  <tr>
    <td>P1 meter-lezer</td>
    <td>P1-2WR</td>
    <td>V1.4.06_R021.0B2_MP12WR_000000061</td>
  </tr>
</tbody>
</table>


## Procedure


### Een LoRa-apparaat verbinden

:::info Voorbereiding
Controleer eerst deze voorwaarden.
- De opslageenheid is toegevoegd in de INDEVOLT app en is ingeschakeld en online.  
- Het LoRa apparaat is geïnstalleerd en aangedreven.  
:::

1. In de INDEVOLT-app tikt u op + rechtsboven van Apparaten en selecteert u het toe te voegen apparaat. Dit voorbeeld gebruikt een meter.
   
   <img src={require("./img/click_add_device.png").default} width="200"/>
   <img src={require("./img/select_lora_device.png").default} width="200"/>

2. Scan de QR-code op de meter. Tik op zodra deze herkend is **Verbinden apparaat**.
   <img src={require("./img/scan_qr_code.png").default} width="200"/>
   <img src={require("./img/connect_device.png").default} width="200"/>

3. Selecteren **LoRa draadloze verbinding**, kies de opslageenheid om te koppelen, tik **Verband** En wacht op de verbinding.  

   <img src={require("./img/select_lora.png").default} width="210"/>
   <img src={require("./img/select_bind_device.png").default} width="200"/>
   <img src={require("./img/connecting_device.png").default} width="200"/>
   <img src={require("./img/connected_device.png").default} width="200"/>


4. Verifiëren van de verbinding

   Tik op de meter onder Apparaten en open dan de instellingen rechtsboven<img src={require("./img/settings_icon.png").default} width="30" style={{verticalAlign: "middle"}}/>en selecteer **Netwerkinstellingen**. Controleer of de verbindingsmethode **LoRa draadloze verbinding**.

   <img src={require("./img/tap_device.png").default} width="210"/>
   <img src={require("./img/device_setting.png").default} width="200"/>
   <img src={require("./img/network_setting.png").default} width="200"/>
   <img src={require("./img/network_info_lora.png").default} width="200"/>

   Het pictogram rechtsboven op de kaart geeft ook Wi-Fi of LoRa aan.
   <img src={require("./img/lora_icon.png").default} width="210"/>


### Wisselen tussen Wi-Fi en LoRa

Volg deze stappen om de verbinding te veranderen.

1. Open de meter onder Apparaten en tik op instellingen rechtsboven<img src={require("./img/settings_icon.png").default} width="30" style={{verticalAlign: "middle"}}/>en selecteer **Netwerkinstellingen**. Onderaan tik **Verbindingsmethode wijzigen**.
    <img src={require("./img/tap_device.png").default} width="210"/>
    <img src={require("./img/device_setting.png").default} width="200"/>
    <img src={require("./img/network_setting.png").default} width="200"/>
    <img src={require("./img/switch_connection_method.png").default} width="200"/>

2. Tik op **Verbinden apparaat** en selecteer **Wi-Fi-verbinding**.
   <img src={require("./img/connect_device.png").default} width="200"/>
   <img src={require("./img/select_wifi.png").default} width="210"/>

3. Kies een Wi-Fi netwerk, complete setup en wacht op verbinding.
   <img src={require("./img/configure_wifi.png").default} width="200"/>
   <img src={require("./img/connecting_wifi.png").default} width="200"/>
   <img src={require("./img/connected_wifi.png").default} width="200"/>

4. Terug naar de details van het apparaat en open **Netwerkinstellingen** om te bevestigen dat de verbinding nu Wi-Fi is. 
   <img src={require("./img/network_info_wifi.png").default} width="200"/>
