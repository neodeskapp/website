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

| Condition | Checked |
|---|---|
| **Time offline (seconds)** | Once a minute, for every device. Online, banned and deleted devices and RDP and VNC targets are left out. |
| **CPU use (%)**, **Memory use (%)** | With each usage report a device's agent sends to the console |
| **Disk use (%)** | When a device's agent sends its inventory; the fullest disk counts |
| **Time idle (seconds)** | With each activity report a device's agent sends |
| **Custom** | Never. A custom rule has no value the server can measure, so it raises no alerts by itself. |

The usage, inventory and activity reports come from an agent that sends them
to the console. The NeoDesk desktop app sends its usage with its heartbeat
instead, which fills the device's
[Metrics](/docs/console/device-details#metrics) charts but isn't checked
against these rules. **Time offline** works for every device.

A rule raises an alert at most once every five minutes per device. An offline
device raises one alert per rule for each time it goes offline, however long
it stays away.

**Edit** and a click on the row open the rule again. The row menu has
**Enable** or **Disable**, and **Delete**, which also removes the alerts the
rule raised.

### Alert mail

A rule mails its alert only when it has recipients. The rule form in the
console has no field for them, so a rule made there sends no mail. A rule made
with `neodesk automation rule-create` takes the addresses in `notify_emails`,
separated by commas; see the
[command reference](/docs/command-line/reference/automation). The mail goes
out through the mail server under **Settings**, **Email** (see
[Email settings](/docs/console/settings/email)), in the language
and time zone of each recipient's account.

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
The NeoDesk desktop app doesn't fetch these commands, so on a computer with
the app they stay **Pending**. To run a script on computers with the app, use
a task under [Fleet tasks](/docs/console/fleet-tasks#tasks).
:::
