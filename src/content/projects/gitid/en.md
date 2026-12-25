---
lang: en
tagline: >-
  Keep personal and work Git identities apart, so a work email never lands on a personal repo.
summary: >-
  gitid manages several Git identities (name, email, signing key and more) and applies one globally or to a single repository. A zero-dependency CLI and an Electron desktop app share one identity store.
highlights:
  - "`gitid bind work --dir ~/work` binds an identity to a directory tree through Git's own `includeIf`, so future clones inherit it."
  - "`scan` audits many repositories at once; `audit --strict` works as a CI gate and exits with code 2 when authors are mixed."
  - "Tokens travel over stdin through the `git credential` protocol to the keychain, never into config, logs or IPC."
  - "`insteadOf` URL rewrites, and Git Credential Manager account selection that follows the identity."
  - "A desktop app with a tray switcher that stays in sync with CLI changes, in Chinese and English."
  - "Git itself remains the source of truth: no daemon and no hooks."
---

## Why it exists

Two identities and one global `.gitconfig` is a mistake waiting to happen: you notice the work address only after pushing to a personal repository. gitid keeps profiles apart from Git's config and applies one in a single step.

## How it is put together

The CLI is Node.js 18 or newer with no dependencies; profiles are stored in `~/.config/gitid/config.json` and written atomically. The desktop app is Electron with a Vue 3 interface, sharing the same store. Design decisions are recorded in 18 ADRs. Its identity semantics were later carried into DevToolbox.
