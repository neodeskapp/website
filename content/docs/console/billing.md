---
title: Billing
description: Support packages with included time each month, the device groups they are assigned to, billed remote sessions and the work reports written after them.
order: 8.4
icon: payments
related: /docs/console/settings/time, /docs/console/reports, /docs/people/organizations
---

**Billing** counts remote sessions against support packages. A package sets
how much support time a customer gets each month, in what steps sessions are
billed and what an hour beyond the included time costs. You assign the
package to a device group, and every remote session on a device of that group
counts against it. After a session, the operator can write a work report.

Open **Activity**, then **Billing**; it sits under **Show 2 more**. The page
has three tabs: **Packages**, **Sessions** and **Reports**. The console marks
billing as an early feature that may still change.

![The Packages tab of Billing with three support packages, their use this month and the package assignments below](shot:billing-packages)

## Who can use it

| Permission | What it allows | Roles that have it by default |
|---|---|---|
| **View billing** | Open **Billing** and read packages, assignments and sessions | Super admin, Global admin, Remote operator |
| **Manage billing packages and contracts** | Create, edit and delete packages, assign them, suspend assignments, change the billing settings | Super admin, Global admin |
| **Write work reports** | Write the work report of a session the account opened | Super admin, Global admin, Remote operator |
| **Export billing data** | Download sessions and work reports as CSV or PDF | Super admin, Global admin |

Writing the work report of another account's session also needs **Edit users**.
You change the permissions of a role on the
[Permissions](/docs/people/permissions) page.

## How sessions are counted

- **Which package applies.** When someone connects to a device, the server
  looks for an assignment in force: one for the device itself, then one for a
  device group the device is in, then one for the device's organization. The
  console assigns packages to device groups; assignments to a single device or
  an organization come from older data or the API. A package can't be assigned
  to a folder.
- **When a session counts.** The server starts counting once the relay has
  connected both sides, and stops when the relay connection ends. Sessions in
  the browser always go through the relay. NeoDesk Desktop or a RustDesk client
  that connects directly to the other computer, without the relay, isn't counted.
- **Rounding.** Each session is rounded up to the package's step, for example
  to whole 15 minutes. A package without a step uses `BILLING_ROUNDING_MINUTES`
  from the server's configuration, 1 minute by default.
- **Included time and overage.** A session first uses the included time left
  this month. What goes beyond it is overage, billed at the overage rate per
  hour. An assignment can have its own overage rate and an hourly rate for the
  included time; the session's amounts are counted with those.
- **The month.** At midnight on the 1st, in the billing time zone, the
  included time of every assignment starts again at the package's amount. A
  session that runs over midnight is split between the two months. The time
  zone is under **Settings**, **Time**; see [Time settings](/docs/console/settings/time).
- **After the session.** An ended session is **Closed**, or **Pending report**
  when the server runs with `BILLING_REQUIRE_WORK_REPORT=Y`. Saving its work
  report closes it.

The server refuses a session to a device whose assignment is **Suspended**.
It also refuses sessions to devices with a package while the server clock is
not synchronized and **Require synchronized clock for billable sessions** is on
(see [Time settings](/docs/console/settings/time#clock-synchronisation)). The
Billing page then shows "The server clock is not synchronized. Billable
sessions may be blocked until it is."

## Packages

**Support packages** lists every package with its **Company** (the
organizations it is assigned to), **Devices**, **Included time**, **Used this
month** and **Overage rate per hour**. **Month preview**, or a click on the
row, shows the package's use in a month: used and remaining time, overage and
the month's total, in the billing time zone. **Older month** and **Newer
month** page through the months the server kept.

### Create a package

Click **New package** at the top of the page.

![The New support package sheet with name, description, included time per month, rounding and overage rate](shot:billing-package-sheet)

| Field | What it does |
|---|---|
| **Name** | Shown in the package list and when you assign it. |
| **Description** | Optional, shown under the name in the list. |
| **Included time per month** and **Unit** | The time the package covers each month, in **Hours** or **Minutes**. 0 means every session is billed as overage. Starts at 10 hours. |
| **Billed in steps of (minutes)** | Each session is rounded up to this many minutes: 5, 10, 15, 20, 30 or **Custom**. Starts at 10. |
| **Overage rate per hour** and **Currency** | The price of each hour beyond the included time, with a three-letter currency code such as EUR. |

**Create package** saves it. The row menu of a package has **Edit** and
**Delete package**. A package that is still assigned can't be deleted; remove
its assignments first.

### Assign a package

**Package assignments** lists who gets which package, with the time
**Remaining** this month, the **Status** and the **Validity**. Click
**Assign package**, pick the device group and the package, and click
**Assign**. These fields are optional, and empty ones use the package's
values:

- **Remaining minutes**: the time left of this month's included time.
- **Hourly rate**: the price per hour within the included time.
- **Own overage rate per hour**: replaces the package's overage rate for this
  group only.
- **Valid from** and **Valid until**: without dates the assignment applies from
  now on, with no end date.

You can also give a group a package from [the device list](/docs/console/devices):
choose **Billing** in the group's menu to assign an existing package, or to
create a new one and assign it in one step.

The row menu of an assignment has **Edit**, **Suspend** or **Activate**, and
**Remove assignment**. Editing keeps the group and the package and changes the
time left, the rates and the dates. A suspended assignment blocks remote
sessions to the group's devices until you activate it again. After you remove
an assignment, sessions on these devices no longer count against the package.

### Billing settings

**Billing settings** at the end of the Packages tab opens with a click. It
holds the email notifications for [help requests](/docs/console/help-requests) and a link to the server
clock settings:

| Setting | What it does |
|---|---|
| **Send email for new help requests** | A mail goes out when a device asks for help. |
| **Notify operators assigned to the device folder or group** | The mail goes to the operators who have the device's folder or group. |
| **Use alert email when no operator address is available** | When no operator gets the mail, it goes to the **Alert email** under **Settings**, **Email**. |
| **Include folder name in the email subject** | The subject names the device's folder, so mails can be sorted by it. |

All four are on at first. No mail goes out until a mail server is set up; see
[Email settings](/docs/console/settings/email).

## Sessions

**Sessions** lists every billed session, newest first, and loads again every
30 seconds while it is on screen.

![The Sessions tab with ten billed sessions, their billed time, status and work report](shot:billing-sessions)

Filter by **Organization**, **Status** (**Active**, **Pending report**,
**Closed**) and **Device**, the device's ID. The columns are **Device**,
**Operator**, **Started**, **Ended**, **Billed time**, **Status** and
**Report**. A running session shows "Still running" and "Counted when it
ends". **Details** opens the session: measured and billed time, how much came
from the included time and how much is overage, the amounts, and its work
report.

**Export**, for accounts with **Export billing data**, downloads **Sessions
(CSV)** with the current filters, and **Work reports (CSV)** or **Work reports
(PDF)** for the chosen organization.

## Reports

The **Reports** tab shows what still needs doing:

- **Waiting for a report** lists the ended sessions without a work report, in
  all organizations. A click opens the report form, or the session's details
  for accounts without **Write work reports**.
- **Included time this month** shows, for each assignment, how much of the
  included time sessions have used, and marks suspended ones.

![The Reports tab of Billing with two sessions waiting for a report and the included time each assignment used this month](shot:billing-reports)

## Write a work report

Click **Write report** in a session's row. The form asks for:

- **Category**: **Software**, **Hardware**, **Network**, **Account and access**,
  **Other** or **No category**.
- **Ticket reference**: optional.
- **Work performed**: what you did. It is required.

**Save report** stores the report and closes the session. A session has one
work report; it can't be changed afterwards.

In [NeoDesk Viewer](/docs/console/remote-in-browser), which runs in the browser, accounts with
**Write work reports** get the form in the session panel when a billed session
ends; **Skip for now** leaves it for later. **Work report** in the Viewer's
menu during the session makes the form open when the session ends.

## From the command line

`neodesk billing` covers the same: packages, assignments (contracts), sessions,
work reports, the exports and the clock. See
[neodesk billing](/docs/command-line/reference/billing).
