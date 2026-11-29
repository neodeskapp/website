---
title: Chat in der Schnellhilfe
description: Während einer Schnellhilfe-Sitzung mit der Person schreiben, und was die Konsole vom Chat behält.
order: 2
---

Während einer [Schnellhilfe](/docs/console/quick-support)-Sitzung könnt ihr
einander schreiben, du und die Person. Der Chat gehört zur Sitzung: Er ist da, solange
du verbunden bist, und endet mit ihr. Er überträgt nur Text.

## Den Chat öffnen {#open-the-chat}

Klicke in [NeoDesk Viewer](/docs/console/remote-in-browser), der im Browser
läuft, in den Bedienelementen auf **Chat**. Ist der Viewer schmaler als 760 Pixel, steht **Chat**
unter **Mehr**. Der Chat öffnet sich neben dem Bildschirm. Schreib in
**Nachricht eingeben** und drück Enter oder klicke auf **Senden**. Die Antworten
der Person erscheinen an derselben Stelle.

![Der Viewer mit geöffnetem Chat neben dem Bildschirm und deiner Nachricht darin](shot:quick-support-chat-viewer)

In NeoDesk Desktop klickst du in der Werkzeugleiste der Sitzung auf
**Chat**. In RustDesk ist es **Text-Chat** unter dem Chat-Knopf.

Du kannst zuerst schreiben, die Person ebenso.

## Was die Person sieht {#what-the-person-sees}

Solange du verbunden bist, hat die Leiste oben auf ihrem Bildschirm einen
Knopf **Chat**.

![Die Leiste oben auf dem Bildschirm: Sam Keller is viewing and controlling your computer, mit Chat, Stop und einer Schaltfläche für die Details](shot:client-bar)

Wenn du schreibst, öffnet sich der Chat von selbst unter der Leiste, mit
„Chat mit“ und deinem Namen als Titel. Die Person schreibt in **Nachricht
schreiben** und drückt Enter. **Chat** oder der Schließen-Knopf klappt ihn
wieder weg.

![Die Leiste mit dem Chat darunter: Chat with Mara Jensen, deine Nachricht und Write a message](shot:quick-support-chat-app)

Den Rest der Leiste beschreibt
[Die Leiste oben auf dem Bildschirm](/docs/console/companion/using-the-app#the-bar-at-the-top-of-the-screen).

## Dateien {#files}

Keine Seite kann über den Chat eine Datei schicken. Damit Dateien kopiert
werden können, muss die Person beim Erlauben **Dateien senden und empfangen**
ankreuzen; du nutzt dann **Dateien** im Viewer. Siehe
[Was eine Sitzung dir gibt](/docs/console/quick-support#what-a-session-gives-you).

## Was die Konsole behält {#what-the-console-keeps}

Wenn du im Browser chattest und die Berechtigung **Support-Chat beantworten**
hast, kommt der Chat in die Unterhaltung des Computers unter **Support** im
[Chat](/docs/console/chat). Für die Sitzung nimmt der Server den Computer der
Person zu deinen Geräten auf, deshalb steht seine Unterhaltung im Posteingang
wie die jedes anderen Computers. Kollegen sehen sie, wenn sie diesen Computer
sehen. Was du dem Computer auf der Chat-Seite oder im Chat-Bereich schreibst,
kommt als reiner Text auch in die Sitzung. Was die Sitzung erreicht und was
nicht, steht unter [In einer Fernsitzung](/docs/console/chat#in-a-remote-session).

Nichts vom Chat wird gespeichert, wenn du dich mit NeoDesk Desktop oder RustDesk verbindest
oder dein Konto **Support-Chat beantworten** nicht hat. Die Sitzung ist Ende zu
Ende verschlüsselt, der Server kann sie also nicht lesen.

Das Audit-Protokoll hält keine Chatnachrichten fest. Wie in jeder Unterhaltung
hält es fest, wenn jemand eine gespeicherte Nachricht ändert oder löscht.

## Wenn die Sitzung endet {#when-the-session-ends}

Der Chat endet mit der Sitzung, und die Leiste verschwindet. Die App der Person
zeigt „Die Sitzung ist beendet“ mit einer Übersicht: **Geholfen hat**,
**Dauer**, und **Dateien** und **Chatnachrichten**, wenn es welche gab.
**Chatnachrichten** zählt die Nachrichten, die ihr beide geschrieben habt. Die
App zeigt nur die Zahl, nicht die Nachrichten.

![NeoDesk Companion nach der Sitzung: Helped by Mara Jensen, Duration 14 min, Files 2 und Chat messages 3](shot:quick-support-ended-app "side by side")

War der Computer vorher nicht auf deinem Server, entfernt der Server ihn zehn
Minuten nach dem Ende der Sitzung. Seine Unterhaltung steht dann nicht mehr im
Posteingang unter **Support** und nicht mehr in der Suche des Chats. Die
Nachrichten bleiben auf dem Server: Kommt derselbe Computer unter derselben ID
wieder, etwa in einer späteren Schnellhilfe-Sitzung, steht seine Unterhaltung
wieder da, mit ihnen. Ein Computer, der schon auf deinem Server war, bleibt,
und seine Unterhaltung auch.

## Wer ihn nutzen kann {#who-can-use-it}

| Berechtigung | Was sie erlaubt |
|---|---|
| **Mit Geräten verbinden** | Schnellhilfe-Links erstellen und sich verbinden, samt dem Chat der Sitzung |
| **Support-Chat beantworten** | Den Chat in der Unterhaltung des Computers speichern und unter **Support** lesen |
