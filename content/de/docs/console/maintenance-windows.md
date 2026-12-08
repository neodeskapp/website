---
title: Wartungsfenster
description: Die Alarme von Computern zurückhalten, während du sie patchst oder neu startest, und trotzdem von denen erfahren, die nicht zurückkommen.
order: 15.5
---

Ein Wartungsfenster ist eine Zeit, in der die Alarme einer Reihe von Geräten
zurückgehalten werden. Solange es läuft, sendet keine Alarmregel einen Alarm
für diese Geräte: keine Mail, keine Nachricht an Kanäle, keinen Webhook. Die
Alarme werden trotzdem geschrieben, markiert als **Zurückgehalten von** dem
Fenster, es geht also nichts verloren. Wenn das Fenster endet, gibt eine
Karenzzeit den Geräten ein paar Minuten, um zurückzukommen. Ein Gerät, das
danach noch offline ist oder noch über der Grenze einer Regel liegt, meldet
seinen Alarm wie gewohnt, einmal.

![Der Tab Wartung mit einem laufenden Fenster für drei Geräte, einem geplanten für den ganzen Server und einem wöchentlichen](shot:maintenance-windows)

Die Fenster stehen im Tab **Wartung** von
[Warnungen und Automatisierung](/docs/console/alerts-and-automation): laufende
zuerst, dann die geplanten nach Beginn, mit ihren Geräten, ihrer Zeit, wie
viele Alarme sie zurückgehalten haben und wer sie angelegt hat.

## Wer was darf

- Fenster sehen braucht **Geräte anzeigen**. Fenster anlegen, ändern, beenden
  und löschen braucht **Organisationsgeräte verwalten**, das Recht der
  [geplanten Aufgaben](/docs/console/fleet-tasks).
- Ein Fenster für den ganzen Server (`all`) braucht zusätzlich
  **Servereinstellungen ändern**.
- Wer einen eingeschränkten [Gerätebereich](/docs/people/permissions) hat,
  sieht und ändert nur Fenster, deren Geräte alle in diesem Bereich liegen,
  und kann kein Fenster anlegen, das ein Gerät außerhalb nennt, auch nicht über
  eine Gruppe oder ein Tag.
- Der Tab **Wartung** liegt auf der Seite Warnungen und Automatisierung, die
  **Servereinstellungen ändern** braucht. Ohne dieses Recht startest und
  siehst du Fenster über die Geräteliste.

## Ein Fenster anlegen

Klicke auf **Neues Fenster** und fülle aus:

- **Name** und eine **Notiz** für die anderen, die das Fenster sehen.
- **Geräte**: Geräte-IDs, Gruppennamen, `tag:Name`, `org:ID` oder `site:ID`,
  eins pro Zeile oder durch Kommas getrennt, so wie eine Fleet-Aufgabe ihre
  Geräte nennt. `all` ist der ganze Server. Eine Gruppe oder ein Tag wird
  gelesen, solange das Fenster läuft, ein Gerät, das der Gruppe beitritt, ist
  also mit dabei.
- **Läuft**:
  - **Ab jetzt** für eine Anzahl Minuten;
  - **Einmal**, von einem Beginn bis zu einem Ende;
  - **Jede Woche**, an den Tagen, die du ankreuzt, ab einer **Startzeit** für
    eine **Dauer** in Minuten;
  - **Cron**, mit einem Cron-Ausdruck wie `0 22 * * sat` und einer Dauer.
- **Zeitzone**: Die Zeiten gelten in der Zone des Servers aus
  [Einstellungen, Zeit](/docs/console/settings), wenn du keine andere wählst.
- **Karenzzeit**: wie lange ein Gerät nach dem Ende noch offline sein darf,
  bevor es seinen Alarm meldet. 15 Minuten, wenn du nichts änderst.

Die Dauer eines wöchentlichen Fensters ist Zeit auf der Wanduhr: Ein Fenster
ab 22:00 für 8 Stunden endet um 06:00 Ortszeit, auch in den Nächten, in denen
die Uhren umgestellt werden.

![Das Formular Neues Fenster für ein wöchentliches Fenster samstags ab 22:00](shot:maintenance-windows-sheet)

Das Zeilenmenü eines laufenden Fensters hat **Jetzt beenden** und Einträge,
die es um 30 Minuten, 1 Stunde oder 2 Stunden verlängern. Beendest du ein
wöchentliches Fenster, endet nur der laufende Durchgang; der in der nächsten
Woche kommt wie geplant. Die Karenzzeit folgt dem neuen Ende.

## Wartung aus der Geräteliste starten

Wähle Geräte in der [Geräteliste](/docs/console/devices) aus und klicke auf
**Wartung starten**, oder wähle es im Menü eines Geräts. Gib dem Fenster einen
Namen und eine **Dauer** (30 Minuten, 1, 2 oder 4 Stunden, oder **Eigene** für
eine eigene Zahl an Minuten) und klicke auf **Starten**. Das Fenster startet
sofort.

![Der Dialog Wartung starten für zwei ausgewählte Geräte](shot:maintenance-windows-start)

Ein Gerät, das ein Fenster zurückhält, hat in der Geräteliste ein
Schraubenschlüssel-Symbol, im Tooltip stehen das Fenster und sein Ende, und
auf seiner Geräteseite steht ein Hinweis.

## Fleet-Aufgaben

Eine Fleet-Aufgabe vom Typ Aktualisierung, Installation, Neustart oder Skript
kann die Alarme ihrer Geräte zurückhalten, solange sie läuft: Kreuze beim
Anlegen oder Bearbeiten **Alarme dieser Geräte zurückhalten, solange die
Aufgabe läuft** an. Die Aufgabe behält die Einstellung, und jeder Lauf öffnet
sein eigenes Fenster, ob sofort, einmal, nach ihrem Zeitplan oder über
**Jetzt ausführen**. Das Fenster beginnt mit dem Lauf und endet, wenn sich
sein letztes Gerät gemeldet hat, plus die Karenzzeit. Ein Lauf, während das
Fenster noch offen ist, fügt ihm seine Geräte hinzu. Bei Aktualisierungen und
Neustarts ist es schon angekreuzt. Siehe
[Geplante Aufgaben](/docs/console/fleet-tasks#tasks).

## Zurückgehaltene Alarme

Der Tab **Alarmverlauf** lässt zurückgehaltene Alarme weg. Kreuze
**Zurückgehaltene Alarme zeigen** an, um sie zu sehen, jeweils mit dem
Fenster, das sie zurückgehalten hat.

## Was nicht zurückgehalten wird

- Die Sicherheitswarnungen (neue Geräte, Beitrittsanfragen, wiederholte
  fehlgeschlagene Anmeldungen) und andere Alarme des Servers selbst.
- Der Schritt **Alarm senden** eines Workflows, den jemand mit Absicht
  eingerichtet hat.
- Die Netzwerküberwachung zeichnet auf, ob ihre Ziele antworten, löst aber
  keine Alarme aus, es gibt dort also nichts zurückzuhalten.

## Integrationen und Kommandozeile

Wenn ein Fenster beginnt und endet, bekommen Webhooks, Benachrichtigungskanäle
und die SIEM-Weiterleitung, die **Wartungsfenster begonnen** und
**Wartungsfenster beendet** abonnieren, ein Ereignis. Das Ereignis zum Ende
sagt, wie viele Alarme das Fenster zurückgehalten hat. Jeder Beginn und jedes
Ende steht außerdem im Audit-Log, ebenso jede Änderung an einem Fenster.

Auf der Kommandozeile:

```sh
neodesk maintenance window-create --name "Patch-Nacht" --scope "group:Büro Berlin" --minutes 120
neodesk maintenance windows --state running
neodesk maintenance window-extend mw_1a2b3c --minutes 30
neodesk maintenance window-end mw_1a2b3c
```

Wie du dich anmeldest und die Befehle ausführst, steht unter
[Die Kommandozeile neodesk](/docs/command-line/neodesk). Der `/metrics`-Endpunkt der Konsole hat `neodesk_maintenance_held_alerts` pro
Fenster und `neodesk_maintenance_windows_running`.
