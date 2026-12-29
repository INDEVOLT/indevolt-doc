---
title: Standbyverbruik
description: Begrijp het eigen energieverbruik van het systeem in verschillende bedrijfsmodi en de invloed ervan op het werkelijke energieverbruik
---

# Uitleg over standbyverbruik

<p>Wilt u de uitleg overslaan en het verbruik van uw apparaat schatten? <a href="#standby-calculator">Ga direct naar de vermogenscalculator ↓</a>.</p>

Tijdens dagelijks gebruik kan het voorkomen dat het laadniveau van de batterij langzaam afneemt, ook wanneer het systeem niet aan het laden of ontladen is. In de meeste gevallen is dit normaal gedrag van het systeem.

**Waarom verbruikt het systeem energie terwijl het “niets doet”?**

Een energieopslagsysteem werkt niet alleen tijdens laden of ontladen. Zelfs wanneer er geen vermogen aan externe apparaten wordt geleverd, moeten interne functies actief blijven. Zo moet het besturingssysteem in standby blijven, moet het batterijbeheersysteem (BMS) continu de batterijstatus controleren en moeten communicatiemodules online blijven.

Zolang het systeem is ingeschakeld, verbruiken deze modules een kleine hoeveelheid energie. Dit is het normale energieverbruik dat nodig is om het systeem actief te houden. Daarom is een klein standbyverbruik normaal.

## Belangrijkste factoren die het standbyverbruik beïnvloeden

Het standbyverbruik van het systeem is geen vaste waarde. Het varieert afhankelijk van de configuratie en de bedrijfsomstandigheden. De belangrijkste factoren zijn:

### 1. Netgekoppeld of off-grid

**Netgekoppelde modus**

Wanneer het systeem met het elektriciteitsnet is verbonden, kunnen bepaalde functies gebruikmaken van netstroom. Hierdoor is het energieverbruik meestal lager.

**Off-grid modus**

Wanneer het systeem off-grid werkt, moet het zelfstandig de stroomvoorziening in stand houden. Daardoor blijven meer modules actief en is het standbyverbruik doorgaans hoger.

Eenvoudig samengevat:

- Netgekoppeld: het systeem kan gebruikmaken van het net, dus lager verbruik
- Off-grid: het systeem moet zelfstandig blijven functioneren, dus hoger verbruik

### 2. Of de bypass is ingeschakeld

Wanneer de bypass is ingeschakeld en het net beschikbaar is, kunnen belastingen rechtstreeks door het net en de hoofdbatterij worden gevoed. In deze situatie hoeft het systeem vooral de besturing, detectie en bypass-circuits actief te houden. Het verbruik is daardoor meestal lager dan wanneer de inverter actief standby blijft, maar hoger dan bij diepe standby.

Wanneer de bypass is uitgeschakeld en het systeem off-grid werkt, schakelt het systeem automatisch over naar diepe standby om het energieverbruik te verminderen.

Eenvoudig samengevat:

- Bypass ingeschakeld: het net voedt de belasting direct terwijl het systeem “stand-by” blijft
- Als de bypass is uitgeschakeld, moet het systeem het omvormercircuit vaker stand-by of actief houden.

### 3. Of diepe standby is ingeschakeld

Wanneer diepe standby is ingeschakeld, werkt het systeem in een energiebesparende modus. Wanneer er geen laad- of ontlaadbehoefte is, gaan sommige modules met hoog verbruik (zoals de inverter) in slaapstand. Alleen basisbewaking en communicatie blijven actief.

Eenvoudig samengevat:

- Diepe standby ingeschakeld: energiebesparende modus
- Diepe standby uitgeschakeld: systeem blijft continu gereed, met hoger verbruik

### 4. Of er een AC-hulpvoeding aanwezig is

De AC-hulpvoeding is een interne voedingsmodule. De volgende modellen zijn verkrijgbaar in hardwareversies met deze module.

| Serie | Modellen met AC-hulpvoeding |
| --- | --- |
| SF1200 | SolidFlex 1200 |
| SF/PF2000 | PowerFlex 2000, SolidFlex 2000, PowerFlex 2000Eco, SolidFlex 2000Eco |
| SF/PF3000 | PowerFlex 3000 AC, PowerFlex 3000 Hybrid, SolidFlex 3000 AC, SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC Pro, SolidFlex 3000 Hybrid Pro |
| SF3600 | SolidFlex 3600 AC |

:::note[Opmerking]
De eerste versies van de PowerFlex 2000 en SolidFlex 2000 hebben geen AC-hulpvoeding.

In een toekomstige versie van de INDEVOLT-app wordt automatisch gedetecteerd en weergegeven of de hoofdeenheid een AC-hulpvoedingsmodule heeft.
:::

:::info[Welke onderdelen voedt de AC-hulpvoeding?]

- In diepe standby met netaansluiting kan de AC-hulpvoeding in totaal maximaal **8 W** leveren aan de **hoofdunit en de ledstrip**.
- **Diepe stand-by** — **De AC-hulpvoeding voedt de uitbreidingsbatterijen niet.** Tel hun verbruik apart mee, ook als de hoofdunit en de ledstrip samen minder dan 8 W verbruiken.
- De AC-hulpvoeding levert geen stroom als de hoofdunit niet op het net is aangesloten, actief is of in normale stand-by staat.

:::

Zie [Netgekoppeld gebruik](#grid-connected) voor de voorwaarden voor diepe standby.

---

## Verbruik per bedrijfsmodus {#energieverbruik-in-verschillende-bedrijfsmodi}

De tabellen tonen het opgenomen vermogen van de hoofdunit voor de series SF1200, SF/PF2000, SF/PF3000 en SF3600.

:::note

Dit zijn richtwaarden. Het werkelijke verbruik hangt af van de omgevingstemperatuur, de communicatiestatus, de toestand van de modules in de hoofdunit, de helderheid van de lampjes en het type en aantal uitbreidingsbatterijen.

:::

### Netgekoppeld gebruik {#grid-connected}

:::info[Toelichting bij de tabellen]

- Het **totale opgenomen vermogen van de hoofdunit** is exclusief ledstrip, uitbreidingsbatterijen en externe apparaten.
- **Diepe stand-by** — Bij een schatting op basis van de maximale capaciteit dekt de AC-hulpvoeding het gezamenlijke verbruik van de hoofdunit en de ledstrip tot **8 W**. De batterijen leveren het resterende vermogen.
- Een streepje (—) betekent dat de AC-hulpvoeding in deze toestand geen vermogen levert.

:::

#### Bypass ingeschakeld

Als de hoofdunit op het elektriciteitsnet is aangesloten en de bypass is ingeschakeld, kan het net de aangesloten apparaten van stroom voorzien. De hoofdunit kan actief zijn of in normale of diepe stand-by staan. In normale stand-by blijven sommige interne modules actief. Daardoor kan de hoofdunit evenveel vermogen opnemen als in de actieve stand.

| Serie | Bedrijfsstatus van de hoofdunit | Totaal opgenomen vermogen van de hoofdunit (W) | AC-hulpvoeding |
| --- | --- | ---: | ---: |
| SF1200, SF/PF2000 | Actief | **18,1** | — |
| SF1200, SF/PF2000 | Normale stand-by | **18,1** | — |
| SF1200, SF/PF2000 | Diepe stand-by | **18,1** | Maximaal 8 W |
| SF/PF3000 | Actief | **18,1** | — |
| SF/PF3000 | Normale stand-by | **18,1** | — |
| SF/PF3000 | Diepe stand-by | **6,1** | Maximaal 8 W |
| SF3600 | Actief | **34** | — |
| SF3600 | Normale stand-by | **34** | — |
| SF3600 | Diepe stand-by | **6** | Maximaal 8 W |

#### Bypass uitgeschakeld

Deze waarden gelden zodra het apparaat **in diepe standby staat**. Bij de SF/PF3000-serie stuurt het elektriciteitsnet het bypassrelais rechtstreeks aan zolang het apparaat op het net is aangesloten. Daarom kan de bypass niet worden uitgeschakeld.

| Serie | Bedrijfsstatus van de hoofdunit | Totaal opgenomen vermogen van de hoofdunit (W) | AC-hulpvoeding |
| --- | --- | ---: | ---: |
| SF1200, SF/PF2000 | Diepe stand-by | **5,1** | Maximaal 8 W |
| SF3600 | Diepe stand-by | **5** | Maximaal 8 W |

### Off-grid gebruik

Bij off-grid gebruik levert de AC-hulpvoeding geen vermogen. Met ingeschakelde bypass en een gebruiksklare omvormer verbruikt de hoofdunit doorgaans meer dan in diepe standby met uitgeschakelde bypass.

#### Bypass ingeschakeld

Deze waarden gelden als de batterijmodule van de hoofdunit actief is.

| Serie | Bedrijfsstatus van de hoofdunit | Totaal opgenomen vermogen van de hoofdunit (W) |
| --- | --- | ---: |
| SF1200, SF/PF2000, SF/PF3000 | Actief | **25,1** |
| SF3600 | Actief | **41** |

:::note

Bij off-grid gebruik van de PowerFlex 2000 en SolidFlex 2000 met ingeschakelde bypass kan het verbruik dalen tot het niveau van een uitgeschakelde bypass zodra de timer ‘Aftellen tot uitschakeling in standby’ onder ‘Slaapinstellingen’ afloopt.

:::

#### Bypass uitgeschakeld

Zonder netaansluiting kan het apparaat bij uitgeschakelde bypass overschakelen naar diepe standby. Deze waarden gelden zodra het apparaat **in diepe standby staat**.

| Serie | Bedrijfsstatus van de hoofdunit | Totaal opgenomen vermogen van de hoofdunit (W) |
| --- | --- | ---: |
| SF1200, SF/PF2000, SF/PF3000 | Diepe stand-by | **5,1** |
| SF3600 | Diepe stand-by | **5** |

### Indicatielampjes en uitbreidingsbatterijen

De waarden voor de indicatielampjes gelden voor de **series SF/PF2000, SF/PF3000 en SF3600**. De SF1200-serie (SolidFlex 1200) heeft geen ledstrip. Reken hiervoor 0 W.

| Helderheid | Vermogen (W) |
| --- | ---: |
| Volle helderheid | 3 |
| Halve helderheid | 1,5 |
| Uit | 0 |

| Serie uitbreidingsbatterijen (per batterij) | Actief (W) | Standby (W) |
| --- | ---: | ---: |
| SFA/PFA, SFA/PFA_G2 | 12 | 2 |
| SFA/PFA_G3, SFA/PFA_G3_PV | 22 | 2,3 |

[Uitbreidingsaccu’s per generatie](../overview/product-models.md#battery-pack-generations)

### Het opgenomen vermogen van het systeem schatten

import StandbyCalculator from "@site/src/components/StandbyCalculator";

<p className="calc-jump"><a href="#standby-calculator">Direct naar de vermogenscalculator ↓</a></p>

#### 1. Bereken het totale systeemvermogen

**Totaal systeemvermogen = vermogen van de hoofdunit + vermogen van de ledstrip + vermogen van de uitbreidingsbatterijen**

- **Hoofdunit** – Zoek het vermogen op voor het model en de bedrijfsstatus.
- **Ledstrip** – Gebruik de waarde voor de ingestelde helderheid.
- **Uitbreidingsbatterijen** – Houd rekening met het model, het aantal en de bedrijfsstatus van de batterijen.

:::note[Let op]

In normale stand-by met netaansluiting en ingeschakelde bypass voeden de batterijen het opslagsysteem om de beurt. Het verbruik van de gelijkstroommodule telt daarom maar één keer mee, ongeacht het aantal uitbreidingsbatterijen.

:::

#### 2. Bereken het vermogen dat de batterijen leveren

**Vermogen uit de batterijen = totaal systeemvermogen − werkelijk geleverd vermogen van de AC-hulpvoeding**

In diepe stand-by met netaansluiting kan de AC-hulpvoeding, indien aanwezig, vanuit het net in totaal maximaal 8 W leveren aan de hoofdunit en de ledstrip. Reken in alle andere gevallen met 0 W voor de AC-hulpvoeding.

#### 3. Rekenvoorbeeld

Een netgekoppelde SF/PF3000-hoofdunit met AC-hulpvoeding staat in diepe standby met ingeschakelde bypass. Eén aangesloten G2-uitbreidingsbatterij staat in standby.

In dit voorbeeld levert de AC-hulpvoeding de maximaal mogelijke bijdrage. De hoofdunit en de ledstrip verbruiken samen 6,1 W als de ledstrip uit is en 6,1 W + 1,5 W = 7,6 W bij halve helderheid. Beide waarden liggen onder 8 W. De batterijen leveren dus alleen de **2 W** die de G2-uitbreidingsbatterij in standby verbruikt.

| Onderdeel | Ledstrip uit | Ledstrip op halve helderheid |
| --- | ---: | ---: |
| Totaal opgenomen vermogen van de hoofdunit | 6,1 W | 6,1 W |
| Verbruik van de ledstrip | 0 W | 1,5 W |
| G2-uitbreidingsbatterij (1 in standby) | 2 W | 2 W |
| **Totaal stand-byvermogen** | **8,1 W** | **9,6 W** |
| AC-hulpvoeding (geschatte maximale bijdrage) | 6,1 W | 7,6 W |
| **Stand-byvermogen uit de batterijen** | 8,1 − 6,1 = **2 W** | 9,6 − 7,6 = **2 W** |

**De AC-hulpvoeding levert maximaal 8 W.** Trek voor het batterijvermogen alleen de werkelijke bijdrage af. Bij off-grid gebruik of zonder AC-hulpvoeding is die bijdrage 0 W.

#### 4. Vermogenscalculator

Kies hieronder uw apparatuur en de bedrijfsstatus om het totale opgenomen vermogen en het vermogen uit de batterijen te schatten.

<StandbyCalculator />

### Uitgeschakeld apparaat

In uitgeschakelde toestand bedraagt de stroom doorgaans **100 μA** voor de hoofdeenheid en **100 μA** per uitbreidingsbatterij.
