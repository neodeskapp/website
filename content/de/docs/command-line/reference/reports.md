---
title: neodesk reports
description: 15 Befehle. Berichte und Trends.
order: 47
quoted: true
---

Berichte und Trends.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neodesk reports --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neodesk reports csv

Make a report as CSV (use --output).

```text quoted
neodesk reports csv --type TYPE [flags]
```

| Flag | What it is |
|---|---|
| `--type TYPE` | the kind (required) |
| `--from FROM` | start date |
| `--to TO` | end date |
| `--fields A,B` | device fields to add as columns, by key, comma separated (Devices and Security reports) |
| `--group-by GROUP_BY` | device field to group the devices by, by key (Devices report) |

Needs a signed-in account; changes something: needs a token with read and write access. Calls `POST /api/reports/generate/csv`.

## neodesk reports device-fields

List the device fields a report can show.

Only the fields you see: restricted fields need "See restricted device fields", an organization's fields membership of it or a server-level role.

```text quoted
neodesk reports device-fields [flags]
```

Needs audit.view; only reads. Calls `GET /api/reports/device-fields`.

## neodesk reports generate

Make a report.

```text quoted
neodesk reports generate --type TYPE [flags]
```

| Flag | What it is |
|---|---|
| `--type TYPE` | the kind (see reports types) (required) |
| `--from FROM` | start date, like 2026-11-01 |
| `--to TO` | end date |
| `--fields A,B` | device fields to add as columns, by key, comma separated (Devices and Security reports) |
| `--group-by GROUP_BY` | device field to group the devices by, by key (Devices report) |

Needs a signed-in account; changes something: needs a token with read and write access. Calls `POST /api/reports/generate`.

## neodesk reports save

Make a report and keep it.

```text quoted
neodesk reports save --type TYPE [flags]
```

| Flag | What it is |
|---|---|
| `--type TYPE` | the kind (required) |
| `--title TITLE` | its title |
| `--from FROM` | start date |
| `--to TO` | end date |
| `--fields A,B` | device fields to add as columns, by key, comma separated (Devices and Security reports) |
| `--group-by GROUP_BY` | device field to group the devices by, by key (Devices report) |

Needs a signed-in account; changes something: needs a token with read and write access. Calls `POST /api/reports/save`.

## neodesk reports saved

List kept reports.

```text quoted
neodesk reports saved [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/reports/saved`.

## neodesk reports saved-delete

Delete a kept report.

```text quoted
neodesk reports saved-delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The report ID |

Needs a signed-in account; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/reports/saved/{id}`.

## neodesk reports saved-get

Show a kept report.

```text quoted
neodesk reports saved-get <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The report ID |

Needs a signed-in account; only reads. Calls `GET /api/reports/saved/{id}`.

## neodesk reports schedule

Show a kept report's schedule, its last run and its next.

```text quoted
neodesk reports schedule <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The report ID |

Needs audit.view, as super_admin, admin or global_admin; only reads. Calls `GET /api/reports/saved/{id}/schedule`.

## neodesk reports schedule-delete

Remove a kept report's schedule.

```text quoted
neodesk reports schedule-delete <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The report ID |

Needs audit.view, as super_admin, admin or global_admin; changes something: needs a token with read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/reports/saved/{id}/schedule`.

## neodesk reports schedule-recipients

List the accounts a schedule can mail.

```text quoted
neodesk reports schedule-recipients [flags]
```

Needs audit.view, as super_admin, admin or global_admin; only reads. Calls `GET /api/reports/schedule-recipients`.

## neodesk reports schedule-send

Mail a kept report to its schedule's recipients now.

Sends the report for the period a run at this moment covers: the day before for a daily schedule, the seven days before for a weekly one, the last full month for a monthly one. It works while the schedule is off and does not replace the period's own run.

```text quoted
neodesk reports schedule-send <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The report ID |

Needs audit.view, as super_admin, admin or global_admin; changes something: needs a token with read and write access. Calls `POST /api/reports/saved/{id}/schedule/send`.

## neodesk reports schedule-set

Mail a kept report to people every day, week or month.

Sets the whole schedule, and you become its owner: the recipients get the report as your account may see it, and the schedule stops when your account is disabled or may no longer read reports. Each mail carries the report for the period that just ended, as a CSV file. The time of day is read in the server's time zone.

```text quoted
neodesk reports schedule-set <id> --frequency daily|weekly|monthly --time TIME [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | The report ID |

| Flag | What it is |
|---|---|
| `--frequency daily\|weekly\|monthly` | how often: daily, weekly or monthly (required) |
| `--weekday N` | the day of a weekly schedule, 0 (Sunday) to 6 |
| `--day N` | the day of a monthly schedule, 1 to 31 (the last day in a shorter month) |
| `--time TIME` | the time of day in the server's time zone, like 08:00 (required) |
| `--users A,B` | accounts to mail, comma separated, like anna,ben |
| `--emails A,B` | other addresses to mail, comma separated |
| `--enabled` | turn the schedule on or off (left out: on) |
| `--format csv` | the attached file: csv |
| `--fields A,B` | device fields to add as columns, by key, comma separated (Devices and Security reports) |
| `--group-by GROUP_BY` | device field to group the devices by, by key (Devices report) |

Needs audit.view, as super_admin, admin or global_admin; changes something: needs a token with read and write access. Calls `PUT /api/reports/saved/{id}/schedule`.

```bash quoted
neodesk reports schedule-set 12 --frequency monthly --day 1 --time 07:00 --users anna --emails board@example.com
```

## neodesk reports schedules

List the schedules of the kept reports.

```text quoted
neodesk reports schedules [flags]
```

Needs audit.view, as super_admin, admin or global_admin; only reads. Calls `GET /api/reports/schedules`.

## neodesk reports trends

Show trends over time: devices, sessions, alerts.

```text quoted
neodesk reports trends [flags]
```

Needs audit.view; only reads. Calls `GET /api/reports/trends`.

## neodesk reports types

List the kinds of report.

```text quoted
neodesk reports types [flags]
```

Needs a signed-in account; only reads. Calls `GET /api/reports/types`.
