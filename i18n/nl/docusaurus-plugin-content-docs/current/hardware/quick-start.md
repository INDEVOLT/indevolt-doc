---
title: "Snelstart"
description: "Installatie en eerste gebruik van INDEVOLT-energieopslagsystemen"
---

# Snelstart

Volg de installatie- en opstartinstructies voor het model op het naambord.

- [BK1600-serie](#quick-start-bk1600)
- [SF1200-serie](#quick-start-1200)
- [SF/PF2000- en SF/PF3000-serie](#quick-start-2000-3000)
- [SF3600-serie](#quick-start-3600)

:::warning[Voorzichtigheid]
Lees voordat je begint [Veiligheidsinformatie](./safety.md).
:::

## BK1600-serie {#quick-start-bk1600}

Zowel BK1600 als BK1600 Ultra hebben een ingebouwde batterij.

### Inhoud {#packing-list-bk1600}

BK1600 en BK1600 Ultra omvatten de hoofdeenheid, gebruikershandleiding, wisselstroomkabel, MC4 naar PV-kabel en MC4 removal tool. De illustratie toont BK1600.

<div style={{ position: 'relative', width: '480px', maxWidth: '100%', containerType: 'inline-size' }}>
  <img src={require("./img/packing-bk1600.png").default} alt="BK1600 en toebehoren" style={{ display: 'block', width: '100%', margin: 0 }} />
  <figure style={{ position: 'absolute', inset: '0 4% 0 56%', margin: 0, textAlign: 'center' }}>
    <img src={require("./img/cigarette-lighter-to-pv-cable.png").default} alt="" style={{ position: 'absolute', top: '83%', left: '50%', transform: 'translate(-50%, -50%)', width: '82%', margin: 0 }} />
    <figcaption style={{ position: 'absolute', top: '92.5%', width: '100%', color: 'var(--ifm-color-emphasis-700)', fontSize: '2.65cqw', lineHeight: 1.2 }}>
      Cigarette lighter to PV cable*1 (BK1600 only)
    </figcaption>
  </figure>
</div>

### Installatie

#### Afmetingen {#dimensions-bk1600}

BK1600 en BK1600 Ultra-meting 300 × 215 × 250 mm (breedte × diepte × hoogte).

<img src={require("./overview/img/appearance-bk1600.png").default} alt="BK1600 afmetingen, 300 × 215 × 250 mm" width="520" />

#### Installatiestappen {#installation-bk1600}

1. Kies een beschutte, geventileerde binnen- of buitenlocatie. Vermijd direct zonlicht, regen en sneeuwophoping.
2. Plaats de unit rechtop op een hard, vlak oppervlak. Controleer de stabiliteit voor de bedrading.

<img src={require("./img/install-bk1600-placement.png").default} alt="BK1600 plaatsing met schuilplaats buiten" width="580" style={{ maxWidth: '100%', height: 'auto' }} />

### Kabelverbindingen

Deze stappen voor de netaansluiting gelden voor de BK1600 en BK1600 Ultra. De afbeeldingen tonen de BK1600.

#### Stap 1. Aansluiten op het elektriciteitsnet

Zoek de **netaansluiting (Grid in/out)**, nummer **5** op het [aansluitschema](#dimensions-bk1600). Sluit deze met de originele AC-kabel aan op een stopcontact. Het type stekker verschilt per regio. Kies bij voorkeur een licht belaste stroomkring.

:::warning[Vóór bedrading]
Voordat u de wisselstroomkabel aansluit, moet u ervoor zorgen dat de unit uit staat en de PV-ingangen worden losgekoppeld.
:::

<img src={require("./img/bk1600-connect-grid.png").default} alt="Originele AC-kabel van BK1600 netpoort naar stopcontact" width="420" />

#### Stap 2. Sluit de zonnepanelen aan

1. Monteer eerst de zonnepanelen. Gebruik de meegeleverde PV-kabels om ze aan te sluiten op de PV-ingangen.
2. Controleer vóór het aansluiten of de openklemspanning (Voc) per PV-ingang **lager is dan 60 V**. De maximale ingangsstroom is **16 A**. Het aanbevolen paneelvermogen per ingang is **350–550 W**.
3. De zonnepanelen in elke groep moeten bij maximaal vermogen dezelfde spanning en stroom hebben. Bij parallelschakeling moet de hele groep binnen de spannings- en stroomgrenzen van één ingang blijven. **Schakel nooit twee of meer panelen in serie**. De ingangsspanning kan dan hoger worden dan 60 V en het apparaat beschadigen.

<img src={require("./img/bk1600-connect-pv.png").default} alt="Zonnepanelen aangesloten op de BK1600 PV ingang met behulp van de meegeleverde kabels" width="420" />

### AC-koppeling

Op het net aangesloten BK1600 Ultra, de AC uitgang van een micro-inverter kan aansluiten op de **off-grid wisselstroomcontactdoos (AC Socket)**. Zie de [poortdiagram](#dimensions-bk1600), positie **3**. De wisselstroom van de micro-inverter mag niet groter zijn dan **800 W**. De eenheid schakelt uit als deze limiet wordt overschreden.

### Inschakelen {#power-on-bk1600}

Zet de wipschakelaar op **ON**. Kies vervolgens met de draaischakelaar **ON-GRID** voor netgekoppeld gebruik of **PORTABLE** voor gebruik zonder netaansluiting.

| Stap 1. Opstarten inschakelen | Stap 2. Selecteer netbewerking | Als alternatief, selecteer off-grid operatie |
| --- | --- | --- |
| ![Wipschakelaar op ON](./img/bk1600-manual-rocker-on.png) | ![Draaischakelaar op ON-GRID](./img/bk1600-manual-on-grid.png) | ![Draaischakelaar op PORTABLE](./img/bk1600-manual-portable.png) |
| Zet de wipschakelaar op **ON** | Zet de draaischakelaar op **ON-GRID** | Zet de draaischakelaar op **PORTABLE** |

Voeg na het opstarten het apparaat toe in de INDEVOLT-app en controleer de status ervan.

### INDEVOLT App {#indevolt-app-bk1600}

In de INDEVOLT app kunt u

- De status en het vermogen van het apparaat in real-time monitoren
- Controleer de batterijlading en laad- of losstatus
- Bekijk de dagelijkse, wekelijkse, maandelijkse en jaarlijkse generatie- en consumptiestatistieken
- Energiestrategieën instellen, taken plannen en firmware bijwerken

Voor het eerste gebruik, volledig [app downloaden, registreren en apparaat instellen](../app/installation.md).

---

## SF1200-serie {#quick-start-1200}

Geldt voor **SolidFlex 1200**.

### Inhoud

SolidFlex 1200 omvat de hoofdeenheid, gebruikershandleiding, 3 m wisselstroomkabel, Wi-Fi antenne, MC4 removal tool, wandbeugels, verstelbare voeten en schroeven.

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

### Installatie

#### Een locatie kiezen

- Vermijd direct zonlicht, vuur, explosieven en overstromingsgevoelige plaatsen. Aanbevolen hoogte onder 2000 m.
- Laat ruimte voor de hele stack. Hoofdeenheid afmetingen **425 × 195 × 260 mm**. Minimale vrije ruimte tussen de achterkoelbak en de wand **30 mm**.
- Leg een kruiskopschroevendraaier, een hamer, een boormachine, een boor van **8 mm** en een waterpas klaar.

<img src={require("./img/solidflex-1200-clearance.png").default} alt="Laat ten minste 30 mm tussen de koelbak en de muur" width="340" />

#### Stapelen en beveiligen van de eenheden

1. Monteer vier voetjes aan de onderkant van de onderste uitbreidingsaccu. Stel ze met een waterpas af tot de accu horizontaal staat.

   <img src={require("./img/solidflex-1200-feet.png").default} alt="Monteer vier voeten onder de onderste accu" width="310" />

   <img src={require("./img/solidflex-1200-level.png").default} alt="Controleer en stel de voeten met een spirit niveau" width="420" />
2. Verwijder de connectordeksels onder de hoofdeenheid en aan beide zijden (boven en onder) van de tussenbatterij. Laat de deksels onder het onderste batterijtje op zijn plaats.

   <img src={require("./img/solidflex-1200-covers.png").default} alt="Connector covers te verwijderen op de hoofdeenheid en de tussenbatterij" width="570" />
3. Stack twee uitbreidingsbatterijen en plaats de hoofdeenheid bovenaan. Uitlijnen en aansluiten van de bijpassende connectoren op aangrenzende modules.

   <img src={require("./img/solidflex-1200-stack.png").default} alt="Twee uitzettingsbatterijen onder de hoofdeenheid" width="310" />
4. Bevestig de L-beugels met M4-kruiskopschroeven aan beide zijden van de accu direct onder de hoofdeenheid. Zet de hoofdeenheid en extra accu’s vast met M4-kruiskopschroeven.

   <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '700px', margin: '1rem auto' }}>
     <figure style={{ width: '190px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-brackets.png").default} alt="Haakposities op de batterij" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Beveilig de L-vormige beugels</figcaption>
     </figure>
     <figure style={{ width: '430px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-module-fixing.png").default} alt="M4 schroefposities aan beide zijden van de hoofdeenheid en batterijen" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Beveilig de hoofdeenheid en uitbreidingsbatterijen</figcaption>
     </figure>
   </div>
5. Markeer de gaten aan beide zijden van de muur. Gebruik een boor met een diameter van **8 mm** om ongeveer gaten te boren **60 mm** diep. Tik in de plastic wandpluggen. Gebruik een Phillips schroevendraaier om de **M5 × 60** schroeft door de beugels in de muur.

   <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '700px', margin: '1rem auto' }}>
     <figure style={{ width: '330px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-wall.png").default} alt="Markeer wandgaten door beide beugels" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Markeer de wandgaten</figcaption>
     </figure>
     <figure style={{ width: '330px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-wall-fastening.png").default} alt="Duw M5 × 60 schroeven door de beugels in de muur" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>Beveilig de beugels aan de muur</figcaption>
     </figure>
   </div>

### Elektrische aansluitingen

Identificeer de poorten op de hoofdeenheid in het diagram voor de bedrading.

<img src={require("./overview/img/led-1200-switch-diagram.png").default} alt="Poortnummers aan beide zijden van SolidFlex 1200" width="520" />


#### Sluit de Wi-Fi antenne, het net en zonnepanelen aan

1. Pas de Wi-Fi antenne aan **poort 2**. Houd het gebied rond de antenne vrij.
2. Sluit **netaansluiting 7** met de meegeleverde AC-kabel aan op **een geaard huishoudelijk stopcontact**. Een elektricien kan de behuizing ook aarden via **aardingspunt 10**. Schakel eerst de voeding uit en maak vervolgens de vergrendeling met een platte schroevendraaier los voordat u de AC-stekker aan de apparaatzijde verwijdert.

   <img src={require("./img/solidflex-1200-ac-wifi.png").default} alt="Wi-Fi antenne en AC kabelaansluiting" width="560" />
3. Controleer elke ingang voordat u de panelen aansluit. Voor de openklemspanning geldt **Voc < 60 V** en voor de kortsluitstroom **Isc < 20 A**. Gebruik bij voorkeur PV-kabels van maximaal **3 m** om transmissieverliezen te beperken.
4. Panelen verbinden met **PV-poorten 3–6 (PV1 t/m PV4)**. Elke ingang heeft een onafhankelijke MPPT. Voor vier panelen, sluit u één paneel per ingang aan. Verbind beide polen met de bijpassende MC4-terminals van dezelfde ingang.

   <img src={require("./img/solidflex-1200-pv.png").default} alt="Vier panelen afzonderlijk aangesloten op PV1 op PV4" width="520" />

De schema’s tonen de aansluiting op een eenfasig of driefasig thuisnet. Bij netbedrijf is het AC-uitgangsvermogen standaard begrensd op **800 W**. Wilt u de grens verhogen tot **1200 W**? Laat dan eerst de installatie controleren door een erkend elektricien en dien vervolgens een aanvraag in via de INDEVOLT-app.

<figure style={{ maxWidth: '620px', margin: '1rem auto', textAlign: 'center' }}>
  <img src={require("./img/solidflex-1200-grid-single-phase-diagram.png").default} alt="Eenfasige huishoudelijke aansluiting" width="620" />
  <figcaption>Eenfasige huishoudelijke aansluiting</figcaption>
</figure>

<figure style={{ maxWidth: '620px', margin: '1rem auto', textAlign: 'center' }}>
  <img src={require("./img/solidflex-1200-grid-three-phase-diagram.png").default} alt="Driefasige aansluiting voor huishoudelijk gebruik" width="620" />
  <figcaption>Driefasige aansluiting voor huishoudelijk gebruik</figcaption>
</figure>

#### Een bestaande micro-inverter verbinden

Verbind in net-gekoppelde modus de AC-uitgang van de micro-inverter met **back-uppoort 8 (back-up)**. Ontkoppelingsdrempel **2400 W**. Pas deze drempel aan in de INDEVOLT-app. De eenheid schakelt de micro-inverter uit wanneer de output de drempel overschrijdt.

<img src={require("./img/solidflex-1200-coupling.png").default} alt="AC-uitgang van een micro-inverter aangesloten op de back-uppoort" width="620" />

### Inschakelen

Met de eenheid uit, druk en houd de **Aan/uit-knop** gedurende 2 seconden.

<div style={{ position: 'relative', width: '600px', maxWidth: '100%' }}>
  <img src={require("./img/power-on-1200.png").default} alt="SolidFlex 1200 opstarten. Houd aan/uit tot het opstarten. Het groene licht blijft aan." style={{ display: 'block', width: '100%', margin: 0 }} />
  <svg aria-hidden="true" viewBox="0 0 1774 887" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
    <path d="M 553 326 L 368 497 L 582 405 L 580 350 L 558 326 Z" fill="white" />
    <path d="M 553 326 L 368 497 L 582 405" fill="none" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
</div>

Controleer na het opstarten de status in de INDEVOLT-app.

### INDEVOLT App {#indevolt-app-1200}

In de INDEVOLT app kunt u

- De status en het vermogen van het apparaat in real-time monitoren
- Controleer de batterijlading en laad- of losstatus
- Bekijk de dagelijkse, wekelijkse, maandelijkse en jaarlijkse generatie- en consumptiestatistieken
- Energiestrategieën instellen, taken plannen en firmware bijwerken

Voor het eerste gebruik, volledig [app downloaden, registreren en apparaat instellen](../app/installation.md).

---

## SF/PF2000- en SF/PF3000-serie {#quick-start-2000-3000}

Geldt voor SF/PF2000-modellen, waaronder Eco en SF/PF3000 Hybrid, AC en overeenkomstige Pro-modellen.

### Inhoud

**Vermogensmodule**

<img src={require("./img/power-packing-list.png").default} width="800"/>

**Batterijmodule (facultatief)**

<img src={require("./img/battery-packing-list.png").default} width="800"/>

> 💡 **Modelverschillen**: **Modellen zonder PV-poorten**(AC en Eco) bevatten geen MC4-tool.

---

### Installatie

Het voorbeeld hieronder laat zien hoe je modellen kunt stapelen die uitbreidingsbatterijen ondersteunen. Controleer de onderdelenlijst, afmetingen en bevestigingsmiddelen voor je model.

#### Een locatie kiezen

- Houd alle modules weg van direct zonlicht, vlammen en explosieve materialen.
- Vermijd overstromingsrisico's en andere gevaren.
- Aanbevolen bedrijfshoogte onder 2000 m.

#### Controleer de klaringen

Laat voldoende ruimte voor koeling en elektrische isolatie.

1. Kies een locatie met voldoende ruimte voor uw configuratie.

<img src={require("./img/system-size.png").default} width="720"/>

:::info De capaciteitberekening per model

De afbeelding gaat uit van een ingebouwde accu van 2016 Wh en 0–5 extra PFA2000- of PFA4000-accu’s. Per PFA2000 is gerekend met 2016 Wh en per PFA4000 met 4032 Wh.

**Andere modellen** · [Hoofdeenheden en ingebouwde batterijcapaciteiten](./overview/product-models.md#main-unit-models) · [Uitbreiding batterij modellen en capaciteiten](./overview/product-models.md#battery-pack-generations)

Controleer de capaciteit voor uw model en versie. Voor het maximum aantal batterijen, zie de specificaties van de hoofdeenheid.

:::

2. Afmetingen

<img src={require("./img/device-size.png").default} width="600"/>


De volgende items zijn niet inbegrepen. Bereid ze voor installatie en bedrading.

<img src={require("./img/tools.png").default} width="480"/>

#### Installatiestappen

Dit voorbeeld maakt gebruik van een powermodule en twee batterijmodules.

1. Past een meter onder de uitbreidingsbatterij.
   <img src={require("./img/installation-step1.png").default} width="360"/>

2. Laat ten minste 30 mm achter de koelbak voor ventilatie en koeling.
   <img src={require("./img/installation-step2.png").default} width="360"/>

3. Controleer met een waterpas of het apparaat horizontaal staat. Stel de vier voetjes af tot het apparaat stabiel en waterpas staat.
   <img src={require("./img/installation-step3.png").default} width="480"/>

4. Verwijder de bodemhoes van de voedingsmodule en zowel de bovenste als onderste deksels van de tussenliggende batterijmodule.

   <img src={require("./img/installation-step4.png").default} width="600"/>

   :::warning

   Houd de rubberen pluggen van de bodembatterij op hun plaats om waterschade te voorkomen.

   Verwijder de beschermhoes onder de bodembatterij niet. Dit kan de apparatuur beschadigen.
   :::

5. Stapel de uitbreidingsbatterijen, plaats de voedingsmodule op de bovenkant en maak de twee bijpassende connectoren.
   <img src={require("./img/installation-step5.png").default} width="300"/>

6. Gebruik M4 Phillips pankopschroeven om de L-vormige wandbeugels aan beide zijden van de eerste batterij onder de voedingsmodule te bevestigen.
   <img src={require("./img/installation-step6.png").default} width="300"/>

7. Beveilig de voedingsmodule en batterijmodule samen met M4 Phillips pankopschroeven.

   <img src={require("./img/installation-step7.png").default} width="480"/>

8. Markeer de gaten aan beide zijden. Gebruik een 8 mm boorbit om gaten 60 mm diep te boren.

   <img src={require("./img/installation-step8.png").default} width="480"/>

9. Hamer in de kunststof stekkers voor de M5 × 60 zelftappende schroeven. Trek de schroeven door de beugels met een Phillips schroevendraaier.
   <img src={require("./img/installation-step9.png").default} width="480"/>

   Het apparaat heeft een dubbel geïsoleerde transformator die aan de veiligheidseisen voldoet. Het is niet nodig om de isolatieweerstand van het PV-veld ten opzichte van aarde te meten of foutstromen in het PV-veld te detecteren.

:::info

Gebruik een geaard stopcontact om elektrische schokken te voorkomen. U kunt de behuizing ook aarden op het hieronder aangegeven punt.

<img src={require("./img/installation-step10.png").default} width="240"/>

:::

### Elektrische aansluitingen

#### Kabelverbindingen

:::info Modelverschillen

Deze PV-instructies gelden alleen voor eenheden met PV-poorten.

Voor Eco- en AC-modellen zie de AC-koppeling hieronder.


:::

Dit voorbeeld gebruikt vier zonnepanelen.

<img src={require("./img/connect-cables.png").default} width="960"/>

:::info Rooster-exportlimieten naar model

Standaard AC-uitgangslimiet voor de onderstaande modellen **800 W**. Nadat een gekwalificeerde elektricien bevestigt dat aan de huidige veiligheidseisen wordt voldaan, vraagt u om een verhoging van de INDEVOLT-app.

- **SolidFlex 3000 Hybrid, SolidFlex 3000 AC, SolidFlex 3000 Hybrid Pro en SolidFlex 3000 AC Pro** kan verzoeken om een verhoging van **3000 W**.

- **SolidFlex 2000/Eco en PowerFlex 2000 /Eco** steun voor een verhoging van **2400 W**.
:::

#### Stap 1. Verbinden met het net

1. Sluit de voedingsmodule aan op een stopcontact met behulp van de meegeleverde kabel met veiligheidsplug.

<img src={require("./img/connect-grid.png").default} alt="AC-kabel van de voedingsmodule naar een stopcontact voor huishoudelijk gebruik" width="720" style={{clipPath: "polygon(0 0, 55% 0, 55% 34%, 100% 34%, 100% 100%, 0 100%)"}} />

#### Stap 2. Verbind zonnepanelen

Het voorbeeld toont vier PV-inputs, elk met onafhankelijke MPPT om de zonne-output te reguleren. [Specificaties van de hoofdeenheid](./tech-specs/power-tech-specs.md) voor het aantal ingangen en limieten op uw model.

- Open-circuitspanning (Voc) onder 60 V per PV ingang
- Kortsluitstroom (Isc) lager dan 20 A per PV-input

:::info Modelverschillen

- **SolidFlex 3000 Hybrid, SolidFlex 3000 Hybrid Pro** vereist een kortsluitstroom (Isc) per PV-input hieronder **22 A**.

:::

- Houd zonnekabels op of onder 3 m om verliezen te minimaliseren.

- Verbind zowel de positieve (+) als de negatieve (−) terminals van een paneel met dezelfde PV-input.

  <img src={require("./img/connect-pv.png").default} width="480"/>

:::warning

Voorzichtigheid
Een defecte batterijmodule vergrendelt het systeem. Het kan niet automatisch worden gereset. Gekwalificeerd servicepersoneel moet het systeem controleren en bevestigen dat het voldoet aan de eisen voordat het weer in bedrijf is.

:::


#### Elektrische installatie

De unit ondersteunt eenfase- en driefasenhuishoudsystemen.

<img src={require("./img/electricity-system.png").default} width="720"/>

### AC-koppeling {#ac-coupling-connection}

Gebruik AC-koppeling om de AC-uitgang van een bestaande micro-inverter aan te sluiten op een compatibele hoofdeenheid. Controleer de poort, de bedrijfsmodus en de vermogenslimieten voor uw model. De gespecificeerde en maximale ingangsvermogen zijn verschillend van de ontkoppelingsdrempel. Controleer of de ontkoppelingsvoorwaarden voor uw model zijn.

:::info[Opmerking]
AC- en Eco-modellen hebben geen DC-zonne-ingang. Verbind zonnepanelen via een micro-inverter.
:::

| Model | Gebruikte poort | AC-koppelingangs- of verbindingslimiet |
| --- | --- | --- |
| SolidFlex 2000 en PowerFlex 2000 (inclusief Eco) | Backup poort | Nominale invoer **2400 W** |
| SolidFlex 3000 Hybrid, SolidFlex 3000 AC, PowerFlex 3000 Hybrid, PowerFlex 3000 AC, SolidFlex 3000 Hybrid Pro, SolidFlex 3000 AC Pro | Backup poort | Nominaal met het net verbonden invoer **3000 W**, nominale off-grid input **1200 W** |

<img src={require("./img/AC-coupled Connection 1.png").default} width="480"/>

<img src={require("./img/AC-coupled Connection 2.png").default} width="480"/>
### Inschakelen

Met de unit uit, houd ON/OFF 2 seconden ingedrukt. De illustraties tonen de SF/PF2000 serie.

<img src={require("./img/power-on.png").default} alt="SF/PF2000-lichtknop" width="360" />
<img src={require("./img/power-on-led-state.png").default} alt="SF/PF2000 LED-balk tijdens opstarten" width="240" />

### INDEVOLT App {#indevolt-app-2000-3000}

In de INDEVOLT app kunt u

- De status en het vermogen van het apparaat in real-time monitoren
- Controleer de batterijlading en laad- of losstatus
- Bekijk de dagelijkse, wekelijkse, maandelijkse en jaarlijkse generatie- en consumptiestatistieken
- Energiestrategieën instellen, taken plannen en firmware bijwerken

Voor het eerste gebruik, volledig [app downloaden, registreren en apparaat instellen](../app/installation.md).

---

## SF3600-serie {#quick-start-3600}

Deze installatie- en bedradingsinstructies gelden voor **SolidFlex 3600 AC**.

### Inhoud {#packing-list-3600-ac}

**Hoofdeenheid en toebehoren**

Hoofdeenheid, gebruikershandleiding, 3 m wisselstroomkabel, wandbeugels, verstelbare voeten, M5 × 60 zelftappende schroeven, M4 × 20 schroeven, M4- × 8 schroeven en PV-IN AC-terminal.

![SolidFlex 3600 AC inhoud van de verpakking](./img/packing-3600-ac.png)

**Optionele uitbreidingsbatterijen en -accessoires**

Uitbreiding batterij, wandbeugels en schroeven. Controleer hoeveelheden tegen de verpakking lijst geleverd met de batterij.

![Optionele batterijmodule voor SolidFlex 3600 AC](./img/packing-3600-ac-battery.png)

### Installatie

Kies een droge, beschutte locatie weg van direct zonlicht, vlammen en staand water.

#### Afmetingen {#dimensions-3600-ac}

**SolidFlex 3600 AC hoofdeenheid** afmetingen **425 × 260 × 300 mm**(breedte × diepte × hoogte).

![SolidFlex 3600 AC afmetingen](./img/dimensions-3600-ac.png)

#### Installatiestappen {#installation-3600-ac}

Dit voorbeeld gebruikt één SolidFlex 3600 AC en twee uitbreidingsbatterijen.

1. Installeer een meter onder de onderste batterij.

   ![Installeer de vier voeten](./img/install-3600-ac-feet.png)

2. Minimale vrije ruimte tussen de achterkoelbak en de wand **30 mm**. Als de bijgeleverde installatiehandleiding een grotere klaring specificeert, volg dan die gids.

   ![Ruimte voor ventilatie achterin](./img/install-3600-ac-clearance.png)

3. Stel alle vier de voeten af tot het apparaat stabiel en waterpas staat. Controleer dit met een waterpas.
4. Verwijder de connectordeksels onder de hoofdeenheid en onderaan de tussenbatterij. Houd de rubberen hoes onder de bodembatterij op zijn plaats.
5. Uitlijnen van de connectoren, stapelen van de batterijen en plaats de hoofdeenheid op de top.

   <img src={require("./img/install-3600-ac-stack.png").default} alt="Hoofdeenheid boven twee expansiebatterijen" width="250" />

6. Gebruik M4 Phillips schroeven om de L-vormige wandbeugels direct onder de hoofdeenheid te bevestigen. Beveilig aangrenzende modules met M4 Philips schroeven.
7. Markeer de wandgaten aan beide kanten. Boorbit diameter **8 mm** , boordiepte **60 mm** .
8. Past kunststof stopcontacten in de gaten en zet de beugels vast aan de muur met M5 × 60 zelftappende schroeven.

   <img src={require("./img/install-3600-ac-bracket-v3.png").default} alt="Bevestig de L-vormige beugels aan de muur" width="560" />

### Elektrische aansluitingen

Een gekwalificeerde elektricien moet de elektrische aansluitingen maken. Verbind eerst beschermende aarde, dan aansluiten op het net via **poort 5 (GRID IN/OUT)** . Voor PV-modules die via een omvormer zijn aangesloten, gebruik de juiste AC-koppelingspoort.

<img src={require("./overview/img/appearance-3600-ac.png").default} alt="SolidFlex 3600 AC poorten. 2 ON/OFF, 5 net, 6 PV-IN AC, 7 noodstroomuitgang." width="520" />

### AC-koppeling

Voor een eenfasige zonneomvormer met zonne-energieaansluiting van derden, gebruik **poort 6 (PV-IN AC)**.

Het maximale ingangsvermogen bij AC-koppeling bedraagt **4600 W** bij netbedrijf en **1800 W** bij eilandbedrijf.

De PV omvormer zet DC van de zonnepanelen rechts om in AC. De stroom stroomt door **PV-IN AC** naar de SolidFlex 3600 AC aan de linkerkant.

<img src={require("./img/ac-coupling-3600-ac.png").default} alt="AC-koppeling met SolidFlex 3600 AC, PV-omvormers met een netwerkaansluiting van derden, zonnepanelen en huishoudelijke lasten" width="600" />

### Inschakelen {#power-on-3600-ac}

Controleer de bedrading en de bevestigingen. Houd bij uitgeschakeld apparaat de afgebeelde **ON/OFF-knop** 2 seconden ingedrukt.

<img src={require("./img/power-on-3600-ac.png").default} alt="De SolidFlex 3600 AC inschakelen. Druk op ON/OFF. De blauwe leds gaan van het midden naar buiten toe branden." width="600" />

Controleer na het opstarten de status in de INDEVOLT-app.

<span id="indevolt-app"></span>

### INDEVOLT App

In de INDEVOLT app kunt u

- De status en het vermogen van het apparaat in real-time monitoren
- Controleer de batterijlading en laad- of losstatus
- Bekijk de dagelijkse, wekelijkse, maandelijkse en jaarlijkse generatie- en consumptiestatistieken
- Energiestrategieën instellen, taken plannen en firmware bijwerken

Voor het eerste gebruik, volledig [app downloaden, registreren en apparaat instellen](../app/installation.md).
