---
title: Passkeys und Sicherheitsschlüssel
description: Passkeys und Sicherheitsschlüssel unter Dein Konto hinzufügen, damit mit oder ohne Passwort anmelden und sie für Rollen verlangen.
order: 3.5
---

Ein Passkey oder Sicherheitsschlüssel ist ein zweiter Faktor, den eine Phishing-Seite nicht nutzen kann: Der Browser gibt ihn nur an die Webadresse heraus, für die er erstellt wurde. Er funktioniert neben der [Authenticator-App](/docs/people/two-factor), und wenn dein Gerät dich per Fingerabdruck, Gesicht oder PIN prüft, meldet er dich auch ohne Passwort an.

Ein Passkey kann in einem Passwortmanager oder im Konto deines Handys liegen (ein synchronisierter Passkey, auf allen deinen Geräten verfügbar) oder auf einem einzigen Gerät: dem Fingerabdruckleser eines Laptops, einem Handy oder einem USB- oder NFC-Sicherheitsschlüssel wie einem YubiKey.

## Was die Konsole braucht {#what-the-console-needs}

Browser bieten Passkeys nur auf einer sicheren Seite mit einem Hostnamen an. Die Konsole arbeitet mit ihnen, wenn du sie unter einem Hostnamen mit HTTPS öffnest, zum Beispiel `https://desk.example.com`. Unter einer IP-Adresse oder über einfaches HTTP an jeder Adresse außer `localhost` sagt die Konsole, dass Passkeys die Konsole unter einem Hostnamen mit HTTPS brauchen, und bietet keine an. Wie du die Konsole hinter HTTPS stellst, steht unter [Reverse-Proxy und TLS](/docs/operations/reverse-proxy-tls).

Ein Passkey gehört zu dem Hostnamen, unter dem er erstellt wurde. Hat ein Admin die Adresse der Konsole gesetzt (**Konsolenadresse** unter **Einstellungen**, **Anmeldung**, **Single Sign-on**, oder `PANEL_PUBLIC_URL`), werden Passkeys für diesen Hostnamen erstellt, und die Konsole lehnt Passkeys unter jeder anderen Adresse ab, unter der sie erreicht wird. Zieht die Konsole später auf einen anderen Hostnamen um, funktionieren die vorher erstellten Passkeys dort nicht mehr: Füge unter der neuen Adresse neue hinzu.

## Einen Passkey hinzufügen {#add-a-passkey}

1. Öffne das Kontomenü unten in der schmalen Leiste des Menüs, wähle **Dein Konto** und gehe zu **Passkeys und Sicherheitsschlüssel**. Siehe [Dein Konto](/docs/people/your-account).
2. Klicke auf **Passkey hinzufügen**.
3. Gib ihm einen **Namen**, an dem du ihn erkennst, etwa „Arbeitslaptop“ oder „YubiKey“.
4. Gib dein **Passwort** ein und klicke auf **Passkey hinzufügen**.
5. Dein Browser fragt, wo der Passkey liegen soll. Folge seinen Schritten: Wähle den Passwortmanager, das Handy oder den Sicherheitsschlüssel und bestätige mit Fingerabdruck, Gesicht, PIN oder einer Berührung des Schlüssels.

Verzeichnis- und Single-Sign-on-Konten haben in dieser Konsole kein Passwort. Sie fügen einen Passkey innerhalb von zehn Minuten nach der Anmeldung hinzu; später bittet die Konsole sie, sich zuerst erneut anzumelden.

Ist der Passkey der erste zweite Faktor des Kontos (noch keine Authenticator-App), zeigt die Seite einmal acht **Wiederherstellungscodes**. Bewahre sie sicher auf: Sie melden dich an, wenn du den Passkey verlierst.

Jeder Passkey zeigt, ob er ein **Synchronisierter Passkey** ist oder **Auf einem Gerät** liegt, ob er **ohne Passwort anmeldet**, wann er hinzugefügt und wann er zuletzt genutzt wurde. Ein Sicherheitsschlüssel, der keine PIN und keinen Fingerabdruck prüft, ist nur ein zweiter Faktor. Ein Konto kann bis zu 20 Passkeys haben.

![Das Formular unter Passkeys und Sicherheitsschlüssel, das einen Passkey hinzufügt: sein Name und dein Passwort](shot:passkeys)

## Mit einem Passkey anmelden {#sign-in-with-a-passkey}

Klicke auf der Anmeldeseite auf **Mit Passkey anmelden**. Dein Browser zeigt die Passkeys, die er für diese Konsole hat; wähle deinen und bestätige mit Fingerabdruck, Gesicht oder PIN. Benutzername und Passwort tippst du nicht ein.

Dein Konto hat weiterhin sein Passwort. Meldest du dich mit dem Passwort an, ist der Passkey der zweite Faktor: Nach dem Passwort bittet dich die Seite, den **Passkey zu verwenden**. Hat dein Konto auch die Authenticator-App, bietet die Seite beides an. Die Konsole fragt nur dann nach einem Passkey, wenn dein Konto einen hat, und nimmt nur Passkeys deines eigenen Kontos an.

**Stattdessen einen Wiederherstellungscode verwenden** funktioniert wie bei der App: Jeder Wiederherstellungscode gilt einmal, und **Neue Wiederherstellungscodes** unter **Passkeys und Sicherheitsschlüssel** erstellt acht neue, nachdem du mit einem Passkey bestätigt hast.

Ein Admin kann die Anmeldung nur mit Passkey ausschalten (siehe [Einstellungen](#settings)). Der Passkey bleibt dann dein zweiter Faktor nach dem Passwort.

## NeoDesk Desktop und die Befehlszeile {#neodesk-desktop-and-the-command-line alias=the-desktop-app-and-the-command-line}

Die Passwortanmeldung von NeoDesk Desktop und die API können nicht nach einem Passkey fragen. Ein Konto, dessen einziger zweiter Faktor ein Passkey ist oder dessen Rolle einen nutzen muss, bekommt „This account signs in with a passkey or security key. Sign in through the web console instead (Sign in with NeoDesk in the desktop app).“ Wähle in NeoDesk Desktop **Mit NeoDesk anmelden**: Desktop öffnet die Konsole in deinem Browser, du meldest dich dort mit dem Passkey an und erlaubst die Anmeldung (siehe [Über den Browser anmelden](/docs/getting-started/connect-a-client#sign-in-through-the-browser)).

Ein Konto, das zusätzlich die Authenticator-App hat, meldet sich bei NeoDesk Desktop weiter mit dem Code der Authenticator-App an, außer seine Rolle muss einen Passkey nutzen.

## Mit einem Passkey bestätigen {#confirm-with-a-passkey}

Wo die Konsole eine angemeldete Person nach dem Code der Authenticator-App fragt, um eine heikle Aktion zu bestätigen, funktioniert auch ein Passkey. **Anmelden als** bittet einen Admin mit Passkey beim Klick auf **Starten**, damit zu bestätigen; ein Admin mit beidem kann **Stattdessen Code aus der Authenticator-App eingeben** wählen. Die Antwort des Passkeys gilt einmal, zwei Minuten lang und nur für das Konto, das sie gegeben hat.

## Einen Passkey umbenennen oder entfernen {#rename-or-remove-a-passkey}

Klicke unter **Dein Konto**, **Passkeys und Sicherheitsschlüssel** neben dem Passkey auf **Umbenennen** oder **Entfernen**. Danach funktioniert er in dieser Konsole nicht mehr; entferne ihn auch aus dem Passwortmanager, vom Handy oder vom Schlüssel.

Muss deine Rolle sich mit einem Passkey anmelden, behält die Konsole deinen letzten: Füge einen weiteren hinzu, bevor du ihn entfernst. Behalte in dem Fall mindestens zwei, falls du einen verlierst.

## Wenn jemand seine Passkeys verloren hat {#when-someone-has-lost-their-passkeys}

Ein Admin mit **Anmeldesicherheit von Benutzern verwalten** öffnet **Verwalten**, **Personen** und wählt im Menü der Zeile der Person unter **Anmeldesicherheit** **Zwei-Faktor-Anmeldung zurücksetzen…** oder **Zwei-Faktor-Anmeldung ausschalten…**. Beides entfernt die Passkeys der Person zusammen mit dem Schlüssel der Authenticator-App und den Wiederherstellungscodes, beendet ihre Konsolensitzungen und schickt ihr eine Mail. Die Seite der Person listet ihre Passkeys mit Namen und dem Zeitpunkt der letzten Nutzung.

Für einen Admin, der aus jedem Konto ausgesperrt ist, entfernt der Befehl zum Zurücksetzen des Passworts auf dem Server mit `--reset-two-factor` auch die Passkeys des Kontos; siehe [Wenn der einzige Admin ausgesperrt ist](/docs/people/two-factor#if-the-only-admin-is-locked-out).

## Einstellungen {#settings}

Ein Konto mit der Berechtigung **Servereinstellungen ändern** legt unter **Einstellungen**, **Anmeldung**, **Anmeldung an der Konsole** zwei Dinge fest:

- **Anmeldung nur mit Passkey**: standardmäßig an. Ein Passkey, der die Person prüft (Fingerabdruck, Gesicht oder PIN), meldet ohne Passwort an. Aus: Passkeys sind nur ein zweiter Faktor nach dem Passwort.
- **Rollen, die einen Passkey nutzen müssen**: Konten dieser Rollen melden sich mit einem Passkey oder Sicherheitsschlüssel an. Haben sie keinen, fügen sie bei der nächsten Anmeldung einen hinzu: Nach dem Passwort (und dem Code der App, wenn sie eine haben) zeigt die Anmeldeseite **Passkey hinzufügen**, und die Anmeldung endet, sobald er hinzugefügt ist. Sobald sie einen haben, zählt der Code der Authenticator-App für sie nicht mehr, weder bei der Anmeldung noch zum Bestätigen einer Aktion. Wiederherstellungscodes funktionieren weiter. Super-Admin umfasst auch die ältere Rolle Administrator.

Single-Sign-on-Konten melden sich über ihren Identitätsanbieter an, und dort gelten dessen Regeln.

Beides gilt ab der nächsten Anmeldung. Wer gerade angemeldet ist, bleibt angemeldet.

## Befehlszeile {#command-line}

```bash
neodesk settings passkeys
neodesk settings passkeys-set --signin=false
neodesk settings passkeys-set --required-roles super_admin,server_admin
neodesk settings passkeys-set --required-roles ""
neodesk users passkeys 12
```

`settings passkeys-set` ändert, wie sich Personen anmelden, und braucht deshalb ein vollständiges API-Token. Passkeys hinzufügen, nutzen und entfernen geht nur im Browser; API-Tokens können das nicht. Siehe [API-Tokens](/docs/command-line/api-tokens).

## Audit-Log {#audit-log}

| Eintrag | Wann |
|---|---|
| Passkey hinzugefügt | Jemand hat unter Dein Konto einen Passkey hinzugefügt oder während einer Anmeldung, bei der seine Rolle das verlangt hat |
| Passkey umbenannt | Jemand hat einen seiner Passkeys umbenannt |
| Passkey entfernt | Jemand hat einen seiner Passkeys entfernt |
| Passkeys von einem Admin entfernt | Ein Zurücksetzen oder Ausschalten der Zwei-Faktor-Anmeldung hat die Passkeys eines Kontos entfernt |
| Passkey-Einstellungen geändert | Jemand hat **Anmeldung nur mit Passkey** oder **Rollen, die einen Passkey nutzen müssen** geändert |

Eine Anmeldung mit Passkey schreibt den üblichen Eintrag **Anmeldung** mit „passkey“ und dem Namen des Passkeys in den Details. Ein Passkey, den die Konsole abgelehnt hat, schreibt eine fehlgeschlagene Anmeldung. Die Person bekommt eine Sicherheitsmail, wenn ein Passkey hinzugefügt oder entfernt wird, sofern die Mail zu Änderungen an der Zwei-Faktor-Anmeldung an ist (siehe [Sicherheitshinweise](/docs/operations/security#sign-in)).

Wie die Konsole einen Passkey prüft und wogegen sie sich schützt, steht im [Sicherheitsmodell](/docs/development/security-model#passkeys).
