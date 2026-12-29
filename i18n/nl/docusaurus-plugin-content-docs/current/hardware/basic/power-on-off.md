---
title: "Aan- en uitschakelen"
description: "Hoe elk INDEVOLT model te starten en uit te schakelen"
---

# Aan- en uitschakelen

Controleer uw model en lokaliseer de schakelaar of knop in de illustraties.

## Starten van de eenheid

### BK1600-serie

Zet bij de BK1600 en de BK1600 Ultra eerst **wipschakelaar 1** op **ON**. Kies daarna met **draaischakelaar 2** de netgekoppelde modus (**ON-GRID**) of de draagbare modus (**PORTABLE**).

<img src={require("../overview/img/switch-only-bk1600.png").default} alt="BK1600 paneel. 1 wipschakelaar, 2 roterende schakelaar" className="power-switch-single" />

### SF1200-, SF/PF2000-, SF/PF3000- en SF3600-serie {#sf1000--sfpf2000--sfpf3000--en-sf3600-serie}

Gebruik onderstaande geschikte methode.

| Startmethode | Voorwaarden | Beschrijving |
| --- | --- | --- |
| Opstarten via zonne-energie | Compatibel model met zonnepanelen rechtstreeks aangesloten op de DC-ingang voor PV <a href="#pv-wakeup-note" title="Zie opmerking">ⓘ</a> | Het apparaat start automatisch zodra de PV-spanning de ingestelde drempel overschrijdt. |
| Opstarten via het net | Netaansluiting | Het apparaat start automatisch zodra het op het net wordt aangesloten. |
| Handmatig opstarten | ON/OFF-knop | Houd de knop bij uitgeschakeld apparaat 2 seconden ingedrukt en laat hem los om op accuvoeding te starten. |

<span id="pv-wakeup-note" style={{scrollMarginTop: "1rem"}} />

:::note

- **Eco- en AC-modellen hebben geen directe PV-gelijkstroomingang en kunnen niet via zonne-energie opstarten.**
- Gebruik handmatig opstarten als noch zonne- noch netstroom is aangesloten.

:::

Houd bij uitgeschakeld apparaat de aangegeven ON/OFF-knop 2 seconden ingedrukt en laat hem daarna los.

<div className="power-switch-diagrams">
  <figure id="power-button-1200">
    <img src={require("../overview/img/switch-only-1200.png").default} alt="SF1200 AAN/UIT-knop 1" />
    <figcaption>SF1200 · 1</figcaption>
  </figure>
  <figure id="power-button-2000">
    <img src={require("../overview/img/switch-only-2000.png").default} alt="SF/PF2000 AAN/UIT-knop 2" />
    <figcaption>SF/PF2000 (inclusief Eco) · 2</figcaption>
  </figure>
  <figure id="power-button-3000">
    <img src={require("../overview/img/switch-only-3000.png").default} alt="SF/PF3000 AAN/UIT-knop 2" />
    <figcaption>SF/PF3000 · 2</figcaption>
  </figure>
  <figure id="power-button-3600-ac">
    <img src={require("../overview/img/switch-only-3600-ac.png").default} alt="SolidFlex 3600 AC-aanstroomknop 2" />
    <figcaption>SF3600 · 2</figcaption>
  </figure>
</div>

## Afsluiten

### Wanneer moet ik afsluiten?

In de volgende situaties wordt het afsluiten aanbevolen.

- Onderhoud, reiniging of bedrading
- Verlengde perioden van inactiviteit
- Veilige aansluiting van externe energiebronnen

### Uitschakelen per model

#### BK1600-serie

1. Draai **draaischakelaar 2** van **ON-GRID** of **PORTABLE** naar de middelste stand **OFF**.
2. Controleer of het aan-uitlampje uit is. Zet **wipschakelaar 1** op **OFF** om het apparaat geforceerd uit te schakelen of opnieuw opstarten via de draaischakelaar te voorkomen.

#### SF1200-, SF/PF2000-, SF/PF3000- en SF3600-serie {#sf1000--sfpf2000--sfpf3000--en-sf3600-serie-1}

1. Koppel de hieronder vermelde ingangen voor uw model los als ze zijn aangesloten.

   | Hoofdeenheid | Ingangen die u vóór het uitschakelen moet loskoppelen |
   | --- | --- |
   | SolidFlex 1200 | Elektriciteitsnet, rechtstreeks aangesloten zonnepanelen, AC-gekoppelde omvormer |
   | SolidFlex 2000 | Elektriciteitsnet, rechtstreeks aangesloten zonnepanelen, AC-gekoppelde omvormer |
   | PowerFlex 2000 | Elektriciteitsnet, rechtstreeks aangesloten zonnepanelen, AC-gekoppelde omvormer |
   | SolidFlex 2000 Eco | Elektriciteitsnet, AC-gekoppelde omvormer |
   | PowerFlex 2000 Eco | Elektriciteitsnet, AC-gekoppelde omvormer |
   | SolidFlex 3000 Hybrid | Elektriciteitsnet, rechtstreeks aangesloten zonnepanelen, AC-gekoppelde omvormer |
   | PowerFlex 3000 Hybrid | Elektriciteitsnet, rechtstreeks aangesloten zonnepanelen, AC-gekoppelde omvormer |
   | SolidFlex 3000 Hybrid Pro | Elektriciteitsnet, rechtstreeks aangesloten zonnepanelen, AC-gekoppelde omvormer |
   | SolidFlex 3000 AC | Elektriciteitsnet, AC-gekoppelde omvormer |
   | PowerFlex 3000 AC | Elektriciteitsnet, AC-gekoppelde omvormer |
   | SolidFlex 3000 AC Pro | Elektriciteitsnet, AC-gekoppelde omvormer |
   | SolidFlex 3600 AC | Elektriciteitsnet, AC-gekoppelde omvormer |

2. Wacht na het loskoppelen van alle ingangen **minstens 20 seconden** zodat het apparaat kan vaststellen dat de externe voeding is weggevallen.
3. Houd de bijbehorende **ON/OFF-knop** **3 seconden** ingedrukt en laat deze dan los. Wacht **3–5 seconden** tot de uitschakelanimatie is voltooid en alle statuslampjes uit zijn.

## Apparaatstatus controleren

Controleer de apparaatstatus aan de hand van de [uitleg van de indicatoren](../overview/appearance-interface.md) voor uw model.

:::info

- Tijdens het opstarten of afsluiten de knop niet herhaaldelijk indrukken.
- Controleer vóór onderhoud, reiniging of bedrading of het apparaat is gestopt. Isoleer alle aangesloten voedingsbronnen, inclusief het elektriciteitsnet, de zonnepanelen en de AC-gekoppelde bronnen. Laat een gekwalificeerd elektricien de vaste bedrading spanningsloos maken en controleren of er geen spanning meer aanwezig is. Sluit PV-connectoren nooit onder belasting aan en koppel ze nooit onder belasting los.
- Wacht bij de BK1600 en BK1600 Ultra na het uitschakelen en isoleren van de externe voeding minstens **10 minuten** voordat u de omvormer aanraakt.
- Schakel het apparaat bij langdurige stilstand uit en isoleer alle externe ingangen om te voorkomen dat het net of de zonnepanelen het apparaat opnieuw inschakelen.

:::
