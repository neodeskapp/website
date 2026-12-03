---
title: API reference
description: The routes of the console for API tokens and of the server API, with parameters, bodies, answers and permissions, from the OpenAPI description.
order: 12.5
fold: true
icon: api
related: /docs/development/api, /docs/command-line/api-tokens
---

This reference lists the {{API_OPERATIONS}} operations of NeoDesk's HTTP API: {{API_CONSOLE}} routes of the console that an API token can call, and {{API_SERVER}} routes of the server API. It is made from the API's OpenAPI 3.1 description, the same file the server serves, so the pages and the file say the same.

## Get the description {#get-the-description}

Each console serves the description of its own version at `/api/openapi.json`, without a sign-in:

```bash
curl -o openapi.json http://<console-address>:3375/api/openapi.json
```

Put your console's address in place of `<console-address>`. The command line prints the same file:

```bash
neodesk api-tokens spec > openapi.json
```

Code generators and API clients such as Postman, Bruno or Insomnia import the file. It names two servers: the console, at the address you give for `{origin}`, and the server API on port 21114 (21121 in Docker), where the paths start with `/api`.

## How to read it {#how-to-read-it}

- **The console** takes an API token as `Authorization: Bearer ndt_...`; see [API tokens](/docs/command-line/api-tokens). Each of its routes names the `neodesk` command that calls it, so the [command reference](/docs/command-line/reference) has the same route with its flags.
- **The server API** takes an API key in `X-API-Key` or a sign-in token; see [The HTTP API](/docs/development/api#signing-in) for where it listens and who can reach it.
- "Needs" names the permission a route asks for, by its short name, as on [API tokens](/docs/command-line/api-tokens#the-permissions). Super admins pass every check.
- Times are RFC 3339 text in UTC with milliseconds, such as `2026-12-02T14:03:05.123Z`, and a time that isn't set is `null`. Fields that end in `_at` hold one; a time you send needs its zone.
- Money is a whole number of the currency's smallest unit, such as cents for EUR, in fields that end in `_minor`, next to the currency's ISO 4217 code.
- Errors on the console are `{"success": false, "error": "...", "code": "..."}`, on the server API `{"error": "..."}`.
- Fields not listed in an answer can be there too: the schemas list the fields the server writes today, and clients should ignore the ones they don't know.

The console's routes for the browser, the devices and the RustDesk client are not in the reference; they are on [Routes without a command](/docs/command-line/reference/routes-left-out). The server API's are on [Server API routes left out](/docs/development/api-reference/left-out).

## How it is kept {#how-it-is-kept}

The description is written by hand in the server's repository, `neodesk-server/openapi/openapi.json`. A test there fails when a route of the console or the server API is missing from it or when it names a route that is gone, so a change to the routes changes the description in the same pull request. The website copies the file with `node openapi-sync.ts <server-checkout>` and builds these pages from the copy.

<!-- api-areas -->
