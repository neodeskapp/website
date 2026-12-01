---
title: Two-factor sign-in
description: Turn on sign-in codes from an authenticator app, sign in with them, use and renew recovery codes, and make two-factor sign-in mandatory.
order: 3
icon: pin
---

With two-factor sign-in, a password alone no longer opens your account: after the password you also type a six-digit code from an authenticator app on your phone, such as Google Authenticator, Microsoft Authenticator or Authy. Each person turns it on for their own account, and an administrator can make it mandatory: for every local account, or for the accounts of chosen roles and the members of chosen organizations, directory and single sign-on accounts included. A passkey or security key works as the second factor too; see [Passkeys and security keys](/docs/people/passkeys).

## Turn it on

1. Open the account menu at the end of the top bar, choose **Your account** and go to **Two-factor sign-in**. See [Your account](/docs/people/your-account).
2. Click **Set up two-factor sign-in**.
3. Install an authenticator app on your phone if you have none.
4. Scan the QR code with the app. If you cannot scan it, type the **Manual key** into the app instead.
5. Type the six-digit code the app shows into **Enter verification code** and click **Verify and turn on**.
6. The page shows eight **Recovery codes**. Store them somewhere safe outside the phone, such as a password manager, then click **I have saved the codes**.

![Two-factor sign-in on Your account during set-up: the three steps, the QR code and the manual key (both hidden here), the code field and Verify and turn on](shot:two-factor-setup)

The section now says **Two-factor sign-in is on**. Administrators see the same in the **Two-factor sign-in** column on the **Users** page. Turning it on signs out your account's other browsers; the one you used stays signed in.

In the app, the new entry is called NeoDesk followed by your username. Any app for time-based codes works: the codes have six digits and change every 30 seconds.

If you leave the page before step 5, two-factor sign-in stays off. The next **Set up two-factor sign-in** makes a new key, so remove the unused entry from the app.

## Sign in with a code

1. Enter your username and password on the sign-in page as before.
2. The page asks for the **Verification code**. Type the six digits your app shows now and click **Verify**.

The code changes every 30 seconds, and the server accepts only the code of the current 30 seconds. Each code works once. If correct codes are refused, check that the clock on your phone and on the server is right.

You have five minutes after the password for the code. After five wrong codes, or when the time is up, the page says "Session expired. Sign in again." Click **Back to sign-in** and start with the password again. Wrong codes also count as failed sign-ins, so many of them lock the account for a while (see [failed sign-ins](/docs/people/users-and-roles#sessions-and-failed-sign-ins)).

The RustDesk client asks for the code too when you sign in to it with a password and an account that has two-factor sign-in on. With **Sign in with NeoDesk** the client asks for nothing: you sign in to the console in the browser, with the code there, and allow the client (see [Sign in through the browser](/docs/getting-started/connect-a-client#sign-in-through-the-browser)).

## Use a recovery code

When you do not have your phone, click **Use a recovery code instead** on the code page, type one of your recovery codes into **Recovery code** and click **Verify**. Capital letters, spaces and dashes do not matter.

Each recovery code works once. To get a fresh set, for example when the codes run low:

1. Open **Your account**, and in **Two-factor sign-in** click **New recovery codes**.
2. Type a current code from your app into **Verification code** and click **New recovery codes**.
3. Store the eight new codes. The old ones stop working.

A wrong code counts as a failed sign-in.

## Turn it off

1. Open **Your account** from the account menu.
2. In **Two-factor sign-in**, click **Turn off two-factor sign-in**.
3. Enter your **Current password** and click **Turn off two-factor sign-in** again. Directory and single sign-on accounts have no password in this console, so they type a current code from the app into **Verification code** instead.

This deletes the key and the recovery codes and signs out your account's other browsers. A wrong password or code counts as a failed sign-in.

## When someone has lost the phone

If someone has lost both the phone and the recovery codes, an administrator takes two-factor sign-in off their account:

1. Open **People**, then **Users**.
2. In the person's row menu, under **Sign-in security**, choose the entry it shows and confirm:
   - **Turn off two-factor sign-in…** when nothing requires two-factor sign-in of the person. They sign in with the password alone until they set it up again.
   - **Reset two-factor sign-in…** when it is required of them, by a rule (see [Make it mandatory](#make-it-mandatory)) or for this person. They set it up again, with the new phone, at their next console sign-in.

Both delete the person's key, recovery codes and passkeys and end their console sessions and RustDesk client sign-ins. The entries show for accounts with two-factor sign-in on, to people with **Manage sign-in security of users** whose role may change the account (see [who can give which role](/docs/people/users-and-roles#who-can-give-which-role)). By default that is Super admin, Administrator and Global admin. They are never offered for your own account: your own two-factor sign-in you turn off under **Your account**.

**Make recovery codes unusable…** in the same group ends only the recovery codes, for example when someone else has seen them. The person makes new ones under **Your account** with their app.

## If the only admin is locked out {#if-the-only-admin-is-locked-out}

When the only administrator has lost both the phone and the recovery codes, nobody is left who can turn two-factor sign-in off in the console. The server's password reset command does it instead: with `--reset-two-factor` it gives the account a new password, turns off its two-factor sign-in and deletes its key and recovery codes. Where two-factor sign-in is required, the console asks the account to set it up again at its next sign-in. Afterwards, set it up again under **Your account** with the new phone.

The option is in every release from 3.6.0-rc.7 on. A server without it refuses the option, and the installers say to update first.

Docker, installed with the script. It prints the new password once; `--user <name>` picks another account than `admin`:

```bash
sudo bash /opt/neodesk/docker/neodesk-docker.sh reset-password --reset-two-factor
```

Docker with the compose file. Type the password after the first command (it does not show), then run the second in the folder with the compose file:

```bash
read -rs NEWPASS
printf '%s\n' "$NEWPASS" | docker compose exec -T -u neodesk neodesk neodesk-server reset-password --reset-two-factor admin
```

Linux. It prints the new password of `admin` once:

```bash
sudo neodesk-setup --reset-password --reset-two-factor
```

Windows, in PowerShell run as Administrator. It gives `admin` a new password: `ADMIN_PASSWORD` when you set it in the same window, else a random one that it shows once:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\NeoDesk\neodesk.ps1" -ResetTwoFactor
```

The Linux and Windows commands reset only the account named `admin`. For another account, give its name to the server's command with `--reset-two-factor`, as [Troubleshooting](/docs/operations/troubleshooting#forgot-the-admin-password) shows for a password reset, for example on Linux:

```bash
read -rs NEWPASS
printf '%s\n' "$NEWPASS" | sudo -u neodesk env NEODESK_ENV_FILE=/opt/NeoDeskConsole/.env /opt/neodesk/neodesk-server reset-password --reset-two-factor <name>
```

Put the account's name in place of `<name>`.

## Make it mandatory

An account with the **Change server settings** permission (Super admin, Administrator and Server admin by default) sets two rules under **Settings**, **Sign-in**, **Signing in to the console**:

- **Require two-factor sign-in**: every local (password) account.
- **Roles that must use two-factor sign-in** and **Organizations whose members must use two-factor sign-in**: the accounts of those roles, custom roles included, and every member of those organizations, whether they sign in with a password, through a [directory](/docs/people/ldap) or with [single sign-on](/docs/people/oidc) (OIDC or SAML).

Tick what you want and click **Save changes**. An account that either rule covers needs a second factor of NeoDesk: the authenticator app or a [passkey](/docs/people/passkeys).

![Settings, Sign-in, with RustDesk client sessions at the top and Signing in to the console below it, where Require two-factor sign-in is](shot:settings-auth)

### Setting it up at the next sign-in

From then on, an account the rules cover that has no second factor yet sets one up right after it signs in to the console: after the password, or after the identity provider for a single sign-on. The sign-in page shows **Set up two-factor sign-in** with the QR code and the **Manual key**. The person scans it, types the code, clicks **Verify**, stores the recovery codes and clicks **I have saved the codes**, and is then signed in. Where the browser can use passkeys, **Add a passkey instead** meets the rule with a passkey in place of the app. The set-up has to be done within 15 minutes, and five wrong codes end it; then the sign-in starts again.

An account that has a second factor already gives it at every sign-in, single sign-on included: after the identity provider, the sign-in page asks for the code or the passkey.

Until the account has a second factor, the RustDesk client's password sign-in refuses it with "Two-factor sign-in is required for this account. Sign in to the web console once to set it up." The RustDesk client's own single sign-on can't ask for a second factor at all, so it refuses the accounts the rules cover and says to choose **Sign in with NeoDesk**, which signs in through the console (see [Sign in through the browser](/docs/getting-started/connect-a-client#sign-in-through-the-browser)). People can still turn two-factor sign-in off for their own account, and their next console sign-in asks for the set-up again.

### Identity providers you trust

Some identity providers ask everyone for a second factor themselves. Under **Identity providers trusted to ask for a second factor**, tick **OpenID Connect (OIDC)**, **SAML** or **Directory (LDAP)** for those: a sign-in through a ticked provider meets the rule by role and organization without a second factor of NeoDesk. Tick a provider only when it really asks everyone for one, since NeoDesk can't check that it did. A local password is never trusted. Accounts made by [SCIM](/docs/people/scim) can sign in with OIDC or SAML, so they count as trusted only when both are ticked.

### One person

To require it of one person only, choose **Require two-factor sign-in** in their row menu on the **Users** page, under **Sign-in security**. It is offered for password accounts, to people with **Manage sign-in security of users**. **Don't require two-factor sign-in** in the same place lets the person follow the rules for everyone again.

The **Two-factor sign-in** column of the **Users** page says **Required, not set up** for an account that a rule covers and that has no second factor yet.

### Who is left out

**Require two-factor sign-in** covers local accounts only; directory and single sign-on accounts follow the rule by role and organization. Neither rule applies to Pro license accounts: they cannot sign in to the console, where the set-up happens, so they keep signing in to the RustDesk client with their password.

A custom role that the rule names can't be deleted until it is taken out of the rule.

### Audit log and command line

Every change of the rules is in the audit log as **Two-factor requirement changed**, with the switch, the roles, the organizations (by name and id) and the trusted identity providers it set.

```bash
neodesk settings two-factor
neodesk settings two-factor-set --roles super_admin,server_admin
neodesk settings two-factor-set --organizations org-1 --trusted-providers saml
neodesk settings two-factor-set --required=true
```

`neodesk settings two-factor` lists the organizations with their ids. The flags you leave out keep their value, and an empty list (`--roles ""`) clears one. See the [command reference](/docs/command-line/reference/settings).

## Directory and single sign-on accounts

- After a [single sign-on](/docs/people/oidc), the console asks for the code or a passkey only when a rule requires two-factor sign-in of the account (see [Make it mandatory](#make-it-mandatory)) and the admin doesn't trust the identity provider to ask for one. Otherwise use the two-factor sign-in of your identity provider.
- A [directory account](/docs/people/ldap) can turn two-factor sign-in on and then gets asked for codes. It turns it off with a current code, as described under [Turn it off](#turn-it-off).
