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

| Bedingung | Geprüft |
|---|---|
| **Offline-Dauer (Sekunden)** | Einmal pro Minute, für jedes Gerät. Geräte, die online, gesperrt oder gelöscht sind, und RDP- und VNC-Ziele bleiben außen vor. |
| **CPU-Auslastung (%)**, **Speicherauslastung (%)** | Mit jedem Auslastungsbericht, den der Agent eines Geräts an die Konsole sendet |
| **Festplattenauslastung (%)** | Wenn der Agent eines Geräts sein Inventar sendet; es zählt das vollste Laufwerk |
| **Leerlaufdauer (Sekunden)** | Mit jedem Aktivitätsbericht, den der Agent eines Geräts sendet |
| **Benutzerdefiniert** | Nie. Eine benutzerdefinierte Regel hat keinen Wert, den der Server messen kann, und löst daher von selbst keine Warnungen aus. |

Die Auslastungs-, Inventar- und Aktivitätsberichte kommen von einem Agenten,
der sie an die Konsole sendet. Die NeoDesk-Desktop-App sendet ihre Auslastung
stattdessen mit ihrem Heartbeat. Das füllt die Diagramme unter
[Metriken](/docs/console/device-details#metrics) des Geräts, wird aber nicht
gegen diese Regeln geprüft. **Offline-Dauer** funktioniert für jedes Gerät.

Eine Regel löst pro Gerät höchstens alle fünf Minuten eine Warnung aus. Ein
Gerät, das offline geht, löst pro Regel eine Warnung aus, egal wie lange es
weg bleibt.

**Bearbeiten** und ein Klick auf die Zeile öffnen die Regel wieder. Das Menü
der Zeile hat **Aktivieren** oder **Deaktivieren** und **Löschen**, das auch
die Warnungen der Regel entfernt.

### Warnungen per E-Mail {#alert-mail}

Eine Regel schickt ihre Warnung nur per E-Mail, wenn sie Empfänger hat. Das
Formular in der Konsole hat dafür kein Feld, eine dort erstellte Regel schickt
also keine E-Mail. Eine Regel, die mit `neodesk automation rule-create`
erstellt wird, nimmt die Adressen in `notify_emails`, durch Kommas getrennt;
siehe die [Befehlsreferenz](/docs/command-line/reference/automation). Die
E-Mail geht über den Mailserver unter **Einstellungen**, **E-Mail** (siehe
[E-Mail-Einstellungen](/docs/console/settings/email)) hinaus, in
der Sprache und Zeitzone des Kontos jedes Empfängers.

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
Die NeoDesk-Desktop-App holt diese Befehle nicht ab, auf einem Computer mit
der App bleiben sie also **Ausstehend**. Um ein Skript auf Computern mit der
App auszuführen, nimm eine Aufgabe unter
[Flottenaufgaben](/docs/console/fleet-tasks#tasks).
:::
