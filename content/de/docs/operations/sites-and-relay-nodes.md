---
title: Standorte und Relay-Knoten
description: Ein Relay-Knoten in jedem Büro hält die Sitzungen seiner Computer im eigenen Netz, der zentrale Server behält Konten, Geräte und Audit.
order: 2.5
seoTitle: Standorte und Relay-Knoten für Büros und Filialen
---

Ein Standort ist ein Büro, eine Filiale, ein Lager oder jeder andere Ort mit eigenem Netz. Ein Relay-Knoten ist ein kleiner NeoDesk-Server an diesem Standort. Können sich zwei Computer am Standort nicht direkt verbinden, läuft ihre Sitzung über den Relay-Knoten des Standorts statt über das Relay deines zentralen Servers, und der Verkehr der Sitzung bleibt im Netz des Standorts.

Der zentrale Server behält die Kontrolle. Er hält die Konten, Geräte, Richtlinien und das Audit-Log, und er entscheidet für jede Sitzung, welches Relay sie trägt. Ein Relay-Knoten hat keine Datenbank und keine Web-Konsole: Er hält eine Verbindung zum zentralen Server und leitet die Sitzungen weiter, die der zentrale Server ihm schickt.

## Was ein Relay-Knoten tut {#what-a-relay-node-does}

Braucht eine Sitzung ein Relay, sieht der zentrale Server nach, an welchem Standort die beiden Computer sind:

- Beide Computer sind am selben Standort, und der Standort hat einen Relay-Knoten online: Die Sitzung läuft über diesen Knoten. Hat ein Standort mehrere Knoten, nimmt der Server den Knoten mit den wenigsten aktiven Sitzungen.
- Die Computer sind an zwei Standorten derselben Organisation, und beide Standorte haben einen Knoten online: Die Sitzung läuft über beide Knoten, siehe [Standort zu Standort](#site-to-site).
- Alles andere: das zentrale Relay, wie auf einem Server ohne Standorte.

Die Computer versuchen wie bisher zuerst eine direkte Verbindung. Der Relay-Knoten ersetzt das zentrale Relay, nicht die direkte Verbindung.

Ein Standort gehört zu einer Organisation und bedient nur deren Geräte. Auf einem Server ohne Organisationen bedient ein Standort jedes Gerät.

Welches Relay eine Sitzung getragen hat, siehst du im Gerät auf dem Tab **Metriken**. Die Spalte **Relay** unter **Verbindungssitzungen** zeigt **Direkt**, **Zentrales Relay**, **LAN-Relay**, den Namen des Knotens oder bei einer Sitzung zwischen zwei Standorten die Namen beider Knoten.

## Voraussetzungen {#requirements}

Ein Relay-Knoten läuft auf:

- Einer Linux-VM oder einem Linux-Server mit systemd und einem 64-Bit-x86-, arm64- oder armv7-Prozessor.
- Einem Raspberry Pi 4 mit 1 GB Arbeitsspeicher, mit dem Linux-Installer oder mit Docker auf einem 64-Bit-System.
- Einem NAS oder einem anderen Rechner mit Docker und Compose 2.24 oder neuer. Das Image gibt es für amd64 und arm64.
- 64-Bit-Windows, als Windows-Dienst.

Der Knoten braucht:

- Eine ausgehende TCP-Verbindung zum zentralen Server auf Port 21123. Einen eingehenden Port vom zentralen Server braucht er nicht.
- Eine Adresse, unter der die Computer des Standorts ihn auf den Ports 21117 und 21119 erreichen.
- Für Computer, die ihn von außerhalb des Standortnetzes erreichen, eine öffentliche Adresse mit einer Portweiterleitung zum Knoten.

Auf dem zentralen Server musst du nichts zusätzlich installieren. Relay-Knoten sind in jeder Installation eingeschaltet, und die Installer öffnen Port 21123. `NODE_CONTROL_PORT=0` in den Einstellungen des Servers schaltet sie aus; die Seite Standorte sagt dann „Relay-Knoten sind auf diesem Server ausgeschaltet (NODE_CONTROL_PORT=0)“.

<!-- Speicherbedarf: der Lead trägt hier die Messwerte vom Raspberry Pi 4 (1 GB) ein, im Leerlauf und mit zehn weitergeleiteten Sitzungen.

### Speicherbedarf {#memory-use}

TODO

-->

## Ports {#ports}

| Port | Protokoll | Auf | Wer sich verbindet |
|---|---|---|---|
| 21117 | TCP | Relay-Knoten | Die Computer des Standorts: das Relay |
| 21119 | TCP | Relay-Knoten | Die Computer des Standorts, die WebSocket nutzen: das Relay über WebSocket |
| 21125 | TCP (TLS) | Relay-Knoten | Relay-Knoten deiner anderen Standorte, für Sitzungen zwischen zwei Standorten |
| 21123 | TCP (TLS) | Zentraler Server | Relay-Knoten: ihre Steuerverbindung |

Öffne 21117 und 21119 auf dem Knoten zu den Computern des Standorts hin. Hat der Knoten eine öffentliche Adresse, leite beide von dort weiter. Laufen Sitzungen zwischen Standorten, öffne 21125 zu den Relay-Knoten deiner anderen Standorte hin, über dein VPN oder weitergeleitet von der öffentlichen Adresse. Auf dem zentralen Server muss 21123 von jedem Knoten aus erreichbar sein.

Für einen [Standort ohne Internetzugang](#sites-without-internet-access) lauscht der Knoten außerdem auf 21114 bis 21116 über TCP und auf 21116 über UDP.

Der Knoten liest diese Einstellungen, aus seiner env-Datei, der `.env` der Compose-Datei oder dem Windows-Dienst:

| Einstellung | Standard | Was sie tut |
|---|---|---|
| `NODE_JOIN` | | Der Beitrittsschlüssel aus der Konsole. Der Knoten liest ihn nur beim ersten Start und behält danach seinen Schlüssel und seine Anmeldung. |
| `NODE_LAN_ADDR` | die eigene Adresse des Knotens, Port 21117 | `host:port`, unter dem Computer im Netz des Standorts das Relay erreichen. |
| `NODE_PUBLIC_ADDR` | keine | `host:port`, unter dem Computer außerhalb des Standortnetzes das Relay erreichen, über eine Portweiterleitung. Leer: Nur Computer, die die LAN-Adresse bekommen, nutzen den Knoten. |
| `NODE_WS_LAN_ADDR`, `NODE_WS_PUBLIC_ADDR` | der Port der Adresse oben plus 2 | Wo Computer das Relay über WebSocket erreichen. |
| `NODE_LEG_PORT` | `21125` | Der Port, mit dem sich Relay-Knoten anderer Standorte verbinden. `0` schaltet ihn aus. |
| `NODE_LEG_LAN_ADDR`, `NODE_LEG_PUBLIC_ADDR` | der Host von `NODE_LAN_ADDR` oder `NODE_PUBLIC_ADDR` mit Port 21125 | Wo andere Knoten diesen über ein VPN und aus dem Internet erreichen. `none` für keine. |
| `NODE_DATA_DIR` | der Datenordner des Servers | Wo der Knoten `node.key`, seine Identität, und `node.json`, seine Anmeldung, ablegt. |

Der zentrale Server liest eine:

| Einstellung | Standard | Was sie tut |
|---|---|---|
| `NODE_CONTROL_PORT` | `21123` | Der Port, mit dem sich Relay-Knoten verbinden. `0` schaltet Relay-Knoten aus. |

## Wie der Standort eines Geräts bestimmt wird {#how-a-devices-site-is-found}

Der zentrale Server geht diese Punkte der Reihe nach durch und nimmt den ersten, der einen Standort ergibt:

1. Die Zuordnung des Geräts selbst.
2. Die Zuordnung des Ordners, in dem das Gerät liegt.
3. Die Adresse, von der sich das Gerät anmeldet. Eine private Adresse passt zu den privaten Netzen des Standorts, eine öffentliche zu seinen öffentlichen Netzen. Das genaueste Netz gewinnt, bei Gleichstand der älteste Standort.
4. Keiner: Das Gerät ist an keinem Standort.

Es zählen nur Standorte der Organisation des Geräts. Private Adressen sind die in 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 100.64.0.0/10 und fc00::/7.

Gemeint ist die Adresse, die der zentrale Server sieht. Computer, die den zentralen Server über den NAT-Router des Standorts erreichen, melden sich alle von der öffentlichen Adresse des Standorts an. Gib dem Standort diese Adresse deshalb als öffentliches Netz. Computer, die den zentralen Server über ein VPN oder im selben Netz erreichen, melden sich von ihrer privaten Adresse an.

Dieselbe Regel entscheidet, welche Adresse des Knotens ein Computer bekommt: Ein Computer, der sich von einer privaten Adresse angemeldet hat, bekommt die LAN-Adresse des Knotens, einer von einer öffentlichen Adresse die öffentliche Adresse des Knotens. Für einen Standort, dessen Computer den zentralen Server über NAT erreichen, braucht der Knoten also eine öffentliche Adresse mit Portweiterleitung, und der Router muss Verbindungen von innen an seine eigene öffentliche Adresse wieder nach innen leiten (NAT-Loopback, auch Hairpin-NAT genannt). Der Verkehr der Sitzung kehrt dann am Router um und bleibt am Standort.

Um ein Gerät zuzuordnen, öffne es und klicke auf dem Tab **Übersicht** neben **Standort** auf **Ändern…**. Wähle den Standort, oder **Nicht zugeordnet**, um die Zuordnung zu entfernen. Ein zugeordnetes Gerät bleibt an seinem Standort, egal von welcher Adresse es kommt. Die Zeile **Standort** sagt auch, woher der Standort kommt: zugeordnet, über seinen Ordner oder über seine Adresse.

Um einen Ordner zuzuordnen, wähle im Menü des Ordners **Bearbeiten** und unter **Standort** den Standort. Die Geräte des Ordners sind dann an diesem Standort, außer ein Gerät hat eine eigene Zuordnung.

Die Geräteliste hat auch eine Spalte **Standort**. Sie ist ausgeblendet, bis du sie unter **Spalten** einschaltest.

## Einen Standort hinzufügen {#add-a-site}

Standorte findest du in der Seitenleiste unter **Geräte**, **Standorte**. Konten, die Einstellungen ändern dürfen, können Standorte anlegen und ändern; Konten, die Geräte sehen dürfen, können sie lesen. Die Admins einer Organisation sehen nur die Standorte ihrer Organisation.

1. Klicke auf **Standort hinzufügen**. Gib ihm einen **Namen**, zum Beispiel das Büro oder die Stadt, und wähle seine **Organisation**.
2. Lass **VPN-Gruppe** leer, außer der Standort erreicht deine anderen Standorte über ein VPN; siehe [Standort zu Standort](#site-to-site).
3. Klicke unter **Netze** für jedes Netz des Standorts auf **Netz hinzufügen**. Schreib es als Adresse/Präfix, etwa `10.1.0.0/16`, und wähle **Privat (LAN)** oder **Öffentlich**. Klicke auf **Netze speichern**.

Ohne Netze sind nur zugeordnete Geräte und Geräte in zugeordneten Ordnern am Standort.

## Einen Relay-Knoten hinzufügen {#add-a-relay-node}

Klicke beim Standort auf **Relay-Knoten hinzufügen**. Der Dialog zeigt den Installationsbefehl für **Linux**, **Docker** und **Windows** und den **Beitrittsschlüssel** darin, jeweils mit **Kopieren**. Der Schlüssel fügt einen Knoten hinzu und gilt 24 Stunden. Er wird nur jetzt angezeigt; schließt du den Dialog, brauchst du einen neuen.

Führe den Befehl auf dem Rechner am Standort aus, wie unten beschrieben. Der Dialog zeigt „Warte auf die Verbindung des Knotens…“ und dann, dass der Knoten dem Standort beigetreten ist. Der Knoten steht unter **Relay-Knoten** mit seinem Status, seiner LAN- und öffentlichen Adresse, seinen aktiven Sitzungen und seinem Verkehr. **Umbenennen…** ändert seinen Namen.

### Unter Linux und auf einem Raspberry Pi {#on-linux-and-a-raspberry-pi}

Kopiere den Befehl aus dem Tab **Linux**, oder setze den Beitrittsschlüssel für `<enrollment-string>` ein:

```bash
curl -fsSL https://neode.sk/install.sh | sudo bash -s -- --node --join <enrollment-string>
```

Der Installer richtet den Dienst `neodesk-relay-node` ein, der das Server-Binary im Knotenmodus unter einem eigenen Systemkonto ausführt. Das Binary liegt in `/opt/neodesk-relay-node`, die Einstellungen in `/etc/neodesk-relay-node/node.env` und der Schlüssel in `/var/lib/neodesk-relay-node`. Ein NeoDesk-Server auf demselben Rechner bleibt, wie er ist. Sobald der Knoten beigetreten ist, entfernt der Installer den Beitrittsschlüssel aus der env-Datei.

Ohne weitere Optionen nimmt der Knoten die LAN-Adresse des Rechners mit Port 21117 und keine öffentliche Adresse. Gib sie mit `--lan-addr` und `--public-addr` an, als `host:port` oder als Host allein, der Port 21117 bekommt. Setze den Beitrittsschlüssel für `<enrollment-string>` und die öffentliche Adresse des Knotens für `<public-address>` ein:

```bash
curl -fsSL https://neode.sk/install.sh | sudo bash -s -- --node --join <enrollment-string> --public-addr <public-address>
```

Die Firewall ändert der Installer nicht. Am Ende nennt er die Ports, die du öffnen musst.

Führe den Befehl ohne `--join` erneut aus, um den Knoten zu aktualisieren. So entfernst du ihn:

```bash
curl -fsSL https://neode.sk/install.sh | sudo bash -s -- --node --uninstall
```

Der Schlüssel bleibt in `/var/lib/neodesk-relay-node`; mit `--purge` wird er auch gelöscht. Entferne den Knoten auch in der Konsole.

Das Release, das der Installer herunterlädt, muss den Knotenmodus haben. Ein älteres bricht mit „This neodesk-server has no relay node mode yet“ ab.

### Mit Docker {#with-docker}

Die Compose-Datei startet das Image `ghcr.io/neodeskapp/neodesk-server` im Knotenmodus. Lade sie in einen leeren Ordner:

```bash
curl -fsSLO https://neode.sk/install/docker-compose.relay-node.yml
```

Schreib die Einstellungen in eine `.env` daneben, mit dem Beitrittsschlüssel für `<enrollment-string>` und der LAN-Adresse des Knotens für `<lan-address>`, etwa die Adresse des Rechners mit Port 21117. Hat der Knoten eine öffentliche Adresse, ergänze `NODE_PUBLIC_ADDR`.

```ini
NODE_JOIN=<enrollment-string>
NODE_LAN_ADDR=<lan-address>
```

Starte ihn:

```bash
docker compose -f docker-compose.relay-node.yml up -d
```

Setze `NODE_LAN_ADDR` unter Docker. Ohne die Einstellung meldet der Knoten die Adresse, die er in Dockers Netz hat, und die erreichen die Computer nicht. Unter Linux geht auch `network_mode: host` statt der veröffentlichten Ports.

Der Knoten hält seinen Schlüssel im Volume `neodesk-relay-node-data`. `docker compose -f docker-compose.relay-node.yml logs -f relay-node` zeigt sein Log. So aktualisierst du ihn:

```bash
docker compose -f docker-compose.relay-node.yml pull
docker compose -f docker-compose.relay-node.yml up -d
```

`docker compose -f docker-compose.relay-node.yml down -v` entfernt den Knoten mit seinem Schlüssel. Auf einem NAS legst du in der Docker-App des NAS ein Projekt aus der Compose-Datei an und gibst ihm dieselben Einstellungen.

### Unter Windows {#on-windows}

Kopiere die Befehle in PowerShell als Administrator aus dem Tab **Windows**, oder setze den Beitrittsschlüssel für `<enrollment-string>` ein:

```powershell
Invoke-WebRequest https://neode.sk/neodesk.ps1 -OutFile $env:TEMP\neodesk.ps1 -UseBasicParsing
& $env:TEMP\neodesk.ps1 -Node -Join <enrollment-string>
```

Das Skript richtet den Windows-Dienst `NeoDeskRelayNode` („NeoDesk Relay Node“) in `C:\NeoDeskRelayNode` ein, unter einem eigenen Dienstkonto. Nur Administratoren, SYSTEM und der Dienst lesen den Ordner, in dem der Schlüssel liegt. Es öffnet 21117, 21119 und 21125 in der Windows-Firewall, in Regeln mit dem Namen „NeoDesk relay node - “. Das Log ist `C:\NeoDeskRelayNode\logs\server.log`. Ein NeoDesk-Server auf demselben Rechner bleibt, wie er ist.

`-LanAddr` und `-PublicAddr` setzen die Adressen, wie unter Linux. Führe das Skript mit `-Node` und ohne `-Join` erneut aus, um den Knoten zu aktualisieren; `-Node -Uninstall` entfernt ihn, und `-Purge` löscht auch den Schlüssel.

## Standort zu Standort {#site-to-site}

Sind die beiden Computer einer Sitzung an zwei Standorten derselben Organisation, und haben beide Standorte einen Relay-Knoten online, läuft die Sitzung über beide Knoten. Jeder Computer verbindet sich mit dem Knoten seines Standorts, und ein Knoten öffnet eine Verbindung zu Port 21125 des anderen. Diese Verbindung nutzt TLS 1.3 mit den eigenen Schlüsseln beider Knoten. Ein Knoten nimmt sie nur für eine Sitzung an, die der zentrale Server genau diesen beiden Knoten geschickt hat, und nur von dem Knoten, den der zentrale Server genannt hat.

Welche Adresse ein Knoten wählt, hängt von der **VPN-Gruppe** ab:

- Zwei Standorte mit derselben VPN-Gruppe erreichen die Netze des anderen über ein VPN. Ein Knoten wählt die LAN-Adresse des anderen Knotens.
- Sonst wählt ein Knoten die öffentliche Adresse des anderen, und dieser Knoten braucht eine öffentliche Adresse mit weitergeleitetem Port 21125.

Der zentrale Server versucht zuerst die Richtung vom Knoten des anfragenden Computers zum anderen, dann umgekehrt. Es reicht also, wenn ein Knoten erreichbar ist, und ein Standort hinter NAT ohne Portweiterleitung kann trotzdem nach außen wählen. Klappt keine Richtung, läuft die Sitzung über einen Knoten, den beide Computer erreichen, und gibt es keinen, über das zentrale Relay.

Die Knoten prüfen einander, wenn sie sich verbinden, und alle fünf Minuten. Sobald zwei Standorte Knoten haben, listet der Abschnitt **Standort zu Standort** auf der Seite Standorte diese Prüfungen: von welchem Standort und Knoten zu welchem, **Über** ein **Privates Netz** oder das **Internet**, das **Ergebnis**, also die Zeit der Prüfung oder **Nicht erreicht**, und wann **Geprüft** wurde.

## Standorte ohne Internetzugang {#sites-without-internet-access}

Auch ein Standort, dessen Netz keinen Weg ins Internet hat, kann ein Standort sein. Sein Relay-Knoten ist dort der einzige Rechner, der den zentralen Server erreicht. Der Knoten reicht dann auch den ID-Server (21115 und 21116, TCP und UDP) und die API (21114) über seine eigene Verbindung an den zentralen Server weiter, und die Computer des Standorts nutzen die Adresse des Knotens als ID-Server.

Der Knoten teilt dem zentralen Server die eigene Adresse jedes Computers mit, und der zentrale Server nimmt sie nur von einem angemeldeten Knoten an. So sehen die Standortsuche, die Rate-Limits und das Audit-Log die Adresse des Computers, nicht die des Knotens. Die Computer prüfen weiter den Schlüssel des zentralen Servers.

## Wenn ein Knoten ausfällt {#when-a-node-is-down}

Eine Sitzung scheitert nie nur daran, dass ein Relay-Knoten ausgefallen ist. Ist der Knoten, den eine Sitzung nutzen soll, offline, nutzt sie das zentrale Relay. Bestätigt der Knoten eine Sitzung nicht innerhalb von 1,5 Sekunden, schickt der zentrale Server die Sitzung an sein eigenes Relay und schreibt den Grund ins Log. Bei einer Sitzung zwischen zwei Standorten geht die Sitzung bei einem ausgefallenen Knoten auf einen Knoten über, dann auf das zentrale Relay.

Die Zusammenfassung des Standorts auf der Seite Standorte zeigt es: „Sein Relay-Knoten ist offline. Die Sitzungen seiner Geräte laufen über das Relay dieses Servers, bis er wieder da ist.“

## Sicherheit {#security}

- Die Ende-zu-Ende-Verschlüsselung der Computer ändert sich nicht. Ein Relay-Knoten reicht nur verschlüsselten Sitzungsverkehr weiter und bekommt die Sitzungsschlüssel nie. Er bekommt keine Kontodaten und keine Konsolensitzungen, nur das Paar Computer, das jede Sitzung verbindet.
- Der Beitrittsschlüssel enthält die Adresse des zentralen Servers, den Fingerabdruck seines Zertifikats und ein Token. Das Token gilt einmal und 24 Stunden, und der zentrale Server speichert nur seinen Hash.
- Die Steuerverbindung nutzt TLS in beide Richtungen. Der Knoten prüft das Zertifikat des zentralen Servers gegen den Fingerabdruck aus dem Beitrittsschlüssel, und der zentrale Server erkennt den Knoten an dem Schlüssel, den der Knoten bei seinem ersten Start erzeugt hat.
- Der Knoten hält seinen Schlüssel in `node.key` und seine Anmeldung in `node.json`, lesbar nur für das Konto des Knotens. Beides erscheint in keinem Log.
- Ein gestohlener Knotenschlüssel bekommt nur die Sitzungen, die der zentrale Server diesem Knoten schickt, also die seines Standorts. Widerrufe den Knoten in der Konsole: **Widerrufen** in seiner Zeile. Er bekommt keine neuen Sitzungen und wird getrennt. Sitzungen, die er gerade weiterleitet, laufen, bis sie enden, und der Knoten kann nicht wieder beitreten. Einen Standort zu löschen, tut dasselbe für alle seine Knoten.
- Das Audit-Log hält fest, wer Beitrittsschlüssel erzeugt, welche Knoten beitreten, das Umbenennen und Widerrufen von Knoten, Änderungen an Standorten und ihren Netzen und abgelehnte Verbindungen zwischen Knoten.
- Der zentrale Server hält sein Steuerzertifikat in `node_control.crt` und `node_control.key` in seinem Datenordner. Sichere die beiden zusammen mit dem Schlüsselpaar des Servers. Die Seite Backup der Konsole nimmt sie nicht mit, und ohne sie muss jeder Knoten neu beitreten.

## Fehlersuche {#troubleshooting}

Schau zuerst ins Log des Knotens. Unter Linux:

```bash
journalctl -u neodesk-relay-node -f
```

Mit Docker, im Ordner des Knotens:

```bash
docker compose -f docker-compose.relay-node.yml logs -f relay-node
```

Unter Windows ist es die Datei `C:\NeoDeskRelayNode\logs\server.log`. Ein Knoten, der immer wieder scheitert, versucht es mit wachsender Pause von bis zu einer Minute erneut.

### Der Knoten steht auf offline {#the-node-shows-as-offline}

- Prüfe, ob der Knoten Port 21123 auf dem zentralen Server erreicht. Setze auf dem Knoten die Adresse des zentralen Servers für `<server-address>` ein:

  ```bash
  nc -vz <server-address> 21123
  ```

  Eine Cloud-Firewall oder ein Reverse Proxy vor dem zentralen Server muss 21123 als reines TCP durchlassen. Die Verbindung hat ihr eigenes TLS und bricht, wenn ein Proxy TLS beendet.
- „central certificate does not match the pin“: Der zentrale Server hat ein neues Steuerzertifikat, meist weil er ohne seinen Datenordner neu installiert wurde. Spiel `node_control.crt` und `node_control.key` aus einem Backup zurück und starte den Server neu, oder lass jeden Knoten neu beitreten: Entferne ihn mit `--purge` (`-Purge`, mit Docker `down -v`) und installiere ihn mit einem neuen Beitrittsschlüssel.
- „central refused the node: bad_token“: Der Beitrittsschlüssel wurde schon benutzt oder ist älter als 24 Stunden. Erzeuge mit **Relay-Knoten hinzufügen** einen neuen.
- „central refused the node: revoked“: Der Knoten wurde widerrufen, oder sein Standort wurde gelöscht. Füge ihn mit einem neuen Beitrittsschlüssel neu hinzu.

### Sitzungen laufen weiter über das zentrale Relay {#sessions-still-go-through-the-central-relay}

- Das Gerät ist nicht am Standort. Die Zeile **Standort** auf dem Tab **Übersicht** des Geräts zeigt seinen Standort oder „Kein Standort“. Trag die Adresse, die der zentrale Server sieht, als Netz des Standorts ein, oder ordne das Gerät oder seinen Ordner zu.
- Der Knoten hat keine Adresse für den Computer. Ein Computer, der sich von einer öffentlichen Adresse angemeldet hat, braucht die öffentliche Adresse des Knotens, einer von einer privaten Adresse seine LAN-Adresse. Die Spalte **Adressen** auf der Seite Standorte zeigt, was der Knoten gemeldet hat. Siehe [Wie der Standort eines Geräts bestimmt wird](#how-a-devices-site-is-found).
- Die Netzwerkrichtlinie der Organisation **Erlaubte Relay-Server** nennt die Adresse des Knotens nicht. Der zentrale Server überspringt den Knoten dann, und sein Log sagt „excluded by allowed_relay_servers“.
- Die Computer haben sich direkt verbunden. Die Spalte **Relay** sagt dann **Direkt**.

### Normale RustDesk-Clients {#stock-rustdesk-clients}

Neuere normale RustDesk-Clients prüfen die Relay-Adresse in einer Relay-Anfrage gegen das Relay, das ihnen genannt wurde, und verwerfen eine Anfrage, die nicht passt; siehe [Die Relay-Adresse, die ein Gerät bekommt](/docs/development/rustdesk-compatibility#the-relay-address-a-device-is-sent). Eine Sitzung über einen Relay-Knoten schickt dem Computer, mit dem sich jemand verbindet, die Adresse des Knotens. Läuft auf diesem Computer ein solcher normaler RustDesk-Client, kann er die Anfrage verwerfen, und die Verbindung läuft in eine Zeitüberschreitung. Der NeoDesk-Client verbindet sich mit der Adresse, die er bekommt. Nutze ihn auf Computern an Standorten mit Relay-Knoten.

## Ohne Relay-Knoten: der zentrale Server in deinem VPN {#without-a-relay-node-the-central-server-on-your-vpn}

Sind deine Standorte schon über ein VPN verbunden, kannst du Sitzungen auch ohne Relay-Knoten aus dem Internet heraushalten. Stell den zentralen Server ins VPN und gib den Computern seine private Adresse als ID-Server und Relay: Trag die Adresse unter **Einstellungen**, **Allgemein** bei **Öffentlicher ID-Server** ein und richte die Clients damit ein. Signalisierung und weitergeleitete Sitzungen laufen dann über dein VPN, und an den Standorten musst du nichts installieren.

Der Unterschied ist, wohin der Verkehr geht. Jede weitergeleitete Sitzung läuft über den zentralen Server, auch zwischen zwei Computern im selben Büro, und die VPN-Strecken zum zentralen Server tragen all das. Mit einem Relay-Knoten bleibt eine Sitzung zwischen zwei Computern an einem Standort im Netz dieses Standorts.
