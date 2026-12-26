---
lang: en
summary: >-
  UniGate covers the whole flow of an orientation meet-up for new students and their families: the sign-up form, review of registrations, group tickets, QR check-in from phones and from a landscape kiosk on tablets, and live attendance statistics, all redeemed against one server so nobody is admitted twice.
highlights:
  - "Sign-up built in as an H5 page, or check-in against an imported list; phones and kiosks share the same server-side redemption."
  - "Bulk import from CSV and XLSX with preview, column mapping and conflict handling, including exports from Feishu Bitable and Tencent Docs."
  - "Capacity, version and idempotency control: when a request's outcome is unknown, the server looks up the original operation instead of counting again."
  - "Per-event data keys wrapped by a master key, tombstoned deletes, an audit trail and expiry cleanup."
  - "About 50 MB of resident memory on a 2-core, 2 GB ECS; the OpenAPI spec and SQL migrations are embedded in the binary."
  - "Rewritten from Java and Spring Boot to Go (ADR-047); deploys with an atomic switch, a health check and automatic rollback."
---

## Implementation

Go 1.26 with gin and pgx against PostgreSQL 18, built as one static binary. The front end is Vue 3 with TypeScript, using zxing for scanning. In production it runs behind nginx managed from a Baota (aaPanel) server, as a systemd service on a 2-core, 2 GB Aliyun ECS. The first version was Java and Spring Boot; the rewrite to Go is recorded in ADR-047.
