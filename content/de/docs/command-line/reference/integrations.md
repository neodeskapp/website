---
title: neodesk integrations
description: 11 Befehle. Webhooks und Benachrichtigungskanäle: wohin Ereignisse gehen, das Zustellprotokoll.
order: 29
quoted: true
---

Webhooks und Benachrichtigungskanäle: wohin Ereignisse gehen, das Zustellprotokoll.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neodesk integrations --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neodesk integrations create

Add a webhook or notification channel. A webhook without a secret gets one, shown only in this answer.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing. Fields: kind, name, url, events (list), scope_type (organization or device_group), scope_id, headers (object), secret, settings (object), secrets (object), enabled.

```text quoted
neodesk integrations create [flags]
```

Needs server.config; changes something: needs a token with read and write access. Calls `POST /api/integrations/targets`.

```bash quoted
neodesk integrations create -f kind=webhook -f name=Ops -f url=https://hooks.example.com/neodesk -F 'events=["alert.raised","device.offline"]'
```

## neodesk integrations delete

Delete a webhook or channel. Deliveries still waiting for it are cancelled.

```text quoted
neodesk integrations delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The integration's ID (see integrations list) |

Needs server.config; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/integrations/targets/{id}`.

## neodesk integrations deliveries

List the newest deliveries of a webhook or channel: status, attempts, answer.

```text quoted
neodesk integrations deliveries <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The integration's ID (see integrations list) |

| Flag | What it is |
|---|---|
| `--limit N` | how many, at most 200 (default 50) |

Needs server.config; only reads. Calls `GET /api/integrations/targets/{id}/deliveries`.

## neodesk integrations delivery

Show one delivery with the event it carried.

```text quoted
neodesk integrations delivery <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The delivery's ID (see integrations deliveries) |

Needs server.config; only reads. Calls `GET /api/integrations/deliveries/{id}`.

## neodesk integrations events

List the events webhooks and channels can subscribe to.

```text quoted
neodesk integrations events [flags]
```

Needs server.config; only reads. Calls `GET /api/integrations/events`.

## neodesk integrations list

List the webhooks and notification channels, with secrets masked.

```text quoted
neodesk integrations list [flags]
```

| Flag | What it is |
|---|---|
| `--kind KIND` | only this kind, or several separated by commas (webhook, slack, ...) |

Needs server.config; only reads. Calls `GET /api/integrations/targets`.

## neodesk integrations redeliver

Send a delivery again.

```text quoted
neodesk integrations redeliver <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The delivery's ID (see integrations deliveries) |

Needs server.config; changes something: needs a token with read and write access. Calls `POST /api/integrations/deliveries/{id}/redeliver`.

## neodesk integrations rotate-secret

Give a webhook a new signing secret. The answer is the only time it is shown.

```text quoted
neodesk integrations rotate-secret <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The integration's ID (see integrations list) |

Needs server.config; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/integrations/targets/{id}/secret`.

## neodesk integrations show

Show one webhook or channel, with secrets masked.

```text quoted
neodesk integrations show <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The integration's ID (see integrations list) |

Needs server.config; only reads. Calls `GET /api/integrations/targets/{id}`.

## neodesk integrations test

Send a test event to a webhook or channel now and show the answer.

```text quoted
neodesk integrations test <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The integration's ID (see integrations list) |

Needs server.config; changes something: needs a token with read and write access. Calls `POST /api/integrations/targets/{id}/test`.

## neodesk integrations update

Change a webhook or channel. Give the fields to change; a secret sent as ******** stays as it is.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk integrations update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The integration's ID (see integrations list) |

Needs server.config; changes something: needs a token with read and write access. Calls `PATCH /api/integrations/targets/{id}`.

```text quoted
neodesk integrations update <id> -F enabled=false
```
