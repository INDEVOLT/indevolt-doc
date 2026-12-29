---
title: Zubehör austauschen
description: Prüfen Sie die UbiHub-Kompatibilität, tauschen Sie das Kommunikationsmodul aus und übertragen Sie Einstellungen und Verlaufsdaten in der INDEVOLT App.
---

# Zubehör austauschen

## Kompatibilität mit dem Hauptgerät prüfen

Prüfen Sie vor dem Kauf oder Ausbau, ob Ihr Hauptgerät in der Kompatibilitätsliste des vorgesehenen UbiHub aufgeführt ist.

| Nr. | Zubehör | Kompatible Hauptgeräte |
| --- | --- | --- |
| 1 | UbiHub | SolidFlex 2000, SolidFlex 2000 Eco, PowerFlex 2000, PowerFlex 2000 Eco |

:::warning

- **Beim Austausch des UbiHub ändert sich die Seriennummer (SN) des Hauptgeräts.** Notieren Sie vorher die ursprüngliche SN. Ersetzen Sie anschließend beide SN-Etiketten wie in [Schritt 4](#sn-labels) beschrieben. Die App erkennt das Gerät dann anhand der **neuen SN**.
- Bei frühen Versionen von PowerFlex 2000 und SolidFlex 2000 lässt sich der UbiHub nicht austauschen. Wenden Sie sich im Zweifel mit Modell und ursprünglicher SN an den [INDEVOLT-Support](https://www.indevolt.com/pages/contact-us). Warten Sie vor dem Austausch auf die Bestätigung der Kompatibilität.
:::

## UbiHub im Überblick

Hier erfahren Sie, wie Sie das UbiHub-Kommunikationsmodul des Hauptgeräts austauschen, die Zubehördaten in der INDEVOLT App aktualisieren und Geräteeinstellungen und Verlaufsdaten übertragen.

### Lieferumfang

Prüfen Sie die Verpackung auf Schäden. Vergleichen Sie Modell, Stückzahlen, Schraubendreher und neue Seriennummernetiketten mit der Abbildung.

<img src={require("./img/packing_list.png").default} alt="Lieferumfang" width="960"/>

### Anschlüsse und Kommunikation

Von vorne gesehen befindet sich unten links der **LAN**-Anschluss und rechts der **RS485**-Anschluss. Beide sind RJ45-Buchsen. Beachten Sie die Beschriftung, um Verwechslungen zu vermeiden.

<div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'1rem 2rem',marginBottom:'1.5rem'}}>
  <div style={{flex:'1 1 14rem',display:'flex',justifyContent:'center',overflow:'hidden',background:'white',borderRadius:'0.5rem'}}>
    <img src={require("./img/ubihub_front.jpg").default} alt="Anschlüsse und Kommunikation" style={{width:'14rem',height:'22rem',objectFit:'cover',transform:'scale(1.48)'}} />
  </div>
  <div style={{flex:'3 1 24rem',minWidth:0}}>
    {[
      ['LAN','Per Netzwerkkabel mit einem Router oder Switch verbinden','LAN-Verbindung','#lan'],
      ['RS485','Andere RS485-fähige INDEVOLT-Geräte per Kabel anschließen','Verdrahtung','#rs485'],
      ['Wi-Fi','Mit dem heimischen WLAN verbinden','Netzwerk einrichten','https://docs.indevolt.com/de/docs/app/add-device/#schritt-3-netzwerk-konfigurieren'],
      ['LoRa','LoRa-Geräte wie Stromzähler drahtlos verbinden','Geräte koppeln','https://docs.indevolt.com/de/docs/hardware/technical-note/lora/#verfahren'],
      ['Bluetooth LE','Telefon direkt über Bluetooth LE verbinden, ohne Heimnetzwerk','Direktverbindung','https://docs.indevolt.com/de/docs/app/profile/#8-direktverbindung-zum-ger%C3%A4t']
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

## Austausch

### Schritt 1. Vorbereitung

:::warning[Vor dem Ausbau spannungsfrei schalten]
Trennen Sie die externen Eingänge und schalten Sie das Gerät gemäß der Anleitung für Ihr Modell unter [Ein- und Ausschalten](../basic/power-on-off.md) aus. Prüfen Sie vor dem Ausbau die Spannungsfreiheit.
:::

### Schritt 2. Altes Modul ausbauen

**1. Sechs Schrauben entfernen**

Entfernen Sie die sechs Befestigungsschrauben mit dem mitgelieferten Schraubendreher.

> Bewahren Sie die Schrauben für das neue Modul auf.

<img src={require("./img/remove_screws.png").default} alt="Sechs Schrauben entfernen" width="360"/>

**2. Altes Modul herausziehen**

Ziehen Sie das Modul vorsichtig gerade aus dem Schacht.

<img src={require("./img/remove_module.png").default} alt="Altes Modul herausziehen" width="360"/>

**3. Kommunikationskabel abziehen**

Drücken Sie die Rastnase am Stecker und ziehen Sie das Kabel vorsichtig ab.

<img src={require("./img/unplug_cable.png").default} alt="Kommunikationskabel abziehen" width="360"/>

:::tip
Prüfen Sie, ob die Schraubenlöcher am neuen Modul zum Schacht passen. Falls nicht, brechen Sie den Einbau ab und kontaktieren Sie den Support. Wenden Sie keine Gewalt an.

<img src={require("./img/model_confirmation.png").default} alt="Prüfen Sie, ob die Schraubenlöcher am neuen Modul zum Schacht passen" width="360"/>
:::

### Schritt 3. Neues Modul einbauen

**1. Kommunikationskabel anschließen**

Stecken Sie das Kabel in den passenden Anschluss am neuen Modul und prüfen Sie den festen Sitz.

<img src={require("./img/connect_cable.png").default} alt="Kommunikationskabel anschließen" width="360"/>

**2. Neues Modul einsetzen**

Richten Sie das Modul am Schacht aus und schieben Sie es vorsichtig vollständig hinein.

<img src={require("./img/install_module.png").default} alt="Neues Modul einsetzen" width="360"/>

**3. Modul befestigen**

Setzen Sie die sechs Schrauben wieder ein und ziehen Sie sie mit dem Schraubendreher fest.

<img src={require("./img/fasten_screws.png").default} alt="Modul befestigen" width="360"/>

**4. Einbau prüfen**

Prüfen Sie die folgenden Punkte.

* Das Modul ist vollständig eingesetzt.
* Alle Schrauben sind fest angezogen.
* Die Abdeckung sitzt fest und wackelt nicht.

<img src={require("./img/check_installation.png").default} alt="Einbau prüfen" width="360"/>

### Schritt 4. Neue Seriennummernetiketten anbringen {#sn-labels}

Überkleben Sie die alte Seriennummer (SN) an beiden Stellen mit den mitgelieferten Etiketten. Lassen Sie alle anderen Angaben auf dem Typenschild sichtbar. Die App erkennt das Gerät anhand der neuen SN.

* Originaletikett oben rechts am Gerät

  <img src={require("./img/cover_sn1.png").default} alt="Originaletikett oben rechts am Gerät" width="720"/>

* Ursprüngliche SN auf dem seitlichen Typenschild

  <img src={require("./img/cover_sn2.png").default} alt="Ursprüngliche SN auf dem seitlichen Typenschild" width="600"/>


## Austausch in der App abschließen

Prüfen Sie den festen Sitz und schalten Sie das Gerät gemäß der Modellanleitung wieder ein. Aktivieren Sie Bluetooth und lassen Sie Ihr Telefon während des gesamten Vorgangs in Gerätenähe.

### 1. Zubehördaten aktualisieren

1. Öffnen Sie in der INDEVOLT App die Einstellungen des betroffenen Geräts und tippen Sie auf **Accessory Replacement** (Zubehör austauschen).
2. Scannen Sie den **QR-Code auf dem neuen Modul**.
3. Tippen Sie auf **Next** (Weiter), prüfen Sie die Angaben unter **Replacement Confirmation** (Austausch bestätigen) und tippen Sie bei korrekten Angaben auf **OK**.
4. Warten Sie, bis das System die Zubehördaten aktualisiert und die Geräteeinstellungen einschließlich Cluster, Lastquelle und verknüpfter Geräte automatisch übertragen hat.
5. Tippen Sie nach erfolgreicher Aktualisierung auf **Next** (Weiter).

<img src={require("./img/accessory_replacement.png").default} alt="Zubehör austauschen" width="240"/>
<img src={require("./img/scan_qr_code.png").default} alt="Scannen Sie den QR-Code auf dem neuen Modul" width="240"/>
<img src={require("./img/accessory_info.png").default} alt="Zubehördaten aktualisieren" width="240"/>
<img src={require("./img/confirm_replacement.png").default} alt="Tippen Sie auf Next (Weiter), prüfen Sie die Angaben unter Replacement Confirmation (Austausch bestätigen) und tippen Sie bei korrekten Angaben auf OK" width="240"/>
<img src={require("./img/connect_accessory.png").default} alt="Warten Sie, bis das System die Zubehördaten aktualisiert und die Geräteeinstellungen einschließlich Cluster, Lastquelle und verknüpfter Geräte automatisch übertragen hat" width="240"/>
<img src={require("./img/connect_accessory_success.png").default} alt="Tippen Sie nach erfolgreicher Aktualisierung auf Next (Weiter)" width="240"/>

### 2. Verlaufsdaten übertragen

Verlaufsdaten werden getrennt von den Einstellungen übertragen. Wählen Sie eine Option.

- **Sofort übertragen.** Tippen Sie auf **Start Migration** (Migration starten). Die Übertragung läuft automatisch in der Cloud. Sie können die Seite verlassen.
- **Später übertragen.** Tippen Sie auf **Skip** (Überspringen). Starten Sie die Übertragung später im [Austauschverlauf](#history).

<img src={require("./img/data_sync.png").default} alt="Verlaufsdaten übertragen" width="240"/>
<img src={require("./img/skip_data_sync.png").default} alt="Später übertragen" width="240"/>

### 3. Netzwerkverbindung wiederherstellen

Geben Sie für WLAN den Netzwerknamen (SSID) und das Passwort ein, tippen Sie auf **Set Up** (Einrichten) und warten Sie auf die Verbindungsbestätigung.

Für eine Kabelverbindung siehe [LAN anschließen](#lan).

<img src={require("./img/wifi_settings.png").default} alt="Netzwerkverbindung wiederherstellen" width="240"/>
<img src={require("./img/wifi_connected.png").default} alt="Netzwerkverbindung wiederherstellen" width="240"/>

### 4. Austausch prüfen und Verlauf anzeigen {#history}

Öffnen Sie unter **Settings** > **Accessory Replacement** den Bereich **Replacement History** (Austauschverlauf).

- Suchen Sie den Eintrag anhand des Zeitpunkts und prüfen Sie, ob die Geräteeinstellungen erfolgreich übertragen wurden.
- Prüfen Sie hier Fortschritt und Ergebnis der Verlaufsdatenübertragung. Falls Sie diese übersprungen haben, tippen Sie im entsprechenden Eintrag auf **Start Migration**.
- Öffnen Sie wieder die Geräteseite. Prüfen Sie den Online-Status, die Clustereinstellungen, die Lastquelle und die verknüpften Geräte.

<img src={require("./img/replacement_history.png").default} alt="Austausch prüfen und Verlauf anzeigen" width="240"/>

## Externe Geräte anschließen

Nur LAN und RS485 benötigen Kabel. Bei vorkonfektionierten Kabeln mit passenden Steckern an beiden Enden entfällt das Crimpen.

:::warning[Vor dem Anschließen spannungsfrei schalten]
Prüfen Sie vor dem Anschließen die Spannungsfreiheit. Schalten Sie das Gerät erst nach Abschluss der Verkabelung wieder ein. Beachten Sie die Beschriftung und verwechseln Sie LAN und RS485 nicht.
:::

### 1. LAN anschließen {#lan}

Verbinden Sie den **LAN**-Anschluss des UbiHub per Netzwerkkabel mit einem Router oder Switch. Prüfen Sie nach dem Einschalten die Netzwerkverbindung.

Zum Auslesen von Daten oder Steuern des Geräts im lokalen Netzwerk siehe [Modbus verwenden](https://docs.indevolt.com/de/docs/hardware/open-data/modbus/#4-verwendung).

### 2. RS485 anschließen {#rs485}

Verbinden Sie den **RS485**-Anschluss des UbiHub mit dem **RS485**-Anschluss eines anderen RS485-fähigen INDEVOLT-Geräts.

#### RS485-Pinbelegung (RJ45) {#rs485-pins}

Dieser Abschnitt gilt nur für die Anfertigung oder Verlängerung eines RS485-Kabels. **Die Tabelle gilt nur für den RS485-Anschluss des UbiHub, nicht für LAN.**

RJ45-Pins und T568B-Aderfarben

> Von links nach rechts sind die Aderfarben je Pin, die Anordnung der Pins 1–8 und die acht einzelnen Adern dargestellt.

Pinbelegung

| Pin | Bezeichnung | Funktion |
| --- | --- | --- |
| 1 | GND | Schirmerdung |
| 2 | GND | Schirmerdung |
| 3 | N.C. | Nicht belegt |
| 4 | RS485 A | RS485-Differenzsignal A |
| 5 | RS485 B | RS485-Differenzsignal B |
| 6 | N.C. | Nicht belegt |
| 7 | DC 5 V | Versorgung externer Geräte, maximaler Betriebsstrom 200 mA |
| 8 | DC 5 V | Versorgung externer Geräte, maximaler Betriebsstrom 200 mA |

:::note
Die Abbildung zeigt beispielhaft die Aderfarben nach T568B. Prüfen Sie die Pinnummern und verbinden Sie Pin 4 (A) mit Klemme A und Pin 5 (B) mit Klemme B des externen Geräts.

Verwenden Sie vorzugsweise ein geschirmtes Twisted-Pair-Kabel. Pins 1 und 2 dienen der Schirmerdung.
:::
