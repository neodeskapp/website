---
title: neodesk roles
description: 10 Befehle. Rollen und ihre Berechtigungen.
order: 47
quoted: true
---

Rollen und ihre Berechtigungen.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neodesk roles --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neodesk roles create

Make a custom role, from a list of permissions or as a copy of a role (super admins).

The role gets a stable name, custom_ and a word from the label, that role maps and the API use; it stays when the role is renamed. Give --permissions or --copy-from, or neither for a role without permissions. Every permission must be one your account has. A server keeps at most 50 custom roles.

```text quoted
neodesk roles create --label LABEL [flags]
```

| Flag | What it is |
|---|---|
| `--label LABEL` | the name the console shows, up to 60 characters (required) |
| `--description DESCRIPTION` | what the role is for, up to 300 characters |
| `--permissions A,B` | the permissions, comma separated, like device.view,audit.view |
| `--copy-from COPY_FROM` | a role whose permissions the new role starts with, like operator |

Needs the super_admin role, and a token with all of its account's permissions; changes something: needs a token with read and write access. Calls `POST /api/panel/roles`.

```bash quoted
neodesk roles create --label Helpdesk --permissions device.view,device.connect,chat.support
neodesk roles create --label "Night shift" --copy-from operator
```

## neodesk roles delete

Delete a custom role that nothing uses any more.

A role that accounts, API keys or the LDAP, single sign-on, SAML or passkey settings still name is refused with what uses it. Built-in roles can't be deleted.

```text quoted
neodesk roles delete <role> [flags]
```

| Argument | What it is |
|---|---|
| `<role>` | The custom role's stable name, like custom_helpdesk |

Needs the super_admin role, and a token with all of its account's permissions; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/panel/roles/{role}`.

## neodesk roles list

List the roles with their levels. roles permissions &lt;role> shows what a role may do.

```text quoted
neodesk roles list [flags]
```

Needs user.view; only reads. Calls `GET /api/panel/roles`.

## neodesk roles override-batch

Change several permissions of a role at once (super admins).

Give the body with --data JSON: {"role":"operator","changes":[{"permission":"device.edit","granted":true}]}. granted null puts the role's built-in permission back. Every change is checked before the first is written. The answer's previous, sent back as changes, undoes the batch.

```text quoted
neodesk roles override-batch [flags]
```

Needs the super_admin role, and a token with all of its account's permissions; changes something: needs a token with read and write access. Calls `POST /api/panel/role-permissions/batch`.

```bash quoted
neodesk roles override-batch --data '{"role":"operator","changes":[{"permission":"device.edit","granted":true},{"permission":"device.ban","granted":null}]}'
```

## neodesk roles override-delete

Undo a change to a role: back to its built-in permission.

```text quoted
neodesk roles override-delete <role> <permission> [flags]
```

| Argument | What it is |
|---|---|
| `<role>` | The role |
| `<permission>` | The permission |

Needs the super_admin role, and a token with all of its account's permissions; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/panel/role-permissions/{role}/{permission}`.

## neodesk roles override-set

Give a role a permission or take one away (super admins).

```text quoted
neodesk roles override-set --role ROLE --permission PERMISSION --granted  [flags]
```

| Flag | What it is |
|---|---|
| `--role ROLE` | the role (required) |
| `--permission PERMISSION` | the permission, like device.edit (required) |
| `--granted` | true gives it, false takes it away (required) |

Needs the super_admin role, and a token with all of its account's permissions; changes something: needs a token with read and write access. Calls `POST /api/panel/role-permissions`.

```bash quoted
neodesk roles override-set --role operator --permission device.delete --granted false
```

## neodesk roles overrides

List the permissions changed from the built-in roles.

```text quoted
neodesk roles overrides [flags]
```

Needs server.config; only reads. Calls `GET /api/panel/role-permissions`.

## neodesk roles permissions

Show the permissions a role has now, overrides included.

```text quoted
neodesk roles permissions <role> [flags]
```

| Argument | What it is |
|---|---|
| `<role>` | The role, like operator |

Needs user.view; only reads. Calls `GET /api/panel/roles/{role}/permissions`.

```bash quoted
neodesk roles permissions operator
```

## neodesk roles update

Rename a custom role or change its description or permissions.

--permissions replaces all of the role's permissions. When they change, every account with the role is signed out. The stable name stays. Built-in roles can't be renamed.

```text quoted
neodesk roles update <role> [flags]
```

| Argument | What it is |
|---|---|
| `<role>` | The custom role's stable name, like custom_helpdesk |

| Flag | What it is |
|---|---|
| `--label LABEL` | the new name the console shows |
| `--description DESCRIPTION` | the new description |
| `--permissions A,B` | all permissions the role has from now on, comma separated |

Needs the super_admin role, and a token with all of its account's permissions; changes something: needs a token with read and write access. Calls `PATCH /api/panel/roles/{role}`.

```bash quoted
neodesk roles update custom_helpdesk --label "Helpdesk team"
```

## neodesk roles uses

Show what still uses a custom role: accounts, API keys and sign-in settings.

```text quoted
neodesk roles uses <role> [flags]
```

| Argument | What it is |
|---|---|
| `<role>` | The custom role's stable name |

Needs the super_admin role, and a token with all of its account's permissions; only reads. Calls `GET /api/panel/roles/{role}/uses`.
