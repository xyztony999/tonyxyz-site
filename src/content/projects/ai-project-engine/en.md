---
lang: en
tagline: >-
  An end-to-end engineering pipeline engine for AI coding agents: requirement, design, code, verify.
summary: >-
  AI Project Engine packages a full engineering method into reusable assets that drive agents such as Claude Code, ZCode, Codex and Cursor from a one-line requirement to a gated delivery. One command runs the pipeline; a WinUI 3 desktop client shows every repository at a glance. Most of the other projects on this site were built with it.
highlights:
  - "`/pipeline` runs the D0–D4 design stages, Gate 1, the B1–B7 and F1–F4 coding stages, then the Gate 2 delivery, and resumes from where it stopped."
  - "`/fix` for lighter repairs, with three layers of rules stacked: the engine (L1), the tech stack (L2) and the business itself (L3)."
  - "Pluggable profiles: `/profile use` activates one of the 15 stack profiles that ship with the engine."
  - "A WinUI 3 client in C#: a dashboard over many repositories, a wizard that incubates a new project, and a document tree."
  - "A command-line tool with no runtime dependencies; the plugin is published to five targets, including the ZCode, Cursor and Claude Code marketplaces."
  - "Documentation and desktop client downloads are on engine.tonyxyz.com."
---

## Why it exists

Left to themselves, coding agents optimise for the next diff. The engine gives them a process instead: what to clarify before designing, what to decide before coding, what to prove before calling anything done. Business projects plug in through a profile; the engine itself contains no business code.

## How it is put together

The engine is a set of versioned assets: rules, skills, stage definitions and stack profiles, with a zero-dependency Node CLI (`engine-cli`) to drive them and a local service for the client. The Windows client is a self-contained WinUI 3 app that needs no Node.js. Four GitHub Actions workflows run CI, build the client, publish the plugin marketplace and deploy the documentation site to Cloudflare Pages.
