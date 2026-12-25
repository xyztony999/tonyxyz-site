---
lang: en
tagline: >-
  An OpenAI-compatible relay for NVIDIA NIM with an admin console, from one Python codebase to your own server or to Cloudflare Workers.
summary: >-
  NIM Proxy keeps the real NVIDIA API keys on the server. Clients call the proxy with keys you issue, `/v1/*` is passed through untouched (streaming, non-streaming and multimodal), and any client that lets you set an OpenAI base URL works as it is.
highlights:
  - "Key decoupling with several upstream keys rotated in turn, retrying with another key on 401, 403 or 429."
  - "An admin console with a live dashboard, key management, usage statistics and request logs."
  - "A curated model catalog: the list is pulled from NIM, availability is probed, and the result is served at `/v1/models`."
  - "A first-run wizard that verifies the NVIDIA key, sets the admin password and issues a client key, then locks for good."
  - "One Python codebase, two targets: uvicorn with SQLite on a server, or Python Workers with D1 on Cloudflare."
  - "PBKDF2 password hashes, SHA-256 session tokens and constant-time comparison; 89% test coverage."
---

## Why it exists

Handing a real provider key to every client app means every client app can leak it. A relay fixes that, but most relays are written for one hosting model. NIM Proxy was written so that the business layer does not know where it runs.

## How it is put together

FastAPI and Pydantic v2 for the API, httpx for upstream calls, and a React 19 console built with MUI and Recharts. Storage goes through an adapter: SQLite on a server, D1 on Cloudflare Workers, with the migration SQL shared. `deploy.sh` sets up uvicorn and systemd (optionally nginx and certbot) on Ubuntu or Debian, and a GitHub Actions pipeline tests and deploys to both targets.
