---
lang: en
tagline: >-
  Slide decks written by your coding agent. Say one sentence, get the next version.
summary: >-
  Deck-Loop is an MCP server and a web console for agent-driven presentation writing. The agent (from ZCode, Claude Code or Cursor) creates and revises decks in natural language, the server never calls a language model itself, and every version is kept in an immutable tree that can be compared, forked or rolled back.
highlights:
  - "28 MCP tools, in local mode (sql.js, no account needed) or remote mode (the same PostgreSQL as the web console)."
  - "An immutable version tree: compare, roll back and fork. `agent-create` is the only way in, and it runs in one transaction."
  - "A web console with an asset library, a deck workbench, the version tree, in-browser preview and presenting."
  - "Headless export to PDF, PNG and PPTX with Playwright and pptxgenjs."
  - "Distributed as a plugin marketplace, an npm package published through OIDC trusted publishing, and release archives."
  - "NestJS 10 with TypeORM and PostgreSQL behind 56 endpoints; Vue 3 with Ant Design Vue in front."
---

## Why it exists

"Make slide 4 more concise" should be one sentence, not an evening of moving text boxes. Coding agents can edit a whole deck from a single instruction, if the deck is a data structure they can change safely. Deck-Loop provides that structure and keeps every version.

## How it is put together

The MCP server is TypeScript on the official MCP SDK; in local mode it stores decks in sql.js through better-sqlite3, in remote mode in the console's PostgreSQL. Exports run headlessly on the client. The console is one NestJS service (no AI gateway, no server-side rendering) and a Vue 3 single-page app, deployed on a Baota-managed server. The first version was a Spring Boot microservice setup that ran out of memory; the move to a single service is recorded in ADRs.
