---
title: Activity and audit log
description: The audit log, the server's own events, the security checks, reports, app usage and billing, and who can see them.
order: 8
icon: history
---

The **Activity** section in the sidebar holds what the console and the server recorded: who did what, what the server logged itself, which security checks the server passes, reports you can generate and keep, which apps are used on devices, and billing. **Audit log**, **Security checks** and **Reports** are listed first; **App usage** and **Billing** sit under **Show 2 more**.

## Who can see it

**Audit log**, **Security checks**, **Reports** and **App usage** need permission to view the audit log. By default every console role has it: Super admin, Server admin, Global admin, Remote operator and Viewer. **Billing** needs permission to view billing, which Super admin, Global admin and Remote operator accounts have by default. An administrator can change both, and can hide whole sections from an account; see [Users and roles](/docs/people/users-and-roles).

## Audit log {alias=security-and-audit,your-sessions}

The page has two tabs: **Audit log** and **Server events**. Each tab loads when you first open it. The audit log loads again every 30 seconds while it is on screen, and **Refresh** on either tab loads it at once.

![The audit log with sign-ins and device group changes](shot:security-audit)

### Audit log tab

Every action people took in this console: sign-ins, bans, approvals, and changes to devices, people and settings.

| Column | Shows |
|---|---|
| **When** | Date and time, to the second |
| **Who** | The account that did it |
| **Action** | What was done, for example "Signed in" or "Device groups changed" |
| **Device** | The device's ID, when the action was about one |
| **Details** | More about the action. Long details are cut after two lines; **Show all** opens them |
| **IP address** | The address the request came from |

Type into **Search by person, action, device or details** to find entries, or narrow the list with **Show**:

- **All actions**
- **Bans and unbans**
- **Sign-ins and sessions**
- **Failed sign-ins**
- **Devices and enrollment**
- **People and roles**
- **Settings and server**

The tab loads the newest 2,000 entries and shows 50 per page. The search and the filter go into the address bar, so you can share or bookmark a filtered view.

The console replaces passwords, secrets, tokens and keys in the details with three stars before it stores them. It deletes entries older than 90 days.

### Server events

Events the server records itself, 25 per page. **Show** narrows them to one kind: **Failed sign-ins**, **Sign-ins**, **Device banned**, **Device unbanned**, **Address blocked**, **Device approved**, **Configuration changed** or **API key created**. The columns are **When**, **Action**, **Actor**, **Target** and **Details**.

**Actor** names who acted: the account, for an action taken in the console, else the account or API key that called the server, else the address the request came from, as for a sign-in or a device.

The server keeps these events in its database and deletes them after 90 days, so they stay across restarts. Above the table, a chart shows events per day for the last 14 days once the events reach back that far; until then one sentence says which range they cover.

Your own sign-ins to the console are on [Your account](/docs/people/your-account), under **Signed-in devices**.

## Security checks

The page has two tabs: **Security checks** and **Hardening**. Each loads when you first open it.

### Security checks tab

A list of checks, each **Passed** or **Failed**, with what to do about a failed one:

| Check | Passes when |
|---|---|
| **Server API uses TLS** | The server's API is encrypted |
| **No API key is older than 90 days** | Every API key is younger than 90 days |
| **Fewer than 10 failed sign-ins in 24 hours** | The server counted fewer than 10 |
| **Server blocklist is empty** | The server's blocklist has no entries |
| **Server audit log can be read** | The console could read the server's events |
| **Server blocklist can be read** | The console could read the blocklist |

Under the checks are the numbers behind them and whether each server connection is encrypted. **Unknown** means the server doesn't report it.

### Hardening

The hardening settings this server runs with, read from its configuration, each marked **On** or **Off** with its severity and area. There are two:

- **Panel Idle and Absolute Session Timeout** is always on. It says after how many minutes without a request, and how many minutes after sign-in, a console session ends (`SESSION_IDLE_TIMEOUT`, `SESSION_MAX_AGE`).
- **Concurrent Panel Session Limit per Account** is on while there is a limit of sessions per account, and names it. The limit comes from `SESSION_MAX_PER_USER` when that is set, else from **One session per account** under **Settings**, **Sign-in**. A new sign-in then ends the account's least recently used sessions beyond it.

See [Console, sessions and logs](/docs/operations/configuration#console-sessions-and-logs) to change them.

## Reports

**Reports** generates summaries of devices, app usage, security, tickets,
network checks, inventory and alerts for a period, offers them as JSON or CSV,
and keeps saved copies. Below the reports are the same **Trends** charts as on
[the overview page](/docs/console/overview#trends). See [Reports](/docs/console/reports).

## App usage

**App usage** shows which apps people use on each device and for how long. The data comes from devices that run the NeoDesk agent with activity tracking turned on; each one reports once a day.

![App usage with daily reports per device and the most used apps](shot:activity)

Find reports with **Search by device name or ID**, a date range with **From** and **To**, or **Last 7 days**, **Last 30 days** and **All dates**. The table lists one row per daily report, newest first, with **Device**, **Report date**, **Active time**, **Idle time** and **App sessions**. **Details** opens the device's time per app and its latest app sessions for the chosen dates.

The side column adds the reports up: **Active and idle time** says how much of the recorded time was active, and **Most used apps** lists the apps with the most time over all devices.

The console deletes app usage data older than 90 days.

## Billing {alias=billable-sessions}

**Billing** shows only for accounts that may view billing. It has three tabs:
**Packages** holds the support packages and the device groups they are
assigned to, **Sessions** lists every billed remote session, and **Reports**
shows the sessions still waiting for a work report and how much included time
each assignment has used this month. See [Billing](/docs/console/billing).
