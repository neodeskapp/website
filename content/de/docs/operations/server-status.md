---
title: Serverstatus
description: In der Konsole sehen, ob ID-Server und Relay laufen und wie ausgelastet der Rechner ist, Dateien darauf lesen und die Dienste von NeoDesk neu starten.
order: 10
---

**Serverstatus** zeigt, ob Clients den Server gerade erreichen und wie ausgelastet der Rechner ist, auf dem die Konsole läuft. Außerdem kannst du dort Dateien auf diesem Rechner lesen und die Systemdienste von NeoDesk starten oder stoppen. Öffne **Einstellungen**, **Server**, **Status**. Du brauchst die Berechtigung **Servereinstellungen ändern**.

Die Seite hat drei Reiter: **Übersicht**, **Dateien** und **Dienste**.

## Übersicht {#overview}

![Der Reiter Übersicht des Serverstatus mit dem Diagramm für CPU und Speicher, dem Zustand des NeoDesk-Servers und den Laufzeiten](shot:server-status)

**CPU- und Speichernutzung der letzten Minuten** zeichnet CPU und Speicher des Rechners, alle 2 Sekunden gemessen, solange die Seite offen ist. Die Konsole behält die letzten 120 Messungen, etwa 4 Minuten, im Speicher und verliert sie bei einem Neustart. Das Diagramm kann also nicht zeigen, wie es dem Server gestern ging. **Zahlen anzeigen** listet die Messungen als Tabelle auf. Für einen längeren Verlauf sammelst du die [Prometheus-Metriken](/docs/operations/monitoring) mit einem eigenen Monitoring.

**Rechner** zeigt den Computer oder Container, auf dem die Konsole läuft:

- **CPU**: die Last jetzt, mit der Zahl der Kerne und dem Prozessormodell.
- **Speicher**: der belegte Anteil und wie viel vom Ganzen das ist.
- **Last (Durchschnitt)**: über die letzten 1, 5 und 15 Minuten. Werte über der Zahl der Kerne bedeuten, dass Arbeit wartet.
- Eine Zeile je Datenträger, mit seiner Belegung.

Unter Docker können diese Werte die des Docker-Hosts statt die des Containers sein.

**NeoDesk-Server** zeigt **ID-Server**, **Relay-Server** und **Web-Konsole** als **Läuft**, **Gestoppt** oder **Unbekannt**, jeweils mit einer Zeile, was das bedeutet. „Gestoppt“ heißt beim ID-Server, dass Geräte sich nicht verbinden können und nicht online erscheinen; beim Relay schlagen Verbindungen fehl, die das Relay brauchen. „Unbekannt“ heißt, dass die Konsole den Server nicht fragen konnte; lade die Seite neu. **Server-Version** ist die Version des laufenden Servers.

**Laufzeit** zeigt, wie lange ID- und Relay-Server, die Web-Konsole und der Rechner schon laufen. Ein Neustart der Konsole setzt die Zeit des Rechners nicht zurück. Neustarts des Servers stehen im [Audit-Protokoll](/docs/console/activity#audit-log).

**Technische Angaben** klappt Hostname, Plattform, Kernel, Go-Version und Prozess-ID auf.

Das Widget **Serverstatus** auf der [Startseite](/docs/console/overview#server-status) öffnet diesen Reiter.

## Dateien {#files}

**Dateien** listet die Dateien auf dem Rechner auf, auf dem die Konsole läuft, und zeigt sie an. Der Reiter liest nur: Nichts darin legt eine Datei an, ändert, verschiebt oder löscht sie.

![Der Reiter Dateien mit den Dateien eines Ordners und der Liste der Ordner, die die Konsole öffnen darf](shot:server-status-files)

Die Konsole öffnet nur diese Ordner und die Ordner darin, aufgelistet unter **Ordner, die du öffnen kannst**:

- den Ordner des Servers: den, den `NEODESK_PATH` nennt, sonst `/opt/neodesk`, unter Windows `C:\NeoDesk`,
- den Ordner der Konsole,
- den Home-Ordner des Kontos, unter dem die Konsole läuft,
- den Log-Ordner und die temporären Ordner,
- die Ordner in `NEODESK_FILE_ALLOWED_ROOTS`, einer kommagetrennten Liste, die du in der [Konfiguration](/docs/operations/configuration) setzen kannst.

Klicke auf einen Ordner, um ihn zu öffnen, oder gib einen Pfad unter **Ordner** ein und klicke auf **Öffnen**. **Eine Ebene höher** und **Aktualisieren** stehen daneben. Die Liste zeigt für jeden Eintrag die Größe, wann er sich geändert hat, und seine Rechte. Klicke auf eine Datei, um sie in einem Seitenblatt zu sehen: Textdateien bis zu ihren ersten 256 kB, Binärdateien als Vorschau.

## Dienste {#services}

**Dienste** listet die eigenen Systemdienste von NeoDesk auf dem Rechner mit ihrem Status auf, etwa `neodesk-server`. Unter Linux sind es die systemd-Units, unter Windows die Windows-Dienste wie `NeoDeskServer`. Andere Dienste des Rechners erscheinen nicht.

Jede Zeile hat **Neustart** und je nach Zustand **Stopp** oder **Start**. Unter Linux hat das Menü daneben außerdem **Neu laden**, **Beim Hochfahren starten** und **Nicht beim Hochfahren starten**. **Neustart**, **Stopp** und **Nicht beim Hochfahren starten** fragen vorher nach, weil Geräte und die Konsole selbst die Verbindung verlieren können. Jede Aktion steht danach im [Audit-Protokoll](/docs/console/activity#audit-log).

Die Schaltflächen erscheinen nur für Konten mit vollem [Konsolenzugriff](/docs/people/permissions#console-access) auf die Seite.

Unter Docker gibt es keine Systemdienste, und der Reiter sagt das. Starte stattdessen den Container auf dem Host neu:

```bash
docker compose restart neodesk
```
