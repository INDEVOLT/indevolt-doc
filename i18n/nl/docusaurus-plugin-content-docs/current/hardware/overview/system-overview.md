---
title: "Systeemcomponenten en werking"
description: "Componenten en werkingsprincipes van INDEVOLT-opslagsystemen"
---

# Systeemcomponenten en werking

INDEVOLT levert slimme energieopslag voor woningen en kleine installaties.

- hebben beperkte ruimte voor energieopslag  
- Hebben of van plan zijn zonnepanelen te installeren en 's nachts dagenergie willen gebruiken  
- Wil profiteren van de gebruikstijden zonder zonnepanelen  
- Betere controle over het huishoudelijk verbruik  

Bewaar nu elektriciteit en gebruik het wanneer het het meest nuttig is.

## Hoe werkt het systeem?

Het diagram maakt gebruik van een **SolidFlex 2000 met een SFA1800 uitbreidingsbatterij** om componenten, verbindingen en energiestromen te illustreren. Aansluitingen en functies variëren per model. [modelcompatibiliteitstabel](#model-module-compatibility) en vergelijk uw model met het diagram om ondersteunde verbindingen en functies te identificeren.

<div style={{overflowX:"auto"}}>
<svg viewBox="0 0 3840 1578" role="img" aria-label="Energiestroom met directe zonne-ingang of een micro-inverter op een compatibele wisselstroom-gekoppelde back-uppoort." style={{width:"100%",minWidth:"760px",display:"block",background:"white"}}>
  <image href={require("./img/solidflex-2000-energy-flow-v2.png").default} width="3840" height="1578" />
  <g fill="#343b42" fontFamily="Arial, sans-serif" textAnchor="middle">
    <rect x="705" y="205" width="810" height="90" fill="white" />
    <text x="1110" y="267" fontSize="53">Extra batterij (optioneel)</text>
    <rect x="1960" y="362" width="660" height="90" fill="white" />
    <text x="2290" y="424" fontSize="58">Laden / ontladen</text>
    <rect x="985" y="535" width="500" height="90" fill="white" />
    <text x="1235" y="597" fontSize="58">DC-ingang</text>
    <rect x="2360" y="535" width="500" height="90" fill="white" />
    <text x="2610" y="597" fontSize="58">Netaansluiting</text>
    <rect x="110" y="935" width="780" height="90" fill="white" />
    <text x="500" y="997" fontSize="58">PV-panelen (optioneel)</text>
    <rect x="2820" y="935" width="550" height="90" fill="white" />
    <text x="3095" y="997" fontSize="58">Huisinstallatie</text>
    <rect x="3380" y="935" width="360" height="90" fill="white" />
    <text x="3560" y="997" fontSize="58">Net</text>
    <rect x="1820" y="1110" width="590" height="90" fill="white" />
    <text x="2115" y="1172" fontSize="58">AC-koppeling</text>
    <rect x="2600" y="1110" width="320" height="90" fill="white" />
    <text x="2760" y="1172" fontSize="58">Back-up</text>
    <rect x="1140" y="1418" width="810" height="90" fill="white" />
    <text x="1545" y="1480" fontSize="58">Micro-omvormer</text>
    <rect x="2690" y="1418" width="740" height="90" fill="white" />
    <text x="3060" y="1480" fontSize="58">Back-upcontact</text>
    <rect x="3430" y="1418" width="410" height="90" fill="white" />
    <text x="3635" y="1480" fontSize="44">Back-upbelasting</text>
  </g>
</svg>
</div>

### modelcompatibiliteitstabel {#model-module-compatibility}

| Model | Directe PV-input | AC-koppeling | Uitbreiding batterij | Noodvermogen (EPS) |
| --- | :---: | :---: | :---: | :---: |
| BK1600 | ✅ | ❌ | ❌ | ❌ |
| BK1600 Ultra | ✅ | ✅ | ❌ | ✅ |
| SolidFlex 1200 | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 2000 | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 2000 Eco | ❌ | ✅ | ✅ | ✅ |
| PowerFlex 2000 | ✅ | ✅ | ✅ | ✅ |
| PowerFlex 2000 Eco | ❌ | ✅ | ✅ | ✅ |
| SolidFlex 3000 Hybrid | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 3000 AC | ❌ | ✅ | ✅ | ✅ |
| PowerFlex 3000 Hybrid | ✅ | ✅ | ✅ | ✅ |
| PowerFlex 3000 AC | ❌ | ✅ | ✅ | ✅ |
| SolidFlex 3000 Hybrid Pro | ✅ | ✅ | ✅ | ✅ |
| SolidFlex 3000 AC Pro | ❌ | ✅ | ✅ | ✅ |
| SolidFlex 3600 AC | ❌ | ✅ | ✅ | ✅ |

:::info[Opmerking]

✅ Ondersteund, ❌ Niet ondersteund. Voor bedrading, bedrijfsmodi en vermogenslimieten zie [Snelstart](../quick-start.md). Zie voor EPS-uitvoercijfers [Specificaties van de hoofdeenheid](../tech-specs/power-tech-specs.md).

:::

## Systeemcomponenten

Het systeem omvat de volgende hoofdcomponenten.

:::tip
Poortconfiguraties variëren. Controleer uw specifieke model.
:::

### 1. Hoofdeenheid

De hoofdeenheid regelt hoe energie wordt gebruikt.

Belangrijkste functies

- Omzetten van gelijkstroom van zonnepanelen of batterijen naar wisselstroom voor huishoudelijke apparaten
- Beslis of u onmiddellijk stroom wilt gebruiken, bewaar deze of ontlaad de batterij.
- Monitoren in real time voor veilige en stabiele prestaties
- Toepassen van vermogenslimieten en netregelingsinstellingen
- Communiceren met de app via Wi-Fi om instellingen te ontvangen en gegevens te uploaden

### 2. Batterijmodule

Batterijmodules slaan energie op en geven deze vrij.

- Opslagoverschot aan zonne-energie
- Energievoorziening 's nachts, op bewolkte dagen of tijdens de piekvraag
- De capaciteit geleidelijk uitbreiden met extra modules
- Stapelmodules met de hoofdeenheid voor compacte installatie

Compatibele hoofdeenheden accepteren uitbreidingsbatterijen. BK1600 en BK1600 Ultra hebben ingebouwde batterijen en kunnen geen uitbreidingsbatterijen accepteren.

### 3. Zonnepanelen (facultatief)

Zonnepanelen zetten zonlicht om in elektriciteit en zijn een belangrijke energiebron.

- Installeer op een zonnig balkon, terras of andere geschikte site
- Levering huishoudelijke lasten eerst overdag en opslag overtollige energie
- Verminderen van het vertrouwen op het net en lagere elektriciteitsrekeningen

Voor opties voor zonne-verbinding per model zie [modelcompatibiliteitstabel](#model-module-compatibility).

:::info
Alle modellen kunnen worden gebruikt voor opslag zonder zonnepanelen.
:::


### 4. INDEVOLT App

De INDEVOLT app is de belangrijkste interface voor uw opslagsysteem.

Gebruik de app om

- Track-productie, stroomverbruik en batterijlading in real time
- Energiestrategieën vaststellen, zoals prioriteit voor zelfverbruik en oplaadschema's
- Devices beheren en firmware bijwerken
- Bediening van het monitorsysteem op elk moment

### 5. Accessoires en hulpcomponenten

Accessoires voor een veilige en stabiele bediening zijn onder andere

- Stroomkabels voor stopcontacten voor huishoudens. Stroom wordt beperkt door systeemontwerp en lokale netvoorschriften.
- Montagebeugels en bevestigingsmiddelen voor een veilige installatie

Alle accessoires komen overeen met het systeemontwerp voor compatibiliteit en veilige bediening.
