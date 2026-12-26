---
lang: en
summary: >-
  AI Project Engine packages a full engineering method into reusable assets that drive agents such as Claude Code, ZCode, Codex and Cursor from a one-line requirement to a gated delivery. One command runs the pipeline; a WinUI 3 desktop client shows every repository at a glance.
highlights:
  - "`/pipeline` runs the D0–D4 design stages, Gate 1, the B1–B7 and F1–F4 coding stages, then the Gate 2 delivery, and resumes from where it stopped."
  - "`/fix` for lighter repairs, with three layers of rules stacked: the engine (L1), the tech stack (L2) and the business itself (L3)."
  - "Stack packs do not ship with the engine: official and community stacks live in the separate `ai-project-engine-stacks` repository and are installed on demand from the desktop client's stack marketplace or `engine-cli stack install`; `/profile use` activates a business profile together with N stacks."
  - "A WinUI 3 client in C#: a dashboard over many repositories, a wizard that incubates a new project, and a document tree."
  - "A command-line tool with no runtime dependencies; the plugin is published to five targets, including the ZCode, Cursor and Claude Code marketplaces."
---

## Implementation

The engine itself is the methodology skills and commands (`.claude/`), the manual (`engine/`), a zero-dependency Node CLI (`engine-cli`) and the WinUI client, with a local service for the client to talk to. Stack packs are not part of the engine: they are maintained in the separate `ai-project-engine-stacks` repository and installed on demand into a local stack library. The Windows client is a self-contained WinUI 3 app that needs no Node.js. Four GitHub Actions workflows run CI, build the client, publish the plugin marketplace and deploy the documentation site to Cloudflare Pages.
