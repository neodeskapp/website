---
title: Recording settings
description: Who is recorded, how long recordings are kept, and where the server stores them, encrypted, with a size cap.
order: 5
icon: video_settings
related: /docs/console/recordings, /docs/operations/backup
---

**Settings**, **Recordings** has two parts: **Who is recorded** for
accounts with **Set recording rules**, and **Storage** for accounts with
**Change server settings**. What the recordings are and how to play them is
on [Session recordings](/docs/console/recordings).

## Who is recorded

**Rules** lists the rules there are. Without a rule a device is recorded
on request and its recordings are kept 90 days.

**Add or change a rule** takes:

| Field | What it means |
|---|---|
| **For** | **Whole server**, an **Organization**, a **Device group** or a **Device** (by its ID) |
| **Recording** | **Off**, **On request** or **Always**. For the whole server and organizations also **From the wider rule**, to set only the retention |
| **Keep for (days)** | Whole server and organizations only. 0 keeps recordings until someone deletes them; empty leaves the retention to the wider rule |

A rule for the same organization, group or device replaces the one there.
The trash button removes a rule; the wider rule applies again. A device
follows its own rule, else the strictest rule of its groups (Always over On
request over Off), else its organization's, else the whole server's. Rules
apply to sessions that start after the change.

## Storage

| Setting | Default | What it does |
|---|---|---|
| **Where recordings are kept** | A folder on this server | **A folder on this server** or **S3-compatible storage**. New recordings go here; recordings that exist stay where they were written |
| **Folder** | `recordings` beside the database | An absolute path. The service account needs write access |
| **S3 address** | | The service's address with `http://` or `https://`, such as `https://s3.eu-central-1.amazonaws.com` or `http://minio:9000` |
| **Region** | us-east-1 | The bucket's region |
| **Bucket** | | The bucket's name; it must exist |
| **Prefix** | none | A folder in the bucket |
| **Bucket in the path** | On | On for MinIO and most other services; off for AWS, which puts the bucket in the host name |
| **Access key**, **Secret key** | | The S3 key pair. The secret is stored encrypted with the recordings key and never shown again; leave it empty to keep it |
| **Encrypt recordings** | On | Each piece of a recording is encrypted with AES-256-GCM and the recordings key |
| **Size cap** | 0 (none) | In GB. At the cap the server refuses new recordings, and sessions that must be recorded don't start |
| **Warn at** | 90 | The share of the cap at which the console warns, here, on Recordings and on Server status |

**In use** shows how many recordings there are and how much they take,
against the cap. **Check now** writes, reads and removes a small file with
the saved settings and says what went wrong. Server status, under
**Recordings**, shows the same usage.

## The recordings key

The recordings key is the file `recordings.key` beside the database (in the
data folder when the database is PostgreSQL). The server makes it at its
first start. It is not the key of saved device passwords, and it is not in
the backups.

Without this file no server can play the encrypted recordings. To move them
to another server, copy both the recordings (the folder, or the bucket) and
`recordings.key` beside the new server's database before you start it. The
key's short ID is under **Encrypt recordings**, so you can tell two servers'
keys apart.

## Backups

Full backups leave the recordings and the recordings key out: recordings
can be large, and the key opens all of them. To keep them with a backup,
run on the server:

```bash
neodesk-server backup --out /var/backups/neodesk --recordings
```

It writes the backup and, beside it, a folder `<backup>-recordings` with
the recordings folder and `recordings.key`. With S3 storage the recordings
stay in the bucket (back up the bucket) and only the key is copied.

## Command line

```bash
neodesk recordings rules
neodesk recordings rule-set --scope org --scope-id acme --mode always --retention-days 30
neodesk recordings rule-delete org --scope-id acme
neodesk recordings storage
neodesk recordings storage-set --cap-bytes 107374182400 --warn-percent 85
neodesk recordings storage-check
```
