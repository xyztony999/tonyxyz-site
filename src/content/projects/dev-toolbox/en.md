---
lang: en
tagline: >-
  A toolbox for multi-stack projects: which runtime and which Git identity does this project use? See it, confirm it, switch it.
summary: >-
  DevToolbox manages user-level runtimes (Node, Java, Maven, Gradle, Android SDK, Go, Python) and several Git identities from one place, with the project as the entry point. Every change is shown first and confirmed explicitly.
highlights:
  - "Scans projects and reads version requirements from package.json `engines`, `.nvmrc`, pyproject, pom and Gradle files, without running any project script."
  - "Runtime installs that show a plan first, verify checksums, unpack into a staging directory and move into place atomically."
  - "Git identity profiles applied across many repositories at once, `includeIf` directory bindings, commit audits and a strict gate for CI."
  - "Tokens are passed through to Git credential helpers and never written to disk."
  - "One Go service shared by a WinUI 3 client on Windows and an Avalonia client on Linux, over named-pipe JSON-RPC."
  - "Brings together two earlier tools of mine, gitid and DevSwitch; both still work on their own."
---

## Why it exists

With several stacks on one machine, two questions come up every week: which Node or JDK is this project supposed to use, and which Git identity should its commits carry. The answers were scattered across version managers, shell profiles and `.gitconfig`. DevToolbox makes the project the entry point and turns each switch into one visible, confirmed step.

## How it is put together

The logic lives in a Go core (`cmd/` and `internal/`), and the desktop clients are thin: WinUI 3 on Windows and Avalonia on Linux talk to the same Go service over a named pipe, through a whitelist bridge. The installer is user-level (Inno Setup on Windows, deb or tar.gz on Linux), so no administrator rights are needed. The Git identity semantics came from gitid and the runtime management from DevSwitch; both were migrated against their original behaviour specifications and remain usable as standalone tools.
