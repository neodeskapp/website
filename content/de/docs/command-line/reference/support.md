---
title: neodesk support
description: 12 Befehle. Schnellhilfe-Sitzungen.
order: 59
quoted: true
---

Schnellhilfe-Sitzungen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neodesk support --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neodesk support companion-offer

Show whether quick support offers to keep NeoDesk Companion on the computer afterwards.

```text quoted
neodesk support companion-offer [flags]
```

Needs server.config; only reads. Calls `GET /api/support/companion-offer`.

## neodesk support companion-offer-set

Turn the offer to keep NeoDesk Companion after quick support on or off.

```text quoted
neodesk support companion-offer-set --enabled  [flags]
```

| Flag | What it is |
|---|---|
| `--enabled` | true to offer the Companion after a session, false to offer nothing (required) |

Needs server.config; changes something: needs a token with read and write access. Calls `PUT /api/support/companion-offer`.

## neodesk support create

Start a quick support session: a code the customer types in.

```text quoted
neodesk support create [flags]
```

| Flag | What it is |
|---|---|
| `--name NAME` | the customer |
| `--email EMAIL` | mail the link to this address |
| `--send-email` | mail it |

Needs device.connect; changes something: needs a token with read and write access. Calls `POST /api/support/sessions`.

## neodesk support device-password

Get a one-time password for a device joined through support.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk support device-password <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.connect; changes something: needs a token with read and write access; the answer holds secrets or private content. Calls `POST /api/support/devices/{id}/password`.

## neodesk support end

End a quick support session.

```text quoted
neodesk support end <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The session ID (see support list) |

Needs device.connect; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/support/sessions/{id}`.

## neodesk support feedback

List what people answered after quick support, newest first, with the average stars.

```text quoted
neodesk support feedback [flags]
```

| Flag | What it is |
|---|---|
| `--helper N` | only this helper's sessions (account id) |

Needs device.connect; only reads. Calls `GET /api/support/feedback`.

## neodesk support feedback-form

Show the feedback form NeoDesk Companion asks after a quick support session.

```text quoted
neodesk support feedback-form [flags]
```

Needs server.config; only reads. Calls `GET /api/support/feedback/form`.

## neodesk support feedback-form-set

Replace the feedback form after quick support: on or off and the questions.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk support feedback-form-set [flags]
```

Needs server.config; changes something: needs a token with read and write access. Calls `PUT /api/support/feedback/form`.

## neodesk support get

Show a quick support session.

```text quoted
neodesk support get <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The session ID (see support list) |

Needs device.connect; only reads. Calls `GET /api/support/sessions/{id}`.

## neodesk support list

List quick support sessions.

```text quoted
neodesk support list [flags]
```

Needs device.connect; only reads. Calls `GET /api/support/sessions`.

## neodesk support mail

Mail the session link. Give the code you got from support create.

```text quoted
neodesk support mail <id> (--code-stdin | --code CODE) --to TO [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The session ID (see support list) |

| Flag | What it is |
|---|---|
| `--code-stdin` | read the code from standard input (its first line), so it stays out of the command line |
| `--code CODE` | the support code (this or --code-stdin is required) |
| `--to TO` | the address (required) |

Needs device.connect; changes something: needs a token with read and write access. Calls `POST /api/support/sessions/{id}/mail`.

## neodesk support password

Take the one-time password of an allowed session.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk support password <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The session ID (see support list) |

Needs device.connect; changes something: needs a token with read and write access; the answer holds secrets or private content. Calls `POST /api/support/sessions/{id}/password`.
