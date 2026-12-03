---
title: neodesk devices
description: 41 Befehle. Geräte: Liste, Details, Notizen, Tags, Sperren, Verbindungseinstellungen.
order: 23
quoted: true
---

Geräte: Liste, Details, Notizen, Tags, Sperren, Verbindungseinstellungen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neodesk devices --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neodesk devices access-policy

Show who may connect to a device and how.

```text quoted
neodesk devices access-policy <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.view; only reads. Calls `GET /api/devices/{id}/access-policy`.

## neodesk devices access-policy-delete

Remove a device's own access policy.

```text quoted
neodesk devices access-policy-delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs org.edit; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/devices/{id}/access-policy`.

## neodesk devices access-policy-set

Set who may connect to a device and how.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk devices access-policy-set <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs org.edit; changes something: needs a token with read and write access. Calls `PUT /api/devices/{id}/access-policy`.

## neodesk devices activity

Show what a device reported about its use (NeoDesk agent).

```text quoted
neodesk devices activity <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs a signed-in account; only reads. Calls `GET /api/devices/{id}/activity`.

## neodesk devices availability

Show when a device was online over a day.

```text quoted
neodesk devices availability <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--day DAY` | the day, like 2026-11-23 (default today) |

Needs device.view; only reads. Calls `GET /api/devices/{id}/availability`.

## neodesk devices ban

Ban a device: it can no longer connect.

```text quoted
neodesk devices ban <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--reason REASON` | why, for the audit log |

Needs device.ban; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/devices/{id}/ban`.

## neodesk devices bulk-delete

Delete several devices at once.

```text quoted
neodesk devices bulk-delete --ids A,B [flags]
```

| Flag | What it is |
|---|---|
| `--ids A,B` | the device IDs (required) |

Needs device.delete; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/devices/bulk-delete`.

```bash quoted
neodesk devices bulk-delete --ids 111111111,222222222 --yes
```

## neodesk devices change-id

Give a device a new ID (6 to 16 letters, digits, - and _).

```text quoted
neodesk devices change-id <id> --new-id NEW_ID [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--new-id NEW_ID` | the new ID (required) |

Needs device.change_id; changes something: needs a token with read and write access. Calls `POST /api/devices/{id}/change-id`.

## neodesk devices connect-password

Show whether the device's organisation stored a device password (never the password).

```text quoted
neodesk devices connect-password <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.connect; only reads. Calls `GET /api/devices/{id}/connect-password`.

## neodesk devices connection-mode

Let a device accept only incoming connections, or both ways again.

```text quoted
neodesk devices connection-mode <id> --mode normal|incoming-only [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--mode normal\|incoming-only` | normal or incoming-only (required) |
| `--reason REASON` | why, for the audit log |

Needs device.connection_mode; changes something: needs a token with read and write access. Calls `POST /api/devices/{id}/connection-mode`.

## neodesk devices delete

Delete a device and revoke its tokens. devices restore brings it back.

```text quoted
neodesk devices delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.delete; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/devices/{id}`.

## neodesk devices device-token

Issue a new device token for a device (shown once).

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk devices device-token <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.edit; changes something: needs a token with read and write access; the answer holds secrets or private content. Calls `POST /api/devices/{id}/device-token`.

## neodesk devices events

Show the newest system events of a device (NeoDesk agent).

```text quoted
neodesk devices events <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--limit N` | how many |

Needs a signed-in account; only reads. Calls `GET /api/devices/{id}/events`.

## neodesk devices get

Show one device with all its details.

```text quoted
neodesk devices get <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.view; only reads. Calls `GET /api/devices/{id}`.

```bash quoted
neodesk devices get 123456789
```

## neodesk devices groups

List the device groups a device is in.

```text quoted
neodesk devices groups <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.view; only reads. Calls `GET /api/devices/{id}/groups`.

## neodesk devices groups-set

Replace the manual device groups of a device.

```text quoted
neodesk devices groups-set <id> --group-guids A,B [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--group-guids A,B` | the device groups (required) |

Needs device.edit; changes something: needs a token with read and write access. Calls `PUT /api/devices/{id}/groups`.

## neodesk devices list

List devices with their status, folder and groups.

Each device carries the values of the device fields you see under fields. A filter or sort by a field you don't see is refused or ignored like one by a key that doesn't exist.

```text quoted
neodesk devices list [flags]
```

| Flag | What it is |
|---|---|
| `--search SEARCH` | only devices whose ID, name, user, note or a text field value you see contains this |
| `--status online\|offline` | only online or offline devices |
| `--sort-by SORT_BY` | order by last_online, id, hostname, created_at, os, version, username or note, or by a device field: field.&lt;key> |
| `--order asc\|desc` | asc or desc |
| `--include-deleted` | list deleted devices too |
| `--filter FILTER` | a device field condition, key:operator:value with eq, contains, min, max, or key:empty and key:notempty; repeat to combine |

Needs device.view; only reads. Calls `GET /api/devices`.

```bash quoted
neodesk devices list
neodesk devices list --status online --search office
neodesk devices list --json
neodesk devices list --filter customer:eq:Acme --filter warranty:max:2027-01-31 --sort-by field.warranty --json
```

## neodesk devices password

Show whether the console set a device's password, whether the device took it, who set it and when (never the password).

```text quoted
neodesk devices password <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.password_set; only reads. Calls `GET /api/devices/{id}/password`.

## neodesk devices password-bulk

Set the device passwords of every device in a group, folder or organization: a generated one for each, or the same for all.

```text quoted
neodesk devices password-bulk --target-type device|group|folder|org --target-id TARGET_ID --mode generate|same [flags]
```

| Flag | What it is |
|---|---|
| `--target-type device\|group\|folder\|org` | what the devices belong to, or device for one device (required) |
| `--target-id TARGET_ID` | the group's guid, the folder's number or the organization's ID (required) |
| `--mode generate\|same` | generate: each device its own password; same: --password for all (required) |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password PASSWORD` | the password for mode same; prefer --password-stdin |

Needs device.password_set; changes something: needs a token with read and write access. Calls `POST /api/device-passwords/bulk`.

## neodesk devices password-policies

List the device password policies: generate a password per device, change it every few days, change it after each session.

```text quoted
neodesk devices password-policies [flags]
```

Needs device.password_set; only reads. Calls `GET /api/device-password-policies`.

## neodesk devices password-policy-set

Set how the server keeps the device passwords of a device, group, folder or organization; all off removes the policy.

```text quoted
neodesk devices password-policy-set --target-type device|group|folder|org --target-id TARGET_ID [flags]
```

| Flag | What it is |
|---|---|
| `--target-type device\|group\|folder\|org` | what the policy is for (required) |
| `--target-id TARGET_ID` | the device ID, the group's guid, the folder's number or the organization's ID (required) |
| `--generate` | give each device that can take one its own generated password |
| `--rotate-days N` | change the password every this many days, 0 for never |
| `--rotate-after-session` | change the password after each session to the device |

Needs device.password_set; changes something: needs a token with read and write access. Calls `PUT /api/device-password-policies`.

## neodesk devices password-remove

Remove the device password the console set; the device is asked to remove it too.

```text quoted
neodesk devices password-remove <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--forget` | only forget the server's copy; the device keeps the password |

Needs device.password_set; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/devices/{id}/password`.

## neodesk devices password-set

Set a device's permanent password from the console, typed or generated by the server; the device gets only an encrypted check value.

```text quoted
neodesk devices password-set <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password PASSWORD` | the password, at least 8 characters; prefer --password-stdin |
| `--generate` | let the server generate a password instead |

Needs device.password_set; changes something: needs a token with read and write access. Calls `PUT /api/devices/{id}/password`.

## neodesk devices processes

List the processes on a device (NeoDesk agent).

```text quoted
neodesk devices processes <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs a signed-in account; only reads. Calls `GET /api/devices/{id}/processes`.

## neodesk devices reach

Say why a session to a device can or cannot start: online, offline, unknown, revoked, blocked, banned, deleted or a changed key.

```text quoted
neodesk devices reach <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.view; only reads. Calls `GET /api/devices/{id}/reach`.

## neodesk devices rename

Set a device's display name.

```text quoted
neodesk devices rename <id> --name NAME [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--name NAME` | the display name (required) |

Needs device.edit; changes something: needs a token with read and write access. Calls `POST /api/devices/{id}/rename`.

## neodesk devices restore

Bring back a deleted device.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk devices restore <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.delete; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `POST /api/devices/{id}/restore`.

## neodesk devices services

List the services on a device (NeoDesk agent).

```text quoted
neodesk devices services <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs a signed-in account; only reads. Calls `GET /api/devices/{id}/services`.

## neodesk devices sessions

List the remote sessions to a device, newest first.

```text quoted
neodesk devices sessions <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--limit N` | how many, 1 to 200 (default 50) |

Needs device.view; only reads. Calls `GET /api/devices/{id}/connection-sessions`.

## neodesk devices shell

Show who a device without a desktop runs its shell as, and where that comes from.

```text quoted
neodesk devices shell <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.view; only reads. Calls `GET /api/devices/{id}/shell`.

## neodesk devices shell-user

Set the account a device without a desktop runs its shell as; an empty name goes back to the one it was joined with.

```text quoted
neodesk devices shell-user <id> --shell-user SHELL_USER [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--shell-user SHELL_USER` | the account, such as ops; root only on a device joined with --shell-user root (required) |

Needs device.edit and device.shell; changes something: needs a token with read and write access. Calls `PUT /api/devices/{id}/shell-user`.

## neodesk devices signin

Show whether sign-in details are saved for a device, for which account, and who saved them (never the password).

```text quoted
neodesk devices signin <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.signin_manage; only reads. Calls `GET /api/devices/{id}/signin`.

## neodesk devices signin-auto

Turn automatic sign-in at the device's lock screen on or off, or set what its sign-in screen asks for.

```text quoted
neodesk devices signin-auto <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--auto` | sign in by itself when a session opens on the lock screen |
| `--form password\|name_password` | password: the screen shows the account and asks for its password; name_password: it asks for both |

Needs device.signin_manage; changes something: needs a token with read and write access. Calls `PATCH /api/devices/{id}/signin`.

## neodesk devices signin-clear

Delete the sign-in details saved for a device.

```text quoted
neodesk devices signin-clear <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.signin_manage; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/devices/{id}/signin`.

## neodesk devices signin-set

Save or replace the account name and password the browser viewer types at a device's lock screen (stored encrypted, never shown again).

```text quoted
neodesk devices signin-set <id> --username USERNAME (--password-stdin | --password PASSWORD) [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--username USERNAME` | the account: name, DOMAIN\name or name@domain (required) |
| `--password-stdin` | read the password from standard input (its first line), so it stays out of the command line |
| `--password PASSWORD` | the account's password; prefer --password-stdin (this or --password-stdin is required) |
| `--form password\|name_password` | what the sign-in screen asks for (default password) |

Needs device.signin_manage; changes something: needs a token with read and write access. Calls `PUT /api/devices/{id}/signin`.

## neodesk devices tags-set

Replace a device's tags.

```text quoted
neodesk devices tags-set <id> --tags A,B [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--tags A,B` | the tags (required) |

Needs device.edit; changes something: needs a token with read and write access. Calls `PUT /api/devices/{id}/tags`.

```bash quoted
neodesk devices tags-set 123456789 --tags office,printer
```

## neodesk devices telemetry-command

Queue an allowed command for a device's next heartbeat.

```text quoted
neodesk devices telemetry-command <id> --command COMMAND [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--command COMMAND` | the command (required) |
| `--args JSON` | its arguments |

Needs device.edit; changes something: needs a token with read and write access; runs something on a device or the server. Calls `POST /api/devices/{id}/telemetry/command`.

## neodesk devices telemetry-refresh

Ask a device's agent for fresh system details.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk devices telemetry-refresh <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.edit; changes something: needs a token with read and write access. Calls `POST /api/devices/{id}/telemetry/refresh`.

## neodesk devices unban

Lift the ban of a device.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk devices unban <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.ban; changes something: needs a token with read and write access. Calls `POST /api/devices/{id}/unban`.

## neodesk devices unblock

Take a revoked or blocked device ID off the server's blocklist, so the computer can register and join again.

```text quoted
neodesk devices unblock <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

Needs device.delete; changes something: needs a token with read and write access. Calls `POST /api/devices/{id}/unblock`.

## neodesk devices update

Change a device's note, display name or user. Give only what changes.

```text quoted
neodesk devices update <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The device ID (see devices list) |

| Flag | What it is |
|---|---|
| `--note NOTE` | the note |
| `--display-name DISPLAY_NAME` | the name shown in the console |
| `--user USER` | the user name |

Needs device.edit; changes something: needs a token with read and write access. Calls `PATCH /api/devices/{id}`.

```bash quoted
neodesk devices update 123456789 --note "Front desk"
```
