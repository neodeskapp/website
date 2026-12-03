---
title: macOS permissions
description: The three macOS permissions NeoDesk asks for, what each one is for, and what to do when the card on Home doesn't go away.
order: 4
icon: privacy_tip
---

macOS lets an app see the screen or use the mouse and keyboard only after
you allow it in **System Settings**. Until then, NeoDesk's Home shows a card
for the first permission that is missing, with **Open System Settings** to
get there. Allow it, come back, and the card for the next one shows, until
none is missing.

| Permission | In System Settings, Privacy & Security | What it is for |
|------------|----------------------------------------|----------------|
| Screen recording | **Screen & System Audio Recording** (**Screen Recording** before macOS 15) | People who connect to this Mac see its screen. Without it they see no picture. |
| Accessibility | **Accessibility** | People who connect to this Mac can use its mouse and keyboard. |
| Input monitoring | **Input Monitoring** | You connect from this Mac to another computer: your keyboard, shortcuts like Command-Tab included, goes to the other computer. |

NeoDesk Companion only takes connections, so it asks for screen recording
and accessibility, never for input monitoring. On a Mac that only connects
to other computers (an outgoing-only NeoDesk Desktop), only input monitoring
is asked for.

## Allow a permission {#allow}

1. Click **Open System Settings** on the card. macOS opens the list of
   **Privacy & Security** the permission belongs to, and may ask first
   whether to allow it.
2. Turn on the switch next to **NeoDesk Desktop** (or **NeoDesk
   Companion**). macOS asks for your password or Touch ID.
3. For screen recording macOS asks to quit and reopen the app: click **Quit
   & Reopen**.

Back in NeoDesk, the card changes to the next permission or goes away.

## The card stays although the switch is on {#card-stays}

Builds before NeoDesk Desktop 1.6.0-rc.3 and NeoDesk Companion 0.0.16 are not
notarised. After an update from one of them, also the update to the first
notarised build, macOS treats the new app as a different one: the switch in
System Settings still shows on, but belongs to the old app. Updates between
notarised builds keep the permissions. Select **NeoDesk Desktop** in the list, remove it
with the minus button, then click **Open System Settings** on the card again
and turn the new entry on.

## The background service {#service}

Once the permissions are allowed, Home asks to install the background
service: **Install the background service so others can connect when nobody
is signed in**. Click **Install** and type an administrator's password. The
service starts NeoDesk at the login window too, so the Mac can be reached
after a restart, before anyone signs in.
