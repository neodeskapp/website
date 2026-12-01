---
title: Richtlinien
description: Freigabe, Funktionen, Passwörter, Netzwerkwege und Updates für alle Computer einer Organisation festlegen und sehen, was davon heute wirkt.
order: 14
---

Eine Richtlinie ist eine Reihe von Regeln für alle Computer einer
[Organisation](/docs/people/organizations): wie eine Remote-Sitzung beginnt,
was ein Operator darin nutzen darf, Passwortregeln, welchen Weg Verbindungen
nehmen und wie sich die App aktualisiert. Du öffnest sie in der Seitenleiste
unter **Regeln**, **Richtlinien**.

Richtlinien gehören nur zu Organisationen. Es gibt keine Richtlinie pro
Ordner, Gruppe oder Computer, und nichts wird von einer anderen Organisation
geerbt. Ein Computer, der in keiner Organisation ist, bekommt keine Richtlinie.

Nur die vier Admin-Rollen öffnen die Seite: Super-Admin, Administrator,
Serveradministrator und Globaler Administrator. Um eine Richtlinie zu ändern,
braucht es zusätzlich **Organisationen bearbeiten**. Ein Admin ohne diese
Berechtigung, von Haus aus der Serveradministrator, sieht die Seite nur
lesend.

## Organisation wählen {#choose-an-organization}

Die Seite beginnt mit der Liste **Organisation** und den Organisationen
darunter. Wähle eine, und die Adresse wechselt auf die Seite dieser
Organisation, sodass du sie als Lesezeichen speichern kannst. Gibt es nur eine
Organisation, öffnet die Seite sie gleich.

![Die Richtlinien von Mossgate Labs: die Auswahl der Organisation mit der Zahl der Geräte und die Gruppe Verbindung mit drei festgelegten Regeln](shot:policies)

Neben der Auswahl steht, wie viele Geräte in der Organisation sind und dass
Geräte ohne Organisation keine Richtlinie bekommen. **Geräte in diese
Organisation aufnehmen** öffnet den Tab **Geräte** der Organisation. Ein
Computer kommt auch in eine Organisation, wenn er mit einem Token beitritt,
das unter **Richtlinien** eine nennt; siehe
[Beitrittsanfragen](/docs/console/enrollment).

## Regel festlegen {#set-a-rule}

Jede Einstellung steht am Anfang auf **Nicht festgelegt**, also ohne Regel:
Jedes Gerät behält seine eigene Einstellung. Eine An-Aus-Einstellung bietet
**Nicht festgelegt**, **An** und **Aus**, eine Auswahl bietet zuerst **Nicht
festgelegt (jedes Gerät entscheidet)**, und ein Zahlenfeld oder eine Liste
bleibt leer. Wähle einen Wert, um eine Regel festzulegen. **Regel entfernen**
neben einem festgelegten Wert nimmt sie wieder weg.

Ändere so viele Einstellungen, wie du brauchst, und klicke dann in der Leiste
unten auf **Richtlinien speichern**. Die Konsole speichert nur die Gruppen, die
du geändert hast, und bietet danach kurz **Rückgängig** an. **Alle Regeln
dieser Gruppe entfernen** oben in einer Gruppe leert nach einer Rückfrage die
ganze Gruppe auf einmal.

Das Filterfeld über den Gruppen findet eine Einstellung über ihren Namen.

## Die Einstellungen {#the-settings}

| Gruppe | Einstellung | Werte |
|---|---|---|
| Verbindung | **Freigabe von Sitzungen** | **Betreut: die Person am Gerät muss zustimmen**, **Unbetreut: ohne Rückfrage verbinden** oder **Immer fragen** |
| Verbindung | **Längste Sitzung (Minuten)** | 0 bis 1440 |
| Verbindung | **Sperren nach Inaktivität (Minuten)** | 0 bis 120 |
| Verbindung | **Desktop-Hintergrund während einer Sitzung** | **Anzeigen**, **Während einer Sitzung ausblenden** oder **Immer ausblenden** |
| Funktionen | **Dateiübertragung erlauben**, **Kopieren und Einfügen zwischen den Computern erlauben**, **Ton vom Gerät erlauben**, **Sitzungsaufzeichnung erlauben** | An oder aus |
| Sicherheit | **Zwei-Faktor-Anmeldung für unbetreuten Zugriff verlangen** | An oder aus |
| Sicherheit | **Mindestlänge für Passwörter** | 6 bis 128 Zeichen |
| Sicherheit | **Sonderzeichen in Passwörtern verlangen** | An oder aus |
| Sicherheit | **Passwörter laufen ab nach (Tage)** | 0 bis 365, 0 heißt nie |
| Sicherheit | **Mitarbeiter, die sich ohne Nachfrage verbinden dürfen** | Eine Liste von Benutzernamen von Konten, einer pro Zeile |
| Sicherheit | **Personen können die App entfernen** | An oder aus |
| Sicherheit | **Shell auf Geräten ohne Desktop** | An oder aus, siehe [Server ohne Desktop](/docs/console/servers-without-a-desktop#policy) |
| Sicherheit | **Anmeldung für Shell und Dateien** | **Konsolenkonto** oder **Gerätepasswort** |
| Netzwerk | **Immer über einen Relay-Server verbinden** | An oder aus |
| Netzwerk | **Erlaubte Relay-Server** | Eine Liste von Hostnamen oder Adressen, bei Bedarf mit Port |
| Netzwerk | **Erlaubte IP-Bereiche** | Eine Liste von Adressen oder Bereichen wie `192.168.1.0/24` |
| Updates | **Updates automatisch installieren** | An oder aus |
| Updates | **Update-Kanal** | **Stabil**, **Beta** oder **Entwicklungsversionen** |

## Was heute wirkt {#what-takes-effect-today}

Eine gespeicherte Richtlinie wird für die Organisation abgelegt und an jeden
Computer gegeben, der danach fragt. Aber noch nicht jede Einstellung hat etwas,
das sie anwendet. Jede Gruppe auf der Seite sagt das in einem Hinweis.

- **Netzwerk** wendet der Server selbst an, für neue Verbindungen, innerhalb
  einer Minute nach dem Speichern. Mit **Immer über einen Relay-Server
  verbinden** geht eine Sitzung, bei der einer der beiden Computer in der
  Organisation ist, nie direkt zwischen den Computern. **Erlaubte Relay-Server**
  lässt eine solche Sitzung das Relay des Servers nehmen, wenn es in der Liste
  steht, und sonst den ersten Eintrag der Liste. Ein
  [Relay-Knoten](/docs/operations/sites-and-relay-nodes), dessen Adresse nicht
  in der Liste steht, wird übersprungen. **Erlaubte IP-Bereiche** wird
  gespeichert, aber der Server prüft Verbindungen nicht dagegen.
- Solange **Immer über einen Relay-Server verbinden** nicht festgelegt ist,
  zeigt die Zeile die Verbindungsstrategie des Servers unter
  **Einstellungen**, **Allgemein**, mit einem Link dorthin. Ihre erste Wahl ist
  **Wert des Servers** statt **Nicht festgelegt**.
- [NeoDesk Companion](/docs/console/companion#unattended-access) wendet
  drei Einstellungen an: **Freigabe von Sitzungen**, **Mitarbeiter, die sich
  ohne Nachfrage verbinden dürfen** und **Personen können die App
  entfernen**. Er fragt alle fünf Minuten nach seiner Richtlinie.
- NeoDesk Desktop wendet **Freigabe von Sitzungen** und
  **Mitarbeiter, die sich ohne Nachfrage verbinden dürfen** an, nur wenn es
  beigetreten ist und die Konsole über HTTPS läuft; siehe
  [Freigabe von Sitzungen aus der Richtlinie](/docs/console/unattended-access#session-approval-from-the-policy).
- NeoDesk Desktop und installierte NeoDesk Companions wenden **Updates
  automatisch installieren** an. Desktop wendet außerdem **Update-Kanal** an,
  wenn er **Stabil** oder **Beta** ist; **Entwicklungsversionen** erreicht
  keine App, die dann ihren eigenen Kanal behält. Die Apps bekommen beides mit
  ihrem nächsten Heartbeat.
- Die übrigen Einstellungen wendet noch keine App an. Funktionen und der Rest
  von Sicherheit und Verbindung werden gespeichert und warten auf ein
  Client-Release, das sie liest.

Um den Ton in Sitzungen heute abzuschalten, nimm eine
[Zugriffsregel](/docs/console/devices#access-rules) mit ausgeschaltetem Ton
oder schalte den Ton in den
[Client-Funktionen](/docs/people/permissions#client-features) einer Person aus.

## Gerätepasswörter {#device-passwords}

Konten mit **Gerätepasswörter festlegen** sehen über den letzten Änderungen
einen Abschnitt **Gerätepasswörter**. Er sagt, wie der Server die dauerhaften
Passwörter der Computer der Organisation pflegt: **Jeder Computer erhält ein
eigenes, vom Server erzeugtes Passwort**, **Passwort ändern alle (Tage)** und
**Passwort nach jeder Sitzung ändern**, gespeichert mit **Richtlinie
speichern**. **Passwörter jetzt festlegen** legt sie sofort für alle Computer
der Organisation fest. Dieser Abschnitt speichert für sich und läuft nicht
über die Speicherleiste. [Gerätepasswörter](/docs/console/device-passwords)
erklärt den Rest.

## Letzte Änderungen {#recent-changes}

**Letzte Änderungen** am Ende der Seite listet, wann die Richtlinien dieser
Organisation gespeichert wurden, die neuesten zuerst: wann, welche Gruppe und
wer gespeichert hat. Jedes Speichern steht außerdem im
[Audit-Protokoll](/docs/console/activity), als „Richtlinie der Organisation
geändert“.
