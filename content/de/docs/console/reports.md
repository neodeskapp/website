---
title: Berichte
description: Zusammenfassungen zu Geräten, App-Nutzung, Sicherheit, Tickets, Netzwerk, Inventar und Alarmen erstellen, speichern und nach Zeitplan mailen.
order: 8.2
---

**Berichte** macht aus dem, was die Konsole aufgezeichnet hat, Zusammenfassungen:
wie viele Geräte es gibt, welche Apps genutzt werden, gesperrte Geräte und
Einträge im Audit-Protokoll, Tickets, überwachte Hosts, Inventar und Alarme.
Erstelle einen Bericht für einen Zeitraum, lies ihn auf der Seite, lade ihn
herunter oder speichere eine Kopie, um ihn später wieder zu lesen. Ein
gespeicherter Bericht kann auch nach Zeitplan per E-Mail rausgehen.

Öffne **Verwalten**, **Berichte und Protokoll**, **Berichte**.

![Die Seite Berichte mit den sieben Berichten unter Bericht erstellen und vier gespeicherten Berichten in der Seitenspalte](shot:reports)

Die Arbeitsberichte, die Operatoren nach abgerechneten Sitzungen schreiben,
stehen nicht hier, sondern auf der Seite [Abrechnung](/docs/console/billing#reports).

## Wer sie nutzen darf {#who-can-use-it}

Die Seite braucht **Audit-Protokoll ansehen**, das Konten mit den Rollen
Super-Admin, Serveradministrator, Globaler Administrator und Betrachter
standardmäßig haben. Einen Bericht erstellen und ihn als CSV herunterladen zählen
für den [Konsolenzugriff](/docs/people/permissions#console-access) als
Änderungen: Ein Konto, dessen Zugriff auf Berichte **Lesen** ist, sieht die
Seite und die gespeicherten Berichte, kann aber keinen Bericht erstellen. Kopien
speichern und löschen und ihre Zeitpläne ändern dürfen nur Konten mit den Rollen
Super-Admin, Administrator und Globaler Administrator.

## Einen Bericht erstellen {#generate-a-report}

Wähle unter **Bericht erstellen** den **Zeitraum** mit **Von** und **Bis**, oder
lass beide leer für den gesamten Zeitraum. Der Zeitraum gilt für App-Nutzung,
Sicherheitsereignisse, Tickets, Netzwerkprüfungen und Alarme. Die Berichte zu
Geräten und Inventar zeigen immer den aktuellen Stand. Klicke dann neben dem
Bericht, den du brauchst, auf **Erstellen**:

| Bericht | Inhalt |
|---|---|
| **Geräte** | Wie viele Geräte es gibt, wie viele online, offline oder gesperrt sind, und wie viele auf jeder Plattform laufen |
| **App-Nutzung** | Geräte mit Aktivität, Tagesberichte, aktive Zeit und Leerlaufzeit und die meistgenutzten Apps mit ihrer Zeit und ihren App-Sitzungen, von Geräten mit Aktivitätserfassung |
| **Sicherheit** | Ereignisse aus dem Schutz vor Datenabfluss (blockiert und nur protokolliert), die gesperrten Geräte mit ihrem Grund und die letzten Einträge im Audit-Protokoll |
| **Tickets** | Tickets nach Status sowie nach Kategorie und Priorität |
| **Netzwerkprüfungen** | Welche [überwachten Hosts](/docs/console/network-monitoring) erreichbar, nicht erreichbar oder noch nicht geprüft sind, mit Prüfung, Antwortzeit und letzter Prüfung |
| **Inventar** | Geräte mit [Inventar](/docs/console/inventory), ihre Betriebssysteme und der durchschnittliche Arbeitsspeicher |
| **Alarme** | Die [Alarmregeln](/docs/console/alerts-and-automation), wie viele davon aktiv sind, und die Alarme, die jede Regel ausgelöst hat |

Der Bericht erscheint unter der Liste, mit einer Zeile, wann er erstellt wurde
und für welchen Zeitraum. Er wird erst aufbewahrt, wenn du ihn speicherst.

![Ein erstellter Bericht zu Geräten: 31 Geräte, wie viele online, offline und gesperrt sind, und eine Tabelle der Plattformen](shot:reports-devices)

**Rohdaten (JSON)** unter dem Bericht zeigt die Daten so, wie der Server sie
geschickt hat.

### Gerätefelder in Berichten {#device-fields-in-reports}

Hat der Server [Gerätefelder](/docs/console/device-fields), hat **Bericht erstellen** einen Abschnitt **Gerätefelder** für die Berichte **Geräte** und **Sicherheit**:

- **Spalten**: die Felder, die Spalten der Geräteliste des Berichts werden, also der Liste der Geräte in **Geräte** und der gesperrten Geräte in **Sicherheit**. Bis zu 20.
- **Geräte gruppieren nach**: ein Feld für den Bericht **Geräte**. Der Bericht beginnt dann mit einer Tabelle der Gruppen, zum Beispiel **Geräte nach Customer**, mit der Zahl der Geräte jeder Gruppe und wie viele davon online, offline und gesperrt sind. Geräte ohne Wert zählen unter **Kein Wert**. Die Geräteliste darunter, **Geräte mit ihren Feldern**, ist nach der Gruppe sortiert.

![Ein Bericht Geräte, gruppiert nach Customer: vier Kunden und Kein Wert mit ihren Gerätezahlen und darunter die Geräte mit Customer, Contract end und Location](shot:reports-fields)

Der Bericht zeigt nur Felder, die du sehen kannst. Der CSV-Download und das JSON enthalten die Feldspalten auch.

## Herunterladen und speichern {#download-and-save}

- **Herunterladen** bietet den Bericht **Als JSON** an, mit allen Teilen, oder
  **Als CSV (Haupttabelle)**, die Haupttabelle des Berichts für eine
  Tabellenkalkulation. Eine gespeicherte Kopie lässt sich nur als JSON
  herunterladen. Die CSV-Datei ist nach dem Typ des Berichts und dem Tag in der
  Zeitzone des Servers benannt, etwa `devices-report-2026-12-02.csv`.
- **Bericht speichern** fragt nach einem **Namen** und legt eine Kopie ab. Die
  Kopie bleibt, wie der Bericht war; spätere Änderungen fließen nicht in sie ein.

**Gespeicherte Berichte** in der Seitenspalte listet die Kopien mit ihrer Art
und der Angabe, wer sie wann gespeichert hat. **Öffnen** zeigt eine Kopie
wieder an. **Bericht löschen** im Menü einer Kopie löscht sie endgültig.

## Einen Bericht nach Zeitplan mailen {#mail-a-report-on-a-schedule}

Ein gespeicherter Bericht kann jeden Tag, jede Woche oder jeden Monat per
E-Mail rausgehen. Öffne die Kopie unter **Gespeicherte Berichte**; ihr Abschnitt
**Zeitplan** steht unter dem Bericht. Den Abschnitt sehen Konten mit den Rollen
Super-Admin, Administrator und Globaler Administrator.

![Der Abschnitt Zeitplan eines gespeicherten Berichts: jeden Monat am 1. um 08:00, zwei Konten und eine weitere Adresse als Empfänger und das Format CSV](shot:reports-schedule)

- **Wie oft**: **Jeden Tag**, **Jede Woche** mit einem **Wochentag** oder
  **Jeden Monat** mit einem **Tag im Monat**. In einem Monat mit weniger Tagen
  geht der Bericht an dessen letztem Tag raus.
- **Uhrzeit** gilt in der Zeitzone des Servers, die das Feld nennt.
- **Konten** bekommen die Mail an ihre eigene Adresse und in ihrer Sprache. Ein
  Konto ohne Adresse ist markiert und bekommt nichts. **Weitere Adressen** nimmt
  jede andere Adresse; diese Mails sind in der Standardsprache der Konsole.
- **Format**: die Haupttabelle des Berichts als CSV-Datei im Anhang der Mail.
  Ein Bericht über mehrere Tage ist nach seinem ersten und letzten Tag benannt,
  etwa `tickets-report-2026-11-01--2026-11-30.csv`. Berichte haben kein PDF.
- **Gerätefelder**: die Spalten und die Gruppierung eines Berichts **Geräte**
  oder **Sicherheit**, wie unter
  [Gerätefelder in Berichten](#device-fields-in-reports). Ein Feld, das der
  Besitzer des Zeitplans nicht mehr sehen darf, fehlt, und der Bericht geht
  trotzdem raus.

Der Zeitraum folgt dem Zeitplan. Eine tägliche Mail deckt den Vortag ab, eine
wöchentliche die sieben Tage vor dem Tag, an dem sie rausgeht, und eine
monatliche den letzten vollen Monat, egal an welchem Tag. Die Mail enthält einen
Link zurück zum gespeicherten Bericht.

**Zeitplan speichern** macht dich zum Besitzer des Zeitplans. Der Bericht wird
so erstellt, wie dein Konto ihn sieht; Empfänger bekommen also nie Geräte, die
du selbst nicht siehst. Wird das Konto des Besitzers deaktiviert oder gelöscht
oder darf es keine Berichte mehr lesen, schaltet sich der Zeitplan ab und sagt
warum; speicherst du ihn erneut, läuft er unter deinem Konto.

**Jetzt senden** mailt den Bericht sofort, für den Zeitraum, den ein Lauf in
diesem Moment abdeckt, auch wenn der Zeitplan aus ist. **Zeitplan entfernen**
beendet ihn. Wer den gespeicherten Bericht löscht, entfernt auch seinen
Zeitplan.

Der Abschnitt zeigt, wann die nächste Mail rausgeht und wann die letzte
rausging. Ein fehlgeschlagener Versand steht dort mit dem Grund, zum Beispiel
einer Adresse, die der Mailserver abgelehnt hat, und im
[Audit-Protokoll](/docs/console/activity). Ein Bericht geht pro Zeitraum
einmal raus, auch wenn mehrere Server eine Datenbank teilen. Nach einem Ausfall
schickt die Konsole den letzten verpassten Bericht einmal und lässt die älteren
aus.

Solange [E-Mail](/docs/console/settings/email) nicht eingerichtet ist, hat der
Abschnitt kein Formular und sagt, was fehlt.

## Verlauf {#trends}

Unter den Berichten zeigt **Verlauf** zwei Diagramme der letzten 14 Tage:
Fernsitzungen pro Tag, mit dem Tag mit den meisten Sitzungen und der
durchschnittlichen Dauer, und eingegangene und erledigte Hilfeanfragen.
**Zahlen anzeigen** unter jedem Diagramm listet die Werte als Tabelle. Es sind
dieselben Diagramme wie im Widget **Verlauf** auf
[der Startseite](/docs/console/overview#trends).

## Über die Kommandozeile {#from-the-command-line}

`neodesk reports` erstellt dieselben Berichte, schreibt die Haupttabelle als CSV
und verwaltet gespeicherte Kopien und ihre Zeitpläne. `--fields` und
`--group-by` nehmen Gerätefelder auf, und `reports device-fields` listet die
Felder, die du wählen kannst. Für Zeitpläne: `schedule-set` legt einen
fest, `schedule-send` mailt den Bericht sofort. Siehe
[neodesk reports](/docs/command-line/reference/reports).
