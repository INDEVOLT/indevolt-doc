---
title: "BK1600-serie"
description: "BK1600 en BK1600 Ultra lay-out, poorten, besturingen en indicatoren"
---

Geldt voor BK1600 en BK1600 Ultra.

<div className="appearance-port-layout">

<img src={require("../img/appearance-bk1600.png").default} alt="BK1600 lay-out en poortnummers" width="520" />

| Nr. | Functie |
| --- | --- |
| 1 | Wipschakelaar |
| 2 | Draaiknop |
| 3 | AC-stopcontact |
| 4 | Twee PV-inputs |
| 5 | Netaansluiting |
| 6 | LED-indicatoren |
| 7 | Handvat |

</div>

**Schakelaars en knoppen**

Zet de wipschakelaar op ON en draai vervolgens de draaischakelaar naar ON-GRID of PORTABLE om het apparaat in te schakelen. Draai de draaischakelaar naar OFF om het apparaat uit te schakelen. Zet de wipschakelaar op OFF om het apparaat geforceerd uit te schakelen.

### Panelindicatoren

<img src={require("../img/bk1600-manual-led.png").default} alt="Indicatoren 1–7 op het BK1600-paneel" width="480" />

| Nr. | Naam | Opmerking |
| --- | --- | --- |
| 1 | Laadindicator | Elk segment staat voor 25% van de lading (0–25%, 26–50%, 51–75% en 76–100%). Tijdens het laden knipperen de bijbehorende segmenten na elkaar. Tijdens het ontladen knippert alleen het segment van het huidige laadniveau. |
| 2 | Zonne-indicator | Brandt continu tijdens het laden met zonne-energie en is anders uit. |
| 3 | Netindicator | Brandt continu bij netbedrijf. Is uit bij eilandbedrijf of als het apparaat uitstaat. |
| 4 | AC-ontlaadindicator (BK1600) / indicator AC-stopcontact (BK1600 Ultra) | BK1600: brandt continu tijdens het ontladen in de modus PORTABLE.<br />BK1600 Ultra: brandt als het AC-stopcontact beschikbaar is. |
| 5 | Meterindicator | Brandt continu als de meter is verbonden, knippert tijdens het verbinden en gaat uit als de verbinding mislukt. |
| 6 | IoT-indicator | Brandt continu als de verbinding tot stand is gebracht. Bij een mislukte verbinding is het lampje uit of knippert het. |
| 7 | Vermogensindicator | Brandt continu groen bij normaal bedrijf en continu rood bij een storing. Is uit als het apparaat uitstaat. |
