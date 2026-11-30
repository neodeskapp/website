---
title: Alerts and automation
description: Get an alert when a device crosses a limit, look through and acknowledge the alerts, and send a command to a device's agent.
order: 15
icon: notifications_active
related: /docs/console/fleet-tasks, /docs/console/network-monitoring
---

**Alerts and automation**, under **Rules** in the sidebar, has three tabs:
**Alert rules**, **Alert history** and **Remote commands**. A rule watches a
value that devices report and raises an alert when it crosses the limit you
set.

![The Alert rules tab with three rules: their condition, threshold, severity, which devices they watch and whether they are enabled](shot:automation)

The page needs **Change server settings**, which only Super admin,
Administrator and Server admin have by default. Creating and changing rules,
acknowledging alerts and sending commands also need write access to the page
in a person's [console access](/docs/people/permissions#console-access). The
**Remote commands** tab also needs **Connect to devices**, so a Server admin
sees only the first two tabs.

## Alert rules

Click **Create rule** and fill in:

- **Rule name**, and a **Description** that shows under the name in the list.
- **Condition**: what the rule watches. The hint under it says when the
  server checks it.
- **Comparison** and **Threshold**: for example **Greater than** 90 for
  90 %. Usage is in percent, durations in seconds.
- **Applies to**: **All devices**, or **One device** and its **Device ID**.
- **Severity**: **Info**, **Warning** or **Critical**. It is a label that
  makes urgent alerts stand out and changes nothing else.
- **Enabled**: a disabled rule stays in the list but raises no alerts.
- **Recipients**: the **Mail addresses** and **Channels** the rule's alerts
  go to; see [Alert mail and channels](#alert-mail).

| Condition | Checked |
|---|---|
| **Time offline (seconds)** | Once a minute, for every device. Online, banned and deleted devices and RDP and VNC targets are left out. |
| **CPU use (%)**, **Memory use (%)** | With each usage report a device's agent sends to the console |
| **Disk use (%)** | When a device's agent sends its inventory; the fullest disk counts |
| **Time idle (seconds)** | With each activity report a device's agent sends |
| **Date field** | Once a day, and right after the rule is saved. See [Date fields](#date-fields). |
| **Custom** | Never. A custom rule has no value the server can measure, so it raises no alerts by itself. |

The usage, inventory and activity reports come from an agent that sends them
to the console. NeoDesk Desktop sends its usage with its heartbeat
instead, which fills the device's
[Metrics](/docs/console/device-details#metrics) charts but isn't checked
against these rules. **Time offline** works for every device.

A rule raises an alert at most once every five minutes per device. An offline
device raises one alert per rule for each time it goes offline, however long
it stays away.

### Date fields {#date-fields}

**Date field** warns before a date in a [device field](/docs/console/device-fields) comes, such as a contract end or a warranty date. Instead of **Comparison** and **Threshold**, the form asks for:

- **Date field**: the field, picked from the date fields you can see.
- **Days ahead**: how many days before the date the alert comes, from 0, which alerts on the day itself, to 3650.

Each device alerts once per date: when its date is that many days away or less. A date that has already passed alerts once at the first check. When someone sets a new date, the device alerts again once the new date comes within the days. A device without a value of its own counts with the field's default; deleted devices are left out. The server checks once a day, in its own time zone, and right after you save the rule. The rule list shows the field's key under the condition.

Only an account that sees the field may create or change a rule about it. The alerts of a restricted field say that the date is near and leave the date out, in the alert history, the mail and what integrations get. A field of an organization counts only on that organization's devices.

**Edit** and a click on the row open the rule again. The row menu has
**Enable** or **Disable**, and **Delete**, which also removes the alerts the
rule raised.

### Alert mail and channels {#alert-mail}

A rule's alerts go to the recipients under **Recipients** in the rule form.

![The rule form scrolled to Recipients, with two mail addresses and the channels Office Gotify and Server room on Discord ticked](shot:automation-recipients)

- **Mail addresses**: one or more addresses, separated by commas or line
  breaks. Each alert of the rule goes to each of them by mail, through the
  mail server under **Settings**, **Email** (see
  [Email settings](/docs/console/settings/email)), in the language and time
  zone of the recipient's account. Without a mail server, no mail goes out;
  **Open email settings** under the field leads there.
- **Channels**: the [notification channels](/docs/console/settings/notification-channels)
  that get a message for each alert of the rule. A channel that subscribes to
  **Alert raised** gets every alert anyway, so it needs no tick here; a
  channel that is ticked and subscribes gets the alert once.

A rule without recipients still raises alerts in **Alert history** and sends
them to the channels and [webhooks](/docs/console/settings/webhooks) that take
**Alert raised**. Picking channels needs **Change server settings**. From the
command line, `neodesk automation rule-update` sets `notify_emails` and
`neodesk integrations rule-channels-set` the channels; see the
[command reference](/docs/command-line/reference/integrations).

### Security alerts {#security-alerts}

Three alerts need no rule and are always on:

- **New devices**: a device registered without an admin approving it, for example in **Open** mode or with a token. Quick support's temporary devices and devices approved under **Join requests** are left out.
- **Join requests**: a device is waiting under **Join requests**.
- **Repeated failed sign-ins**: an account reached 10 failed sign-ins, or one address 30, within 15 minutes.

They appear in **Alert history** and go by mail to every admin account that has an address, or to the alert address of the mail settings when none has one. Mails are collected: the first goes out two minutes after the first event and lists everything since, and while events keep coming the next ones follow after 1, 3, 6 and 12 hours. A rollout of 50 devices on one day sends a handful of mails, each listing its devices. The link in the mail that turns off alert mails covers these too.

## Alert history

**Alert history** lists the alerts, newest first, with the time, the rule,
the device, the measured value and the severity. The buttons above the table
filter by severity, and a bar shows how many alerts are still not
acknowledged. Click **Acknowledge** once someone has looked at an alert; the
row then says who acknowledged it.

## Remote commands

A remote command is a shell or PowerShell command, a script, a service
restart or a restart of the computer for one device. Click **Send command**,
enter the **Device ID**, pick the **Command type** and write the
**Command or script**. You can't take a command back once it is sent.

The command waits on the server until an agent on the device fetches it, runs
it and reports back. The table shows **Pending** until then, then
**Running**, **Completed** or **Failed**; **View result** shows what the agent
reported.

::: note
NeoDesk Desktop doesn't fetch these commands, so on a computer with
Desktop they stay **Pending**. To run a script on computers with Desktop, use
a task under [Fleet tasks](/docs/console/fleet-tasks#tasks).
:::
