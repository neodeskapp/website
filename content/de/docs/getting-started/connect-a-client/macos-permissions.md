---
title: macOS-Berechtigungen
description: Die drei macOS-Berechtigungen, nach denen NeoDesk fragt, wofür sie da sind und was du tust, wenn die Karte auf der Startseite bleibt.
order: 4
---

macOS lässt eine App den Bildschirm erst sehen und Maus und Tastatur erst
benutzen, wenn du es in den **Systemeinstellungen** erlaubst. Bis dahin
zeigt die Startseite von NeoDesk eine Karte für die erste fehlende
Berechtigung, mit **Systemeinstellungen öffnen**. Erlaube sie, komm zurück,
und die Karte für die nächste erscheint, bis keine mehr fehlt.

| Berechtigung | In den Systemeinstellungen, Datenschutz & Sicherheit | Wofür sie da ist |
|--------------|------------------------------------------------------|------------------|
| Bildschirmaufnahme | **Bildschirm- & System-Audioaufnahme** (vor macOS 15 **Bildschirmaufnahme**) | Wer sich mit diesem Mac verbindet, sieht seinen Bildschirm. Ohne sie gibt es kein Bild. |
| Bedienungshilfen | **Bedienungshilfen** | Wer sich mit diesem Mac verbindet, kann Maus und Tastatur benutzen. |
| Eingabeüberwachung | **Eingabeüberwachung** | Du verbindest dich von diesem Mac mit einem anderen Computer: Deine Tastatur geht an den anderen Computer, auch Kurzbefehle wie Befehl-Tab. |

NeoDesk Companion nimmt nur Verbindungen an. Er fragt deshalb nach
Bildschirmaufnahme und Bedienungshilfen, nie nach Eingabeüberwachung. Auf
einem Mac, der sich nur mit anderen Computern verbindet (NeoDesk Desktop nur
für ausgehende Verbindungen), fragt NeoDesk nur nach Eingabeüberwachung.

## Eine Berechtigung erlauben {#allow}

1. Klicke auf der Karte auf **Systemeinstellungen öffnen**. macOS öffnet die
   Liste unter **Datenschutz & Sicherheit**, zu der die Berechtigung gehört,
   und fragt vorher vielleicht, ob du sie erlauben willst.
2. Schalte den Schalter neben **NeoDesk Desktop** (oder **NeoDesk
   Companion**) ein. macOS fragt nach deinem Passwort oder Touch ID.
3. Bei der Bildschirmaufnahme will macOS die App neu starten: Klicke auf
   **Beenden & erneut öffnen**.

Zurück in NeoDesk zeigt die Karte die nächste Berechtigung oder verschwindet.

## Die Karte bleibt, obwohl der Schalter an ist {#card-stays}

Builds vor NeoDesk Desktop 1.6.0-rc.3 und NeoDesk Companion 0.0.16 sind nicht
notarisiert. Nach einem Update von einem solchen Build, auch dem Update auf
den ersten notarisierten, hält macOS die neue App für eine andere: Der
Schalter in den Systemeinstellungen steht noch auf an, gehört aber zur alten
App. Updates zwischen notarisierten Builds behalten die Berechtigungen. Wähle **NeoDesk Desktop** in der Liste aus,
entferne es mit der Minus-Taste, klicke dann auf der Karte noch einmal auf
**Systemeinstellungen öffnen** und schalte den neuen Eintrag ein.

## Der Hintergrunddienst {#service}

Sind die Berechtigungen erlaubt, bittet die Startseite darum, den
Hintergrunddienst zu installieren: **Installiere den Hintergrunddienst,
damit sich andere auch verbinden können, wenn niemand angemeldet ist.**
Klicke auf **Installieren** und gib das Passwort eines Administrators ein.
Der Dienst startet NeoDesk auch im Anmeldefenster, sodass der Mac nach einem
Neustart erreichbar ist, bevor sich jemand anmeldet.
