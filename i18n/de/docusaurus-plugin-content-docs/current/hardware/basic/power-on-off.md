---
title: "Ein- und Ausschalten"
description: "So starten und schließen Sie jedes INDEVOLT-Modell"
---

# Ein- und Ausschalten

Überprüfen Sie Ihr Modell und finden Sie den Schalter oder die Taste in den Abbildungen.

## Starten der Einheit

### BK1600-Serie

Stellen Sie beim BK1600 und BK1600 Ultra zuerst **Wippschalter 1** auf **ON**. Wählen Sie dann mit **Drehschalter 2** den Netzbetrieb (**ON-GRID**) oder den tragbaren Betrieb (**PORTABLE**).

<img src={require("../overview/img/switch-only-bk1600.png").default} alt="BK1600 Panel 1 Wippschalter, 2 Drehschalter" className="power-switch-single" />

### SF1200, SF/PF2000, SF/PF3000 und SF3600 Serie {#sf1000-sfpf2000-sfpf3000-und-sf3600-serie}

Verwenden Sie die entsprechende Methode unten.

| Startmethode | Voraussetzungen | Beschreibung |
| --- | --- | --- |
| Start über PV | Kompatibles Modell mit direkt am PV-Eingang angeschlossenen Solarmodulen <a href="#pv-wakeup-note" title="Siehe Hinweis">ⓘ</a> | Das Gerät startet automatisch, sobald die PV-Spannung den eingestellten Schwellenwert überschreitet. |
| Start über das Stromnetz | Netzanschluss | Das Gerät startet automatisch beim Anschluss an das Stromnetz. |
| Manueller Start | ON/OFF-Taste | Halten Sie die Taste bei ausgeschaltetem Gerät 2 Sekunden lang gedrückt und lassen Sie sie los, um den Akkubetrieb zu starten. |

<span id="pv-wakeup-note" style={{scrollMarginTop: "1rem"}} />

:::note

- **Eco- und AC-Modelle haben keinen direkten PV-Gleichstromeingang und unterstützen daher keinen Start über PV.**
- Verwenden Sie manuelles Starten, wenn weder Solar- noch Netzstrom angeschlossen sind.

:::

Halten Sie bei ausgeschaltetem Gerät die abgebildete ON/OFF-Taste 2 Sekunden lang gedrückt und lassen Sie sie dann los.

<div className="power-switch-diagrams">
  <figure id="power-button-1200">
    <img src={require("../overview/img/switch-only-1200.png").default} alt="SF1200 ON/OFF Taste 1" />
    <figcaption>SF1200 · 1</figcaption>
  </figure>
  <figure id="power-button-2000">
    <img src={require("../overview/img/switch-only-2000.png").default} alt="SF/PF2000 ON/OFF Taste 2" />
    <figcaption>SF/PF2000 (einschließlich Eco) · 2</figcaption>
  </figure>
  <figure id="power-button-3000">
    <img src={require("../overview/img/switch-only-3000.png").default} alt="SF/PF3000 ON/OFF Taste 2" />
    <figcaption>SF/PF3000 · 2</figcaption>
  </figure>
  <figure id="power-button-3600-ac">
    <img src={require("../overview/img/switch-only-3600-ac.png").default} alt="SolidFlex 3600 AC Netzschalter 2" />
    <figcaption>SF3600 · 2</figcaption>
  </figure>
</div>

## Abschaltung

### Wann man herunterfährt

Shutdown wird in den folgenden Situationen empfohlen.

- Wartung, Reinigung oder Verkabelung
- Verlängerte Zeiten der Inaktivität
- Sicheres Abschalten externer Stromquellen

### Ausschalten nach Modell

#### BK1600-Serie

1. Drehen Sie **Drehschalter 2** von **ON-GRID** oder **PORTABLE** in die mittlere Stellung **OFF**.
2. Prüfen Sie, ob die Betriebsanzeige erloschen ist. Um das Ausschalten zu erzwingen oder einen Neustart über den Drehschalter zu verhindern, stellen Sie **Wippschalter 1** auf **OFF**.

#### SF1200, SF/PF2000, SF/PF3000 und SF3600 Serie {#sf1000-sfpf2000-sfpf3000-und-sf3600-serie-1}

1. Trennen Sie die für Ihr Modell aufgeführten Eingänge, sofern sie angeschlossen sind.

   | Hauptgerät | Vor dem Ausschalten zu trennende Eingänge |
   | --- | --- |
   | SolidFlex 1200 | Stromnetz, direkt angeschlossene PV-Module, AC-gekoppelter Wechselrichter |
   | SolidFlex 2000 | Stromnetz, direkt angeschlossene PV-Module, AC-gekoppelter Wechselrichter |
   | PowerFlex 2000 | Stromnetz, direkt angeschlossene PV-Module, AC-gekoppelter Wechselrichter |
   | SolidFlex 2000 Eco | Stromnetz, AC-gekoppelter Wechselrichter |
   | PowerFlex 2000 Eco | Stromnetz, AC-gekoppelter Wechselrichter |
   | SolidFlex 3000 Hybrid | Stromnetz, direkt angeschlossene PV-Module, AC-gekoppelter Wechselrichter |
   | PowerFlex 3000 Hybrid | Stromnetz, direkt angeschlossene PV-Module, AC-gekoppelter Wechselrichter |
   | SolidFlex 3000 Hybrid Pro | Stromnetz, direkt angeschlossene PV-Module, AC-gekoppelter Wechselrichter |
   | SolidFlex 3000 AC | Stromnetz, AC-gekoppelter Wechselrichter |
   | PowerFlex 3000 AC | Stromnetz, AC-gekoppelter Wechselrichter |
   | SolidFlex 3000 AC Pro | Stromnetz, AC-gekoppelter Wechselrichter |
   | SolidFlex 3600 AC | Stromnetz, AC-gekoppelter Wechselrichter |

2. Warten Sie nach dem Trennen aller Eingänge **mindestens 20 Sekunden**, damit das Gerät den Ausfall der externen Stromversorgung erkennt.
3. Halten Sie die entsprechende **ON/OFF-Taste** **3 Sekunden** lang gedrückt und lassen Sie sie dann los. Warten Sie **3–5 Sekunden**, bis die Abschaltanimation beendet ist und alle Statusanzeigen erloschen sind.

## Gerätestatus prüfen

Prüfen Sie den Gerätestatus anhand der [Beschreibung der Anzeigen](../overview/appearance-interface.md) für Ihr Modell.

:::info

- Drücken Sie den Netzknopf beim Starten oder Herunterfahren nicht wiederholt.
- Vergewissern Sie sich vor Wartung, Reinigung oder Verdrahtung, dass das Gerät nicht mehr in Betrieb ist. Trennen Sie alle angeschlossenen Netz-, PV- und AC-gekoppelten Stromquellen. Eine Elektrofachkraft muss fest verdrahtete Anschlüsse freischalten und die Spannungsfreiheit feststellen. PV-Steckverbinder niemals unter Last stecken oder trennen.
- Warten Sie beim BK1600 und BK1600 Ultra nach dem Ausschalten und Trennen aller externen Stromquellen mindestens **10 Minuten**, bevor Sie den Wechselrichter berühren.
- Schalten Sie das Gerät bei längerer Nichtbenutzung aus und trennen Sie alle externen Eingänge, damit es nicht über das Netz oder die PV-Module neu startet.

:::
