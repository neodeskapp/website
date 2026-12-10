---
title: neodesk device-groups
description: 3 Befehle. Gerätegruppen, von Hand oder nach Tag.
order: 22
quoted: true
---

Gerätegruppen, von Hand oder nach Tag.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neodesk device-groups --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neodesk device-groups delete

Delete a device group.

```text quoted
neodesk device-groups delete <guid> [flags]
```

| Argument | What it is |
|---|---|
| `<guid>` | The group's GUID |

Needs device.edit; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/device-groups/{guid}`.

## neodesk device-groups list

List device groups.

```text quoted
neodesk device-groups list [flags]
```

Needs device.view; only reads. Calls `GET /api/device-groups`.

## neodesk device-groups save

Create a device group, or change one when --guid is given.

A field group's conditions may only name device fields you see. A group whose conditions name fields you don't see keeps them: send them as device-groups list shows them, or leave the source type and filter out.

```text quoted
neodesk device-groups save [flags]
```

| Flag | What it is |
|---|---|
| `--guid GUID` | the group to change |
| `--name NAME` | the name |
| `--note NOTE` | a note |
| `--tag-filter TAG_FILTER` | devices with this tag join by themselves |
| `--source-type manual\|tag\|field` | how devices join: by hand, by the tag of --tag-filter, or by the conditions of --field-filter |
| `--field-filter A,B` | with --source-type field: conditions key:operator:value (eq, contains, min, max) or key:empty and key:notempty, comma separated; a device joins when it meets every one |

Needs device.edit; changes something: needs a token with read and write access. Calls `POST /api/device-groups`.

```bash quoted
neodesk device-groups save --name "Acme laptops" --source-type field --field-filter customer:eq:Acme,form_factor:eq:Laptop
```
