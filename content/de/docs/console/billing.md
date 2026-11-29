---
title: Abrechnung
description: Supportpakete mit enthaltener Zeit pro Monat, die Gerätegruppen, denen sie zugewiesen sind, abgerechnete Remote-Sitzungen und die Arbeitsberichte danach.
order: 8.4
---

**Abrechnung** rechnet Remote-Sitzungen auf Supportpakete an. Ein Paket legt
fest, wie viel Supportzeit ein Kunde pro Monat bekommt, in welchen Schritten
Sitzungen abgerechnet werden und was eine Stunde über der enthaltenen Zeit
kostet. Du weist das Paket einer Gerätegruppe zu, und jede Remote-Sitzung auf
einem Gerät dieser Gruppe zählt darauf. Nach einer Sitzung kann der Operator
einen Arbeitsbericht schreiben.

Öffne **Aktivität**, dann **Abrechnung**; der Eintrag liegt unter **2 weitere
anzeigen**. Die Seite hat drei Tabs: **Pakete**, **Sitzungen** und
**Berichte**. Die Konsole kennzeichnet die Abrechnung als frühe Funktion, die
sich noch ändern kann.

![Der Tab Pakete der Abrechnung mit drei Supportpaketen, ihrem Verbrauch in diesem Monat und den Paketzuweisungen darunter](shot:billing-packages)

## Wer sie nutzen darf {#who-can-use-it}

| Berechtigung | Was sie erlaubt | Rollen, die sie standardmäßig haben |
|---|---|---|
| **Abrechnung ansehen** | **Abrechnung** öffnen und Pakete, Zuweisungen und Sitzungen lesen | Super-Admin, Globaler Administrator, Remote-Operator |
| **Abrechnungspakete und Verträge verwalten** | Pakete anlegen, ändern und löschen, sie zuweisen, Zuweisungen aussetzen, die Abrechnungseinstellungen ändern | Super-Admin, Globaler Administrator |
| **Arbeitsberichte schreiben** | Den Arbeitsbericht einer Sitzung schreiben, die das Konto geöffnet hat | Super-Admin, Globaler Administrator, Remote-Operator |
| **Abrechnungsdaten exportieren** | Sitzungen und Arbeitsberichte als CSV oder PDF herunterladen | Super-Admin, Globaler Administrator |

Für den Arbeitsbericht der Sitzung eines anderen Kontos braucht es zusätzlich
**Benutzer bearbeiten**. Die Berechtigungen einer Rolle änderst du auf der Seite
[Berechtigungen](/docs/people/permissions).

## Wie Sitzungen gezählt werden {#how-sessions-are-counted}

- **Welches Paket gilt.** Wenn sich jemand mit einem Gerät verbindet, sucht der
  Server eine gültige Zuweisung: eine für das Gerät selbst, dann eine für eine
  Gerätegruppe, in der das Gerät ist, dann eine für die Organisation des
  Geräts. Die Konsole weist Pakete Gerätegruppen zu; Zuweisungen an ein
  einzelnes Gerät oder eine Organisation stammen aus älteren Daten oder der
  API. Einem Ordner lässt sich kein Paket zuweisen.
- **Wann eine Sitzung zählt.** Der Server beginnt zu zählen, sobald das Relay
  beide Seiten verbunden hat, und hört auf, wenn die Relay-Verbindung endet.
  Sitzungen im Browser laufen immer über das Relay. NeoDesk Desktop oder ein RustDesk-Client, der sich
  direkt mit dem anderen Computer verbindet, ohne Relay, wird nicht gezählt.
- **Rundung.** Jede Sitzung wird auf den Schritt des Pakets aufgerundet, zum
  Beispiel auf volle 15 Minuten. Ein Paket ohne Schritt nimmt
  `BILLING_ROUNDING_MINUTES` aus der Konfiguration des Servers, standardmäßig
  1 Minute.
- **Enthaltene Zeit und Mehrzeit.** Eine Sitzung verbraucht zuerst die in diesem
  Monat noch enthaltene Zeit. Was darüber hinausgeht, ist Mehrzeit und wird mit
  dem Preis pro zusätzlicher Stunde abgerechnet. Eine Zuweisung kann einen
  eigenen Preis für die Mehrzeit und einen Stundensatz für die enthaltene Zeit
  haben; die Beträge der Sitzung werden damit gerechnet.
- **Der Monat.** Um Mitternacht am 1. in der Zeitzone für die Abrechnung
  beginnt die enthaltene Zeit jeder Zuweisung wieder mit dem Wert des Pakets.
  Eine Sitzung über Mitternacht wird auf beide Monate aufgeteilt. Die Zeitzone
  liegt unter **Einstellungen**, **Zeit**; siehe
  [Zeiteinstellungen](/docs/console/settings/time).
- **Nach der Sitzung.** Eine beendete Sitzung ist **Abgeschlossen**, oder
  **Bericht fehlt**, wenn der Server mit `BILLING_REQUIRE_WORK_REPORT=Y` läuft.
  Das Speichern ihres Arbeitsberichts schließt sie ab.

Der Server lehnt eine Sitzung zu einem Gerät ab, dessen Zuweisung **Pausiert**
ist. Er lehnt auch Sitzungen zu Geräten mit Paket ab, solange die Serveruhr
nicht synchronisiert ist und **Synchronisierte Uhr für abrechenbare Sitzungen
erforderlich** eingeschaltet ist (siehe
[Zeiteinstellungen](/docs/console/settings/time#clock-synchronisation)). Die
Seite Abrechnung zeigt dann "Die Serveruhr ist nicht synchronisiert.
Abrechenbare Sitzungen können blockiert werden, bis sie es ist."

## Pakete {#packages}

**Support-Pakete** listet jedes Paket mit **Firma** (den Organisationen, denen
es zugewiesen ist), **Geräte**, **Enthaltene Zeit**, **Verbraucht in diesem
Monat** und **Preis pro zusätzlicher Stunde**. **Monatsvorschau**, oder ein
Klick auf die Zeile, zeigt den Verbrauch des Pakets in einem Monat: verbrauchte
und verbleibende Zeit, Mehrverbrauch und die Summe des Monats, in der Zeitzone
für die Abrechnung. **Älterer Monat** und **Neuerer Monat** blättern durch die
Monate, die der Server aufbewahrt hat.

### Ein Paket anlegen {#create-a-package}

Klicke oben auf der Seite auf **Neues Paket**.

![Das Fenster für ein neues Supportpaket mit Name, Beschreibung, enthaltener Zeit pro Monat, Rundung und Preis pro zusätzlicher Stunde](shot:billing-package-sheet)

| Feld | Was es bewirkt |
|---|---|
| **Name** | Steht in der Paketliste und beim Zuweisen. |
| **Beschreibung** | Optional, steht unter dem Namen in der Liste. |
| **Enthaltene Zeit pro Monat** und **Einheit** | Die Zeit, die das Paket jeden Monat abdeckt, in **Stunden** oder **Minuten**. 0 heißt, jede Sitzung wird als Mehrzeit abgerechnet. Anfangs 10 Stunden. |
| **Abrechnung in Schritten von (Minuten)** | Jede Sitzung wird auf so viele Minuten aufgerundet: 5, 10, 15, 20, 30 oder **Eigener Wert**. Anfangs 10. |
| **Preis pro zusätzlicher Stunde** und **Währung** | Der Preis jeder Stunde über der enthaltenen Zeit, mit einem Währungscode aus drei Buchstaben wie EUR. |

**Paket erstellen** speichert es. Das Zeilenmenü eines Pakets hat
**Bearbeiten** und **Paket löschen**. Ein Paket, das noch zugewiesen ist, lässt
sich nicht löschen; entferne zuerst seine Zuweisungen.

### Ein Paket zuweisen {#assign-a-package}

**Paketzuweisungen** listet, wer welches Paket bekommt, mit der in diesem Monat
verbleibenden Zeit (**Verbleibend**), dem **Status** und der **Gültigkeit**. Klicke auf
**Paket zuweisen**, wähle die Gerätegruppe und das Paket und klicke auf
**Zuweisen**. Diese Felder sind optional, und leere Felder nehmen die Werte des
Pakets:

- **Verbleibende Minuten**: die Zeit, die von der enthaltenen Zeit dieses
  Monats übrig ist.
- **Stundensatz**: der Preis pro Stunde innerhalb der enthaltenen Zeit.
- **Eigener Preis pro zusätzlicher Stunde**: ersetzt den Preis des Pakets nur
  für diese Gruppe.
- **Gültig ab** und **Gültig bis**: ohne Daten gilt die Zuweisung ab jetzt und
  ohne Enddatum.

Ein Paket kannst du einer Gruppe auch in [der Geräteliste](/docs/console/devices)
geben: Wähle im Menü der Gruppe **Abrechnung**, um ein vorhandenes Paket
zuzuweisen oder in einem Schritt ein neues anzulegen und zuzuweisen.

Das Zeilenmenü einer Zuweisung hat **Bearbeiten**, **Aussetzen** oder
**Aktivieren** und **Zuweisung entfernen**. Beim Bearbeiten bleiben Gruppe und
Paket, und du änderst die übrige Zeit, die Preise und die Daten. Eine
ausgesetzte Zuweisung sperrt Remote-Sitzungen zu den Geräten der Gruppe, bis du
sie wieder aktivierst. Nachdem du eine Zuweisung entfernt hast, zählen
Sitzungen auf diesen Geräten nicht mehr auf das Paket.

### Abrechnungseinstellungen {#billing-settings}

**Abrechnungseinstellungen** am Ende des Tabs Pakete öffnet sich mit einem
Klick. Dort liegen die E-Mail-Benachrichtigungen für [Hilfeanfragen](/docs/console/help-requests) und ein Link
zu den Einstellungen der Serveruhr:

| Einstellung | Was sie bewirkt |
|---|---|
| **E-Mail bei neuen Hilfeanfragen senden** | Eine Mail geht raus, wenn ein Gerät um Hilfe bittet. |
| **Zugewiesene Operatoren des Geräteordners oder der Gruppe benachrichtigen** | Die Mail geht an die Operatoren, die den Ordner oder die Gruppe des Geräts haben. |
| **Warn-E-Mail verwenden, wenn keine Operator-Adresse verfügbar ist** | Bekommt kein Operator die Mail, geht sie an die **Warn-E-Mail** unter **Einstellungen**, **E-Mail**. |
| **Ordnernamen in den E-Mail-Betreff aufnehmen** | Der Betreff nennt den Ordner des Geräts, damit sich Mails danach sortieren lassen. |

Alle vier sind anfangs eingeschaltet. Keine Mail geht raus, bevor ein
Mailserver eingerichtet ist; siehe [E-Mail-Einstellungen](/docs/console/settings/email).

## Sitzungen {#sessions}

**Sitzungen** listet jede abgerechnete Sitzung, die neuesten zuerst, und lädt
alle 30 Sekunden neu, solange der Tab auf dem Bildschirm ist.

![Der Tab Sitzungen mit zehn abgerechneten Sitzungen, ihrer abgerechneten Zeit, dem Status und dem Arbeitsbericht](shot:billing-sessions)

Filtere nach **Organisation**, **Status** (**Aktiv**, **Bericht fehlt**,
**Abgeschlossen**) und **Gerät**, der ID des Geräts. Die Spalten sind **Gerät**,
**Operator**, **Beginn**, **Ende**, **Abgerechnete Zeit**, **Status** und
**Bericht**. Eine laufende Sitzung zeigt "Läuft noch" und "Wird am Ende
berechnet". **Details** öffnet die Sitzung: gemessene und abgerechnete Zeit,
wie viel aus der enthaltenen Zeit kam und wie viel Mehrzeit ist, die Beträge
und ihren Arbeitsbericht.

**Exportieren**, für Konten mit **Abrechnungsdaten exportieren**, lädt
**Sitzungen (CSV)** mit den aktuellen Filtern herunter, und **Arbeitsberichte
(CSV)** oder **Arbeitsberichte (PDF)** für die gewählte Organisation.

## Berichte {#reports}

Der Tab **Berichte** zeigt, was noch zu tun ist:

- **Warten auf einen Bericht** listet die beendeten Sitzungen ohne
  Arbeitsbericht, in allen Organisationen. Ein Klick öffnet das Berichtsformular,
  oder die Details der Sitzung für Konten ohne **Arbeitsberichte schreiben**.
- **Enthaltene Zeit in diesem Monat** zeigt für jede Zuweisung, wie viel der
  enthaltenen Zeit Sitzungen verbraucht haben, und kennzeichnet ausgesetzte.

![Der Tab Berichte der Abrechnung mit zwei Sitzungen, die auf einen Bericht warten, und der enthaltenen Zeit, die jede Zuweisung in diesem Monat verbraucht hat](shot:billing-reports)

## Einen Arbeitsbericht schreiben {#write-a-work-report}

Klicke in der Zeile einer Sitzung auf **Bericht schreiben**. Das Formular fragt
nach:

- **Kategorie**: **Software**, **Hardware**, **Netzwerk**, **Konto und
  Zugang**, **Sonstiges** oder **Keine Kategorie**.
- **Ticket-Referenz**: optional.
- **Durchgeführte Arbeit**: was du getan hast. Das Feld ist Pflicht.

**Bericht speichern** legt den Bericht ab und schließt die Sitzung ab. Eine
Sitzung hat einen Arbeitsbericht; danach lässt er sich nicht mehr ändern.

In [NeoDesk Viewer](/docs/console/remote-in-browser), der im Browser läuft, bekommen Konten mit
**Arbeitsberichte schreiben** das Formular in der Sitzungsleiste, wenn eine
abgerechnete Sitzung endet; **Vorerst überspringen** schiebt es auf. Mit
**Arbeitsbericht** im Menü des Viewers während der Sitzung öffnet sich das
Formular, wenn die Sitzung endet.

## Über die Kommandozeile {#from-the-command-line}

`neodesk billing` deckt dasselbe ab: Pakete, Zuweisungen (Verträge), Sitzungen,
Arbeitsberichte, die Exporte und die Uhr. Siehe
[neodesk billing](/docs/command-line/reference/billing).
