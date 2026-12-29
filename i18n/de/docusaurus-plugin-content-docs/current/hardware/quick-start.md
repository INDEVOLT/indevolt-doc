---
title: "Schnellstart"
description: "Installation und Erstnutzung von INDEVOLT-Energiespeichersystemen"
---

# Schnellstart

Befolgen Sie die Installations- und Startanweisungen für das Modell auf dem Typenschild.

- [BK1600-Serie](#quick-start-bk1600)
- [SF1200-Serie](#quick-start-1200)
- [Serien SF/PF2000 und SF/PF3000](#quick-start-2000-3000)
- [SF3600-Serie](#quick-start-3600)

:::warning[Vorsicht]
Bevor Sie beginnen, lesen [Sicherheitsinformationen](./safety.md).
:::

## BK1600-Serie {#quick-start-bk1600}

Sowohl BK1600 als auch BK1600 Ultra haben eine eingebaute Batterie.

### Packungsinhalt {#packing-list-bk1600}

Zum Lieferumfang von BK1600 und BK1600 Ultra gehören Hauptgerät, Benutzerhandbuch, AC-Netzkabel, MC4-PV-Kabel und MC4-Entriegelungswerkzeug. Abgebildet ist der BK1600.

<div style={{ position: 'relative', width: '480px', maxWidth: '100%', containerType: 'inline-size' }}>
  <img src={require("./img/packing-bk1600.png").default} alt="BK1600 und Zubehör" style={{ display: 'block', width: '100%', margin: 0 }} />
  <figure style={{ position: 'absolute', inset: '0 4% 0 56%', margin: 0, textAlign: 'center' }}>
    <img src={require("./img/cigarette-lighter-to-pv-cable.png").default} alt="" style={{ position: 'absolute', top: '83%', left: '50%', transform: 'translate(-50%, -50%)', width: '82%', margin: 0 }} />
    <figcaption style={{ position: 'absolute', top: '92.5%', width: '100%', color: 'var(--ifm-color-emphasis-700)', fontSize: '2.65cqw', lineHeight: 1.2 }}>
      Cigarette lighter to PV cable*1 (BK1600 only)
    </figcaption>
  </figure>
</div>

### Installation

#### Abmessungen {#dimensions-bk1600}

BK1600 und BK1600 Ultra haben die Abmessungen 300 × 215 × 250 mm (Breite × Tiefe × Höhe).

<img src={require("./overview/img/appearance-bk1600.png").default} alt="Abmessungen BK1600, 300 × 215 × 250 mm" width="520" />

#### Installationsschritte {#installation-bk1600}

1. Wählen Sie einen geschützten, belüfteten Innen- oder Außenbereich, vermeiden Sie direkte Sonneneinstrahlung, Regen und Schneeansammlung.
2. Die Einheit wird aufrecht auf eine harte, ebene Oberfläche gestellt und die Stabilität vor der Verkabelung überprüft.

<img src={require("./img/install-bk1600-placement.png").default} alt="BK1600 Platzierung mit Schutz im Freien" width="580" style={{ maxWidth: '100%', height: 'auto' }} />

### Kabelverbindungen

Die folgenden Schritte zum Netzanschluss gelten für BK1600 und BK1600 Ultra. Die Abbildungen zeigen das Modell BK1600.

#### Schritt 1. An das Hausnetz anschließen

Suchen Sie den **Netzanschluss (Grid in/out)**, im [Anschlussplan](#dimensions-bk1600) mit **5** gekennzeichnet. Verbinden Sie ihn über das Original-AC-Kabel mit einer Haushaltssteckdose. Der Steckertyp variiert je nach Region. Wählen Sie möglichst einen wenig belasteten Stromkreis.

:::warning[Vor der Verkabelung]
Bevor Sie das Wechselstromkabel anschließen, stellen Sie sicher, dass das Gerät ausgeschaltet ist und die PV-Eingänge getrennt sind.
:::

<img src={require("./img/bk1600-connect-grid.png").default} alt="Original-AC-Kabel vom BK1600-Netzanschluss zur Haushaltssteckdose" width="420" />

#### Schritt 2. Verbinden Sie die Solarmodule

1. Befestigen Sie zuerst die Solarpaneele und verwenden Sie die mitgelieferten PV-Kabel, um sie an die PV-Eingänge anzuschließen.
2. Prüfen Sie vor dem Anschließen, ob die Leerlaufspannung (Voc) an jedem PV-Eingang **unter 60 V** liegt. Der maximale Eingangsstrom beträgt **16 A**. Die empfohlene Modulleistung je Eingang beträgt **350–550 W**.
3. Alle PV-Module einer Gruppe müssen bei maximaler Leistung dieselbe Spannung und Stromstärke aufweisen. Bei Parallelschaltung muss die gesamte Gruppe die Spannungs- und Stromgrenzen eines Eingangs einhalten. **Schalten Sie niemals zwei oder mehr Module in Reihe**. Die Spannung könnte 60 V überschreiten und das Gerät beschädigen.

<img src={require("./img/bk1600-connect-pv.png").default} alt="Solarpaneele, die mit den gelieferten Kabeln an den PV-Eingang BK1600 angeschlossen sind" width="420" />

### AC-Kopplung

Am netzgekoppelten BK1600 Ultra kann der Wechselstromausgang eines Mikroinverters mit dem **Off-Grid-AC-Steckdose (AC Socket)**. Sehen Sie sich die [Anschlussdiagramm](#dimensions-bk1600), Position **3**. Der Wechselstromausgang des Mikrowechselrichters darf nicht größer als **800 W**. Das Gerät trennt sich, wenn dieser Grenzwert überschritten wird.

### Einschalten {#power-on-bk1600}

Stellen Sie den Wippschalter auf **ON**. Wählen Sie dann mit dem Drehschalter **ON-GRID** für den Netzbetrieb oder **PORTABLE** für den Inselbetrieb.

| Schritt 1. Start aktivieren | Schritt 2: Netzbetrieb auswählen | Alternativ wählen Sie Off-Grid-Betrieb |
| --- | --- | --- |
| ![Wippschalter auf ON](./img/bk1600-manual-rocker-on.png) | ![Drehschalter auf ON-GRID](./img/bk1600-manual-on-grid.png) | ![Drehschalter auf PORTABLE](./img/bk1600-manual-portable.png) |
| Stellen Sie den Wippschalter auf **ON** | Stellen Sie den Drehschalter auf **ON-GRID** | Stellen Sie den Drehschalter auf **PORTABLE** |

Fügen Sie das Gerät nach dem Start in die INDEVOLT-App hinzu und überprüfen Sie dessen Status.

### INDEVOLT App {#indevolt-app-bk1600}

In der INDEVOLT App können Sie

- Überwachen Sie den Gerätestatus und die Leistung in Echtzeit
- Batterielade- und Lade- bzw. Entladestatus überprüfen
- Anzeige täglicher, wöchentlicher, monatlicher und jährlicher Erzeugungs- und Verbrauchsstatistiken
- Konfigurieren Sie Energiestrategien, planen Sie Aufgaben und aktualisieren Sie Firmware

📥 Vor dem ersten Gebrauch, komplett [App-Download, Registrierung und Geräteeinrichtung](../app/installation.md).

---

## SF1200-Serie {#quick-start-1200}

Gilt für **SolidFlex 1200**.

### Packungsinhalt

SolidFlex 1200 enthält die Haupteinheit, Benutzerhandbuch, 3 m AC-Stromkabel, Wi-Fi-Antenne, MC4-Entfernungswerkzeug, Wandhalterungen, verstellbare Füße und Schrauben.

{[
  {
    title: 'Power Module',
    items: [
      ['Power module × 1', 260, 160],
      ['AC power cable × 1 (3 m)', 770, 160],
      ['User manual × 1', 1170, 160, 140],
      ['Mounting brackets × 2', 1500, 160],
      ['MC4 connector removal tool (excluding AC models)', 1945, 160],
      ['Adjustable feet × 4', 245, 575],
      ['M5 × 60 self-drilling screws × 2', 765, 575],
      ['M4 × 20 screws × 2', 1180, 575],
      ['M4 × 8 screws × 3', 1485, 575, 140],
      ['Wi-Fi antenna', 1835, 575],
    ],
  },
  {
    title: 'Expansion Battery (Optional)',
    items: [
      ['Expansion battery × 1', 275, 1300],
      ['Mounting brackets × 2', 825, 1300],
      ['M5 × 60 self-drilling screws × 2', 1290, 1300],
      ['M4 × 20 screws × 2', 1645, 1300],
      ['M4 × 8 screws × 3', 1945, 1300, 140],
    ],
  },
].map(({title, items}) => (
  <div key={title} lang="en" style={{ maxWidth: '740px', margin: '1.25rem 0' }}>
    <p style={{ fontWeight: 700, marginBottom: '0.75rem' }}>{title}</p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem 0.5rem' }}>
      {items.map(([label, x, y, cropInset = 0]) => (
        <figure key={label} style={{ margin: 0, textAlign: 'center' }}>
          <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '480 / 310', maxWidth: '150px', margin: '0 auto 0.35rem' }}>
            <div style={{ position: 'absolute', inset: y === 575 ? '23% 0 0' : 0, overflow: 'hidden', clipPath: `inset(0 ${Number(cropInset) / 480 * 100}%)` }}>
              <img
                src={require("./img/packing-solidflex-1200.png").default}
                alt=""
                style={{ position: 'absolute', width: `${2180 / 480 * 100}%`, maxWidth: 'none', left: `${(240 - Number(x)) / 480 * 100}%`, top: 0, transform: `translateY(-${(Number(y) + (y === 575 ? 71 : 0)) / 1833 * 100}%)`, margin: 0 }}
              />
            </div>
          </div>
          <figcaption style={{ fontSize: '0.875rem', lineHeight: 1.3 }}>{label}</figcaption>
        </figure>
      ))}
    </div>
  </div>
))}

### Installation

#### Auswahl eines Standorts

- Direktes Sonnenlicht, Flammen, explosive Stoffe und überflutungsgefährdete Bereiche meiden. Empfohlene Höhe unter 2000 m.
- Platz für den gesamten Stapel zulassen. **425 × 195 × 260 mm**. Mindestabstand zwischen dem hinteren Kühlkörper und der Wand **30 mm**.
- Bereiten Sie einen Phillips Schraubenzieher, Hammer, Elektrobohrer mit einem **8 mm** Bohrer und eine Wasserwaage.

<img src={require("./img/solidflex-1200-clearance.png").default} alt="Mindestens 30 mm zwischen dem Kühlkörper und der Wand lassen" width="340" />

#### Stapeln und Sichern der Einheiten

1. Montieren Sie vier Füße an der Unterseite des untersten Erweiterungsakkus. Stellen Sie die Füße mithilfe einer Wasserwaage so ein, dass der Akku waagerecht steht.

   <img src={require("./img/solidflex-1200-feet.png").default} alt="Installieren Sie vier Fuß unter der unteren Batterie" width="310" />

   <img src={require("./img/solidflex-1200-level.png").default} alt="Überprüfen und Anpassen der Füße mit einer Wasserwaage" width="420" />
2. Die Steckverbinderabdeckungen unter der Haupteinheit und auf beiden Seiten (oben und unten) der Zwischenbatterie werden entfernt; die Abdeckungen unter der unteren Batterie bleiben an ihrem Platz.

   <img src={require("./img/solidflex-1200-covers.png").default} alt="Steckverbinderabdeckungen zum Entfernen auf der Haupteinheit und der Zwischenbatterie" width="570" />
3. Stapeln Sie zwei Erweiterungsbatterien und legen Sie die Haupteinheit oben, richten Sie die passenden Steckverbinder an benachbarten Modulen aus und verbinden Sie sie.

   <img src={require("./img/solidflex-1200-stack.png").default} alt="Zwei Erweiterungsbatterien unterhalb der Haupteinheit" width="310" />
4. Montieren Sie die L-Winkel mit M4-Kreuzschlitzschrauben an beiden Seiten des Akkus direkt unter dem Hauptgerät. Sichern Sie Hauptgerät und Erweiterungsakkus mit M4-Kreuzschlitzschrauben.

   <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '700px', margin: '1rem auto' }}>
     <figure style={{ width: '190px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-brackets.png").default} alt="Halterungspositionen an der Batterie" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Befestigen Sie die L-förmigen Halterungen</figcaption>
     </figure>
     <figure style={{ width: '430px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-module-fixing.png").default} alt="M4 Schraubenpositionen auf beiden Seiten der Haupteinheit und Batterien" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Sichern Sie die Haupteinheit und die Erweiterungsbatterien</figcaption>
     </figure>
   </div>
5. Markieren Sie die Löcher auf beiden Seiten der Wand. Verwenden Sie einen Bohrer mit einem Durchmesser von **8 mm** Bohrlöchern etwa **60 mm** Tiefes Klopfen in die Kunststoff-Wandstecker. Verwenden Sie einen Phillips-Schraubenzieher, um die **M5 × 60** Schrauben durch die Bügel in die Wand.

   <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '700px', margin: '1rem auto' }}>
     <figure style={{ width: '330px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-wall.png").default} alt="Markieren Sie Wandlöcher durch beide Klammern" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Markieren Sie die Wandlöcher</figcaption>
     </figure>
     <figure style={{ width: '330px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-wall-fastening.png").default} alt="Antrieb M5 × 60 Schrauben durch die Halterungen in die Wand" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Befestigen Sie die Halterungen an der Wand</figcaption>
     </figure>
   </div>

### Elektrische Anschlüsse

Identifizieren Sie die Ports auf der Haupteinheit im Diagramm vor der Verdrahtung.

<img src={require("./overview/img/led-1200-switch-diagram.png").default} alt="Portnummern auf beiden Seiten von SolidFlex 1200" width="520" />


#### Verbinden Sie die Wi-Fi-Antenne, das Netz und die Solarpaneele

1. Passen Sie die Wi-Fi-Antenne an **Anschluss 2**. Halten Sie den Bereich um die Antenne frei.
2. Verbinden Sie **Netzanschluss 7** über das mitgelieferte AC-Kabel mit **einer Haushaltssteckdose mit Schutzkontakt**. Alternativ kann eine Elektrofachkraft das Gehäuse über **Schutzerdungspunkt 10** erden. Unterbrechen Sie vor dem Abziehen des geräteseitigen AC-Steckers die Stromversorgung und lösen Sie dann die Verriegelung mit einem Schlitzschraubendreher.

   <img src={require("./img/solidflex-1200-ac-wifi.png").default} alt="Wi-Fi-Antenne und AC-Kabelverbindung" width="560" />
3. Prüfen Sie vor dem Anschluss der Solarmodule jeden Eingang. Die Leerlaufspannung muss **Voc < 60 V** und der Kurzschlussstrom **Isc < 20 A** betragen. Um Übertragungsverluste zu reduzieren, empfehlen wir eine maximale PV-Kabellänge von **3 m**.
4. Verbinden von Panels zu **PV-Anschlüsse 3–6 (PV1 bis PV4)**. Jeder Eingang hat eine unabhängige MPPT. Für vier Panels ist ein Panel pro Eingang anzuschließen. Beide Pole sind mit den passenden MC4-Anschlüssen desselben Eingangs verbunden.

   <img src={require("./img/solidflex-1200-pv.png").default} alt="Vier Panels einzeln mit PV1 bis PV4 verbunden" width="520" />

Die Abbildungen zeigen den Anschluss an ein ein- oder dreiphasiges Hausnetz. Im Netzbetrieb ist die AC-Ausgangsleistung standardmäßig auf **800 W** begrenzt. Lassen Sie die Installation von einer Elektrofachkraft prüfen, bevor Sie in der INDEVOLT-App eine Erhöhung auf **1200 W** beantragen.

<figure style={{ maxWidth: '620px', margin: '1rem auto', textAlign: 'center' }}>
  <img src={require("./img/solidflex-1200-grid-single-phase-diagram.png").default} alt="Einphasen-Haushaltsanschluss" width="620" />
  <figcaption>Einphasen-Haushaltsanschluss</figcaption>
</figure>

<figure style={{ maxWidth: '620px', margin: '1rem auto', textAlign: 'center' }}>
  <img src={require("./img/solidflex-1200-grid-three-phase-diagram.png").default} alt="Dreiphasige Haushaltsanbindung" width="620" />
  <figcaption>Dreiphasige Haushaltsanbindung</figcaption>
</figure>

#### Anschließen eines vorhandenen Mikroinverters

Im netzgekoppelten Modus verbinden Sie den Wechselstromausgang des Mikroinverters mit **Backup-Port 8 (Backup)**. Trennschwelle **2400 W**. Passen Sie diesen Schwellenwert in der INDEVOLT-App an. Das Gerät trennt den Mikroinverter, wenn sein Ausgang den Schwellenwert überschreitet.

<img src={require("./img/solidflex-1200-coupling.png").default} alt="AC-Ausgang eines Mikroinverters, der mit dem Backup-Port verbunden ist" width="620" />

### Einschalten

Mit dem Gerät aus, drücken und halten Sie die **ON/OFF-Taste** für 2 Sekunden.

<div style={{ position: 'relative', width: '600px', maxWidth: '100%' }}>
  <img src={require("./img/power-on-1200.png").default} alt="SolidFlex 1200 start. Halten Sie EIN/AUS bis start. Das grüne Licht bleibt an." style={{ display: 'block', width: '100%', margin: 0 }} />
  <svg aria-hidden="true" viewBox="0 0 1774 887" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
    <path d="M 553 326 L 368 497 L 582 405 L 580 350 L 558 326 Z" fill="white" />
    <path d="M 553 326 L 368 497 L 582 405" fill="none" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
</div>

Überprüfen Sie nach dem Start den Status in der INDEVOLT App.

### INDEVOLT App {#indevolt-app-1200}

In der INDEVOLT App können Sie

- Überwachen Sie den Gerätestatus und die Leistung in Echtzeit
- Batterielade- und Lade- bzw. Entladestatus überprüfen
- Anzeige täglicher, wöchentlicher, monatlicher und jährlicher Erzeugungs- und Verbrauchsstatistiken
- Konfigurieren Sie Energiestrategien, planen Sie Aufgaben und aktualisieren Sie Firmware

📥 Vor dem ersten Gebrauch, komplett [App-Download, Registrierung und Geräteeinrichtung](../app/installation.md).

---

## Serien SF/PF2000 und SF/PF3000 {#quick-start-2000-3000}

Gilt für SF/PF2000-Modelle einschließlich Eco und SF/PF3000 Hybrid, AC und entsprechende Pro-Modelle.

### Packungsinhalt

**Leistungsmodul**

<img src={require("./img/power-packing-list.png").default} width="800"/>

**Batteriemodul (optional)**

<img src={require("./img/battery-packing-list.png").default} width="800"/>

> 💡 **Modellunterschiede**: **Modelle ohne PV-Ports**(AC und Eco) enthalten kein MC4-Tool.

---

### Installation

Das folgende Beispiel zeigt, wie Sie Modelle stapeln, die Erweiterungsbatterien unterstützen. Überprüfen Sie die Teileliste, Abmessungen und Befestigungselemente für Ihr Modell.

#### Auswahl eines Standorts

- Halten Sie alle Module von direktem Sonnenlicht, Flammen und explosiven Materialien fern.
- Vermeiden Sie Hochwasserrisiken und andere Gefahren.
- Empfohlene Betriebshöhe unter 2000 m.

#### Kontrollfreigaben

Lassen Sie genügend Platz für Kühlung und elektrische Isolierung.

1. Wählen Sie einen Standort mit genügend Platz für Ihre Konfiguration.

<img src={require("./img/system-size.png").default} width="720"/>

:::info 💡 Kapazitätsberechnung nach Modell

Die Abbildung geht von einer eingebauten Batterie von 2016 Wh und von 0-5 zusätzlichen PFA2000- oder PFA4000-Batterien aus, wobei 2016 Wh pro PFA2000 und 4032 Wh pro pFA4000 verwendet werden.

**Andere Modelle** · [Haupteinheiten und eingebaute Batteriekapazitäten](./overview/product-models.md#main-unit-models) · [Erweiterungsbatteriemodelle und Kapazitäten](./overview/product-models.md#battery-pack-generations)

Überprüfen Sie die Kapazität Ihres Modells und Ihrer Version. Für die maximale Anzahl von Batterien lesen Sie die Spezifikationen des Hauptgeräts.

:::

2. Abmessungen

<img src={require("./img/device-size.png").default} width="600"/>


Die folgenden Punkte sind nicht enthalten: Vor der Installation und Verkabelung vorbereiten.

<img src={require("./img/tools.png").default} width="480"/>

#### Installationsschritte

In diesem Beispiel werden ein Leistungsmodul und zwei Batteriemodule verwendet.

1. Setzen Sie vier Fuß unter die Erweiterungsbatterie.
   <img src={require("./img/installation-step1.png").default} width="360"/>

2. Mindestens 30 mm hinter dem Kühlkörper zur Belüftung und Kühlung lassen.
   <img src={require("./img/installation-step2.png").default} width="360"/>

3. Stellen Sie die vier Füße ein und überprüfen Sie mit einer Geisthöhe.
   <img src={require("./img/installation-step3.png").default} width="480"/>

4. Entfernen Sie die untere Abdeckung des Leistungsmoduls und sowohl die obere als auch die untere Deckel des Zwischenbatteriemoduls.

   <img src={require("./img/installation-step4.png").default} width="600"/>

   :::warning

   Halten Sie die Gummistopfen der unteren Batterie an Ort und Stelle, um Wasserschäden zu verhindern.

   Entfernen Sie die Schutzabdeckung unter der unteren Batterie nicht, da dies die Ausrüstung beschädigen könnte.
   :::

5. Stapeln Sie die Erweiterungsbatterien, legen Sie das Leistungsmodul oben auf und koppeln Sie die beiden passenden Steckverbinder.
   <img src={require("./img/installation-step5.png").default} width="300"/>

6. Verwenden Sie M4 Phillips Pan Head Schrauben, um die L-förmigen Wandhalterungen auf beiden Seiten der ersten Batterie unter dem Leistungsmodul zu befestigen.
   <img src={require("./img/installation-step6.png").default} width="300"/>

7. Sichern Sie das Leistungsmodul und das Batteriemodul zusammen mit den M4 Phillips Pankopfschrauben.

   <img src={require("./img/installation-step7.png").default} width="480"/>

8. Markieren Sie die Löcher auf beiden Seiten. Verwenden Sie einen 8 mm Bohrer, um Löcher von 60 mm Tiefe zu bohren.

   <img src={require("./img/installation-step8.png").default} width="480"/>

9. Die Kunststoffstecker für die selbstschneidenden Schrauben M5 × 60 werden eingehämmert und die Schrauben mit einem Phillips-Schraubenzieher durch die Halterungen gezogen.
   <img src={require("./img/installation-step9.png").default} width="480"/>

   Das Gerät hat einen Transformator mit doppelter Isolierung, der die Sicherheitsanforderungen erfüllt. Eine Messung des Isolationswiderstands des PV-Generators gegen Erde oder eine Fehlerstromerkennung am PV-Generator ist nicht erforderlich.

:::info

Zur Vermeidung von Stromschlägen ist eine geerdete Steckdose zu verwenden; alternativ ist das Gehäuse an der unten gezeigten Stelle zu erden.

<img src={require("./img/installation-step10.png").default} width="240"/>

:::

### Elektrische Anschlüsse

#### Kabelverbindungen

:::info 💡 Modell Unterschiede

Diese PV-Anweisungen gelten nur für Einheiten mit PV-Anschlüssen.

Für Eco- und AC-Modelle siehe AC-Kopplung unten.


:::

In diesem Beispiel werden vier Solarpaneele verwendet.

<img src={require("./img/connect-cables.png").default} width="960"/>

:::info 💡 Grid Exportlimits nach Modell

Standard-Wechselstrom-Ausgangsgrenzwert für folgende Modelle **800 W**. Nachdem ein qualifizierter Elektriker die Einhaltung der aktuellen Sicherheitsanforderungen bestätigt hat, fordern Sie eine Erhöhung der INDEVOLT-App an.

- **SolidFlex 3000 Hybrid, SolidFlex 3000 AC, SolidFlex 3000 Hybrid Pro und SolidFlex 3000 AC Pro** kann eine Erhöhung beantragen, um **3000 W**.

- **SolidFlex 2000/Eco und PowerFlex 2000 / Eco** Unterstützung einer Erhöhung der **2400 W**.
:::

#### Schritt 1. An das Stromnetz anschließen

1. Verbinden Sie das Leistungsmodul mit einer Haushaltssteckdose mit dem mitgelieferten Kabel mit Sicherheitsstecker.

<img src={require("./img/connect-grid.png").default} alt="Wechselstromkabel vom Leistungsmodul zu einer Haushaltssteckdose" width="720" style={{clipPath: "polygon(0 0, 55% 0, 55% 34%, 100% 34%, 100% 100%, 0 100%)"}} />

#### Schritt 2. Verbinden von Solarmodulen

Das Beispiel zeigt vier PV-Eingänge mit jeweils unabhängiger MPPT zur Regulierung der Sonnenleistung. [Spezifikationen für die Haupteinheiten](./tech-specs/power-tech-specs.md) für die Anzahl der Eingaben und Limits Ihres Modells.

- Leerlaufspannung (Voc) unter 60 V pro PV-Eingang
- Kurzschlussstrom (Isc) unter 20 A je PV-Eingang

:::info 💡 Modell Unterschiede

- **SolidFlex 3000 Hybrid, SolidFlex 3000 Hybrid Pro** erfordert einen Kurzschlussstrom (Isc) pro PV-Eingang **22 A**.

:::

- Halten Sie Solarkabel auf oder unter 3 m, um Verluste zu minimieren.

- Verbinden Sie sowohl den positiven (+) als auch den negativen (-) Anschluss eines Panels mit dem gleichen PV-Eingang.

  <img src={require("./img/connect-pv.png").default} width="480"/>

:::warning

Vorsicht
Ein Batteriemodulfehler sperrt das System, kann nicht automatisch zurückgesetzt werden. Qualifiziertes Servicepersonal muss das System überprüfen und bestätigen, dass es die Anforderungen erfüllt, bevor es den Betrieb wieder aufnimmt.

:::


#### Elektrisches System

Die Einheit unterstützt einphasige und dreiphasige Haushaltssysteme.

<img src={require("./img/electricity-system.png").default} width="720"/>

### AC-Kopplung {#ac-coupling-connection}

Wechselstromkopplung verwenden, um den Wechselstromausgang eines vorhandenen Mikrowechselrichters mit einer kompatiblen Haupteinheit zu verbinden. Überprüfen Sie Port, Betriebsart und Leistungsgrenzen für Ihr Modell. Bemessungs- und maximale Eingangsleistung unterscheiden sich von der Trennschwelle. Überprüfen Sie die Trennbedingungen für Ihr Modell

:::info[Anmerkung:]
AC- und Eco-Modelle haben keinen DC-Solareingang. Verbinden Sie Solarmodule über einen Mikrowechselrichter.
:::

| Modell | Verwendeter Anschluss | Nennleistung der AC-Kopplung oder -anschlussgrenze |
| --- | --- | --- |
| SolidFlex 2000 und PowerFlex 2000 (einschließlich Eco) | Backup-Port | Nenn-Input **2400 W** |
| SolidFlex 3000 Hybrid, SolidFlex 3000 AC, PowerFlex 3000 Hybrid, PowerFlex 3000 AC, SolidFlex 3000 Hybrid Pro, SolidFlex 3000 AC Pro | Backup-Port | Nennnetzanschluss **3000 W**, Nenn-Off-Grid-Eingabe **1200 W** |

<img src={require("./img/AC-coupled Connection 1.png").default} width="480"/>

<img src={require("./img/AC-coupled Connection 2.png").default} width="480"/>
### Einschalten

Wenn das Gerät ausgeschaltet ist, halten Sie 2 Sekunden lang EIN/AUS. Die Abbildungen zeigen die Serie SF/PF2000.

<img src={require("./img/power-on.png").default} alt="SF/PF2000 Power Button" width="360" />
<img src={require("./img/power-on-led-state.png").default} alt="SF/PF2000 LED-Balken beim Starten" width="240" />

### INDEVOLT App {#indevolt-app-2000-3000}

In der INDEVOLT App können Sie

- Überwachen Sie den Gerätestatus und die Leistung in Echtzeit
- Batterielade- und Lade- bzw. Entladestatus überprüfen
- Anzeige täglicher, wöchentlicher, monatlicher und jährlicher Erzeugungs- und Verbrauchsstatistiken
- Konfigurieren Sie Energiestrategien, planen Sie Aufgaben und aktualisieren Sie Firmware

📥 Vor dem ersten Gebrauch, komplett [App-Download, Registrierung und Geräteeinrichtung](../app/installation.md).

---

## SF3600-Serie {#quick-start-3600}

Diese Installations- und Verkabelungsanweisungen gelten für **SolidFlex 3600 AC**.

### Packungsinhalt {#packing-list-3600-ac}

**Haupteinheit und Zubehör**

Haupteinheit, Bedienungsanleitung, 3 m AC-Kabel, Wandhalterungen, verstellbare Füße, M5 × 60 selbstschneidende Schrauben, M4 × 20 Schrauben, M4-× 8 Schrauben und PV-IN AC-Anschluss.

![SolidFlex 3600 AC-Paketinhalt](./img/packing-3600-ac.png)

**Optionale Erweiterungsbatterien und Zubehör**

Erweiterungsbatterie, Wandhalterungen und Schrauben; die Mengen sind mit der mit der Batterie gelieferten Packungsliste abzugleichen.

![Optionales Batteriemodul für SolidFlex 3600 AC](./img/packing-3600-ac-battery.png)

### Installation

Wählen Sie einen trockenen, geschützten Ort abseits von direktem Sonnenlicht, Flammen und stehendem Wasser.

#### Abmessungen {#dimensions-3600-ac}

**SolidFlex 3600 AC Haupteinheit** Abmessungen **425 × 260 × 300 mm**(Breite × Tiefe × Höhe).

![SolidFlex 3600 AC Abmessungen](./img/dimensions-3600-ac.png)

#### Installationsschritte {#installation-3600-ac}

In diesem Beispiel wird ein SolidFlex 3600 AC und zwei Erweiterungsbatterien verwendet.

1. Installieren Sie vier Fuß unter der unteren Batterie.

   ![Installieren Sie die vier Füße](./img/install-3600-ac-feet.png)

2. Mindestabstand zwischen dem hinteren Kühlkörper und der Wand **30 mm**. Wenn in der mitgelieferten Montageanleitung ein größerer Freiraum angegeben ist, befolgen Sie diese Anleitung.

   ![Hintere Lüftungsfreigabe](./img/install-3600-ac-clearance.png)

3. Stellen Sie alle vier Füße so ein, dass das Gerät stabil und waagerecht steht. Prüfen Sie die Ausrichtung mit einer Wasserwaage.
4. Entfernen Sie die Steckerabdeckungen unter der Haupteinheit und an der Ober- und Unterseite der Zwischenbatterie; halten Sie die Gummiabdeckung unter der unteren Batterie an Ort und Stelle.
5. Richten Sie die Anschlüsse aus, stapeln Sie die Batterien und legen Sie die Haupteinheit oben.

   <img src={require("./img/install-3600-ac-stack.png").default} alt="Haupteinheit über zwei Erweiterungsbatterien" width="250" />

6. Montieren Sie die L-Winkel mit M4-Kreuzschlitzschrauben an beiden Seiten des Akkus direkt unter dem Hauptgerät. Sichern Sie benachbarte Module mit M4-Kreuzschlitzschrauben.
7. Markieren Sie die Wandlöcher auf beiden Seiten. **8 mm** , Bohrtiefe **60 mm** .
8. Stecken Sie Kunststoffstopfen in die Löcher und befestigen Sie die Halterungen mit M5 × 60 selbstschneidenden Schrauben an der Wand.

   <img src={require("./img/install-3600-ac-bracket-v3.png").default} alt="Befestigen Sie die L-förmigen Halterungen an der Wand" width="560" />

### Elektrische Anschlüsse

Ein qualifizierter Elektriker muss die elektrischen Verbindungen herstellen. **Port 5 (GRID IN/OUT)** . Bei PV-Modulen, die über einen Wechselrichter angeschlossen sind, ist der entsprechende AC-Kopplungsanschluss zu verwenden.

<img src={require("./overview/img/appearance-3600-ac.png").default} alt="SolidFlex 3600 AC-Ports. 2 ON/OFF, 5 grid, 6 PV-IN AC, 7 backup." width="520" />

### AC-Kopplung

Für einen Einphasen-Solarwechselrichter mit Einphasennetzanschluss von Drittanbietern: Verwendung **Port 6 (PV-IN AC)**.

Die maximale Eingangsleistung der AC-Kopplung beträgt im Netzbetrieb **4600 W** und im Inselbetrieb **1800 W**.

Der PV-Wechselrichter wandelt DC von den Sonnenkollektoren rechts in AC um. **PV-IN AC** zum SolidFlex 3600 AC links.

<img src={require("./img/ac-coupling-3600-ac.png").default} alt="AC-Kopplung mit SolidFlex 3600 AC, netzgekoppelter PV-Wechselrichter von Drittanbietern, Solarmodule und Haushaltslasten" width="600" />


### Einschalten {#power-on-3600-ac}

Prüfen Sie die Verkabelung und alle Befestigungen. Halten Sie bei ausgeschaltetem Gerät die abgebildete **ON/OFF-Taste** 2 Sekunden lang gedrückt.

<img src={require("./img/power-on-3600-ac.png").default} alt="SolidFlex 3600 AC einschalten. Drücken Sie ON/OFF. Die blauen LEDs leuchten von der Mitte nach außen auf." width="600" />

Überprüfen Sie nach dem Start den Status in der INDEVOLT App.

<span id="indevolt-app"></span>

### INDEVOLT App

In der INDEVOLT App können Sie

- Überwachen Sie den Gerätestatus und die Leistung in Echtzeit
- Batterielade- und Lade- bzw. Entladestatus überprüfen
- Anzeige täglicher, wöchentlicher, monatlicher und jährlicher Erzeugungs- und Verbrauchsstatistiken
- Konfigurieren Sie Energiestrategien, planen Sie Aufgaben und aktualisieren Sie Firmware

📥 Vor dem ersten Gebrauch, komplett [App-Download, Registrierung und Geräteeinrichtung](../app/installation.md).
