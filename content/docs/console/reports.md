---
title: Reports
description: Generate summaries of devices, app usage, security, tickets, network checks, inventory and alerts for a period, download them and keep saved copies.
order: 8.2
icon: bar_chart
related: /docs/console/activity, /docs/console/overview, /docs/console/billing
---

**Reports** turns what the console recorded into summaries: how many devices
there are, what apps people use, banned devices and audit entries, tickets,
monitored hosts, inventory and alerts. Generate one for a period, read it on the
page, download it, or save a copy to read again later.

Open **Activity**, then **Reports**.

![The Reports page with the seven reports under Create a report and four saved reports in the side column](shot:reports)

The work reports operators write after billed sessions are not here; they are
on the [Billing](/docs/console/billing#reports) page.

## Who can use it

The page needs **View the audit log**, which every console role has by default.
Generating a report and its CSV download count as changes for
[Console access](/docs/people/permissions#console-access): an account whose
access to Reports is **Read** sees the page and the saved reports but can't
generate one. Saving and deleting copies is limited to Super admin,
Administrator and Global admin accounts.

## Generate a report

Under **Create a report**, choose the **Period** with **From** and **To**, or
leave both empty for all dates. The period applies to app usage, security
events, tickets, network checks and alerts. The device and inventory reports
always show the current state. Then click **Generate** next to the report you
need:

| Report | Contents |
|---|---|
| **Devices** | How many devices there are, how many are online, offline or banned, and how many run each platform |
| **App usage** | Devices with activity, daily reports, active and idle time, and the most used apps with their time and app sessions, from devices with activity tracking |
| **Security** | Data loss prevention events (blocked and logged only), the banned devices with their reason, and the latest audit log entries |
| **Tickets** | Tickets by status, and by category and priority |
| **Network checks** | Which [monitored hosts](/docs/console/network-monitoring) are up, down or not checked yet, with their check, response time and last check |
| **Inventory** | Devices with an [inventory](/docs/console/inventory), their operating systems and average memory |
| **Alerts** | The [alert rules](/docs/console/alerts-and-automation), how many are active, and the alerts each rule triggered |

The report shows below the list, with a line that says when it was generated
and for which period. It is not kept until you save it.

![A generated Devices report: 31 devices, how many are online, offline and banned, and a table of platforms](shot:reports-devices)

**Raw data (JSON)** under the report opens the data as the server sent it.

## Download and save

- **Download** offers the report **As JSON**, with every part of it, or **As
  CSV (main table)**, the report's main table for a spreadsheet. A saved copy
  downloads as JSON only.
- **Save report** asks for a **Name** and keeps a copy. The copy stays as the
  report was; later changes don't update it.

**Saved reports** in the side column lists the copies with their type, who
saved them and when. **Open** shows a copy again. **Delete report** in a copy's
menu deletes it for good.

## Trends

Below the reports, **Trends** shows two charts of the last 14 days: remote
sessions per day, with the busiest day and the average length, and help
requests opened and resolved. **Show the numbers** under each chart lists the
values as a table. These are the same charts as the **Trends** widget on
[the overview page](/docs/console/overview#trends).

## From the command line

`neodesk reports` generates the same reports, writes the main table as CSV and
manages saved copies. See [neodesk reports](/docs/command-line/reference/reports).
