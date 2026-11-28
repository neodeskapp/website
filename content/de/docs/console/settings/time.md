---
title: Zeiteinstellungen
description: Die Zeitzone wählen, in der ein Abrechnungsmonat beginnt, und die Zeitserver, mit denen der Server seine Uhr vergleicht.
order: 4
---

**Einstellungen**, **Zeit** enthält zwei Dinge, von denen die Abrechnung
abhängt: die Zeitzone, in der ein Abrechnungsmonat beginnt und endet, und wie
der Server seine Uhr richtig hält. Der Tab braucht **Servereinstellungen
ändern**, das Konten mit den Rollen Super-Admin und Serveradministrator
standardmäßig haben.

![Der Tab Zeit mit der Zeitzone für die Abrechnung, den Zeitservern und daneben dem aktuellen Abrechnungszeitraum und der Serveruhr](shot:settings-time)

Auf einem unter Linux oder Windows installierten Server liegen die Werte in der
env-Datei des Servers, die die Konsole beim Speichern schreibt. In Docker
bewahrt der Server sie in seiner Datenbank auf. Jede Zeile sagt, woher ihr Wert
kommt, und hat **Auf Standard zurücksetzen**, sobald er hier gesetzt ist.

## Zeitzone für die Abrechnung {#billing-time-zone}

**Zeitzone** legt fest, wann ein Abrechnungsmonat beginnt und endet. Um
Mitternacht am 1. in dieser Zeitzone schließt der Abrechnungszeitraum, und ein
neuer beginnt; Sitzungen, die dann offen sind, werden nicht unterbrochen, und
ihre Zeit wird auf beide Monate aufgeteilt. Die Zeile zeigt die Abweichung der
Zone und die Uhrzeit dort.

- **Zeitzone des Servers verwenden** wählt die Zone, in der der Server läuft.
- **Meine Zeitzone steht nicht in der Liste** nimmt einen Namen wie
  `Europe/Berlin` oder `America/New_York`, der die Auswahl in der Liste ersetzt.

Ohne Auswahl nimmt der Server seine eigene Zeitzone, oder UTC, wenn er keine
hat. In der env-Datei heißt die Einstellung `BILLING_TIMEZONE`.

**Abrechnungszeitraum** neben dem Formular zeigt den aktuellen Zeitraum und
wann der nächste beginnt, in der Zone aus dem Formular, auch vor dem Speichern.
**Abrechnungspakete** führt zur [Abrechnung](/docs/console/billing).

## Uhrzeitabgleich {#clock-synchronisation}

Abgerechnete Sitzungszeiten sind nur so gut wie die Uhr des Servers. Alle 60
Sekunden fragt der Server die Zeitserver nach der Zeit und vergleicht sie mit
seiner eigenen Uhr.

| Einstellung | Standard | Was sie bewirkt |
|---|---|---|
| **Zeitserver** | pool.ntp.org, time.google.com, time.cloudflare.com | Ein Hostname oder eine IP-Adresse pro Zeile, ohne Port. **Zeitserver hinzufügen** legt eine Zeile an. (`NTP_SERVERS`) |
| **Synchronisierte Uhr für abrechenbare Sitzungen erforderlich** | An | Solange die Serveruhr nicht synchronisiert ist, lehnt der Server Remote-Sitzungen zu Geräten mit Supportpaket ab. Andere Geräte betrifft das nicht. (`BILLING_REQUIRE_SYNCED_CLOCK`) |
| **Erlaubte Abweichung (Millisekunden)** | 2000 | Wie weit die Serveruhr abweichen darf, bevor sie als nicht synchronisiert gilt, von 1 bis 600000. Unter **Erweitert**. (`BILLING_MAX_CLOCK_SKEW_MS`) |
| **Dem Uhrzeitabgleich des Betriebssystems vertrauen** | Unter Linux an, sonst aus | Wenn die Zeitserver nicht erreichbar sind, etwa hinter einer Firewall, die NTP sperrt, nimmt der Server den Abgleichstatus des Betriebssystems. Unter **Erweitert**. (`BILLING_TRUST_OS_NTP`) |

**Zeiteinstellungen speichern** legt den Tab ab. In Docker übernimmt der Server
ihn sofort. Ein unter Linux oder Windows installierter Server liest die
env-Datei nur beim Start, deshalb bittet die Konsole um einen Neustart, der
offene Sitzungen kurz unterbrechen kann.

**Serveruhr** neben dem Formular sagt, ob die Uhr für die Abrechnung
synchronisiert ist, mit **Abweichung**, **NTP-Quelle**, ob die Uhr des
Betriebssystems synchronisiert ist, und **Letzter Fehler**. **Jetzt prüfen**
fragt die Zeitserver sofort.

Die Zeitserver bekommen nur NTP-Abfragen auf UDP-Port 123. Damit sie in deinem
Netz bleiben, setz deinen eigenen Zeitserver auf die Liste; siehe
[Datenschutz](/docs/project/privacy).
