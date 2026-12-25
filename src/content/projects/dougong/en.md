---
lang: en
tagline: >-
  A server panel that adopts the nginx, MySQL and Docker you already run, instead of reinstalling them.
summary: >-
  Dougong is a lightweight, open-source server panel for machines that already have nginx, MySQL or MariaDB, Redis, systemd services or Docker on them. It ships as one Go binary with an embedded Vue 3 interface and a SQLite store, installs with one line, and collects no telemetry.
highlights:
  - "Scans and imports your existing nginx configuration and writes it back faithfully; installed instances are discovered automatically."
  - "Visual nginx site editing and ACME certificates over HTTP-01 or DNS-01, including Cloudflare, Aliyun DNS and DNSPod."
  - "Real-time and historical monitoring, alert rules, and notifications by email, webhook, WeCom, DingTalk, Feishu or Telegram."
  - "Site and database backups to local disk, rsync or S3, with one-click restore and a snapshot taken before restoring."
  - "Password, TOTP and passkey sign-in, role-based access, an audit log of every change, and zero telemetry."
  - "Release engineering: SHA256 sums and keyless Sigstore signing, in-panel updates with automatic rollback."
---

## Why it exists

Most server panels want to own the machine. They install their own web server, database and runtime, which is a non-starter on a box that has been running fine for years. Dougong starts from the opposite premise: read what is already there, import it, and let you manage it in place.

## How it is put together

A single Go binary (gin, pgx, the Docker client, lego for ACME, gopsutil, sigstore-go) serves a Vue 3 single-page app from `go:embed` and keeps its state in one SQLite file, so there is nothing else to install or keep running. `install.sh` sets up a systemd service on Debian, Ubuntu and RHEL-based systems, and a mirror channel is built in for downloads from mainland China.
