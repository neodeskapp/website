---
title: Chat in quick support
description: Write with the person during a quick support session, and what the console keeps of the chat.
order: 2
related: /docs/console/quick-support, /docs/console/chat
icon: chat
---

During a [quick support](/docs/console/quick-support) session you and the
person can write to each other. The chat belongs to the session: it is there
while you are connected and ends with it. It carries text only.

## Open the chat

In [NeoDesk Viewer](/docs/console/remote-in-browser), which runs in the
browser, click **Chat** in the Viewer's controls. When the Viewer is narrower than 760 pixels, **Chat** is
under **More**. The chat opens beside the screen. Type in **Type a message**
and press Enter or click **Send**. The person's replies show in the same
place.

![The Viewer with Chat open beside the screen and your message in it](shot:quick-support-chat-viewer)

In NeoDesk Desktop, click **Chat** in the session's toolbar. In
RustDesk it is **Text chat** under the chat button.

You can write first, and so can the person.

## What the person sees

While you are connected, the bar at the top of their screen has a **Chat**
button.

![The bar at the top of the screen: Sam Keller is viewing and controlling your computer, with Chat, Stop and a button to show details](shot:client-bar)

When you write, the chat opens below the bar by itself, with "Chat with" and
your name as its title. The person types into **Write a message** and presses
Enter. **Chat** or the close button folds it away again.

![The bar with the chat open below it: Chat with Mara Jensen, your message and Write a message](shot:quick-support-chat-app)

See
[The bar at the top of the screen](/docs/console/companion/using-the-app#the-bar-at-the-top-of-the-screen)
for the rest of the bar.

## Files

Neither side can send a file through the chat. To copy files, the person has
to tick **Send and receive files** when they allow the session; you then use
**Files** in the Viewer. See
[What a session gives you](/docs/console/quick-support#what-a-session-gives-you).

## What the console keeps

When you chat in the browser and have the permission **Answer support
chat**, the chat goes into the computer's conversation under **Support** in
the [chat](/docs/console/chat). For the session, the server adds the
person's computer to your devices, so its conversation shows in the inbox
like any other computer's. Colleagues see it when they can see that
computer. What you write to the computer from the chat page or the chat
panel goes into the session too, as plain text. See
[In a remote session](/docs/console/chat#in-a-remote-session) for what does
and doesn't reach the session.

Nothing of the chat is stored when you connect with NeoDesk Desktop or RustDesk, or
when your account doesn't have **Answer support chat**. The session is
encrypted end to end, so the server can't read it.

The audit log doesn't record chat messages. As in any conversation, it
records when someone edits or deletes a stored message.

## When the session ends

The chat ends with the session, and the bar goes away. The person's app shows
"The session has ended" with a summary: **Helped by**, **Duration**, and
**Files** and **Chat messages** when there were any. **Chat messages** counts
the messages both of you wrote. The app shows only the number, not the
messages.

![NeoDesk Companion after the session: Helped by Mara Jensen, Duration 14 min, Files 2 and Chat messages 3](shot:quick-support-ended-app "side by side")

When the computer wasn't on your server before, the server removes it ten
minutes after the session ended. Its conversation then no longer shows in the
**Support** inbox or in the chat's search. The messages stay on the server:
when the same computer comes back under the same ID, for example in a later
quick support session, its conversation shows again with them. A computer that
was on your server already stays, and so does its conversation.

## Who can use it

| Permission | What it allows |
|---|---|
| **Connect to devices** | Make quick support links and connect, which includes the chat of the session |
| **Answer support chat** | Store the chat in the computer's conversation and read it under **Support** |
