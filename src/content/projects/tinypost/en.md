---
lang: en
tagline: >-
  A local-first REST API client for Windows and Linux. Your requests stay in a SQLite file on your own machine.
summary: >-
  TinyPost is a lightweight alternative to Postman for people who cannot or do not want to sync to a cloud: no account, no cloud sync, no telemetry, everything stored locally in SQLite. It works offline and inside intranets, including Kylin V10 on arm64.
highlights:
  - "Full request editing: method, URL, headers, query parameters and body (raw, form-data or urlencoded)."
  - "Bearer, Basic and API-key authentication, TLS client certificates, and `{{baseUrl}}` environment variables."
  - "JSONPath extractors that write values back into variables, and cookie jars kept separate per environment."
  - "Collections, collection runs that replay a login chain, and request history."
  - "Imports Postman Collection v2.1 and cURL; portable backup and restore."
  - "Native clients sharing one .NET 8 core: WinUI 3 on Windows, Avalonia on Linux."
---

## Why it exists

API clients that revolve around an account and a cloud workspace are a poor fit for an intranet, a locked-down network or simply a machine that is offline. TinyPost keeps everything a request needs in one local SQLite file: open it and work, back it up by copying it, and nothing leaves the machine.

## How it is put together

A shared C# core (`TinyPost.Core`, Microsoft.Data.Sqlite) holds the data model and the request engine, with an MVVM presentation layer shared by two native clients: WinUI 3 on Windows and Avalonia UI on Linux. It is tested with xUnit (112 core and 27 shared-layer cases) and FlaUI end-to-end tests, and released as an NSIS installer and portable zip for Windows, and deb and rpm packages for Linux on x64 and arm64, each with SHA256 sums. The first version was an Electron app; it was retired in December 2026 in favour of these native clients.
