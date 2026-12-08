---
title: Server status
description: See in the console whether the ID server and the relay run, how busy the machine is, read files on it and restart NeoDesk's services.
order: 10
icon: dns
related: /docs/operations/monitoring, /docs/operations/troubleshooting
---

**Server status** shows whether clients can reach the server right now and how busy the machine that runs the console is. It also lets you read files on that machine and start or stop NeoDesk's system services. Open **Settings**, **Server**, **Status**. You need the **Change server settings** permission.

The page has three tabs: **Overview**, **Files** and **Services**.

## Overview

![The Overview tab of Server status with the CPU and memory chart, the NeoDesk server's state and the uptimes](shot:server-status)

**Recent CPU and memory use** draws the machine's CPU and memory, measured every 2 seconds while the page is open. The console keeps the last 120 measurements, about 4 minutes, in memory and loses them when it restarts, so the chart can't show how the server was yesterday. **Show the numbers** lists the measurements as a table. For a longer history, collect the [Prometheus metrics](/docs/operations/monitoring) with a monitor of your own.

**Machine** shows the computer or container that runs the console:

- **CPU**: the load now, with the number of cores and the processor model.
- **Memory**: the share in use, and how much of the total that is.
- **Load average**: over the last 1, 5 and 15 minutes. Values above the number of cores mean work is waiting.
- One row for each disk, with how full it is.

In Docker these numbers may be the Docker host's rather than the container's.

**NeoDesk server** shows the **ID server**, the **Relay server** and the **Web console** as **Running**, **Stopped** or **Unknown**, each with a line that says what it means. "Stopped" for the ID server means devices can't connect or show as online; for the relay it means connections that need the relay fail. "Unknown" means the console could not ask the server; reload the page. **Server version** is the version of the running server.

**Uptime** shows how long the ID and relay server, the web console and the machine have been running. Restarting the console doesn't reset the machine's time. Restarts of the server are listed in the [audit log](/docs/console/activity#audit-log).

**Technical details** folds out the host name, the platform, the kernel, the Go version and the process ID.

The **Server status** widget on the [home page](/docs/console/overview#server-status) opens this tab.

## Files

**Files** lists the files on the machine that runs the console and shows them. It only reads: nothing on this tab creates, changes, moves or deletes a file.

![The Files tab with a folder's files and the list of folders the console may open](shot:server-status-files)

The console opens only these folders and the folders inside them, listed under **Folders you can open**:

- the server's folder: the one `NEODESK_PATH` names, else `/opt/neodesk`, on Windows `C:\NeoDesk`,
- the console's folder,
- the home folder of the account the console runs as,
- the log folder and the temporary folders,
- the folders in `NEODESK_FILE_ALLOWED_ROOTS`, a comma-separated list you can set in the [configuration](/docs/operations/configuration).

Click a folder to open it, or type a path in **Folder** and click **Open**. **Up one level** and **Refresh** are next to it. The list shows each entry's size, when it changed and its permissions. Click a file to see it in a sheet: text files show up to their first 256 kB, binary files as a preview.

## Services

**Services** lists NeoDesk's own system services on the machine, such as `neodesk-server`, with their state. On Linux they are the systemd units, on Windows the Windows services, such as `NeoDeskServer`. Other services of the machine don't show.

Each row has **Restart**, and **Stop** or **Start** depending on the state. On Linux the menu next to them also has **Reload**, **Start at boot** and **Don't start at boot**. **Restart**, **Stop** and **Don't start at boot** ask first, because devices and the console itself may lose their connection. Each action is recorded in the [audit log](/docs/console/activity#audit-log).

The buttons show only for accounts with full [console access](/docs/people/permissions#console-access) to the page.

In Docker there are no system services: the tab says so. Restart the container on the host instead:

```bash
docker compose restart neodesk
```
