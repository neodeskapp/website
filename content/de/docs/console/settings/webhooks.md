---
title: Webhooks
description: Die Ereignisse des Servers als signiertes JSON an eine Adresse von dir senden, die Signatur prüfen und jede Zustellung im Protokoll sehen.
order: 7
---

Ein Webhook sendet die Ereignisse, die du wählst, an eine Adresse von dir, als
JSON POST, signiert mit einem Geheimnis, das nur der Server und dein Empfänger
kennen. Ein Skript, ein Ticketsystem oder ein Automatisierungswerkzeug kann
dann auf einen Alarm, ein neues Gerät oder eine Hilfeanfrage reagieren.
Webhooks findest du unter **Einstellungen**, **Integrationen**, im Abschnitt
**Webhooks** über den
[Benachrichtigungskanälen](/docs/console/settings/notification-channels). Der
Tab braucht **Servereinstellungen ändern**, das Konten mit den Rollen
Super-Admin und Serveradministrator standardmäßig haben.

![Der Tab Integrationen mit drei Webhooks, von denen der Server einen ausgeschaltet hat, und sechs Benachrichtigungskanälen](shot:settings-integrations)

## Einen Webhook hinzufügen {#add-a-webhook}

Klicke auf **Webhook hinzufügen** und fülle aus:

- **Name**: wofür der Webhook ist, höchstens 80 Zeichen.
- **Adresse**: wohin die Ereignisse gehen, beginnend mit `https://` oder
  `http://`. Adressen in deinem eigenen Netzwerk funktionieren; siehe
  [Adressen, die der Server ablehnt](#addresses-the-server-refuses).
- **Ereignisse**: die Ereignisse, die dieser Webhook bekommt, einzeln oder
  gruppenweise angehakt; siehe [Ereignisse](#events).
- **Welche Geräte**: **Alle Geräte**, **Eine Organisation** oder **Eine
  Gerätegruppe**; siehe [Einschränkung](#scope).
- **Eigene Header**: gehen mit jeder Zustellung mit; siehe
  [Eigene Header](#custom-headers).
- **Ein**: Wenn aus, sendet der Server nichts und verwirft die Ereignisse für
  den Webhook.

Klicke auf **Webhook hinzufügen**. Der Server erstellt das
Signaturgeheimnis und zeigt es einmal an, unter **Webhook hinzugefügt: Kopiere
sein Signaturgeheimnis**. Trag es jetzt in deinen Empfänger ein; die Konsole
kann es nicht noch einmal zeigen.

Das Menü der Zeile hat **Ändern**, **Test senden**, **Zustellprotokoll**,
**Neues Geheimnis**, **Ausschalten** oder **Einschalten** und **Löschen**.
Änderungen gelten ab dem nächsten Ereignis.

## So sieht eine Zustellung aus {#what-a-delivery-looks-like}

Jedes Ereignis ist ein POST mit diesem JSON als Body:

```json quoted
{
  "version": 1,
  "delivery_id": "dlv_efc1643f-2847-4b68-a339-b94fbe5f629d",
  "event": {
    "id": "evt_9628bdb3-3e38-4255-8b0e-932f3bd1734d",
    "type": "alert.raised",
    "occurred_at": "2026-11-30T01:02:12.082Z",
    "organization_id": "5ece1b8c-7d7d-4698-a791-8dd054c20b27",
    "device": { "id": "900100031", "name": "reception-03" },
    "subject": "Computer offline",
    "link": "https://desk.example.com/devices?open=900100031",
    "data": {
      "message": "Computer offline: offline_duration = 763560 (gt 600)",
      "metric": "offline_duration",
      "rule_id": "3",
      "rule_name": "Computer offline",
      "severity": "critical",
      "triggered_at": "2026-11-30T01:02:11.928Z",
      "value": 763560
    }
  },
  "server": { "name": "Fernhill IT", "url": "https://desk.example.com" }
}
```

| Feld | Was es enthält |
|---|---|
| `version` | Die Version dieses Formats, heute 1. Neue Felder kommen ohne neue Version; ein Feld, das wegfällt oder umbenannt wird, erhöht sie. |
| `delivery_id` | Die Zustellung. Jeder Versuch derselben Zustellung hat dieselbe ID; **Erneut zustellen** erzeugt eine neue. |
| `event.id` | Das Ereignis. Es bleibt gleich, wenn eine Zustellung erneut zugestellt wird, nimm es also, um Doppelte zu verwerfen. |
| `event.type` | Einer der [Ereignistypen](#events). |
| `event.occurred_at` | Wann es passiert ist: RFC 3339 in UTC mit Millisekunden, wie jede Zeit in der API. |
| `event.organization_id`, `event.device` | Die Organisation und das Gerät, zu denen es gehört, wenn es eines gibt. |
| `event.device.fields` | Die Werte der [Gerätefelder](/docs/console/device-fields) des Geräts, nach Schlüssel, wenn es welche hat. Eingeschränkte Felder fehlen, und ein Webhook einer Organisation bekommt nur die Felder des Servers und seiner eigenen Organisation. Die Werte werden gelesen, wenn die Zustellung rausgeht. Syslog-Ziele mit **Format** JSON bekommen sie auch, Chat-Nachrichten und CEF-Zeilen nicht. |
| `event.subject` | Worum es geht, in wenigen Worten: der Name der Regel, der Titel des Tickets. |
| `event.link` | Der Alarm, das Gerät, das Ticket oder die Seite in der Konsole. Er ist nur dabei, wenn der Server die öffentliche Adresse der Konsole kennt, dieselbe, auf die ihre Mails verlinken (`PANEL_PUBLIC_URL`, siehe [Adressen und Ports](/docs/operations/configuration#addresses-and-ports)). |
| `event.data` | Die Einzelheiten dieser Art von Ereignis. |
| `server` | Der Name des Servers, wie **Einstellungen**, **Branding** ihn setzt, und seine Adresse. |

Die Anfrage trägt diese Header:

| Header | Wert |
|---|---|
| `Content-Type` | `application/json` |
| `User-Agent` | `NeoDesk-Webhooks/1` |
| `X-NeoDesk-Event` | Der Ereignistyp, etwa `alert.raised` |
| `X-NeoDesk-Delivery` | Die ID der Zustellung |
| `X-NeoDesk-Timestamp` | Wann die Anfrage signiert wurde, in Unix-Sekunden |
| `X-NeoDesk-Signature` | `sha256=` und die Signatur in Hex |

Antworte mit einem beliebigen 2xx-Status, um die Zustellung zu bestätigen. Der
Server wartet 15 Sekunden auf die Antwort und behält ihr erstes 1 kB für das
Zustellprotokoll.

## Die Signatur prüfen {#check-the-signature}

Die Signatur ist ein HMAC-SHA256 mit dem Signaturgeheimnis des Webhooks als
Schlüssel, gebildet aus dem Zeitstempel-Header, einem Punkt und dem rohen
Body. Berechne sie genauso, vergleiche in konstanter Zeit und lehne einen
Zeitstempel ab, der mehr als ein paar Minuten abweicht, damit niemand eine
alte Anfrage noch einmal senden kann. In Python:

```python
import hashlib
import hmac
import time


def is_from_neodesk(secret: str, timestamp: str, signature: str, body: bytes) -> bool:
    """timestamp and signature are the X-NeoDesk-Timestamp and X-NeoDesk-Signature headers,
    body the request body exactly as it arrived."""
    if not timestamp.isdigit() or abs(time.time() - int(timestamp)) > 300:
        return False
    mac = hmac.new(secret.encode(), timestamp.encode() + b"." + body, hashlib.sha256)
    return hmac.compare_digest(signature, "sha256=" + mac.hexdigest())
```

Prüfe den Body, bevor du ihn parst: JSON, das geparst und wieder geschrieben
wird, kann in einem Byte abweichen und die Prüfung nicht bestehen.

### Ein neues Geheimnis {#a-new-secret}

**Neues Geheimnis** im Menü der Zeile, oder unter **Ändern** bei **Signatur
und Status**, erstellt ein neues Signaturgeheimnis und zeigt es einmal an.
Das alte funktioniert sofort nicht mehr, und die Zustellungen ab dann sind mit
dem neuen signiert, trag es also gleich in deinen Empfänger ein. Erstelle ein
neues, wenn das Geheimnis verloren gegangen ist oder nach außen gelangt sein
kann.

## Ereignisse {#events}

| Gruppe | Ereignis | Typ |
|---|---|---|
| Alarme | **Alarm ausgelöst** | `alert.raised` |
| | **Alarm bestätigt** | `alert.acknowledged` |
| | **Zusammenfassung der Ruhezeiten** | `alert.summary` |
| Geräte | **Gerät online** | `device.online` |
| | **Gerät offline** | `device.offline` |
| | **Gerät gelöscht** | `device.deleted` |
| | **Geräte-ID geändert** | `device.id_changed` |
| | **Gerät will beitreten** | `device.join_requested` |
| Hilfeanfragen | **Hilfeanfrage geöffnet** | `help_request.opened` |
| | **Hilfeanfrage geschlossen** | `help_request.closed` |
| Tickets | **Ticket erstellt** | `ticket.created` |
| | **Ticket geändert** | `ticket.changed` |
| | **Ticket kommentiert** | `ticket.commented` |
| | **Ticket geschlossen** | `ticket.closed` |
| Fernsitzungen | **Fernsitzung gestartet** | `session.started` |
| | **Fernsitzung beendet** | `session.ended` |
| Schnellhilfe | **Rückmeldung zur Schnellhilfe** | `quick_support.feedback` |
| Chat | **Person wartet im Chat** | `chat.waiting` |
| Workflows | **Workflow-Alarm** | `workflow.alert` |
| | **Workflow-Nachricht** | `workflow.message` |
| Wartung | **Wartungsfenster begonnen** | `maintenance.started` |
| | **Wartungsfenster beendet** | `maintenance.ended` |

**Test senden** schickt `webhook.test`, das kein Webhook abonnieren kann.
**Zusammenfassung der Ruhezeiten** kommt, wenn die
[Ruhezeiten](/docs/console/alerts-and-automation#quiet-hours) einer Regel
enden, und listet die Alarme, die sie erfasst haben; sie geht auch an die
Kanäle der Regel. **Wartungsfenster begonnen** und **beendet** kommen mit
jedem Durchgang eines [Wartungsfensters](/docs/console/maintenance-windows);
`held_alerts` im Ende zählt die Alarme, die der Durchgang zurückgehalten hat;
Alarme, die in der Karenzzeit danach zurückgehalten wurden, sind nicht darin.
Die Spalte **Zurückgehaltene Alarme** im Tab **Wartung** zählt beide und kann
deshalb höher sein.
**Workflow-Alarm** und **Workflow-Nachricht** kommen von den Schritten
**Warnung senden** und **Nachricht senden** eines
[Workflows](/docs/console/fleet-tasks#workflows). **Person wartet im Chat**
kommt zur selben Zeit wie die
[Mail, wenn jemand wartet](/docs/console/chat#mail-when-someone-waits), also
nur, solange diese Mail eingeschaltet ist.

`neodesk integrations events` listet die Typen, die der Server kennt.

## Einschränkung {#scope}

**Welche Geräte** sendet die Ereignisse aller Geräte oder nur die von **Eine
Organisation** oder **Eine Gerätegruppe**. Mit einer Einschränkung werden
Ereignisse ohne Gerät oder Organisation, etwa ein neues Ticket ohne Gerät,
nicht gesendet. Eine Gerätegruppe braucht außerdem ein Gerät, deshalb
erreichen Workflow-Alarme und -Nachrichten, die zu einer Organisation, aber zu
keinem einzelnen Gerät gehören, sie nicht.

## Eigene Header {#custom-headers}

**Header hinzufügen** fügt einen Namen und einen Wert hinzu, die mit jeder
Zustellung mitgehen, für einen Empfänger, der ein Token wie `Authorization`
verlangt. Ein Webhook nimmt bis zu 20. Die Werte sind Geheimnisse: Sie werden
verschlüsselt gespeichert und erscheinen unter **Ändern** als `********`; lass
sie so, um sie zu behalten. Header, die NeoDesk oder die Verbindung selbst
setzt, etwa `Content-Type`, `User-Agent`, `Host` und die `X-NeoDesk-`-Header,
können keine eigenen Header sein.

## Test und Zustellprotokoll {#test-and-delivery-log}

**Test senden** schickt sofort ein Ereignis `webhook.test`, auch an einen
ausgeschalteten Webhook, und zeigt, was der Empfänger geantwortet hat. Ein
Test wird einmal versucht und zählt nicht für das Ausschalten des Webhooks.

**Zustellprotokoll** listet die neuesten 50 Zustellungen mit Status,
Ereignis, Versuchen, HTTP-Status, Zeit und Dauer, 30 Tage lang. Ein Klick auf
eine Zeile zeigt den gesendeten Inhalt, die Antwort des Empfängers, den Fehler
und den nächsten Versuch, und **Erneut zustellen** schickt die Zustellung in
wenigen Sekunden noch einmal.

![Das Zustellprotokoll eines Webhooks mit einem zugestellten Test und einer fehlgeschlagenen Zustellung von Ticket erstellt, beantwortet mit 410](shot:settings-integrations-log)

## Wiederholungen und Ausschalten {#retries-and-switching-off}

Eine Zustellung, die fehlschlägt, wird erneut versucht, bis zu 12-mal
insgesamt, nach 30 Sekunden und dann jedes Mal doppelt so lange, bis
höchstens 6 Stunden zwischen zwei Versuchen. Ein Header `Retry-After` in der
Antwort kann eine längere Pause verlangen, bis höchstens 6 Stunden.
Zustellungen, die immer wieder fehlschlagen, enden nach etwa 15 Stunden.

Der Server schaltet einen Webhook nach 20 fehlgeschlagenen Versuchen in Folge
aus, die mindestens 6 Stunden umfassen, oder sofort, wenn der Empfänger mit
`410 Gone` antwortet. Ein Hinweis oben im Tab nennt ihn, die Zustellungen, die
noch warten, werden abgebrochen, und das Audit-Protokoll hat einen Eintrag.
Bring den Empfänger in Ordnung und klicke im Menü der Zeile auf
**Einschalten**.
[Wenn Zustellungen fehlschlagen](/docs/console/settings/notification-channels#when-deliveries-fail)
auf der Seite über Kanäle hat die Einzelheiten; Webhooks und Kanäle teilen sie.

## Adressen, die der Server ablehnt {#addresses-the-server-refuses}

Der Server lehnt Loopback-Adressen ab, Link-Local-Adressen, Multicast und die
Cloud-Metadaten-Adressen wie `169.254.169.254`, und prüft die Adresse, mit der
er sich verbindet, eine Weiterleitung oder ein Name, der auf eine davon zeigt,
wird also auch abgelehnt. Private Adressen, etwa ein Empfänger unter
`10.0.0.20`, funktionieren.

## Auf der Kommandozeile {#from-the-command-line}

`neodesk integrations` hat dieselben Aktionen: `create`, `list`, `show`,
`update`, `delete`, `test`, `deliveries`, `delivery`, `redeliver` und
`rotate-secret`. Zum Beispiel ein Webhook für Alarme und Geräte, die offline
gehen:

```bash
neodesk integrations create -f kind=webhook -f name=Ops -f url=<address> -F 'events=["alert.raised","device.offline"]'
```

Setze die Adresse deines Empfängers für `<address>` ein. Die Antwort enthält
das Signaturgeheimnis, das einzige Mal, dass es gezeigt wird. Siehe die
[Befehlsreferenz](/docs/command-line/reference/integrations).
