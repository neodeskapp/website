---
title: neodesk audit
description: 7 Befehle. Das Audit-Protokoll und die Sicherheitsübersicht.
order: 5
quoted: true
---

Das Audit-Protokoll und die Sicherheitsübersicht.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neodesk audit --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neodesk audit events

List security events: sign-ins, refusals, changes to access.

```text quoted
neodesk audit events [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many, 1 to 500 |
| `--offset N` | skip this many |

Needs audit.view; only reads. Calls `GET /api/panel/security-audit/events`.

## neodesk audit hardening

Show the hardening checks of this server.

```text quoted
neodesk audit hardening [flags]
```

Needs audit.view; only reads. Calls `GET /api/panel/security-audit/hardening`.

## neodesk audit list

Show the audit log, newest first: who did what, when and from where.

The table cuts long details; --json shows them in full. Times are UTC.

```text quoted
neodesk audit list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many entries, 1 to 500 (default 100) |

Needs audit.view; only reads. Calls `GET /api/settings/audit`.

```bash quoted
neodesk audit list
neodesk audit list --limit 20 --json
```

## neodesk audit overview

Show the security overview: failed sign-ins, lockouts, second factor use.

```text quoted
neodesk audit overview [flags]
```

Needs audit.view; only reads. Calls `GET /api/panel/security-audit/overview`.

## neodesk audit retention

Show how many days the audit log and the server events are kept.

0 days means they are kept until someone deletes them.

```text quoted
neodesk audit retention [flags]
```

Needs audit.view; only reads. Calls `GET /api/settings/audit/retention`.

## neodesk audit retention-set

Set how many days the audit log and the server events are kept.

A whole number from 0 to 3650; 0 keeps them until someone deletes them. The hourly clean-up deletes older entries and keeps the audit log's hash chain checkable.

```text quoted
neodesk audit retention-set --days N [flags]
```

| Flag | What it is |
|---|---|
| `--days N` | days to keep, 0 to keep everything (required) |

Needs server.config; changes something: needs a token with read and write access. Calls `PUT /api/settings/audit/retention`.

```bash quoted
neodesk audit retention-set --days 365
neodesk audit retention-set --days 0
```

## neodesk audit verify

Check the audit log's hash chain and name the first entry that doesn't fit.

Every audit entry stores a hash over its content and the hash of the entry before it. The check walks the chain from the oldest entry retention left; it ends with an error naming the first entry that was changed, or that follows a removed one. Each check writes an audit entry.

```text quoted
neodesk audit verify [flags]
```

Needs audit.view; changes something: needs a token with read and write access. Calls `POST /api/settings/audit/verify`.

```bash quoted
neodesk audit verify
neodesk audit verify --json
```
