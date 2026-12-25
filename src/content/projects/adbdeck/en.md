---
lang: en
tagline: >-
  A desktop client for adb, plus an MCP server that lets AI coding tools drive a real Android device.
summary: >-
  adbdeck puts device management, screenshots, touch input, app installs, file transfer, shell and logcat into one desktop client, and exposes the same abilities to ZCode, Cursor and Codex as 23 MCP tools, so an agent and a person can work on the same device.
highlights:
  - "USB and Android 11+ wireless debugging: pairing codes, QR codes, `adb tcpip`, and discovery of wireless services."
  - "Tap, swipe, type and press keys; take screenshots; install, uninstall, start and stop apps; push and pull files."
  - "App names resolved from the APK itself, backed by the open android-app-labels dataset."
  - "23 MCP stdio tools with one zod schema as the single source of truth, stable error codes and self-correction hints."
  - "One-click registration with ZCode, Cursor and Codex, with a backup written first and a rollback if it fails."
  - "Covered by 413 vitest, 202 dotnet and 86 node tests."
---

## Why it exists

Driving a phone from a script means living in `adb shell` with device serials and window coordinates. And when an AI coding agent is asked to test something on a device, it needs the same abilities in a form it can call. adbdeck gives both the same foundation.

## How it is put together

`@adbdeck/core` is a zero-runtime-dependency TypeScript library over adb; `@adbdeck/mcp-server` exposes it over MCP stdio. The Windows client is native WinUI 3 (Windows App SDK 1.6, .NET 8) with a Node sidecar. The first client was written in Electron and Vue 3; it was retired after its 41 functions were matched one by one.
