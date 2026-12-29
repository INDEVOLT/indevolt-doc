---
title: "BK1600-Serie"
description: "BK1600 und BK1600 Ultra Layout, Ports, Steuerungen und Indikatoren"
---

Gilt für BK1600 und BK1600 Ultra.

<div className="appearance-port-layout">

<img src={require("../img/appearance-bk1600.png").default} alt="BK1600 Layout und Portnummern" width="520" />

| Nr. | Funktion |
| --- | --- |
| 1 | Wippschalter |
| 2 | Drehschalter |
| 3 | Wechselstromausgang |
| 4 | Zwei PV-Eingänge |
| 5 | Netzanschluss |
| 6 | LED-Anzeigen |
| 7 | Griff |

</div>

**Schalter und Knöpfe**

Stellen Sie den Wippschalter auf EIN und schalten Sie den Drehschalter auf EIN-GRID oder PORTABLE, um zu starten. Schalten Sie den Drehregler auf AUS, um herunterzufahren.

### Panelindikatoren

<img src={require("../img/bk1600-manual-led.png").default} alt="BK1600 Panelindikatoren 1–7" width="480" />

| Nr. | Name | Anmerkung: |
| --- | --- | --- |
| 1 | Ladeanzeige | Jedes Segment steht für 25 % Ladung (0–25 %, 26–50 %, 51–75 % und 76–100 %). Beim Laden blinken die entsprechenden Segmente nacheinander. Beim Entladen blinkt nur das Segment des aktuellen Ladezustands. |
| 2 | Solarindikator | Leuchtet während des Ladens über PV dauerhaft, sonst aus. |
| 3 | Netzanzeiger | Leuchtet im Netzbetrieb dauerhaft. Bei ausgeschaltetem Gerät oder im Inselbetrieb bleibt die Anzeige aus. |
| 4 | AC-Entladeanzeige (BK1600) / AC-Steckdosenanzeige (BK1600 Ultra) | BK1600: Leuchtet beim Entladen im Modus PORTABLE dauerhaft.<br />BK1600 Ultra: Leuchtet, wenn die AC-Steckdose verfügbar ist. |
| 5 | Messgeräteanzeige | Leuchtet bei bestehender Verbindung zum Stromzähler dauerhaft, blinkt beim Verbindungsaufbau und erlischt bei fehlgeschlagener Verbindung. |
| 6 | IoT-Indikator | Leuchtet bei bestehender Verbindung dauerhaft. Ist die Verbindung fehlgeschlagen, bleibt die Anzeige aus oder blinkt. |
| 7 | Leistungsanzeiger | Leuchtet im Normalbetrieb dauerhaft grün und bei einer Störung dauerhaft rot. Bei ausgeschaltetem Gerät bleibt sie aus. |
