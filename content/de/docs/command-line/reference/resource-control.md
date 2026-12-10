---
title: neodesk resource-control
description: 11 Befehle. USB, Laufwerke, Monitore und Kontingente auf Geräten.
order: 50
quoted: true
---

USB, Laufwerke, Monitore und Kontingente auf Geräten.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neodesk resource-control --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neodesk resource-control compliance

Show which devices follow their resource policy.

```text quoted
neodesk resource-control compliance [flags]
```

Needs server.config; only reads. Calls `GET /api/panel/resource-control/compliance`.

## neodesk resource-control default

Show the default resource policy.

```text quoted
neodesk resource-control default [flags]
```

Needs server.config; only reads. Calls `GET /api/panel/resource-control/org-policy`.

## neodesk resource-control default-set

Change the default resource policy.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk resource-control default-set [flags]
```

Needs server.config; changes something: needs a token with read and write access. Calls `PUT /api/panel/resource-control/org-policy`.

## neodesk resource-control devices

List devices with their resource policy.

```text quoted
neodesk resource-control devices [flags]
```

Needs server.config; only reads. Calls `GET /api/panel/resource-control/devices`.

## neodesk resource-control disks-set

Set the disk rules of a device.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk resource-control disks-set <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | The device ID |

Needs server.config; changes something: needs a token with read and write access. Calls `POST /api/panel/resource-control/policies/{device_id}/disks`.

## neodesk resource-control monitors-set

Set the monitor rules of a device.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk resource-control monitors-set <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | The device ID |

Needs server.config; changes something: needs a token with read and write access. Calls `POST /api/panel/resource-control/policies/{device_id}/monitors`.

## neodesk resource-control optical-set

Set the CD and DVD drive rules of a device.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk resource-control optical-set <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | The device ID |

Needs server.config; changes something: needs a token with read and write access. Calls `POST /api/panel/resource-control/policies/{device_id}/optical`.

## neodesk resource-control policy

Show a device's resource policy.

```text quoted
neodesk resource-control policy <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | The device ID |

Needs server.config; only reads. Calls `GET /api/panel/resource-control/policies/{device_id}`.

## neodesk resource-control quotas-set

Set the quotas of a device.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk resource-control quotas-set <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | The device ID |

Needs server.config; changes something: needs a token with read and write access. Calls `POST /api/panel/resource-control/policies/{device_id}/quotas`.

## neodesk resource-control usb-set

Set the USB rules of a device.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk resource-control usb-set <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | The device ID |

Needs server.config; changes something: needs a token with read and write access. Calls `POST /api/panel/resource-control/policies/{device_id}/usb`.

## neodesk resource-control use-default

Hand one kind of a device's rules back to the default rules.

```text quoted
neodesk resource-control use-default <device_id> <kind> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | The device ID |
| `<kind>` | usb, optical, monitors, disks or quotas |

Needs server.config; changes something: needs a token with read and write access. Calls `DELETE /api/panel/resource-control/policies/{device_id}/{kind}`.
