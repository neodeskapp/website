---
title: Einstellungen
description: Die Tabs unter Einstellungen in der Konsole, wer sie öffnen darf, wie Änderungen gespeichert werden und wo jeder beschrieben ist.
order: 30
---

**Einstellungen** in der Seitenleiste enthält die serverweiten Einstellungen
der Konsole. Jeder Tab ist eine eigene Seite, unter `/settings?tab=` und dem
Namen des Tabs. Diese Seite listet die Tabs und sagt, wo jeder beschrieben ist;
die Seiten darunter behandeln Darstellung, Branding, E-Mail, Zeit,
Aufzeichnungen, Benachrichtigungskanäle und Webhooks.

## Die Tabs {#the-tabs}

| Tab | Was er enthält | Beschrieben in |
|---|---|---|
| **Allgemein** | Die Adressen, die Clients nutzen, und wie sie sich verbinden | [Die Adressen prüfen, die Clients bekommen](/docs/operations/reverse-proxy-tls#check-the-addresses-clients-get) |
| **Anmeldung** | Wie lange RustDesk-Apps angemeldet bleiben, die Anmelderegeln für jedes Konto der Konsole, Passkeys, die Netzwerke, die sich anmelden dürfen, und die Sicherheits-Mails | [Anmeldung](/docs/operations/security#sign-in), [Erlaubte Netzwerke](/docs/operations/security#allowed-networks), [Zwei-Faktor-Anmeldung](/docs/people/two-factor), [Passkeys](/docs/people/passkeys#settings) |
| **Verzeichnis (LDAP)** | Anmeldung mit einem Verzeichnis wie Active Directory | [LDAP und Active Directory](/docs/people/ldap) |
| **Single Sign-on** | Anmeldung über einen OpenID-Connect- oder SAML-2.0-Anbieter und das Ausschalten der Anmeldung mit Passwort | [Single Sign-on mit OIDC](/docs/people/oidc), [Single Sign-on mit SAML](/docs/people/saml) |
| **Beitritt** | Wie ein neues Gerät auf den Server kommt, und was Personen standardmäßig von Geräten sehen | [Beitrittsanfragen](/docs/console/enrollment) |
| **Darstellung** | Das Design und seine Farben, Schriften und der Hintergrund | [Darstellungs-Einstellungen](/docs/console/settings/appearance) |
| **Branding** | Dein Name und Logo, die Anmelde- und die Downloadseite und die Client-App | [Branding-Einstellungen](/docs/console/settings/branding) |
| **E-Mail** | Der Mailserver, Absender und Fußzeile der Mails und eine Vorschau jeder Mail | [E-Mail-Einstellungen](/docs/console/settings/email) |
| **Zeit** | Die Zeitzone für die Abrechnung und der Uhrzeitabgleich | [Zeiteinstellungen](/docs/console/settings/time) |
| **MeshCentral** | MeshAgent-Geräte: der Zustand, die Mesh-Gruppen und die .msh-Datei | [MeshAgent-Geräte](/docs/console/meshagent) |
| **Schnellhilfe** | Das Rückmeldeformular nach einer Schnellhilfe-Sitzung | [Rückmeldung nach der Schnellhilfe](/docs/console/quick-support/feedback) |
| **Aufzeichnungen** | Wer aufgezeichnet wird, das Wasserzeichen, und wie lange und wo Aufzeichnungen bleiben | [Aufzeichnungseinstellungen](/docs/console/settings/recordings) |
| **Integrationen** | Webhooks und Benachrichtigungskanäle für Slack, Microsoft Teams, Discord, ntfy, Gotify und Pushover | [Webhooks](/docs/console/settings/webhooks), [Benachrichtigungskanäle](/docs/console/settings/notification-channels) |
| **Gerätefelder** | Die Felder, die jedes Gerät hat, etwa der Kunde oder das Vertragsende | [Gerätefelder](/docs/console/device-fields) |

Sicherungen, Updates und die Konfigurationsdateien sind Seiten des Bereichs
**Server**; siehe [Backup und Wiederherstellung](/docs/operations/backup) und
[Aktualisieren](/docs/operations/updating).

## Wer sie öffnen darf {#who-can-open-them}

**Allgemein**, **Darstellung** und **Branding** öffnen sich für jedes Konto.
Jeder andere Tab braucht **Servereinstellungen ändern**, das Konten mit den
Rollen Super-Admin und Serveradministrator standardmäßig haben, außer
**Gerätefelder**, der **Gerätefelder bearbeiten** braucht. Auf
**Allgemein** sehen Personen ohne diese Berechtigung weniger.

**Darstellung** und **Branding** ändern braucht **Darstellung und Branding
ändern**, das Konten mit den Rollen Super-Admin und Globaler Administrator
standardmäßig haben. Ohne diese Berechtigung zeigen beide Tabs ihre
Einstellungen, ohne dass du sie ändern kannst.

## Änderungen speichern {#saving-changes}

Auf den meisten Tabs wartet eine Änderung, bis du sie speicherst. Die geänderte
Zeile sagt "Geändert, nicht gespeichert" mit **Änderung zurücknehmen**, und
eine Leiste unten zählt die nicht gespeicherten Änderungen und listet sie auf,
mit **Verwerfen** und **Änderungen speichern**. Wer die Seite mit nicht
gespeicherten Änderungen verlässt, wird vorher gefragt. Aktionen, die keine
Einstellungen sind, etwa **Verbindung testen** unter **E-Mail** oder ein
integriertes Theme unter **Darstellung** übernehmen, laufen sofort und sagen das.

Wo es darauf ankommt, sagt eine Zeile, woher ihr Wert kommt:

- "Eingebauter Standard": niemand hat ihn gesetzt.
- "Hier gesetzt": in der Konsole gespeichert. **Auf Standard zurücksetzen**
  entfernt ihn.
- "In der Umgebungsdatei gesetzt (`NAME`). Speichern hier ersetzt den Wert.":
  Der Wert kommt aus der env-Datei des Servers, bis du hier einen speicherst.
- "In der Umgebungsdatei gesetzt (`NAME`), dort ändern": Die env-Datei legt den
  Wert fest, und die Zeile lässt sich nicht ändern.

Die env-Datei beschreibt [Konfiguration](/docs/operations/configuration).

## Eine Einstellung finden {#finding-a-setting}

**Einstellungen durchsuchen…** oben auf jedem Tab findet eine Einstellung auf
jedem Tab, und auch die Suche in der oberen Leiste findet Einstellungen.
Darstellung und Branding haben außerdem einen Filter für die eigenen Zeilen und
Links zu jedem ihrer Abschnitte.
