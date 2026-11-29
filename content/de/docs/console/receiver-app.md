---
title: Die Empfänger-App
description: Bring die NeoDesk-App auf die Computer, die du betreust, damit Leute Hilfe holen, dir schreiben und Tickets eröffnen, und installiere sie still per MSI.
order: 6.5
---

Die Empfänger-App ist die NeoDesk-App auf dem Computer, den du betreust. Sie
ist für die Person gemacht, die daran sitzt, nicht für die Helfer: Sie hat
keine Einstellungen, keine ID und kein Passwort und kann sich nicht mit
anderen Computern verbinden. Ihr Fenster hat drei Bereiche:

- **Hilfe holen**: Die Person gibt den Code oder Link ein, den du ihr gegeben
  hast, und eine Support-Sitzung beginnt.
- **Nachrichten**: der Chat mit deinem Team.
- **Meine Tickets**: Die Person meldet mit **Etwas funktioniert nicht** ein
  Problem und liest deine Antworten.

Firmenname, Logo und Akzentfarbe kommen aus dem Branding deines Servers.
[Die NeoDesk-App benutzen](/docs/console/receiver-app/using-the-app)
beschreibt die App für die Person am Computer; diese Seite kannst du ihr
schicken.

Dieselbe App läuft auf zwei Arten:

- **Ohne Installation**, für die [Schnellhilfe](/docs/console/quick-support):
  eine Sitzung über einen Link, und auf dem Computer bleibt nichts zurück.
- **Installiert**, als Windows-Dienst mit einem Symbol im Infobereich. Sie
  tritt deinem Server von selbst bei, erscheint unter **Geräte** und hält
  Nachrichten und Meine Tickets auch zwischen Sitzungen offen.

Diese Seite beschreibt die installierte App. Es gibt sie nur für Windows;
für macOS und Linux gibt es sie noch nicht.

## Verteilen {#deploy-it}

Öffne **Geräte**, dann **Computer hinzufügen**, Tab **Empfänger-App**. Der Tab
braucht die Berechtigung **Beitritt verwalten**.

![Der Tab Receiver app mit eingetragenem Rollout-Token, den MSI-Eigenschaften rechts und dem Befehl für die stille Installation unten](shot:receiver-app)

### Der Token {#the-token}

Der Token lässt die Computer in jedem
[Beitrittsmodus](/docs/console/enrollment#enrollment-modes) auf deinen
Server, ohne Zwischenstopp unter **Beitrittsanfragen**. Den Befehl und den
Download zeigt der Tab, sobald ein Token eingetragen ist.

Klicke auf **Rollout-Token erstellen** für einen Token, mit dem viele Computer
beitreten:

![Der Dialog Create token mit gewähltem For many computers, einem Namen, Computers allowed und Expires after](shot:receiver-rollout-token)

| Feld | Was es macht |
|---|---|
| Name | Steht in der Liste der Tokens, damit du weißt, wofür der Token war. |
| Erlaubte Computer | Wie viele Computer insgesamt mit diesem Token beitreten können, 1 bis 100.000. Anfangs 100. |
| Läuft ab nach | 24 Stunden, 7 Tage, 30 Tage (Standard), 90 Tage oder 1 Jahr. Danach tritt kein Computer mehr damit bei; die beigetretenen arbeiten weiter. |
| Ordner | Der Ordner, in den jeder Computer kommt, der mit dem Token beitritt. |
| Richtlinien | Die Organisation, deren Richtlinien diese Computer bekommen. |

Klicke auf **Token erstellen**, und der Tab trägt den Token ein. Es wird nur
dieses eine Mal angezeigt. Jeder Computer bekommt beim Beitritt seinen eigenen
Zugang, der Rollout-Token ist also nie die Anmeldung eines Computers. Unter
**Gerätetokens** zeigt die Zeile des Tokens, wie viele Computer beigetreten
und wie viele Plätze übrig sind, zum Beispiel „12 beigetreten, 88 übrig“.
**Widerrufen** stoppt dort neue Beitritte und lässt die beigetretenen Computer
in Ruhe; dort kannst du auch die Grenze erhöhen.

Ein Token aus **Gerätetokens**, der **Für einen Computer** erstellt wurde,
geht auch, für genau diesen einen Computer.

**Ordner** auf dem Tab Empfänger-App gilt nur, wenn der Token keinen eigenen
Ordner hat.

### Der Download {#the-download}

**Installationsprogramm herunterladen** liefert ein Zip mit
`neodesk-support.msi` und `install.cmd`. Das MSI ist das NeoDesk Support
Agent Release, das dein Server auf dem Tab **Support-Agenten** importiert hat;
ohne eines sagt der Tab das und verlinkt dorthin. Unter **Prozessor** wählst
du x64 oder ARM64, wenn das Release beides hat.

Für einen einzelnen Computer führst du `install.cmd` als Administrator aus.
Es startet das MSI mit den Eigenschaften deines Servers und bricht ab, wenn
es keine Administratorrechte hat.

## Still installieren {#install-it-silently}

Das MSI nimmt die Werte deines Servers als Eigenschaften. **MSI-Eigenschaften**
auf dem Tab zeigt jede mit einer Kopieren-Schaltfläche, **Stille
Installation** den ganzen Befehl.

| Eigenschaft | Was hinein gehört | Nötig |
|---|---|---|
| `SERVER` | Der ID-Server, Hostname und optional der Port | Ja, für eine stille Installation |
| `KEY` | Der öffentliche Schlüssel des Servers | Ja, für eine stille Installation |
| `API` | Die API-Adresse. Ohne sie nimmt die App `https://` und den Host von `SERVER`. | Nein |
| `TOKEN` | Ein Rollout-Token oder ein Token für einen Computer | Auf Servern im Modus **Verwaltet** und **Gesperrt** |
| `GROUP` | Ein Ordner, als ID oder Name. Der eigene Ordner des Tokens hat Vorrang. | Nein |

Führe den Befehl dort aus, wo `neodesk-support.msi` liegt, zum Beispiel als
Installationsbefehl einer Win32-App in Intune, in einem Skript deines
RMM-Werkzeugs oder in einem Computer-Startskript per Gruppenrichtlinie:

```powershell
msiexec /i neodesk-support.msi /qn SERVER=<id-server> KEY=<server-key> API=<api-address> TOKEN=<rollout-token> GROUP=<folder-id>
```

Setz die Werte vom Tab ein: `SERVER` für `<id-server>`, `KEY` für
`<server-key>`, `API` für `<api-address>`, deinen Token für
`<rollout-token>` und die ID des Ordners für `<folder-id>`. Oder kopiere den
ganzen Befehl aus **Stille Installation**. Lass `GROUP` weg, wenn der Token
einen Ordner hat. Setze einen Wert nur dann
in doppelte Anführungszeichen, wenn er ein Leerzeichen oder ein
Anführungszeichen enthält, und verdopple ein Anführungszeichen darin.

Ist `API` die Adresse der Konsole und steht ein Reverse Proxy vor der
Konsole, setz auf dem Server `TRUSTED_PROXIES` auf die Adresse des Proxys,
zusätzlich zu `TRUST_PROXY`. Die Konsole gibt einige Aufrufe der App, etwa
den Beitritt, an die API des Servers weiter, und die nimmt die Adresse der
App nur von einem Proxy in `TRUSTED_PROXIES` aus dessen Headern. Ohne das
zählt jede Empfänger-App für die Limits des Servers als die Adresse des
Proxys. Siehe
[Dem Proxy vertrauen](/docs/operations/reverse-proxy-tls#trusting-the-proxy).

`TOKEN` ist eine verborgene Eigenschaft: Das MSI hält sie aus seinem Protokoll
heraus. Ein Wert, den eine signierte Konfiguration der App schon festlegt,
hat Vorrang vor einer Eigenschaft; das NeoDesk Support Agent Release hat
keine, für sein MSI sind die Eigenschaften also die einzigen
Servereinstellungen.

## Was auf dem Computer passiert {#what-happens-on-the-computer}

Das MSI installiert die App nach `C:\Program Files\NeoDesk Support Agent\`
und schreibt die Eigenschaften in `neodesk-install.txt` in diesem Ordner. Die
App liest die Datei nur, wenn sie in ihrem eigenen Ordner unter Program Files
liegt und nur Administratoren und das System sie ändern können.

Wenn der Dienst zum ersten Mal startet, tritt die App deinem Server mit dem
Token bei und erscheint unter **Geräte**, im Ordner und in der Organisation
des Tokens. Sobald der Server geantwortet hat, entfernt die App den Token aus
der Datei. Ein Symbol im Infobereich öffnet die App für jede Person, die sich
anmeldet.

Wird das MSI noch einmal ohne Eigenschaften installiert, bleiben die
bisherigen Einstellungen; ein Update braucht sie also nicht.

Eine installierte Empfänger-App zählt als Gerät, auch für die Gerätegrenze
eines Tenants.

## Unbeaufsichtigter Zugriff {#unattended-access}

Deine Mitarbeiter können sich mit einem Computer mit der installierten App
verbinden, ohne dass dort jemand auf **Erlauben** klickt, wenn die
Richtlinien es erlauben. Auf dem Computer gibt es dafür kein Passwort. Der
Server bestätigt, wer sich verbindet, und Server und App prüfen beide die
Richtlinien.

### So funktioniert es {#how-it-works}

Mitarbeiter verbinden sich auf einem von zwei Wegen:

- Mit **Verbinden** im
  [Browser-Viewer](/docs/console/remote-in-browser) der Konsole.
- Aus der NeoDesk-Desktop-App, die bei deinem Server
  [angemeldet](/docs/getting-started/connect-a-client#sign-in-from-the-client)
  ist.

Wenn die Verbindung ankommt, fragt die App den Server, wer das ist. Der
Server bestätigt den Mitarbeiter, wenn sein Konto aktiv ist, das Recht
**Mit Geräten verbinden** hat, den Computer sehen kann und die Regeln unten
den Zugriff ohne Nachfrage für ihn in diesem Moment erlauben. Die App prüft
dann dieselben Regeln mit ihrer eigenen Kopie der Richtlinien und lässt ihn
hinein. Klappt davon etwas nicht, bekommt die Person am Computer die übliche
Frage mit **Erlauben**, und ist niemand da, kommt niemand hinein.

- Es geht nur über HTTPS: Die API-Adresse der App muss mit `https://`
  beginnen. So ist es, wenn das MSI keine Eigenschaft `API` bekommen hat.
  Über einfaches HTTP bekommt jeder die Frage mit **Erlauben**. Steht ein
  Reverse Proxy vor der Konsole, beachte den Hinweis zu `TRUSTED_PROXIES`
  unter [Still installieren](#install-it-silently).
- Mitarbeiter, die sich aus der Desktop-App verbinden, brauchen eine
  aktuelle Version davon. Eine ältere Version bekommt die Frage mit
  **Erlauben**.
- Eine Desktop-App, die nicht angemeldet ist oder nur ein im Adressbuch
  gespeichertes Passwort hat, bekommt die Frage mit **Erlauben**. Die App
  hat kein dauerhaftes Passwort, also öffnet sie ein gespeichertes Passwort
  nicht.
- Verbindungen zur App laufen immer über einen Relay-Server. So weiß der
  Server, welches Konto am anderen Ende ist.
- Eine Sitzung über **Hilfe holen** ändert sich nicht: Sie beginnt immer
  damit, dass die Person auf **Erlauben** klickt.

Auch die vollständige NeoDesk-Desktop-App folgt **Freigabe von Sitzungen**
und den Listen der Mitarbeiter, wenn sie beigetreten ist und die Konsole
über HTTPS läuft. Siehe
[Freigabe von Sitzungen aus der Richtlinie](/docs/console/unattended-access#session-approval-from-the-policy).

### Was du einstellst {#what-you-set}

Drei Stellen entscheiden, in dieser Reihenfolge:

1. **Freigabe von Sitzungen** in den [Richtlinien](/docs/console/policies) der Organisation des
   Computers, unter **Regeln**, **Richtlinien**, Gruppe **Verbindung**.
2. Die eigene Zugriffsrichtlinie des Computers.
3. **Mitarbeiter, die sich ohne Nachfrage verbinden dürfen** in den
   Richtlinien der Organisation, Gruppe **Sicherheit**, und **Zugelassene
   Operatoren** in der Zugriffsrichtlinie des Computers.

| Freigabe von Sitzungen | Mitarbeiter kommen ohne Nachfrage hinein |
|---|---|
| **Immer fragen** | Nie. Jemand am Computer muss immer auf **Erlauben** klicken. |
| **Unbetreut: ohne Rückfrage verbinden** | Ja, im Zeitplan des Computers und nach den Listen der Mitarbeiter. **Unbeaufsichtigten Zugriff aktivieren** in der Zugriffsrichtlinie ist nicht nötig. |
| **Betreut: die Person am Gerät muss zustimmen** oder nicht festgelegt | Nur wenn **Unbeaufsichtigten Zugriff aktivieren** in der Zugriffsrichtlinie des Computers an ist, dann im Zeitplan und nach den Listen der Mitarbeiter. Ein Computer ohne Zugriffsrichtlinie fragt immer. |

Zeitplan und Listen grenzen das weiter ein:

- **Zeitplan**: Mit **Zeitplan aktivieren** kommen Mitarbeiter nur an den
  Tagen unter **Zugelassene Tage** hinein, von **Startzeit** bis
  **Endzeit**, in der **Zeitzone** der Zugriffsrichtlinie, zum Beispiel
  Europe/Berlin. Eine Endzeit
  vor der Startzeit läuft über Mitternacht, und gleiche Start- und Endzeit
  bedeuten den ganzen Tag. Eine Zeitzone, die der Server nicht kennt, lässt
  niemanden hinein.
- **Listen der Mitarbeiter**: Beide Listen nehmen Benutzernamen von Konten.
  Ist eine Liste gesetzt, muss der Benutzername des Mitarbeiters darin
  stehen, und sind beide gesetzt, in beiden. Der Benutzername muss genau
  stimmen, auch in Groß- und Kleinschreibung. Eine leere Liste lässt alle hinein, die sich mit dem
  Computer verbinden dürfen.

Die Zugriffsrichtlinie eines Computers öffnest du unter **Geräte** mit
**Zugriffsrichtlinie** im Menü des Computers oder in seinem Tab
**Aktionen**. Kann dein Konto die Richtlinien der Organisation lesen, hat
ein Computer mit der App auf seiner **Übersicht** auch einen Abschnitt
**Unbeaufsichtigter Zugriff**, der das alles in einem Satz sagt, zum
Beispiel „Mitarbeiter können sich ohne Nachfrage verbinden, Mo bis Fr 8:00
bis 18:00.“, „Mitarbeiter können sich ohne Nachfrage verbinden, nur anna
und ben.“ oder „Jemand am Computer muss auf Erlauben klicken.“ Die Zeiten
sind die des Computers; liegt er in einer anderen Zeitzone als du, nennt
der Satz sie. **Ändern** daneben öffnet die Zugriffsrichtlinie. Ändern
kann die Zugriffsrichtlinie eines Computers nur ein Administratorkonto mit
dem Recht **Organisationen bearbeiten**.

Der Server prüft jede Verbindung mit den Einstellungen, wie sie gerade
sind. Die App liest die Richtlinien alle fünf Minuten, daher kann eine
Änderung, die mehr Mitarbeiter hineinlässt, ein paar Minuten brauchen, bis
sie auf dem Computer ankommt.

### Was die Person am Computer sieht {#what-the-person-at-the-computer-sees}

Unter **Hilfe holen** sagt die App, dass sich dein Support ohne Nachfrage
verbinden kann, zum Beispiel „Der Support deiner Firma kann sich ohne
Nachfrage mit diesem Computer verbinden, Mo bis Fr 8:00 bis 18:00.“ Tage
und Zeiten stehen nur da, wenn die Zugriffsrichtlinie einen Zeitplan hat,
und zwar in der Zeitzone des Computers. Fragen die Richtlinien immer, gibt
es keine Zeile.

![Die Seite Get help mit der Zeile Your company's support can connect to this computer without asking you, Mon to Fri 8:00 to 18:00](shot:receiver-unattended)

Wenn eine Sitzung beginnt, zeigt Windows eine Benachrichtigung mit dem
Namen des Mitarbeiters und deiner Firma, zum Beispiel „Sam Keller von
Fernhill IT hat sich mit diesem Computer verbunden.“ Während der Sitzung
zeigt die
[Leiste oben auf dem Bildschirm](/docs/console/receiver-app/using-the-app#the-bar-at-the-top-of-the-screen)
den Namen, den der Server bestätigt hat, und die Person kann die Sitzung
mit **Beenden** beenden.

![Eine Windows-Benachrichtigung von NeoDesk Support Agent: admin from Lab Support GmbH connected to this computer](shot:receiver-notification)

Die App hat keinen Schalter, um das auszuschalten. Das entscheidest du in
den Richtlinien.

### Niemand angemeldet {#nobody-signed-in}

Der Zugriff ohne Nachfrage geht auch, wenn niemand bei Windows angemeldet
ist oder der Computer gesperrt ist. Der Mitarbeiter kommt ohne Klick hinein
und sieht den Anmelde- oder Sperrbildschirm von Windows. Auf dem
Anmeldebildschirm erscheint nichts, und die Benachrichtigung erscheint nur
in der Sitzung von jemandem, der angemeldet ist.

### Im Audit-Protokoll {#in-the-audit-log}

Jede Sitzung ohne Nachfrage steht unter **Aktivität**, **Audit-Protokoll**:

| Eintrag | Wann | Details |
|---|---|---|
| **Sitzung ohne Nachfrage begonnen** | Der Server hat einen Mitarbeiter bestätigt. | Der Mitarbeiter, worüber er sich verbunden hat (die Webkonsole oder die Desktop-App) und die Relay-Sitzung. |
| **Sitzung ohne Nachfrage beendet** | Die Sitzung ist zu Ende. | Wann sie begonnen hat und wie lange sie gedauert hat, in Sekunden. |
| **Sitzung ohne Nachfrage abgelehnt** | Ein Mitarbeiter hat sich verbunden, und der Server hat ihn nicht bestätigt. | Der Grund, zum Beispiel „außerhalb der erlaubten Zeiten“ oder „kein erlaubter Mitarbeiter“. |

Eine Sitzung, die noch läuft, wenn der Server neu startet, oder die ein
anderer Server eines Clusters beendet, bekommt keinen Eintrag zum Ende.

## Die App entfernen {#removing-the-app}

Eine Person mit Administratorrechten entfernt die App in Windows unter
**Einstellungen**, **Apps**, **Installierte Apps**. Das stoppt und löscht den
Dienst und entfernt die Dateien, auch `neodesk-install.txt`. Aus einem
Verteilungswerkzeug führst du als Administrator dort, wo das MSI liegt, aus:

```powershell
msiexec /x neodesk-support.msi /qn
```

Damit Leute die App nicht entfernen, schalte **Personen können die App
entfernen** in den Richtlinien der Organisation der Computer aus, unter
**Regeln**, **Richtlinien**, Gruppe **Sicherheit**. Die App blendet dann
ihren Eintrag in **Installierte Apps** und in Programme und Features aus und
nimmt ihre Verknüpfung zum Deinstallieren aus dem Startmenü. Ist der Schalter
an oder nicht festgelegt, ist das Entfernen erlaubt. Ein Administrator kann
die App mit `msiexec /x` trotzdem entfernen.

## Das Angebot nach der Schnellhilfe {#the-offer-after-quick-support}

Am Ende einer [Schnellhilfe](/docs/console/quick-support)-Sitzung, nach der
[Rückmeldung](/docs/console/quick-support/feedback), fragt die App „Den Support von Fernhill IT auf diesem Computer
behalten?“ mit dem Namen deiner Firma, dazu **Installieren** oder
**Nein, danke**.

![Das Schnellhilfe-Fenster mit der Frage Keep Fernhill IT support on this computer?, Install und No thanks, hell und dunkel](shot:receiver-offer "side by side")

**Installieren** fragt Windows nach Administratorrechten, installiert die App
und lässt den Computer deinem Server beitreten. Einen Token braucht es nicht:
Die Sitzung bringt eine einmalige Zulassung mit, die 24 Stunden gilt, für
genau diesen Computer, auch auf einem Server im Modus **Verwaltet** oder
**Gesperrt**. Der Computer kommt in keinen Ordner.

Auf einem Computer, der schon NeoDesk hat, fragt die App nicht, und sie fragt
nur unter Windows. Schalte das Angebot unter **Einstellungen**,
**Schnellhilfe** mit **Nach der Schnellhilfe die Installation anbieten** aus.
Es ist anfangs an und gilt für Sitzungen, die nach der Änderung beginnen.

## Wo du antwortest {#where-you-answer}

- **Nachrichten** in der App ist die Unterhaltung des Computers unter
  **Support**, **Chat**. Siehe [Chat](/docs/console/chat).
- Ein Ticket aus der App erscheint unter **Support**, **Tickets**. Die
  Auswahl neben der Priorität zeigt mit **Von Computern** nur diese Tickets.

![Die Ticketliste gefiltert auf From computers, mit zwei Tickets, die Personen an ihren Computern eröffnet haben](shot:tickets-from-computers)

So ein Ticket sagt, wer es eröffnet hat, zum Beispiel „Von Anna Weber am
Computer 900100001 erstellt“, mit einem Link zum Computer. Der Server hängt an,
was er über den Computer weiß, als `computer-info.json`. Deine öffentlichen
Antworten und Statusänderungen erreichen die App sofort, solange sie online
ist, und zeigen der Person eine Benachrichtigung; interne Notizen bleiben in
der Konsole. Die Glocke in der oberen Leiste meldet dir neue Tickets und
Antworten von Computern. Siehe
[Tickets](/docs/console/tickets#tickets-from-computers).
