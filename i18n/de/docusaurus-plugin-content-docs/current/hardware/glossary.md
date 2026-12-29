---
title: "Glossar"
description: "Allgemeine Begriffe in INDEVOLT Energiespeichersystemen"
---

# Glossar

## Haupteinheit

Die Zentraleinheit integriert einen Wechselrichter und Controller für Energieumwandlung, Energiemanagement und Schutz.

## Batteriemodul

Eine stapelbare Einheit, die Energie speichert, Module hinzufügen, um die Kapazität zu erhöhen.

## Nullausfuhren

Begrenzt die Einspeiseleistung, um zu verhindern, dass Strom wieder in das öffentliche Netz fließt.

## Belastung

Ein Gerät oder der gesamte Haushaltsbedarf, einschließlich Beleuchtung und anderer Geräte.

## Lastprofil

Zielleistung, die vom Benutzer für verschiedene Tageszeiten festgelegt wird.

## Kritische Lasten

Wichtige Geräte, die an den Bypass-Anschluss angeschlossen sind: In diesem Modus versorgt das System nur diese Lasten und entlädt nicht in das Netz.


## Backup-Port

Ein AC-Anschluss an der Haupteinheit. [Bypass-Anschlussführung](./technical-note/bypass.md) Für den alternativen Begriff &quot;Bypass-Anschluss&quot; kann der Akku Geräte, die direkt an diesen Anschluss angeschlossen sind, wie einen Router oder eine Lampe, versorgen. Einige Modelle akzeptieren hier auch einen Mikrowechselrichter. Befolgen Sie die Verdrahtungsanweisungen für Ihr Modell.

## PV-Modul

wandelt Sonnenlicht in Elektrizität um, die normalerweise auf einem sonnigen Balkon, Dach oder einer Terrasse installiert ist.

## PV

Abkürzung für Photovoltaik: Solarmodule an die mit PV gekennzeichneten Gleichstromeingänge anschließen.

## Leerlaufspannung (Voc)

Spannung in Volt (V) an den Anschlüssen eines beleuchteten PV-Moduls ohne Last; vor dem Anschließen eines Moduls oder Strangs ist zu überprüfen, ob seine Leerlaufspannung bei der niedrigsten erwarteten Umgebungstemperatur den PV-Eingangsanforderungen entspricht.

## Kurzschlussstrom (Isc)

Strom in Ampere (A) durch die kurzgeschlossenen Ausgangsklemmen eines beleuchteten PV-Moduls: Überprüfen Sie das Moduldatenblatt, um sicherzustellen, dass der Kurzschlussstrom jedes Moduls oder Strings die Anforderungen seines PV-Eingangs erfüllt.

## MPPT

Maximum Power Point Tracking: Das Gerät passt die Betriebsspannung und den Strom der PV-Module als Sonnenlicht und Temperaturänderung an, um die Ausgangsleistung zu maximieren.

## Dynamische Tarifoptimierung

Das System verwendet die von Ihnen festgelegten Preisschwellen, um zu entscheiden, wann Sie aufladen, entladen oder im Leerlauf bleiben, um die Kosten zu senken.


## Netzausfuhr

Einspeisung von Strom in das öffentliche Netz.


## Wechselrichter

Konvertiert Gleichstrom (DC) aus Batterien oder Solarpaneelen in Wechselstrom (AC) für den Haushaltsgebrauch.

## Echtzeit-Kontrolle

Schalten Sie das Gerät manuell sofort auf Laden, Entladen oder Standby.

## Notfallreserve
 
Energie, die für kritische Lasten während eines Stromausfalls reserviert ist.

## Wechselstromausgang

Der Wechselrichter wandelt den Gleichstrom der Batterie in Wechselstrom für den Netz- oder Backup-Anschluss um. Die Wechselstromausgangsleistung ist die Rate der Energieabgabe in Watt (W).

## AC-Kopplung

Wechselstromverbindung zwischen einem PV-Wechselrichter und einem Speichersystem: Der Wechselrichter wandelt Gleichstrom von den Solarmodulen in Wechselstrom um, bevor er die Haupteinheit versorgt. [AC-Kopplung in Quick Start](./quick-start.md#ac-coupling-connection).

## Betrieb mit Netzanschluss

Die Speichereinheit bzw. der PV-Wechselrichter arbeitet über Haushaltsverdrahtung im öffentlichen Netz, wobei das Netz einen Fehlbetrag decken kann, der Export in das Netz hängt von Geräteeinstellungen und Einspeisegrenzen ab.

## Außernetzbetrieb

Das Hauptgerät arbeitet netzunabhängig: Bei Stromausfall können kompatible Modelle Geräte wie Router oder Lampen direkt über den Backup-Anschluss mit Strom versorgen.

## Maximale AC-Ausgangsleistung

Höchstzulässige Entladeleistung.

## Maximale AC-Eingangsleistung

Maximal zulässige Ladeleistung: Sie beeinflusst, wie schnell sich die Batterie aus Solarenergie oder dem Netz auflädt.

## Zeitplan für die zolltarifliche Aufladung und Entladung

Geben Sie an, wann Sie aufladen, entladen oder im Leerlauf bleiben sollen.

## Eigenverbrauchspriorität

Solarenergie versorgt die Haushaltslasten zuerst. Überschüssige Energie lädt die Batterie auf, um Netzimporte und -exporte zu minimieren.

## Digest-Authentifizierung

Eine Authentifizierungsmethode, die lokale API-Aufrufe schützt, indem die Übertragung des Passworts im Klartext vermieden wird.

## OpenData

Eine lokale HTTP-Schnittstelle für Benutzer und Systeme von Drittanbietern, um Gerätedaten zu lesen und Befehle zu senden.

## SoC

Ladezustand: Die verbleibende Batterieladung wird in Prozent von 0% bis 100% ausgedrückt.
