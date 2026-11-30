---
title: Policies
description: Set session approval, features, passwords, network routes and updates for every computer in an organization, and see which settings apply today.
order: 14
icon: policy
related: /docs/people/organizations, /docs/console/companion, /docs/operations/sites-and-relay-nodes
---

A policy is a set of rules for every computer in one
[organization](/docs/people/organizations): how a remote session starts, what
an operator may use in it, password rules, which way connections take, and
how the app updates. Open it under **Rules**, **Policies** in the sidebar.

Policies belong to organizations only. There is no policy per folder, per
group or per computer, and nothing inherits from another organization. A
computer that is in no organization gets no policy.

Only the four admin roles open the page: Super admin, Administrator, Server
admin and Global admin. Changing a policy also needs **Edit organizations**.
An admin without it, a Server admin by default, sees the page read-only.

## Choose an organization

The page starts with the **Organization** list and the organizations below it.
Pick one, and the address changes to that organization's page, so you can
bookmark it. With only one organization the page opens it at once.

![The policies of Mossgate Labs: the organization picker with the device count, and the Connection group with three rules set](shot:policies)

Next to the picker, a line says how many devices are in the organization and
that devices outside any organization get no policy. **Put devices into this
organization** opens the organization's **Devices** tab. A computer also joins
an organization when it enrolls with a token that names one under
**Policies**; see [Join requests](/docs/console/enrollment).

## Set a rule

Every setting starts at **Not set**, which means no rule: each device keeps
its own setting. An on or off setting offers **Not set**, **On** and **Off**,
a choice offers **Not set (each device decides)** first, and a number field
or a list stays empty. Pick a value to set a rule. **Remove the rule** next to
a set value takes it away again.

Change as many settings as you need, then click **Save policies** in the bar
at the bottom. The console saves only the groups you changed and offers
**Undo** for a moment afterwards. **Remove all rules of this group** at the
top of a group clears the whole group at once, after a question.

The filter field above the groups finds a setting by its name.

## The settings

| Group | Setting | Values |
|---|---|---|
| Connection | **Session approval** | **Attended: the person at the device must accept**, **Unattended: connect without asking** or **Always ask** |
| Connection | **Longest session (minutes)** | 0 to 1440 |
| Connection | **Lock after inactivity (minutes)** | 0 to 120 |
| Connection | **Desktop wallpaper during a session** | **Show**, **Hide during a session** or **Always hide** |
| Features | **Allow file transfer**, **Allow copy and paste between the computers**, **Allow sound from the device**, **Allow session recording** | On or off |
| Security | **Require two-factor sign-in for unattended access** | On or off |
| Security | **Minimum password length** | 6 to 128 characters |
| Security | **Require special characters in passwords** | On or off |
| Security | **Passwords expire after (days)** | 0 to 365, 0 is never |
| Security | **Staff who may connect without asking** | A list of account usernames, one per row |
| Security | **People can remove the app** | On or off |
| Security | **Shell on devices without a desktop** | On or off, see [Servers without a desktop](/docs/console/servers-without-a-desktop#policy) |
| Security | **Sign-in for shell and files** | **Console account** or **Device password** |
| Network | **Always connect through a relay server** | On or off |
| Network | **Allowed relay servers** | A list of host names or addresses, with a port if needed |
| Network | **Allowed IP ranges** | A list of addresses or ranges such as `192.168.1.0/24` |
| Updates | **Install updates automatically** | On or off |
| Updates | **Update channel** | **Stable**, **Beta** or **Development builds** |

## What takes effect today

A saved policy is stored for the organization and handed to every computer
that asks for it, but not every setting has something that applies it yet.
Each group on the page says so in a note.

- **Network** is applied by the server itself, for new connections, within a
  minute of saving. With **Always connect through a relay server** on, a
  session where either computer is in the organization never goes directly
  between the two computers. **Allowed relay servers** makes such a session
  use the server's relay when it is in the list, and the first entry of the
  list otherwise. A [relay node](/docs/operations/sites-and-relay-nodes) whose
  address isn't in the list is skipped. **Allowed IP ranges** is stored, but
  the server does not check connections against it.
- While **Always connect through a relay server** is not set, the row shows
  the server's own connection strategy under **Settings**, **General**, with
  a link there. Its first choice is **Server value** instead of **Not set**.
- [NeoDesk Companion](/docs/console/companion#unattended-access) applies
  three settings: **Session approval**, **Staff who may connect without
  asking** and **People can remove the app**. It asks for its policy every
  five minutes.
- NeoDesk Desktop applies **Session approval** and **Staff who may
  connect without asking**, only when it is enrolled and the console is on
  HTTPS; see
  [Session approval from the policy](/docs/console/unattended-access#session-approval-from-the-policy).
- NeoDesk Desktop and installed NeoDesk Companions apply **Install updates
  automatically**. Desktop also applies **Update channel** when it is
  **Stable** or **Beta**; **Development builds** reaches no app, which keeps
  its own channel then. The apps get both with their next heartbeat.
- No app applies the other settings yet. Features, the rest of Security and
  the rest of Connection are saved and wait for a client release that reads
  them.

To turn sound off in sessions today, use an
[access rule](/docs/console/devices#access-rules) with sound off, or switch off
sound in a person's [client features](/docs/people/permissions#client-features).

## Device passwords

Accounts with **Set device passwords** see a **Device passwords** section
above the recent changes. It says how the server keeps the permanent
passwords of the organization's computers: **Each computer gets its own
password, generated by the server**, **Change the password every (days)** and
**Change the password after each session**, saved with **Save policy**.
**Set passwords now** sets them at once for every computer of the
organization. This section saves on its own and doesn't go through the
save bar. [Device passwords](/docs/console/device-passwords) explains the rest.

## Recent changes

**Recent changes** at the end of the page lists the saves of this
organization's policies, newest first: when, which group and who saved it.
Each save is also an entry in the
[audit log](/docs/console/activity), as "Organization policy changed".
