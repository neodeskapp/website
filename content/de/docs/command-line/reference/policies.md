---
title: neodesk policies
description: 16 Befehle. Richtlinien von Organisationen und die Attestierung von Geräten.
order: 44
quoted: true
---

Richtlinien von Organisationen und die Attestierung von Geräten.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neodesk policies --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neodesk policies attestation

Show what one device reported about its state.

```text quoted
neodesk policies attestation <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<device_id>` | The device ID |

Needs an admin role, and a full API token; only reads. Calls `GET /api/panel/attestation/{device_id}`.

## neodesk policies attestations

List what devices reported about their state.

```text quoted
neodesk policies attestations [flags]
```

Needs an admin role, and a full API token; only reads. Calls `GET /api/panel/attestation`.

## neodesk policies audit

List the changes to an organization's policies.

```text quoted
neodesk policies audit <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs an admin role, and a full API token; only reads. Calls `GET /api/panel/policies/{org_id}/audit`.

## neodesk policies connection-clear

Clear an organization's connection policy: its devices keep their own settings.

```text quoted
neodesk policies connection-clear <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs org.edit; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/panel/policies/{org_id}/connection`.

## neodesk policies connection-set

Set an organization's connection policy.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk policies connection-set <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs org.edit; changes something: needs a token with read and write access. Calls `PUT /api/panel/policies/{org_id}/connection`.

## neodesk policies effective

Show the policy one device gets.

```text quoted
neodesk policies effective <org_id> <device_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |
| `<device_id>` | The device ID |

Needs an admin role, and a full API token; only reads. Calls `GET /api/panel/policies/{org_id}/effective/{device_id}`.

## neodesk policies features-clear

Clear an organization's feature policy: its devices keep their own settings.

```text quoted
neodesk policies features-clear <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs org.edit; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/panel/policies/{org_id}/features`.

## neodesk policies features-set

Set an organization's feature policy.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk policies features-set <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs org.edit; changes something: needs a token with read and write access. Calls `PUT /api/panel/policies/{org_id}/features`.

## neodesk policies get

Show an organization's policies.

```text quoted
neodesk policies get <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs an admin role, and a full API token; only reads. Calls `GET /api/panel/policies/{org_id}`.

## neodesk policies network-clear

Clear an organization's network policy: its devices keep their own settings.

```text quoted
neodesk policies network-clear <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs org.edit; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/panel/policies/{org_id}/network`.

## neodesk policies network-set

Set an organization's network policy.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk policies network-set <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs org.edit; changes something: needs a token with read and write access. Calls `PUT /api/panel/policies/{org_id}/network`.

## neodesk policies resolved

Show which policy settings an organization sets and what applies where it sets none.

```text quoted
neodesk policies resolved <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs an admin role, and a full API token; only reads. Calls `GET /api/panel/policies/{org_id}/resolved`.

## neodesk policies security-clear

Clear an organization's security policy: its devices keep their own settings.

```text quoted
neodesk policies security-clear <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs org.edit; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/panel/policies/{org_id}/security`.

## neodesk policies security-set

Set an organization's security policy.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk policies security-set <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs org.edit; changes something: needs a token with read and write access. Calls `PUT /api/panel/policies/{org_id}/security`.

## neodesk policies update-clear

Clear an organization's update policy: its devices keep their own settings.

```text quoted
neodesk policies update-clear <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs org.edit; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/panel/policies/{org_id}/update`.

## neodesk policies update-set

Set an organization's update policy.

Give the request body with -f key=value (text), -F key=json (numbers, true or false, lists) or --data JSON (or --data @file.json). The answer to a wrong body names what is missing.

```text quoted
neodesk policies update-set <org_id> [flags]
```

| Argument | What it is |
|---|---|
| `<org_id>` | The organization ID |

Needs org.edit; changes something: needs a token with read and write access. Calls `PUT /api/panel/policies/{org_id}/update`.
