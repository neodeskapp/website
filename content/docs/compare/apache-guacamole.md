---
title: NeoDesk and Apache Guacamole compared
description: Guacamole is a browser gateway for RDP, VNC, SSH and more. NeoDesk serves RustDesk clients and uses Guacamole's guacd for RDP and VNC hosts.
order: 10
og: comparison
product: Apache Guacamole
logo: guacamole.svg
---

Apache Guacamole and NeoDesk are both open-source servers you run yourself,
and both give you remote desktops in a browser tab. Guacamole is a gateway: it
reaches computers over their own RDP, VNC, SSH or Telnet service, or a
Kubernetes pod, with nothing installed on them. NeoDesk is built around the
RustDesk client, which connects out to the server from wherever the device is.
NeoDesk also uses a part of Guacamole: its RDP and VNC hosts go through guacd,
Guacamole's daemon. Every fact about Guacamole on this page comes from
guacamole.apache.org and Guacamole's repositories on GitHub, read on
29 November 2026 and listed under [Sources](#sources).

## Who each one suits

**Guacamole** suits you when the computers you reach already run RDP, VNC or
SSH and the gateway can reach them on the network, as with servers, virtual
machines and computers in one office or data center. It also suits you when
you need SSH, Telnet or Kubernetes in the same place, sound and file transfer
in RDP sessions, or sign-in with SAML, CAS, RADIUS, Duo or smart cards.

**NeoDesk** suits you when your devices use the RustDesk client, sit behind
other networks' routers, or belong to people who need help, and when you want
those devices, MeshAgent devices and RDP or VNC hosts in one device list.

## How NeoDesk uses guacd

Guacamole has two server parts: guacd, a daemon that speaks RDP, VNC, SSH,
Telnet and Kubernetes, and a Java web application that runs in a servlet
container such as Tomcat. NeoDesk uses only guacd, and only for
[RDP and VNC targets](/docs/console/remote-targets). NeoDesk Viewer, which runs in the browser, and the
console take the place of Guacamole's web application.

- guacd is not part of NeoDesk's binary or Docker image. The Docker install
  has it as an optional service that you turn on with
  `COMPOSE_PROFILES=guacd`. On Linux and Windows you install guacd yourself.
- NeoDesk talks to guacd only on a loopback address, `127.0.0.1:4822` unless
  `GUACD_ADDRESS` says otherwise, and refuses any other address. A guacd on
  another machine, such as one an existing Guacamole uses, won't do.
- The browser talks only to the console. The server opens the connection to
  the computer and fills in a saved password itself.
- RustDesk devices, MeshAgent devices and NeoDesk's own apps don't go
  through guacd.

## The facts side by side

| | NeoDesk | Apache Guacamole |
|---|---|---|
| License | AGPL-3.0 | Apache 2.0 |
| Price | Free | Free. The project lists companies that sell support; the ASF neither endorses nor vets them |
| Server runs on | Docker, Linux with systemd (x86-64, arm64, armv7), 64-bit Windows | Docker images `guacamole/guacd` and `guacamole/guacamole`, or a native install that builds guacd from source and runs the web app in a servlet container such as Tomcat |
| Database | SQLite or PostgreSQL | MariaDB or MySQL, PostgreSQL or SQL Server, set up by hand: Guacamole doesn't create its tables |
| What connects | The stock RustDesk client, NeoDesk Desktop and NeoDesk Companion, the unmodified MeshAgent, and RDP and VNC hosts without an agent | Hosts that run RDP, VNC, SSH or Telnet, and Kubernetes pods. No agent |
| Reaching the device | RustDesk devices connect out to the server, so they work behind routers. RDP and VNC hosts must be reachable from the server | Every host must be reachable from guacd |
| Controlling side | A desktop or tablet browser, or a phone held sideways; the RustDesk app; NeoDesk Desktop | Any HTML5 browser, mobile ones included, with touch modes and an on-screen keyboard |
| Sign-in | Password with authenticator codes, LDAP or Active Directory, OIDC | Database or LDAP and Active Directory accounts, TOTP, Duo, CAS, OpenID Connect, SAML, smart cards, RADIUS, HTTP header, encrypted JSON |
| In an RDP or VNC session | Screen, mouse, keyboard and clipboard. No sound, no file transfer, no choice of screens | Clipboard, file transfer over SFTP or an RDP virtual drive, sound, Wake-on-LAN |
| Recording | In the Viewer as a WebM file; on the server for MeshAgent sessions | On the server for each connection where an admin turns it on, played back in the browser, or turned into video with guacenc |
| Audit | An audit log of the console and the server's events, kept 90 days or as long as you set, sealed in a hash chain and sent to a SIEM over syslog | A history of connections, and a list of active sessions an admin can end |
| Sharing a session | Guest access links, from 15 minutes to 24 hours | Share links that last until the person sharing disconnects |
| Asking for help | A quick support link, messages and tickets from NeoDesk Companion, and tickets by mail | No support tool: the computer must already run RDP, VNC or SSH |

## What Guacamole does better

- **More protocols.** SSH, Telnet and Kubernetes next to RDP and VNC. NeoDesk's
  targets are RDP and VNC only.
- **Richer RDP and VNC sessions.** Guacamole passes sound and transfers files
  in these sessions, and can wake a computer with Wake-on-LAN. In NeoDesk an
  RDP or VNC session has no sound, no file transfer and no choice of screens.
- **More sign-in options.** SAML, CAS, RADIUS, Duo, smart cards, and handing
  sign-in to another system by HTTP header or signed JSON. NeoDesk has
  passwords with authenticator codes, LDAP and OIDC.
- **Recording on the server** for any connection, with a player in the
  browser. NeoDesk records in the browser, or on the server for MeshAgent
  sessions, and its RDP and VNC docs list no recording.
- **Phones.** Guacamole works in mobile browsers. The Viewer needs a
  desktop, a tablet or a phone held sideways; for anything else you use the
  RustDesk app.
- **A mature project under the ASF.** Guacamole is an Apache Software
  Foundation project with public mailing lists, an issue tracker, a manual for
  each release and documented APIs to build it into other software.
- **A permissive license.** Apache 2.0 lets you change it and run it as a
  service without publishing your changes. NeoDesk's AGPL-3.0 asks you to share
  changes with the people who use the service.

## What NeoDesk does differently

- **Devices that connect out.** A RustDesk device reaches the server's relay
  from its own network, so it works from home or a customer's office without
  opening a port or a VPN to it; see [Ports](/docs/operations/ports).
  Guacamole only reaches hosts its gateway can connect to.
- **RustDesk clients.** The stock RustDesk client connects without changes, on
  computers and phones, and people sign in to it with their console account;
  see [Connect a RustDesk client](/docs/getting-started/connect-a-client).
- **Help for a computer that isn't set up.** [Quick support](/docs/console/quick-support)
  makes a link that works once for one hour. The person downloads a small app,
  clicks **Allow**, and nothing gets installed.
- **All kinds of device in one list.** RustDesk devices,
  [MeshAgent devices](/docs/console/meshagent) and
  [RDP and VNC hosts](/docs/console/remote-targets) sit side by side under
  **Devices**, with the same access rules.
- **Approval before access.** In the Managed mode a new device waits under
  **Waiting to join** until someone approves it; see
  [Waiting to join](/docs/console/enrollment).
- **Remote desktop tools on RustDesk devices.** File transfer, several
  displays, chat and session settings in the
  [Viewer](/docs/console/remote-in-browser).
- **SQLite out of the box.** NeoDesk runs on SQLite with no database to set
  up, or on [PostgreSQL](/docs/operations/postgresql).

## License and cost

Both are free. Guacamole is under the Apache 2.0 license and has no paid
version; the project lists companies that sell support, which the ASF
neither endorses nor vets. NeoDesk is under the AGPL-3.0: you may use, change
and run it, for commercial work too, and if you change it and offer it as a
network service, you share your changes with its users. See
[License](/docs/project/license).

## Use both or move over

You can run both. NeoDesk needs its own guacd on the loopback of its server,
so it doesn't share a guacd with a Guacamole on another machine.

To move RDP and VNC connections from Guacamole to NeoDesk:

1. Turn on guacd for NeoDesk, as [What the server needs](/docs/console/remote-targets#what-the-server-needs)
   describes.
2. Add each host under **Devices** with **Add RDP/VNC target**, using the same
   address and port. For many hosts, `neodesk remote-targets create` adds them
   from a script; see the [command reference](/docs/command-line/reference/remote-targets).
3. Choose **Ask at every connection** or **Save on this server** for the
   password, and set the TLS options.
4. Give people access with roles and device access; see
   [Users and roles](/docs/people/users-and-roles).

NeoDesk imports nothing from Guacamole: set up users, groups and sign-in again
in the console. SSH, Telnet and Kubernetes connections have no place in NeoDesk's
console docs, so keep Guacamole for those. Recordings and connection history
stay with Guacamole.

Apache Guacamole, Guacamole and Apache are trademarks of the Apache Software
Foundation. NeoDesk is not affiliated with or endorsed by the ASF.

## Sources

Every page below was read on 29 November 2026.

- [guacamole.apache.org](https://guacamole.apache.org/): Guacamole as a
  clientless remote desktop gateway that needs no plugins or client software,
  the Apache License 2.0, the documented APIs, and the trademark notice.
- [guacamole.apache.org, releases](https://guacamole.apache.org/releases/):
  1.6.0 of 22 June 2025 as the current release.
- [guacamole.apache.org, manual](https://guacamole.apache.org/doc/gug/): the
  manual for 1.6.0, with the database choices (MariaDB or MySQL, PostgreSQL,
  SQL Server) and the extensions for LDAP and Active Directory, Duo, TOTP, CAS,
  OpenID Connect, SAML, smart cards, encrypted JSON, HTTP header and RADIUS.
- [guacamole.apache.org, architecture](https://guacamole.apache.org/doc/gug/guacamole-architecture.html):
  guacd as the daemon that does the connecting, and the web application that
  talks to it.
- [guacamole.apache.org, installing](https://guacamole.apache.org/doc/gug/installing-guacamole.html):
  the native install, which builds guacamole-server from source and runs the
  web application in a servlet container such as Tomcat, and the Docker
  images.
- [guacamole.apache.org, Docker](https://guacamole.apache.org/doc/gug/guacamole-docker.html):
  the `guacamole/guacd` and `guacamole/guacamole` images, guacd's support for
  VNC, RDP, SSH, Telnet and Kubernetes, guacd's default port 4822, and that
  Guacamole doesn't create its database tables.
- [guacamole.apache.org, configuration](https://guacamole.apache.org/doc/gug/configuring-guacamole.html):
  the connection settings for VNC, RDP, SSH, Telnet and Kubernetes, file
  transfer over SFTP and the RDP virtual drive, sound, Wake-on-LAN, and
  session recording with guacenc.
- [guacamole.apache.org, using Guacamole](https://guacamole.apache.org/doc/gug/using-guacamole.html):
  mobile browsers, touch modes and the on-screen keyboard, the clipboard,
  file transfer, and share links that last until you disconnect.
- [guacamole.apache.org, administration](https://guacamole.apache.org/doc/gug/administration.html):
  active sessions and ending them, the connection history, users, groups,
  connection groups and sharing profiles.
- [guacamole.apache.org, session recording player](https://guacamole.apache.org/doc/gug/recording-playback.html):
  playing recordings back in the browser from the history.
- [guacamole.apache.org, support](https://guacamole.apache.org/support/): the
  mailing lists, the issue tracker, and the list of companies that sell
  support, "not endorsed nor vetted" by the ASF.
- [github.com, apache/guacamole-server](https://github.com/apache/guacamole-server)
  and [apache/guacamole-client](https://github.com/apache/guacamole-client):
  the Apache 2.0 license, 1.6.0 as the newest tag, and commits in November 2026.
