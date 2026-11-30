---
title: Warnungen und Automatisierung
description: Eine Warnung bekommen, wenn ein Gerät eine Grenze überschreitet, Warnungen durchsehen und bestätigen und Befehle an den Agenten eines Geräts senden.
order: 15
---

**Warnungen und Automatisierung** unter **Regeln** in der Seitenleiste hat drei
Tabs: **Alarmregeln**, **Alarmverlauf** und **Remote-Befehle**. Eine Regel
beobachtet einen Wert, den Geräte melden, und löst eine Warnung aus, wenn er
die Grenze überschreitet, die du festlegst.

![Der Tab Alarmregeln mit drei Regeln: ihre Bedingung, der Schwellenwert, der Schweregrad, welche Geräte sie beobachten und ob sie aktiviert sind](shot:automation)

Die Seite braucht **Servereinstellungen ändern**, das von Haus aus nur
Super-Admin, Administrator und Serveradministrator haben. Regeln erstellen und
ändern, Warnungen bestätigen und Befehle senden braucht außerdem Schreibzugriff
auf die Seite im [Konsolenzugriff](/docs/people/permissions#console-access)
einer Person. Der Tab **Remote-Befehle** braucht zusätzlich **Mit Geräten
verbinden**, deshalb sieht ein Serveradministrator nur die ersten beiden Tabs.

## Alarmregeln {#alert-rules}

Klicke auf **Regel erstellen** und fülle aus:

- **Regelname** und eine **Beschreibung**, die in der Liste unter dem Namen
  steht.
- **Bedingung**: was die Regel beobachtet. Der Hinweis darunter sagt, wann der
  Server sie prüft.
- **Vergleich** und **Schwellenwert**: zum Beispiel **Größer als** 90 für
  90 %. Auslastung ist in Prozent, Dauern sind in Sekunden.
- **Gilt für**: **Alle Geräte** oder **Ein Gerät** mit seiner **Geräte-ID**.
- **Schweregrad**: **Info**, **Warnung** oder **Kritisch**. Er ist eine
  Markierung, damit dringende Warnungen auffallen, und ändert sonst nichts.
- **Aktiviert**: Eine deaktivierte Regel bleibt in der Liste, löst aber keine
  Warnungen aus.
- **Empfänger**: die **E-Mail-Adressen** und **Kanäle**, an die die
  Warnungen der Regel gehen; siehe
  [Warnungen per E-Mail und an Kanäle](#alert-mail).

| Bedingung | Geprüft |
|---|---|
| **Offline-Dauer (Sekunden)** | Einmal pro Minute, für jedes Gerät. Geräte, die online, gesperrt oder gelöscht sind, und RDP- und VNC-Ziele bleiben außen vor. |
| **CPU-Auslastung (%)**, **Speicherauslastung (%)** | Mit jedem Auslastungsbericht, den der Agent eines Geräts an die Konsole sendet |
| **Festplattenauslastung (%)** | Wenn der Agent eines Geräts sein Inventar sendet; es zählt das vollste Laufwerk |
| **Leerlaufdauer (Sekunden)** | Mit jedem Aktivitätsbericht, den der Agent eines Geräts sendet |
| **Datumsfeld** | Einmal am Tag und direkt nachdem die Regel gespeichert wurde. Siehe [Datumsfelder](#date-fields). |
| **Benutzerdefiniert** | Nie. Eine benutzerdefinierte Regel hat keinen Wert, den der Server messen kann, und löst daher von selbst keine Warnungen aus. |

Die Auslastungs-, Inventar- und Aktivitätsberichte kommen von einem Agenten,
der sie an die Konsole sendet. NeoDesk Desktop sendet seine Auslastung
stattdessen mit seinem Heartbeat. Das füllt die Diagramme unter
[Metriken](/docs/console/device-details#metrics) des Geräts, wird aber nicht
gegen diese Regeln geprüft. **Offline-Dauer** funktioniert für jedes Gerät.

Eine Regel löst pro Gerät höchstens alle fünf Minuten eine Warnung aus. Ein
Gerät, das offline geht, löst pro Regel eine Warnung aus, egal wie lange es
weg bleibt.

### Datumsfelder {#date-fields}

**Datumsfeld** warnt, bevor ein Datum in einem [Gerätefeld](/docs/console/device-fields) kommt, etwa ein Vertragsende oder ein Garantiedatum. Statt **Vergleich** und **Schwellenwert** fragt das Formular nach:

- **Datumsfeld**: das Feld, gewählt aus den Datumsfeldern, die du sehen kannst.
- **Tage vorher**: wie viele Tage vor dem Datum die Warnung kommt, von 0, das am Tag selbst warnt, bis 3650.

Jedes Gerät warnt einmal pro Datum: wenn sein Datum so viele Tage oder weniger entfernt ist. Ein Datum, das schon vorbei ist, warnt einmal bei der ersten Prüfung. Setzt jemand ein neues Datum, warnt das Gerät wieder, sobald das neue Datum in die Tage rückt. Ein Gerät ohne eigenen Wert zählt mit dem Standardwert des Felds; gelöschte Geräte bleiben außen vor. Der Server prüft einmal am Tag, in seiner eigenen Zeitzone, und direkt nachdem du die Regel speicherst. Die Regelliste zeigt den Schlüssel des Felds unter der Bedingung.

Nur ein Konto, das das Feld sieht, darf eine Regel dazu anlegen oder ändern. Die Warnungen eines eingeschränkten Felds sagen, dass das Datum naht, und lassen das Datum weg, im Alarmverlauf, in der Mail und in dem, was Integrationen bekommen. Das Feld einer Organisation zählt nur auf den Geräten dieser Organisation.

**Bearbeiten** und ein Klick auf die Zeile öffnen die Regel wieder. Das Menü
der Zeile hat **Aktivieren** oder **Deaktivieren** und **Löschen**, das auch
die Warnungen der Regel entfernt.

### Warnungen per E-Mail und an Kanäle {#alert-mail}

Die Warnungen einer Regel gehen an die Empfänger unter **Empfänger** im
Formular der Regel.

![Das Formular der Regel, gescrollt zu Empfänger, mit zwei E-Mail-Adressen und den angehakten Kanälen Office Gotify und Server room on Discord](shot:automation-recipients)

- **E-Mail-Adressen**: eine oder mehrere Adressen, getrennt durch Kommas oder
  Zeilenumbrüche. Jede Warnung der Regel geht per E-Mail an jede davon, über
  den Mailserver unter **Einstellungen**, **E-Mail** (siehe
  [E-Mail-Einstellungen](/docs/console/settings/email)), in der Sprache und
  Zeitzone des Kontos jedes Empfängers. Ohne Mailserver geht keine E-Mail
  hinaus; **E-Mail-Einstellungen öffnen** unter dem Feld führt dorthin.
- **Kanäle**: die [Benachrichtigungskanäle](/docs/console/settings/notification-channels),
  die zu jeder Warnung der Regel eine Nachricht bekommen. Ein Kanal, der
  **Alarm ausgelöst** abonniert, bekommt ohnehin jede Warnung und braucht hier
  keinen Haken; ein Kanal, der angehakt ist und abonniert, bekommt die Warnung
  einmal.

Eine Regel ohne Empfänger löst trotzdem Warnungen im **Alarmverlauf** aus und
schickt sie an die Kanäle und [Webhooks](/docs/console/settings/webhooks), die
**Alarm ausgelöst** bekommen. Kanäle auswählen braucht **Servereinstellungen
ändern**. Auf der Kommandozeile setzt `neodesk automation rule-update` die
`notify_emails` und `neodesk integrations rule-channels-set` die Kanäle; siehe
die [Befehlsreferenz](/docs/command-line/reference/integrations).

### Sicherheitswarnungen {#security-alerts}

Drei Warnungen brauchen keine Regel und sind immer eingeschaltet:

- **Neue Geräte**: Ein Gerät hat sich registriert, ohne dass ein Admin es genehmigt hat, zum Beispiel im Modus **Offen** oder mit einem Token. Die temporären Geräte der Schnellhilfe und Geräte, die unter **Beitrittsanfragen** genehmigt wurden, zählen nicht.
- **Beitrittsanfragen**: Ein Gerät wartet unter **Beitrittsanfragen**.
- **Wiederholt fehlgeschlagene Anmeldungen**: Ein Konto hat 10 fehlgeschlagene Anmeldungen erreicht oder eine Adresse 30, innerhalb von 15 Minuten.

Sie erscheinen im **Alarmverlauf** und gehen per E-Mail an jedes Admin-Konto mit einer Adresse, oder an die Warnadresse der E-Mail-Einstellungen, wenn keines eine hat. Die Mails werden gesammelt: Die erste geht zwei Minuten nach dem ersten Ereignis raus und listet alles seitdem, und solange weitere Ereignisse kommen, folgen die nächsten nach 1, 3, 6 und 12 Stunden. Ein Rollout von 50 Geräten an einem Tag schickt eine Handvoll Mails, jede mit ihren Geräten. Der Link in der Mail, der Warn-Mails abschaltet, gilt auch für diese.

## Alarmverlauf {#alert-history}

**Alarmverlauf** listet die Warnungen, die neuesten zuerst, mit Zeit, Regel,
Gerät, gemessenem Wert und Schweregrad. Die Schaltflächen über der Tabelle
filtern nach Schweregrad, und ein Balken zeigt, wie viele Warnungen noch nicht
bestätigt sind. Klicke auf **Bestätigen**, sobald sich jemand eine Warnung
angesehen hat; die Zeile sagt dann, wer sie bestätigt hat.

## Remote-Befehle {#remote-commands}

Ein Remote-Befehl ist ein Shell- oder PowerShell-Befehl, ein Skript, ein
Dienstneustart oder ein Neustart des Computers für ein Gerät. Klicke auf
**Befehl senden**, gib die **Geräte-ID** ein, wähle den **Befehlstyp** und
schreibe **Befehl oder Skript**. Einen gesendeten Befehl kannst du nicht
zurücknehmen.

Der Befehl wartet auf dem Server, bis ein Agent auf dem Gerät ihn abholt,
ausführt und das Ergebnis meldet. Bis dahin zeigt die Tabelle **Ausstehend**,
danach **Läuft**, **Abgeschlossen** oder **Fehlgeschlagen**; **Ergebnis
anzeigen** zeigt, was der Agent gemeldet hat.

::: note
NeoDesk Desktop holt diese Befehle nicht ab, auf einem Computer mit
Desktop bleiben sie also **Ausstehend**. Um ein Skript auf Computern mit
Desktop auszuführen, nimm eine Aufgabe unter
[Flottenaufgaben](/docs/console/fleet-tasks#tasks).
:::
