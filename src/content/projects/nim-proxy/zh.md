---
lang: zh
tagline: >-
  NVIDIA NIM 的 OpenAI 兼容 API 中转服务，自带管理台；一套 Python 代码，可部署到自建服务器或 Cloudflare Workers。
summary: >-
  真实的 NVIDIA 密钥只留在服务端，客户端用你签发的密钥访问代理。`/v1/*` 原样透传（流式、非流式、多模态），任何能自定义 OpenAI 地址的客户端都能直接接入。
highlights:
  - "密钥解耦：上游密钥多把轮询，遇到 401 / 403 / 429 自动换钥重试。"
  - "Web 管理台：运行看板、密钥治理、用量统计、请求日志。"
  - "模型目录精选：从 NIM 拉取目录并探测可用性，`GET /v1/models` 返回精选列表。"
  - "首次启动向导：验证 NVIDIA 密钥、设置管理员密码、签发客户端密钥，设完永久锁定。"
  - "一套 Python 代码两个目标：服务器上是 uvicorn + SQLite，Cloudflare 上是 Python Workers + D1。"
  - "PBKDF2 密码哈希、SHA-256 会话令牌、恒定时间比较；测试覆盖率 89%。"
---

## 为什么做它

把服务商的真实密钥交给每一个客户端应用，等于每一个客户端应用都可能把它漏出去。中转服务能解决这个问题，但多数中转只为一种部署方式而写。NIM Proxy 从一开始就要求业务层不知道自己跑在哪里。

## 它是怎么搭的

API 用 FastAPI 与 Pydantic v2，上游调用用 httpx，管理台是 React 19 加 MUI 和 Recharts。存储经适配器访问：服务器上是 SQLite，Cloudflare Workers 上是 D1，迁移 SQL 共用。`deploy.sh` 在 Ubuntu 或 Debian 上配置 uvicorn 与 systemd（可选 nginx 与 certbot）；一条 GitHub Actions 流水线负责测试并部署到两个目标。
