---
title: So funktioniert CDAP
description: Wofür CDAP steht, wozu es da ist und wie Gerät, Gateway und Konsole zusammenarbeiten, von der ersten Verbindung bis zur Terminal-Sitzung.
order: 13
---

CDAP steht für **Connected Device Access Protocol**. Es ist das Protokoll von NeoDesk für Geräte, auf denen NeoDesk Desktop nicht laufen kann: Sensoren, Steuerungen, Kameras, Netzwerkgeräte, SCADA-Systeme und Agenten. So ein Gerät verbindet sich mit dem Server, und CDAP gibt der Konsole Zugriff darauf: auf seine Werte, seine Bedienelemente und bei manchen Geräten auf ein Terminal, den Bildschirm, einen Videostream oder die Dateien.

Diese Seite erklärt die Teile und wie sie zusammenarbeiten. Die Nachrichten selbst stehen unter [CDAP-Protokoll](/docs/development/cdap-protocol), die fertigen Clients unter [CDAP-SDKs und Bridges](/docs/development/cdap-sdks), und wie du das Gateway betreibst und die Geräte in der Konsole nutzt, unter [CDAP-Geräte](/docs/console/cdap).

## Wozu es da ist {#what-it-is-for}

Ein Computer mit NeoDesk Desktop verbindet sich über das RustDesk-Protokoll, und du steuerst ihn wie einen Desktop. Ein Temperatursensor hat keinen Desktop, und eine SPS spricht nur Modbus. CDAP deckt diese Geräte ab, ohne dass die Konsole vorher etwas über sie wissen muss: Das Gerät beschreibt sich selbst, und die Konsole baut seine Seite aus dieser Beschreibung. Für eine neue Art von Gerät schreibst du ein kleines Programm für das Gerät und änderst nichts am Server.

## Die Teile {#the-parts}

```text
Sensor ---- Modbus --> Modbus-Bridge ---+
Switch ---- SNMP ----> SNMP-Bridge -----+
Agent auf einem Server -----------------+
Kamera mit dem SDK ---------------------+
                                        |
                 WebSocket, Port 21122  |
                                        v
                                   CDAP-Gateway
                                        |
                                        v
                                Konsole, API, CLI
```

- **Gerät**: ein Programm, das selbst CDAP spricht, meist mit dem SDK für Python oder Node.js geschrieben. Es läuft auf dem Gerät oder daneben.
- **Bridge**: ein Programm, das mit dem Server CDAP spricht und mit der Hardware ein anderes Protokoll, etwa Modbus, SNMP oder HTTP. Für den Server ist eine Bridge ein Gerät wie jedes andere. Das Repository hat drei Referenz-Bridges.
- **Gateway**: der Teil des NeoDesk-Servers, mit dem sich Geräte verbinden. Es lauscht auf Port 21122 unter dem Pfad `/cdap`, getrennt von der Konsole.
- **Konsole, API und CLI**: zeigen die Geräte und schicken ihnen Befehle. Die Konsole hat die Seite **IoT-Geräte** und eine Seite pro Gerät, die API die Routen unter `/api/cdap` und die CLI `neodesk cdap`.

## Eine Verbindung von Anfang bis Ende {#a-connection-from-start-to-end}

1. Das Gerät öffnet einen WebSocket zu `ws://<server>:21122/cdap`, oder `wss://`, wenn das Gateway TLS eingeschaltet hat.
2. Es meldet sich mit einem API-Schlüssel, einem Konto der Konsole oder einem Gerätetoken an. Mit einem API-Schlüssel oder Konto tritt das Gerät dem Server unter der ID bei, die es angibt; die Rolle braucht deshalb **Beitrittsanfragen genehmigen**.
3. Es registriert sich, indem es sein **Manifest** schickt: Name und Typ, was es kann (seine Fähigkeiten), seine Werte und Bedienelemente (Widgets) und seine Alarme.
4. Der Server nimmt es in die Geräteliste auf und zeigt es auf der Seite **IoT-Geräte**.
5. Solange es verbunden ist, schickt das Gerät standardmäßig alle 15 Sekunden einen Heartbeat mit seinen aktuellen Werten und schickt einen Wert von sich aus, wenn er sich ändert. Der Server prüft die Alarme des Geräts bei jeder Wertänderung.
6. Wenn das Gerät die Verbindung schließt oder drei Intervalle lang und mindestens 60 Sekunden keinen Heartbeat schickt, markiert der Server es als offline und verwirft sein Manifest und die offenen Alarme. Kommt das Gerät zurück, meldet es sich wieder an und registriert sich neu.

## Das Manifest {#the-manifest}

Das Manifest sagt nicht, wie die Seite aussehen soll. Es zählt Widgets auf, und die Konsole zeichnet jeden Typ auf ihre Art:

| Widget | Ist |
|---|---|
| `gauge`, `text`, `led`, `chart`, `table` | Werte, die das Gerät meldet |
| `toggle`, `slider`, `select`, `button` | Bedienelemente, die jemand ändern oder drücken kann |
| `terminal`, `desktop`, `video_stream`, `file_browser`, `audio` | Sitzungen mit dem Gerät |

Eine Gewächshaus-Steuerung schickt zum Beispiel eine Anzeige für die Temperatur und einen Schalter für die Heizung. Jedes Widget kann außerdem angeben, welche Rolle es lesen, ändern oder ausführen darf; siehe [Berechtigungen der Widgets](/docs/development/cdap-protocol#widget-permissions). Alarme sind Bedingungen auf Widget-Werte wie `temp < 2`, die auf der Seite des Geräts erscheinen, solange sie zutreffen.

## Befehle {#commands}

Wenn jemand auf der Seite des Geräts den Heizungsschalter umlegt:

1. Der Server prüft, dass das Konto **Befehle an CDAP-Geräte senden** hat und seine Rolle das Widget bedienen darf.
2. Das Gateway schickt dem Gerät einen `command` mit der Widget-ID, der Aktion `set` und dem neuen Wert.
3. Das Gerät schaltet die Heizung und antwortet mit einer `command_response`, die sagt, ob es geklappt hat.
4. Das Gerät schickt den neuen Wert der Heizung. Die Konsole zeigt den Zustand eines Bedienelements aus den Werten des Geräts, nicht aus dem Befehl, die Seite ändert sich also erst, wenn das Gerät es bestätigt.

Jeder Befehl und seine Antwort landen im Audit-Log. Befehle können auch von der API und der CLI kommen.

## Sitzungen {#sessions}

Terminal-, Datei-, Desktop-, Video- und Audio-Sitzungen laufen über denselben WebSocket wie alles andere. Ein Gerät braucht dafür also keinen zweiten Port und keine zweite Verbindung.

1. Der Browser öffnet einen Socket zur Konsole, etwa `/api/cdap/devices/<id>/terminal`.
2. Die Konsole prüft die Berechtigung des Kontos für diese Art von Sitzung (**Terminal auf CDAP-Geräten** für Terminal und Bildschirm, **Dateien auf CDAP-Geräten** für Dateien) und ob das Konto das Gerät sehen darf.
3. Das Gateway schickt dem Gerät eine Startnachricht, etwa `terminal_start`, mit einer neuen Sitzungs-ID. Das tut es nur, wenn das Manifest die Fähigkeit für diese Sitzung hat.
4. Danach reicht das Gateway die Nachrichten der Sitzung in beide Richtungen weiter, jede mit ihrer Sitzungs-ID.

Läuft die Konsole auf mehreren Instanzen, hält eine davon den WebSocket des Geräts. Eine Anfrage, die bei einer anderen Instanz ankommt, wird an die weitergereicht, die das Gerät hält.

## Sicherheit {#security}

- **Verschlüsselung**: Das Gateway nimmt unverschlüsselte Verbindungen an, solange nicht `CDAP_TLS=Y` TLS mit dem Zertifikat des Servers einschaltet. `CDAP_TLS_REQUIRED=Y` lehnt unverschlüsselte Verbindungen ab. Siehe [Das Gateway](/docs/console/cdap#the-gateway).
- **Anmeldung**: Ein Gerät muss sich innerhalb von 30 Sekunden anmelden. Ein Gerätetoken gilt nur für das eine Gerät, an das es gebunden ist. Verbindungen und Anmeldungen pro Adresse begrenzt `CDAP_RATE_LIMIT`.
- **IDs**: Eine ID, die ein anderes Konto oder ein anderer API-Schlüssel registriert hat, wird abgelehnt, ebenso ein gesperrtes Gerät. Eine zweite Verbindung mit derselben ID ersetzt die erste.
- **Berechtigungen in der Konsole**: **CDAP-Geräte ansehen**, um die Geräte zu sehen, **Befehle an CDAP-Geräte senden** für Bedienelemente, **Terminal auf CDAP-Geräten** und **Dateien auf CDAP-Geräten** für Sitzungen. Siehe [Was jede Rolle darf](/docs/people/users-and-roles#what-each-role-can-do).
- **Zustimmung am Desktop**: Für einen OS-Agenten (Typ `os_agent` oder Tag `support-agent`) trägt der Start einer Desktop-Sitzung eine vom Server signierte Freigabe, die der Agent prüft, bevor er die Person am Gerät um Zustimmung bittet.
