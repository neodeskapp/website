---
title: NeoDesk und Apache Guacamole im Vergleich
description: Guacamole ist ein Browser-Gateway für RDP, VNC, SSH und mehr. NeoDesk bedient RustDesk-Clients und nutzt guacd von Guacamole für RDP- und VNC-Hosts.
order: 10
og: comparison
product: Apache Guacamole
logo: guacamole.svg
---

Apache Guacamole und NeoDesk sind beide Open-Source-Server, die du selbst
betreibst, und beide bringen Remote Desktops in einen Browser-Tab. Guacamole
ist ein Gateway: Es erreicht Computer über deren eigenen RDP-, VNC-, SSH- oder
Telnet-Dienst oder einen Kubernetes-Pod, ohne dass darauf etwas installiert
wird. NeoDesk ist um den RustDesk-Client gebaut, der sich von dort, wo das
Gerät steht, selbst mit dem Server verbindet. NeoDesk nutzt auch einen Teil von
Guacamole: Seine RDP- und VNC-Hosts laufen über guacd, den Daemon von
Guacamole. Alles, was hier über Guacamole steht, stammt von
guacamole.apache.org und den Repositorys von Guacamole auf GitHub, gelesen am
29. November 2026 und aufgeführt unter [Quellen](#sources).

## Für wen sich was eignet {#who-each-one-suits}

**Guacamole** passt, wenn die Computer, die du erreichen willst, schon RDP,
VNC oder SSH anbieten und das Gateway sie im Netz erreicht, etwa Server,
virtuelle Maschinen und Computer in einem Büro oder Rechenzentrum. Es passt
auch, wenn du SSH, Telnet oder Kubernetes an derselben Stelle brauchst, Ton
und Dateiübertragung in RDP-Sitzungen oder Anmeldung per SAML, CAS, RADIUS,
Duo oder Smartcard.

**NeoDesk** passt, wenn deine Geräte den RustDesk-Client nutzen, hinter den
Routern anderer Netze stehen oder Leuten gehören, die Hilfe brauchen, und wenn
du diese Geräte, MeshAgent-Geräte sowie RDP- und VNC-Hosts in einer
Geräteliste haben willst.

## Wie NeoDesk guacd nutzt {#how-neodesk-uses-guacd}

Guacamole hat zwei Teile auf dem Server: guacd, einen Daemon, der RDP, VNC,
SSH, Telnet und Kubernetes spricht, und eine Java-Webanwendung, die in einem
Servlet-Container wie Tomcat läuft. NeoDesk nutzt nur guacd, und nur für
[RDP- und VNC-Ziele](/docs/console/remote-targets). NeoDesk Viewer, der im
Browser läuft, und die Konsole treten an die Stelle der Webanwendung von Guacamole.

- guacd gehört nicht zum Binary oder Docker-Image von NeoDesk. Die
  Docker-Installation hat es als optionalen Dienst, den du mit
  `COMPOSE_PROFILES=guacd` einschaltest. Unter Linux und Windows installierst
  du guacd selbst.
- NeoDesk spricht mit guacd nur über eine Loopback-Adresse, `127.0.0.1:4822`,
  sofern `GUACD_ADDRESS` nichts anderes sagt, und lehnt jede andere Adresse ab.
  Ein guacd auf einer anderen Maschine, etwa der eines bestehenden Guacamole,
  geht also nicht.
- Der Browser spricht nur mit der Konsole. Der Server baut die Verbindung zum
  Computer auf und setzt ein gespeichertes Passwort selbst ein.
- RustDesk-Geräte, MeshAgent-Geräte und die Apps von NeoDesk laufen nicht über
  guacd.

## Die Fakten nebeneinander {#the-facts-side-by-side}

| | NeoDesk | Apache Guacamole |
|---|---|---|
| Lizenz | AGPL-3.0 | Apache 2.0 |
| Preis | Kostenlos | Kostenlos. Das Projekt listet Firmen, die Support verkaufen; die ASF empfiehlt und prüft sie nicht |
| Server läuft auf | Docker, Linux mit systemd (x86-64, arm64, armv7), 64-Bit-Windows | Docker-Images `guacamole/guacd` und `guacamole/guacamole`, oder eine native Installation, die guacd aus dem Quellcode baut und die Webanwendung in einem Servlet-Container wie Tomcat betreibt |
| Datenbank | SQLite oder PostgreSQL | MariaDB oder MySQL, PostgreSQL oder SQL Server, von Hand eingerichtet: Guacamole legt seine Tabellen nicht selbst an |
| Was sich verbindet | Der normale RustDesk-Client, NeoDesk Desktop und NeoDesk Companion, der unveränderte MeshAgent sowie RDP- und VNC-Hosts ohne Agenten | Hosts mit RDP, VNC, SSH oder Telnet und Kubernetes-Pods. Kein Agent |
| Das Gerät erreichen | RustDesk-Geräte verbinden sich selbst mit dem Server und funktionieren deshalb hinter Routern. RDP- und VNC-Hosts muss der Server erreichen können | Jeden Host muss guacd erreichen können |
| Gesteuert wird aus | Einem Browser auf Desktop oder Tablet oder einem quer gehaltenen Handy; der RustDesk-App; NeoDesk Desktop | Jedem HTML5-Browser, auch auf dem Handy, mit Touch-Modi und Bildschirmtastatur |
| Anmeldung | Passwort mit Codes aus einer Authenticator-App, LDAP oder Active Directory, OIDC | Konten aus der Datenbank oder aus LDAP und Active Directory, TOTP, Duo, CAS, OpenID Connect, SAML, Smartcards, RADIUS, HTTP-Header, verschlüsseltes JSON |
| In einer RDP- oder VNC-Sitzung | Bildschirm, Maus, Tastatur und Zwischenablage. Kein Ton, keine Dateiübertragung, keine Auswahl des Bildschirms | Zwischenablage, Dateiübertragung über SFTP oder ein virtuelles RDP-Laufwerk, Ton, Wake-on-LAN |
| Aufzeichnung | Im Viewer als WebM-Datei; bei MeshAgent-Sitzungen auf dem Server | Auf dem Server für jede Verbindung, bei der ein Admin sie einschaltet, abspielbar im Browser oder mit guacenc in ein Video umgewandelt |
| Protokoll | Ein Audit-Protokoll der Konsole und die Ereignisse des Servers, 90 Tage oder so lange aufbewahrt, wie du einstellst, in einer Hash-Kette versiegelt und über syslog an ein SIEM gesendet | Ein Verlauf der Verbindungen und eine Liste aktiver Sitzungen, die ein Admin beenden kann |
| Sitzung teilen | Gastzugriff-Links, von 15 Minuten bis 24 Stunden | Freigabe-Links, die gelten, bis die teilende Person die Verbindung trennt |
| Um Hilfe bitten | Ein Schnellhilfe-Link, Nachrichten und Tickets aus NeoDesk Companion und Tickets per Mail | Kein Werkzeug dafür: Auf dem Computer muss schon RDP, VNC oder SSH laufen |

## Was Guacamole besser kann {#what-guacamole-does-better}

- **Mehr Protokolle.** SSH, Telnet und Kubernetes neben RDP und VNC. Die Ziele
  von NeoDesk sind nur RDP und VNC.
- **Mehr in RDP- und VNC-Sitzungen.** Guacamole überträgt in diesen Sitzungen
  Ton und Dateien und kann einen Computer per Wake-on-LAN wecken. Bei NeoDesk
  hat eine RDP- oder VNC-Sitzung keinen Ton, keine Dateiübertragung und keine
  Auswahl des Bildschirms.
- **Mehr Wege zur Anmeldung.** SAML, CAS, RADIUS, Duo, Smartcards und die
  Übergabe der Anmeldung an ein anderes System per HTTP-Header oder signiertem
  JSON. NeoDesk hat Passwörter mit Codes aus einer Authenticator-App, LDAP und
  OIDC.
- **Aufzeichnung auf dem Server** für jede Verbindung, mit einem Player im
  Browser. NeoDesk zeichnet im Browser auf oder bei MeshAgent-Sitzungen auf dem
  Server, und seine Doku zu RDP und VNC nennt keine Aufzeichnung.
- **Handys.** Guacamole läuft in mobilen Browsern. Der Viewer
  braucht einen Desktop, ein Tablet oder ein quer gehaltenes Handy; sonst
  nimmst du die RustDesk-App.
- **Ein ausgereiftes Projekt unter der ASF.** Guacamole ist ein Projekt der
  Apache Software Foundation, mit öffentlichen Mailinglisten, einem
  Issue-Tracker, einem Handbuch für jedes Release und dokumentierten APIs, um
  es in andere Software einzubauen.
- **Eine freizügige Lizenz.** Unter Apache 2.0 darfst du Guacamole ändern und
  als Dienst betreiben, ohne deine Änderungen zu veröffentlichen. Die AGPL-3.0
  von NeoDesk verlangt, dass du Änderungen an die Leute weitergibst, die den
  Dienst nutzen.

## Was NeoDesk anders macht {#what-neodesk-does-differently}

- **Geräte, die sich selbst verbinden.** Ein RustDesk-Gerät erreicht das
  Relay des Servers aus seinem eigenen Netz, es funktioniert also von zu Hause
  oder aus dem Büro eines Kunden, ohne dass du dort einen Port öffnest oder ein
  VPN einrichtest; siehe [Ports](/docs/operations/ports). Guacamole erreicht nur
  Hosts, zu denen sein Gateway eine Verbindung aufbauen kann.
- **RustDesk-Clients.** Der normale RustDesk-Client verbindet sich ohne
  Änderung, auf Computern und Handys, und die Leute melden sich darin mit ihrem
  Konsolenkonto an; siehe
  [RustDesk-Client verbinden](/docs/getting-started/connect-a-client).
- **Hilfe für einen Computer, der nicht eingerichtet ist.** Die
  [Schnellhilfe](/docs/console/quick-support) erstellt einen Link, der einmal
  für eine Stunde gilt. Die Person lädt eine kleine App, klickt auf
  **Erlauben**, und installiert wird nichts.
- **Alle Arten von Geräten in einer Liste.** RustDesk-Geräte,
  [MeshAgent-Geräte](/docs/console/meshagent) und
  [RDP- und VNC-Hosts](/docs/console/remote-targets) stehen unter **Geräte**
  nebeneinander, mit denselben Zugriffsregeln.
- **Freigabe vor dem Zugriff.** Im Modus **Verwaltet** wartet ein neues Gerät
  unter **Warten auf Beitritt**, bis es jemand genehmigt; siehe
  [Warten auf Beitritt](/docs/console/enrollment).
- **Werkzeuge für RustDesk-Geräte.** Dateiübertragung, mehrere Bildschirme,
  Chat und Einstellungen der Sitzung im
  [Viewer](/docs/console/remote-in-browser).
- **SQLite ohne Einrichtung.** NeoDesk läuft auf SQLite, ohne dass du eine
  Datenbank einrichtest, oder auf [PostgreSQL](/docs/operations/postgresql).

## Lizenz und Kosten {#license-and-cost}

Beide sind kostenlos. Guacamole steht unter der Lizenz Apache 2.0 und hat
keine Bezahlversion; das Projekt listet Firmen, die Support verkaufen und die
die ASF weder empfiehlt noch prüft. NeoDesk steht unter der AGPL-3.0: Du
darfst es nutzen, ändern und betreiben, auch gewerblich, und wenn du es
änderst und als Netzwerkdienst anbietest, gibst du deine Änderungen an die
Nutzer weiter. Siehe [Lizenz](/docs/project/license).

## Beide nutzen oder umziehen {#use-both-or-move-over}

Du kannst beide betreiben. NeoDesk braucht ein eigenes guacd auf dem Loopback
seines Servers, teilt sich also kein guacd mit einem Guacamole auf einer
anderen Maschine.

So ziehst du RDP- und VNC-Verbindungen von Guacamole zu NeoDesk um:

1. Schalte guacd für NeoDesk ein, wie es unter
   [Was der Server braucht](/docs/console/remote-targets#what-the-server-needs)
   steht.
2. Füge jeden Host unter **Geräte** mit **RDP/VNC-Ziel hinzufügen** hinzu, mit
   derselben Adresse und demselben Port. Bei vielen Hosts legt
   `neodesk remote-targets create` sie aus einem Skript an; siehe die
   [Befehlsreferenz](/docs/command-line/reference/remote-targets).
3. Wähle für das Passwort **Bei jeder Verbindung fragen** oder **Auf diesem
   Server speichern** und stelle die TLS-Optionen ein.
4. Gib den Leuten Zugriff über Rollen und Gerätezugriff; siehe
   [Benutzer und Rollen](/docs/people/users-and-roles).

NeoDesk übernimmt nichts aus Guacamole: Benutzer, Gruppen und Anmeldung
richtest du in der Konsole neu ein. Für SSH-, Telnet- und
Kubernetes-Verbindungen hat die Konsolen-Doku von NeoDesk keinen Platz, behalte
dafür Guacamole. Aufzeichnungen und der Verlauf der Verbindungen bleiben bei
Guacamole.

Apache Guacamole, Guacamole und Apache sind Marken der Apache Software
Foundation. NeoDesk ist weder mit der ASF verbunden noch wird es von ihr
unterstützt.

## Quellen {#sources}

Alle Seiten wurden am 29. November 2026 gelesen.

- [guacamole.apache.org](https://guacamole.apache.org/): Guacamole als
  „clientless remote desktop gateway“, das weder Plugins noch Client-Software
  braucht, die Apache License 2.0, die dokumentierten APIs und der Hinweis auf
  die Marken.
- [guacamole.apache.org, Releases](https://guacamole.apache.org/releases/):
  1.6.0 vom 22. Juni 2025 als aktuelles Release.
- [guacamole.apache.org, Handbuch](https://guacamole.apache.org/doc/gug/): das
  Handbuch für 1.6.0, mit den möglichen Datenbanken (MariaDB oder MySQL,
  PostgreSQL, SQL Server) und den Erweiterungen für LDAP und Active Directory,
  Duo, TOTP, CAS, OpenID Connect, SAML, Smartcards, verschlüsseltes JSON,
  HTTP-Header und RADIUS.
- [guacamole.apache.org, Architektur](https://guacamole.apache.org/doc/gug/guacamole-architecture.html):
  guacd als der Daemon, der die Verbindungen aufbaut, und die Webanwendung,
  die mit ihm spricht.
- [guacamole.apache.org, Installation](https://guacamole.apache.org/doc/gug/installing-guacamole.html):
  die native Installation, die guacamole-server aus dem Quellcode baut und die
  Webanwendung in einem Servlet-Container wie Tomcat betreibt, und die
  Docker-Images.
- [guacamole.apache.org, Docker](https://guacamole.apache.org/doc/gug/guacamole-docker.html):
  die Images `guacamole/guacd` und `guacamole/guacamole`, die Unterstützung
  von guacd für VNC, RDP, SSH, Telnet und Kubernetes, der Standard-Port 4822
  von guacd und dass Guacamole seine Datenbanktabellen nicht selbst anlegt.
- [guacamole.apache.org, Konfiguration](https://guacamole.apache.org/doc/gug/configuring-guacamole.html):
  die Verbindungseinstellungen für VNC, RDP, SSH, Telnet und Kubernetes,
  Dateiübertragung über SFTP und das virtuelle RDP-Laufwerk, Ton,
  Wake-on-LAN und die Aufzeichnung von Sitzungen mit guacenc.
- [guacamole.apache.org, Guacamole benutzen](https://guacamole.apache.org/doc/gug/using-guacamole.html):
  mobile Browser, Touch-Modi und die Bildschirmtastatur, die Zwischenablage,
  Dateiübertragung und Freigabe-Links, die bis zum Trennen der Verbindung
  gelten.
- [guacamole.apache.org, Verwaltung](https://guacamole.apache.org/doc/gug/administration.html):
  aktive Sitzungen und wie man sie beendet, der Verlauf der Verbindungen,
  Benutzer, Gruppen, Verbindungsgruppen und Freigabeprofile.
- [guacamole.apache.org, Player für Aufzeichnungen](https://guacamole.apache.org/doc/gug/recording-playback.html):
  Aufzeichnungen aus dem Verlauf im Browser abspielen.
- [guacamole.apache.org, Support](https://guacamole.apache.org/support/): die
  Mailinglisten, der Issue-Tracker und die Liste der Firmen, die Support
  verkaufen, „not endorsed nor vetted“ von der ASF.
- [github.com, apache/guacamole-server](https://github.com/apache/guacamole-server)
  und [apache/guacamole-client](https://github.com/apache/guacamole-client):
  die Lizenz Apache 2.0, 1.6.0 als neuestes Tag und Commits im November 2026.
