---
lang: zh
tagline: >-
  让编码代理来写演示文稿：说一句话，改一版。
summary: >-
  Deck-Loop 由一个 MCP 服务和一个 Web 管理站组成，用自然语言驱动 AI 生成并持续修改幻灯片。代理（ZCode、Claude Code、Cursor 等）负责创作，服务端自己不调用任何大模型；每个版本都留在不可变的版本树里，可以对比、回退、分叉。
highlights:
  - "28 个 MCP 工具：本地模式用 sql.js，不需要账号；远程模式与 Web 管理站共用同一个 PostgreSQL。"
  - "不可变的版本树：对比、回退、分叉。`agent-create` 是唯一写入口，且在单个事务里完成。"
  - "Web 管理站：素材库、Deck 工作台、版本树、浏览器内预览与放映。"
  - "无头导出 PDF、PNG、PPTX，用 Playwright 与 pptxgenjs。"
  - "以插件市场、npm 包（OIDC 可信发布）和 Release 压缩包三种方式分发。"
  - "后端是 NestJS 10 + TypeORM + PostgreSQL，共 56 个端点；前端是 Vue 3 + Ant Design Vue。"
---

## 为什么做它

「第 4 页精简一点」应该是一句话的事，而不是挪一晚上文本框。只要幻灯片是代理可以安全修改的数据结构，编码代理就能凭一条指令改完整份稿子。Deck-Loop 提供这个结构，并留住每一个版本。

## 它是怎么搭的

MCP 服务是 TypeScript，基于官方 MCP SDK；本地模式用 better-sqlite3 把文稿存在 sql.js 里，远程模式存进管理站的 PostgreSQL。导出在客户端无头完成。管理站是一个 NestJS 服务（没有 AI 网关，没有服务端渲染）加一个 Vue 3 单页应用，部署在宝塔管理的服务器上。第一版是 Spring Boot 微服务，内存扛不住被废弃；改为单体服务的决定记录在 ADR 里。
