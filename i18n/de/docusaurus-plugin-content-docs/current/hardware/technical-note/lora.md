---
title: "LoRa-Verbindung"
description: "Verbinden von LoRa-Geräten mit Ihrem Speichersystem"
---

# LoRa-Verbindung

## Was ist LoRa?

LoRa (Long Range) ist eine LPWAN-Technologie (Low Power Wide Area Network), die Signale über ein breiteres Frequenzband sendet, was eine hohe Empfängerempfindlichkeit und einen starken Störwiderstand ermöglicht.

LoRa ermöglicht es Geräten, über große Entfernungen ohne Heimnetzwerk oder komplexe Einrichtung zu kommunizieren. Es bietet eine dedizierte drahtlose Verbindung zwischen Geräten.  

Geräte tauschen automatisch Informationen aus, beispielsweise sendet ein Zähler Haushaltsverbrauchsdaten an das Speichersystem, das das Laden und Entladen im Hintergrund anpasst.

**Hauptmerkmale**

- Lange Reichweite: Unter idealen Bedingungen wie offenem Gelände können Signale 10-20 km oder mehr zurücklegen.
- Niedrige Leistung. Sensorbatterien können mehrere Jahre oder sogar ein Jahrzehnt halten.
- Hohe Kapazität. Ein Gateway kann Tausende von Geräten bedienen.
- Niedrige Modul- und Netzwerkbereitstellungskosten.


## LoRa und Wi-Fi

Home Wi-Fi bietet schnelles Internet zum Surfen und Video, verbraucht aber mehr Strom. Viele Geräte verlieren ihre Funktionalität, wenn das Netzwerk ausfällt.  

LoRa sendet kleine Datenmengen wie Energieverbrauch und Gerätestatus. Es ist langsamer, hat aber eine größere Reichweite, verbraucht wenig Strom und funktioniert auch bei Ausfall des Heimnetzwerks.

Wi-Fi bietet Internetzugang, während LoRa Geräte direkt kommunizieren lässt.


## Anwendungsfälle

- Schwaches Netzwerk oder begrenzte Wi-Fi-Abdeckung, wie Keller und Dachböden
- Starke Interferenzen wie Geräteräume und Kraftwerke


## Unterstützte Geräte

Wenn die Firmware älter als die Mindestversion in der Tabelle ist, aktualisieren Sie sie in den Geräteeinstellungen in der INDEVOLT-App.

<table><thead>
  <tr>
    <th>Geräte</th>
    <th>Modell</th>
    <th>Mindestfirmwareversion</th>
  </tr></thead>
<tbody>
  <tr>
    <td rowSpan="5">Speichereinheit</td>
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
    <td rowSpan="2">Messwert</td>
    <td>MR1-D5-WR</td>
    <td>V1.4.09_R00B.082_M051A_00000037</td>
  </tr>
  <tr>
    <td>MR3-D5-WR</td>
    <td>V1.4.09_R01C.0D2_M0515_00000016</td>
  </tr>
  <tr>
    <td>Nah-Infrarot-Messgerätleser</td>
    <td>NIR-3</td>
    <td>V1.4.09_R016.082_M0000_0000001E</td>
  </tr>
  <tr>
    <td>P1-Meter-Lesegerät</td>
    <td>P1-2WR</td>
    <td>V1.4.06_R021.0B2_MP12WR_000000061</td>
  </tr>
</tbody>
</table>


## Verfahren


### Verbinden Sie ein LoRa-Gerät

:::info Zubereitung
Überprüfen Sie zuerst diese Bedingungen.
- Die Speichereinheit wurde in der INDEVOLT App hinzugefügt und ist ein- und online geschaltet.  
- Das LoRa-Gerät wird installiert und betrieben.  
:::

1. Tippen Sie in der INDEVOLT-App oben rechts auf Geräte auf + und wählen Sie das hinzuzufügende Gerät aus. In diesem Beispiel wird ein Meter verwendet.
   
   <img src={require("./img/click_add_device.png").default} width="200"/>
   <img src={require("./img/select_lora_device.png").default} width="200"/>

2. Scannen Sie den QR-Code auf dem Messgerät. **Anschlussvorrichtung**.
   <img src={require("./img/scan_qr_code.png").default} width="200"/>
   <img src={require("./img/connect_device.png").default} width="200"/>

3. Wählen **drahtlose LoRa-Verbindung**, wählen Sie die Speichereinheit zu verknüpfen, tippen **Link** Und warten Sie auf die Verbindung.  

   <img src={require("./img/select_lora.png").default} width="210"/>
   <img src={require("./img/select_bind_device.png").default} width="200"/>
   <img src={require("./img/connecting_device.png").default} width="200"/>
   <img src={require("./img/connected_device.png").default} width="200"/>


4. Überprüfen Sie die Verbindung

   Tippen Sie auf das Messgerät unter Geräte, dann öffnen Sie die Einstellungen oben rechts<img src={require("./img/settings_icon.png").default} width="30" style={{verticalAlign: "middle"}}/>und wählen **Netzeinstellungen**. Überprüfen Sie, ob das Verbindungsverfahren **drahtlose LoRa-Verbindung**.

   <img src={require("./img/tap_device.png").default} width="210"/>
   <img src={require("./img/device_setting.png").default} width="200"/>
   <img src={require("./img/network_setting.png").default} width="200"/>
   <img src={require("./img/network_info_lora.png").default} width="200"/>

   Das Symbol oben rechts auf der Gerätekarte zeigt auch Wi-Fi oder LoRa an.
   <img src={require("./img/lora_icon.png").default} width="210"/>


### Wechsel zwischen Wi-Fi und LoRa

Befolgen Sie diese Schritte, um die Verbindung zu ändern.

1. Öffnen Sie das Messgerät unter Geräte und tippen Sie oben rechts auf Einstellungen<img src={require("./img/settings_icon.png").default} width="30" style={{verticalAlign: "middle"}}/>und wählen **Netzeinstellungen**. Am unteren Abgriff **Änderungsverbindungsmethode**.
    <img src={require("./img/tap_device.png").default} width="210"/>
    <img src={require("./img/device_setting.png").default} width="200"/>
    <img src={require("./img/network_setting.png").default} width="200"/>
    <img src={require("./img/switch_connection_method.png").default} width="200"/>

2. Tape **Anschlussvorrichtung** und wählen **Wi-Fi-Verbindung**.
   <img src={require("./img/connect_device.png").default} width="200"/>
   <img src={require("./img/select_wifi.png").default} width="210"/>

3. Wählen Sie ein Wi-Fi-Netzwerk, schließen Sie die Einrichtung ab und warten Sie auf die Verbindung.
   <img src={require("./img/configure_wifi.png").default} width="200"/>
   <img src={require("./img/connecting_wifi.png").default} width="200"/>
   <img src={require("./img/connected_wifi.png").default} width="200"/>

4. Zurück zu den Gerätedetails und öffnen **Netzeinstellungen** um zu bestätigen, dass die Verbindung jetzt Wi-Fi ist. 
   <img src={require("./img/network_info_wifi.png").default} width="200"/>
