---
title: Reports
description: Generate summaries of devices, app usage, security, tickets, network checks, inventory and alerts, save copies and mail them on a schedule.
order: 8.2
icon: bar_chart
related: /docs/console/activity, /docs/console/overview, /docs/console/billing
---

**Reports** turns what the console recorded into summaries: how many devices
there are, what apps people use, banned devices and audit entries, tickets,
monitored hosts, inventory and alerts. Generate one for a period, read it on the
page, download it, or save a copy to read again later. A saved report can also
go out by email on a schedule.

Open **Manage**, **Reports and log**, **Reports**.

![The Reports page with the seven reports under Create a report and four saved reports in the side column](shot:reports)

The work reports operators write after billed sessions are not here; they are
on the [Billing](/docs/console/billing#reports) page.

## Who can use it

The page needs **View the audit log**, which Super admin, Server admin, Global
admin and Viewer accounts have by default.
Generating a report and its CSV download count as changes for
[Console access](/docs/people/permissions#console-access): an account whose
access to Reports is **Read** sees the page and the saved reports but can't
generate one. Saving and deleting copies, and their schedules, are limited to
Super admin, Administrator and Global admin accounts.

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

### Device fields in reports

When the server has [device fields](/docs/console/device-fields), **Create a report** has a **Device fields** section for the **Devices** and **Security** reports:

- **Columns**: the fields that become columns of the report's device list, which is the list of devices in **Devices** and of banned devices in **Security**. Up to 20.
- **Group devices by**: one field for the **Devices** report. The report then starts with a table of the groups, for example **Devices by Customer**, with how many devices each group has and how many of them are online, offline and banned. Devices without a value are counted under **No value**. The device list below it, **Devices with their fields**, is sorted by the group.

![A Devices report grouped by Customer: four customers and No value with their device counts, and below it the devices with their Customer, Contract end and Location](shot:reports-fields)

The report shows only fields you can see. The CSV download and the JSON have the field columns too.

## Download and save

- **Download** offers the report **As JSON**, with every part of it, or **As
  CSV (main table)**, the report's main table for a spreadsheet. A saved copy
  downloads as JSON only. The CSV is named by the report's type and the day in
  the server's time zone, such as `devices-report-2026-12-02.csv`.
- **Save report** asks for a **Name** and keeps a copy. The copy stays as the
  report was; later changes don't update it.

**Saved reports** in the side column lists the copies with their type, who
saved them and when. **Open** shows a copy again. **Delete report** in a copy's
menu deletes it for good.

## Mail a report on a schedule

A saved report can go out by email every day, week or month. Open the copy
under **Saved reports**; its **Schedule** section is below the report. The
section is there for Super admin, Administrator and Global admin accounts.

![The Schedule section of a saved report: every month on day 1 at 08:00, two accounts and one other address as recipients, and the CSV format](shot:reports-schedule)

- **How often**: **Every day**, **Every week** with a **Day of the week**, or
  **Every month** with a **Day of the month**. In a month with fewer days the
  report goes out on its last day.
- **Time of day** is read in the server's time zone, which the field names.
- **Accounts** get the mail at their own address and in their language. An
  account without an address is marked and gets nothing. **Other addresses**
  takes any other address; those mails are in the console's default language.
- **Format**: the report's main table as a CSV file, attached to the mail.
  A report over several days is named by its first and last day, such as
  `tickets-report-2026-11-01--2026-11-30.csv`. Reports have no PDF.
- **Device fields**: the columns and grouping of a **Devices** or **Security**
  report, as under [Device fields in reports](#device-fields-in-reports). A
  field the schedule's owner can no longer see is left out, and the report
  still goes out.

The period follows the schedule. A daily mail covers the day before, a weekly
one the seven days before the day it is sent, and a monthly one the last full
month, whatever its day. The mail links back to the saved report.

**Save schedule** makes you the schedule's owner. The report is made as your
account sees it, so recipients never get devices you can't see yourself. When
the owner's account is disabled or deleted, or may no longer read reports, the
schedule turns itself off and says why; saving it again runs it as you.

**Send now** mails the report at once, for the period a run at that moment
covers, also while the schedule is off. **Remove schedule** ends it. Deleting
the saved report removes its schedule too.

The section shows when the next mail goes out and when the last one went. A
send that failed shows there with the reason, for example an address the mail
server refused, and is in the [audit log](/docs/console/activity). A
report is sent once per period, also with several servers on one database.
After downtime the console sends the latest missed report once and skips the
older ones.

While [email](/docs/console/settings/email) isn't set up, the section has no
form and says what is missing.

## Trends

Below the reports, **Trends** shows two charts of the last 14 days: remote
sessions per day, with the busiest day and the average length, and help
requests opened and resolved. **Show the numbers** under each chart lists the
values as a table. These are the same charts as the **Trends** widget on
[the home page](/docs/console/overview#trends).

## From the command line

`neodesk reports` generates the same reports, writes the main table as CSV and
manages saved copies and their schedules. `--fields` and `--group-by` add
device fields, and `reports device-fields` lists the fields you can pick.
For schedules: `schedule-set` sets one,
`schedule-send` mails the report now. See [neodesk reports](/docs/command-line/reference/reports).
