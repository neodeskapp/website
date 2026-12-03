---
title: Adressbücher
description: Adressbücher mit den Konten teilen, die an denselben Computern arbeiten, mit dem passenden Zugriff, und Geräte sich selbst eintragen lassen.
order: 4.6
---

Jedes Konto hat in den Apps sein eigenes Adressbuch: die Computer, die es
gespeichert hat, mit ihren Tags, Namen und Passwörtern. Ein geteiltes
Adressbuch ist ein weiteres Adressbuch, das mehrere Konten in ihren Apps
sehen, zum Beispiel alle Computer eines Kunden für die Leute, die diesen
Kunden betreuen. **Adressbücher** unter **Geräte** in der Seitenleiste legt
sie an und bestimmt, wer sie sehen und ändern darf.

Die Apps zeigen die geteilten Adressbücher neben dem eigenen, sobald sich
jemand in der App mit seinem Konto der Konsole anmeldet; siehe
[Einen RustDesk-Client verbinden](/docs/getting-started/connect-a-client).
Die Computer in einem Adressbuch werden in den Apps hinzugefügt und geändert,
nicht in der Konsole.

![Die Seite Adressbücher mit zwei geteilten Adressbüchern und darunter dem geöffneten mit seinen Details und seinen Mitgliedern und deren Zugriff](shot:address-books)

## Wer was darf {#who-can-do-what}

- Die Seite zu lesen braucht **Geräte anzeigen**, ein Adressbuch anzulegen
  **Geräte bearbeiten**.
- Die Liste zeigt die Adressbücher, die dem Konto gehören oder in denen es
  Mitglied ist. Super-Admins, Administratoren, globale Admins und
  Serveradministratoren sehen alle.
- Der Besitzer und Mitglieder mit **Vollzugriff** benennen ein Adressbuch um
  und ändern seine Mitglieder. Löschen kann es nur der Besitzer, und die
  Admins oben.

## Ein Adressbuch anlegen und teilen {#make-a-book-and-share-it}

1. Klicke auf **Adressbuch hinzufügen**.
2. Gib einen **Namen** ein, unter dem die Apps das Adressbuch listen, und
   eine **Notiz**, wenn du willst; die Apps zeigen sie mit dem Adressbuch an.
   „My address book“ und „Legacy address book“ sind vergeben: Die Apps nutzen
   sie für das eigene Adressbuch jedes Kontos.
3. Speichere. Du bist der **Besitzer** des Adressbuchs, mit Vollzugriff.
4. Öffne das Adressbuch in der Liste. Klicke unter **Mitglieder** auf
   **Mitglied hinzufügen**, wähle ein Konto und seinen Zugriff:

   | Zugriff | Was das Mitglied in den Apps kann |
   |---|---|
   | **Nur lesen** | Die Computer des Adressbuchs sehen und sich mit ihnen verbinden. |
   | **Lesen und schreiben** | Außerdem Computer und Tags hinzufügen, ändern und entfernen. |
   | **Vollzugriff** | Außerdem das Adressbuch umbenennen und seine Mitglieder ändern. |

Das Mitglied findet das Adressbuch beim nächsten Aktualisieren in der Liste
der Adressbücher in der App. **Entfernen** nimmt es ihm beim nächsten
Aktualisieren wieder weg, und **Löschen** im Menü des Adressbuchs nimmt es
allen weg.

Das gespeicherte Passwort eines Computers bekommt ein Mitglied aus einem
geteilten Adressbuch nur mit **Mit Geräten verbinden** und nur für einen
Computer, den das Konto sehen darf. Ein Computer des Servers, den das Konto
nicht sehen darf, erscheint gar nicht im Adressbuch.

## Geräte, die sich selbst eintragen {#devices-that-add-themselves}

**Geräte dürfen sich selbst hinzufügen** lässt einen Computer sich bei der
Installation selbst in das Adressbuch eintragen. Das geht mit den Optionen
für ein voreingestelltes Adressbuch von RustDesk in einem eigenen Client oder
Installationsskript: `preset-address-book-name` nennt dieses Adressbuch, und
`preset-address-book-tag`, `preset-address-book-alias`,
`preset-address-book-note` und `preset-address-book-password` geben die
Angaben des Eintrags. Lass den Schalter aus, wenn du keine solchen Installer
verteilst.

## Über die Kommandozeile {#from-the-command-line}

`neodesk address-books` listet, legt an, ändert und löscht die Adressbücher
und setzt ihre Mitglieder; siehe die
[Befehlsreferenz](/docs/command-line/reference).
