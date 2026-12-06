# The shots console

The console screenshots of the docs (`content/screenshots/`, described in
`../shots.json`) and of the home page (`public/img/hero-console-*`,
`devices-*`, `detail-*`, `overview-*`) come from a NeoDesk server built from
a checkout of neodeskapp/neodesk, filled with made-up data of the sample
company Fernhill IT. To take them all again:

```sh
shots/console.sh up ../neodesk            # build and start the console
ND_ADMIN_PASSWORD_FILE=~/.cache/neodesk-shots/admin_password \
  ND_DEVICE_TOKENS=~/.cache/neodesk-shots/devices node shots/data.ts
ND_ADMIN_PASSWORD_FILE=~/.cache/neodesk-shots/admin_password node shots.ts $(node -e 'console.log(require("./shots.json").shots.map(s=>s.name).join(" "))')
ND_ADMIN_PASSWORD_FILE=~/.cache/neodesk-shots/admin_password node shots/home.ts
shots/console.sh down
```

Run `shots.ts` with shot names, as above, or with the names of the shots you
want: a run without names deletes every screenshot that `shots.json` doesn't
list, and some pictures of the docs are not in it (see below).

- `console.sh up <server checkout>` builds the web console (`npm run build`
  in `web-ui`, with its `node_modules`), then the server and `devseed` with
  Go into `~/.cache/neodesk-shots` (`ND_SHOTS_BIN`), and starts the
  container `ndshots` from `node:22-bookworm-slim`. `instance.sh` runs in
  it: a fresh SQLite database, `devseed demo`, the renames of `pairs.txt`
  (`rename.cjs`, the demo names to Fernhill IT), and a device token for
  900100001, 900100002 and 900100017. A second container, `ndshots-https`,
  runs Caddy with `Caddyfile` in the same network, so the console answers as
  `https://desk.fernhill-it.de` on 127.0.0.1:25443. `shots.json` maps that
  name there (`resolve`), so pages and links show the sample company's
  address and nothing warns about HTTP.
- `data.ts` adds what the shots show through the console's API: the admin
  account's Formats (en-GB) and Clock (24-hour), so every shot reads as the
  docs' Formats rules ask whatever the browser's language, settings (time
  zone, public address, mail server), the imported NeoDesk Companion
  release, notification channels, webhooks, alert rules, network targets,
  fleet tasks, maintenance windows, device fields and their values, a custom
  role, sites, SIEM targets, recording rules, a saved report, the feedback
  form, tickets that computers opened through the client API with their
  device tokens, SAML with a made-up identity provider (`saml-idp.xml`, a
  public certificate only), two shared address books and a Pilot pin of the
  imported Companion release. Run it once on a fresh console;
  `node shots/data.ts <step> ...` runs only the named steps.
- `home.ts` takes the console pictures of the home page.

Every picture comes in light and dark from the same data and size. Look at
each new picture before you commit it.

## Not taken here

- App screens (`client-*`, `companion-*`, `quick-support-*-app`) and the
  home page's `hero-client-*`, `hero-companion-*` and `companion-*` are the
  screens neodeskapp/neodesk-client's widget tests render: run
  `ND_SHOTS_DIR=<folder> flutter test test/nd/` there and copy them
  (`client-home-default` scaled to 1100 px for `hero-client`,
  `client-cm-bar` for `client-bar`, `client-quick-support-keep` for
  `companion-offer`, the top 880 px of `companion-home-unattended` for
  `companion-unattended`).
- `companion-notification` is the Windows notification of an unattended
  session, so no test can render it. It comes from the published NeoDesk
  Companion installed on a Windows 11 computer and joined to a console on
  HTTPS (over plain HTTP the Companion asks for Allow instead), with
  **Session approval** set to unattended for its organization. A staff
  account named Sam Keller connects from the browser viewer, and the
  notification is cut out of a screen capture along its edge, once with
  Windows in light mode and once in dark mode.
- The remote viewer shots need a NeoDesk client connected to the console
  with the device ID in `shots.json` and its password in
  `ND_DEVICE_PASSWORD`.
- The IoT device shots need devices on the console's IoT gateway, the
  tickets-by-mail shots a mailbox the console reads, the workflow shot a
  saved workflow, and the quick support feedback shot answers from
  NeoDesk Companion. The Sites shots other than `sites-list` need relay nodes.
  These are not in `data.ts` yet.

## Wazuh screenshots

Start a test Wazuh manager that the shots console can reach. Set
`ND_WAZUH_SHOT_API_URL` to its API address and `ND_WAZUH_SHOT_CA_FILE` to its
PEM CA certificate, then seed the sample connections with
`node shots/data.ts 'Wazuh connections'`.

In the console, edit **Fernhill IT security** and run setup with the test
manager's administrator login. Run **Test connection**, then **Install pack**.
If the pack is partly installed, add the displayed list declarations on the
manager and install again. Once the pack shows as installed, take the console
screenshots in both themes.

```bash
node shots.ts wazuh-connections wazuh-connection-test wazuh-pack wazuh-event-settings
```

Run the server repository's dashboard check to capture the panel grids in both
themes. Use a Python environment with Playwright and its Chromium installed.
The check sends sample events in batches through a real Wazuh manager and opens
each dashboard over the resulting alert time range.

```bash
WZ_DASH_PACK="$PWD/contrib/wazuh/pack" WZ_DASH_SCREENSHOTS=/tmp/neodesk-wazuh-shots \
  bash contrib/wazuh/dashboards/check.sh 4.14.11
```

Run the command with the default rule base. Copy both theme variants of
`overview-summary`, `sign-ins-and-accounts-summary` and
`security-events-summary` to `content/screenshots/`, dropping `-summary`
from their names.
