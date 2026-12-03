---
title: API-Referenz
description: Die Routen der Konsole für API-Tokens und der Server-API, mit Parametern, Bodys, Antworten und Berechtigungen, aus der OpenAPI-Beschreibung.
order: 12.5
fold: true
---

Diese Referenz zeigt die {{API_OPERATIONS}} Operationen der HTTP-API von NeoDesk: {{API_CONSOLE}} Routen der Konsole, die ein API-Token aufrufen kann, und {{API_SERVER}} Routen der Server-API. Sie entsteht aus der OpenAPI-3.1-Beschreibung der API, derselben Datei, die der Server ausliefert; Seiten und Datei sagen also dasselbe. Die Beschreibungen der Routen stehen auf Englisch, wie in der Datei.

## Die Beschreibung holen {#get-the-description}

Jede Konsole liefert die Beschreibung ihrer eigenen Version unter `/api/openapi.json`, ohne Anmeldung:

```bash
curl -o openapi.json http://<console-address>:3375/api/openapi.json
```

Setze die Adresse deiner Konsole für `<console-address>` ein. Die Kommandozeile gibt dieselbe Datei aus:

```bash
neodesk api-tokens spec > openapi.json
```

Code-Generatoren und API-Clients wie Postman, Bruno oder Insomnia importieren die Datei. Sie nennt zwei Server: die Konsole unter der Adresse, die du für `{origin}` angibst, und die Server-API auf Port 21114 (21121 in Docker), deren Pfade mit `/api` beginnen.

## So liest du sie {#how-to-read-it}

- **Die Konsole** nimmt ein API-Token als `Authorization: Bearer ndt_...`; siehe [API-Tokens](/docs/command-line/api-tokens). Jede ihrer Routen nennt den Befehl von `neodesk`, der sie aufruft; die [Befehlsreferenz](/docs/command-line/reference) hat dieselbe Route mit ihren Flags.
- **Die Server-API** nimmt einen API-Schlüssel in `X-API-Key` oder ein Anmelde-Token; wo sie lauscht und wer sie erreicht, steht unter [Die HTTP-API](/docs/development/api#signing-in).
- "Needs" nennt die Berechtigung, die eine Route verlangt, mit ihrem Kurznamen wie unter [API-Tokens](/docs/command-line/api-tokens#the-permissions). Super-Admins bestehen jede Prüfung.
- Zeiten sind RFC-3339-Text in UTC mit Millisekunden, etwa `2026-12-02T14:03:05.123Z`, und eine Zeit, die nicht gesetzt ist, ist `null`. Felder, die auf `_at` enden, enthalten eine; eine Zeit, die du schickst, braucht ihre Zeitzone.
- Geldbeträge sind ganze Zahlen der kleinsten Einheit der Währung, etwa Cent bei EUR, in Feldern, die auf `_minor` enden, neben dem ISO-4217-Code der Währung.
- Fehler sind auf der Konsole `{"success": false, "error": "...", "code": "..."}`, auf der Server-API `{"error": "..."}`.
- Eine Antwort kann auch Felder enthalten, die nicht aufgeführt sind: Die Schemas nennen die Felder, die der Server heute schreibt, und Clients sollten unbekannte Felder übergehen.

Die Routen der Konsole für den Browser, die Geräte und den RustDesk-Client stehen nicht in der Referenz, sondern unter [Routen ohne Befehl](/docs/command-line/reference/routes-left-out). Die der Server-API stehen unter [Ausgelassene Routen der Server-API](/docs/development/api-reference/left-out).

## Wie sie gepflegt wird {#how-it-is-kept}

Die Beschreibung wird von Hand im Repository des Servers geschrieben, `neodesk-server/openapi/openapi.json`. Ein Test dort schlägt fehl, wenn eine Route der Konsole oder der Server-API darin fehlt oder wenn sie eine Route nennt, die es nicht mehr gibt; eine Änderung an den Routen ändert die Beschreibung also im selben Pull Request. Die Website kopiert die Datei mit `node openapi-sync.ts <server-checkout>` und baut diese Seiten aus der Kopie.

<!-- api-areas -->
