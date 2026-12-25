---
lang: en
tagline: >-
  Switch Node, Java, Maven and Gradle versions per user, from a CLI or a GUI, without sudo.
summary: >-
  DevSwitch is a version manager for Windows and Linux that works inside the user directory. It finds the runtimes you already have (system JDKs, nvm-windows, scoop, sdkman, n, unpacked archives), writes shims, and the change takes effect in terminals that are already open.
highlights:
  - "User-level shims (`.cmd` and sh on Windows), so `node` and `java` change in terminals that are already open."
  - "`devswitch install node 22` or `java 17`, with optional npmmirror and TUNA mirrors."
  - "`export` and `apply` with a `.devswitch` file, so a team can pin the same versions in the repository."
  - "`doctor` diagnoses PATH conflicts and shell setup; `JAVA_HOME` is maintained on both platforms."
  - "A single self-contained Go binary with a Vue 3 and Naive UI interface embedded."
  - "Installers for Windows x64 and arm64 (Inno Setup) and Linux amd64 and arm64 (deb, rpm), plus portable archives."
---

## Why it exists

Switching JDKs usually means administrator rights; switching Node versions usually means reopening the terminal. DevSwitch does both in the user directory, through shims on the PATH, so the new version is what every open shell sees right away.

## How it is put together

Version 2 is one self-contained Go binary (webview, systray, xz) with the Vue 3 interface compiled in. The 1.x Python implementation is kept in the repository in maintenance mode, and a golden test suite checks that the two produce byte-identical output. Its runtime management now also lives on in DevToolbox.
