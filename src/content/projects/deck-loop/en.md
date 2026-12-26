---
lang: en
summary: >-
  Deck-Loop is an MCP server and a web console for agent-driven presentation writing. The agent (from ZCode, Claude Code or Cursor) creates and revises decks in natural language, the server never calls a language model itself, and every version is kept in an immutable tree that can be compared, forked or rolled back.
highlights:
  - "28 MCP tools: local mode keeps data in a local SQLite file and needs no account; remote mode shares the web console's PostgreSQL."
  - "An immutable version tree: compare, roll back and fork. `agent-create` is the only way in, and it runs in one transaction."
  - "A web console with an asset library, a deck workbench, the version tree, in-browser preview and presenting."
  - "Headless export to PDF, PNG and PPTX with Playwright and pptxgenjs."
  - "Distributed as a plugin marketplace, an npm package published through OIDC trusted publishing, and release archives."
  - "NestJS 10 with TypeORM and PostgreSQL behind 56 endpoints; Vue 3 with Ant Design Vue in front."
---

## Implementation

The MCP server is TypeScript on the official MCP SDK; local mode keeps decks in a local SQLite file (better-sqlite3 in the repository, sql.js in the plugin package), remote mode in the console's PostgreSQL. Exports run headlessly on the client. The console is one NestJS service (no AI gateway, no server-side rendering) and a Vue 3 single-page app, deployed on a Baota-managed server. The first version was a Spring Boot microservice setup that ran out of memory; the move to a single service is recorded in ADRs.
