---
title: Tickets
description: Track issues until they are solved, with status, priority, due time, assignee, comments and files, also the tickets people open at their computers.
order: 7.7
related: /docs/console/help-requests, /docs/console/chat, /docs/console/receiver-app
icon: confirmation_number
---

A ticket tracks an issue until it is solved: a title and description, a
status, a priority with a due time, a category, who handles it, the device it
is about, comments and files. You find them under **Support**, **Tickets** in
the sidebar. Your team opens tickets in the console, and the people at
computers with the [receiver app](/docs/console/receiver-app) open them under
**My tickets**.

![The Tickets page with the search, the status filter, the From computers and priority pickers, the list of tickets, and the counts by status and priority and the overdue tickets on the right](shot:tickets)

## Who can use them

| Permission | What it allows | Roles that have it by default |
|---|---|---|
| **View devices** | Read tickets, their comments and their files | Super admin, Server admin, Global admin, Remote operator, Viewer, Guest link issuer |
| **Edit devices** | Open, edit and delete tickets, change their status and assignee, comment and attach files | Super admin, Global admin, Remote operator |

Three rules narrow what an account sees:

- A **Viewer** sees only the tickets assigned to them.
- An account whose [device access](/docs/people/users-and-roles) is limited
  sees the tickets of the devices it can see and the tickets that are about
  no device. It can't put a ticket on another device.
- Internal notes are for accounts with **Edit devices**; the others don't see
  them.

You change the permissions of a role on the
[Permissions](/docs/people/permissions) page.

## The list

The list shows each ticket's number, title, status, priority, category,
assignee, device and when it was created; a narrow window shows the title and
status, with the priority and assignee under the title. **Overdue** under a
title means its due time has passed. Click a column heading to sort by it,
and a row to open the ticket. The **⋮** menu of a row has **Edit** and
**Delete**.

To narrow the list:

- **Search tickets** looks in the title and the description. "47" or "#47"
  also finds ticket 47.
- The status filter: **All**, **Open**, **In progress**, **Resolved**,
  **Closed**.
- **All tickets** or **From computers**: the second shows only the tickets
  people opened in the app at their computer.
- **All priorities** or one priority.

Beside the list, **By status** counts the tickets of each status; click a
part to filter by it. **Open tickets by priority** counts the open and
in-progress tickets. **Overdue** lists the tickets past their due time, most
overdue first; click one to open it. The page loads the list again every
minute and after each change you make.

## Open a ticket

Click **New ticket**.

![The New ticket sheet with a title, a description, priority High, category Network and an empty Device field](shot:ticket-new)

| Field | What goes in |
|---|---|
| **Title** | A short summary others recognise in the list. Required, up to 200 characters. |
| **Description** | What is wrong, up to 5000 characters. |
| **Priority** | **Critical**, **High**, **Medium** (the default) or **Low**. |
| **Category** | **General** (the default), **Hardware**, **Software**, **Network**, **Access** or **Other**. |
| **Device** | The ID of the device the issue is about, if there is one. Optional. |

**Create ticket** saves it as **Open** and assigned to nobody, and opens it,
so you can attach files right away. The priority sets the due time: 4 hours
for **Critical**, 8 for **High**, 24 for **Medium** and 72 for **Low**, from
the moment the ticket is created. A later change of the priority doesn't move
the due time.

## Work on a ticket

A ticket opens in a sheet. Its top lists the status, priority, category,
assignee, device, who created it, when, and when it is due. The device's ID
opens the device's panel.

![An open ticket with its details, the buttons Mark resolved, Close ticket, Assign to me and Unassign, the description and the field for a new comment](shot:ticket)

### Status and assignee

The buttons under the details change the status and the assignee. Each shows
only where it fits:

| Button | Shows on | Result |
|---|---|---|
| **Mark in progress** | Open tickets | **In progress** |
| **Mark resolved** | Open and in-progress tickets | **Resolved** |
| **Close ticket** | Every ticket that isn't closed | **Closed** |
| **Assign to me** | Tickets assigned to someone else or to nobody | You handle it |
| **Unassign** | Assigned tickets | Nobody handles it |

The console has no button to open a resolved or closed ticket again, and none
to assign a ticket to a colleague. The [command line](/docs/command-line/reference/tickets)
does both. To open a ticket again:

```bash
neodesk tickets update <ticket-number> --status open
```

Put the ticket's number in place of `<ticket-number>`. To assign it to a
colleague:

```bash
neodesk tickets update <ticket-number> --assigned-to <user-name>
```

Put the ticket's number in place of `<ticket-number>` and the colleague's
user name, for example `mara.jensen`, in place of `<user-name>`.

**Overdue** shows on a ticket that is past its due time and neither resolved
nor closed.

### Comments

![The attachments and comments of a ticket: a reply from the team, an internal note and the answer of the person at the computer](shot:ticket-comments)

Write in **New comment** at the bottom of the sheet and click **Add
comment**. A comment can have up to 2000 characters. Tick **Internal note**
to keep it among the accounts with **Edit devices**; it shows as "internal
note" in the ticket. Comments can't be edited or deleted.

### Files

**Attach a file** adds one file of up to 25 MB. Everyone who can see the
ticket can download its files; click a file to download it. Each file shows
its size and who added it.

### Edit and delete

**Edit ticket** changes the title, the description, the priority, the
category and the device, or takes the device off. **Delete ticket** asks
first and then deletes the ticket with its comments and files. That can't be
undone.

Opening, changing and deleting a ticket are written to the
[audit log](/docs/console/activity). The ticket report under
[Reports](/docs/console/activity#reports) counts tickets by status, category
and priority.

## Tickets from computers

The person at a computer with the receiver app opens a ticket under **My
tickets** with **Something isn't working**; see
[Using the NeoDesk app](/docs/console/receiver-app/using-the-app#my-tickets).
Such a ticket:

- says under its title who opened it, for example "Opened by Anna Weber at
  the computer 900100001", and **Created by** reads "Anna Weber, at the
  computer".
- is about that computer, **Medium** and **General**, and assigned to
  nobody. Without a title it takes the first line of the description.
- carries the picture of the screen and the files the person added, up to 10
  files and 25 MB together, plus `computer-info.json` with what the server
  knows about the computer.

Your public comments and status changes reach the app at once while it is
online and show the person a notification. Internal notes don't, and neither
do the files you attach in the console. The person's replies show in the
ticket as "Anna Weber, at the computer". The app shows only the tickets the
computer opened itself, not the ones your team opened about it.

The bell in the top bar tells you about each new ticket and each reply from
a computer, for the tickets you can see. A click opens the ticket. The
console sends no mail about tickets.

## Tickets and chat

In a support conversation in [Chat](/docs/console/chat), **New ticket** in
the conversation's menu opens the **New ticket** sheet with the computer's
ID as the device and "Support for" and the computer's name as the title. The
conversation then links to the ticket, and its head shows "Ticket" and the
number.

Help requests have their own page; see [Help requests](/docs/console/help-requests).
