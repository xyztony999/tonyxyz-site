---
lang: zh
tagline: >-
  AI 编码代理的端到端工程流水线引擎：需求 → 设计 → 代码 → 验证。
summary: >-
  AI Project Engine 把一套完整的工程方法打包成可复用、可分发的资产，驱动 Claude Code、ZCode、Codex、Cursor 等代理，从一句需求跑到通过评审的交付。一条命令跑完整条流水线；WinUI 3 桌面客户端把所有仓库的状态放在一屏里。本站的大多数项目都是用它做出来的。
highlights:
  - "`/pipeline` 依次跑 D0–D4 设计、Gate 1、B1–B7 与 F1–F4 编码，最后是 Gate 2 交付，中断后可以续跑。"
  - "`/fix` 做轻量修复；规则分三层叠加：引擎层（L1）、技术栈层（L2）、业务层（L3）。"
  - "可插拔的 Profile：`/profile use` 一键激活随引擎分发的 15 个技术栈 profile 之一。"
  - "C# 写的 WinUI 3 客户端：多仓状态板、孵化新项目的向导、文档树。"
  - "命令行工具零运行时依赖；插件发布到五种目标，包括 ZCode、Cursor、Claude Code 的插件市场。"
  - "文档与桌面客户端下载在 engine.tonyxyz.com。"
---

## 为什么做它

放任不管的话，编码代理只会为下一次 diff 优化。这个引擎给它的是流程：设计之前先澄清什么，编码之前先决定什么，说「做完了」之前先证明什么。业务项目通过 profile 接入，引擎本身不含任何业务代码。

## 它是怎么搭的

引擎是一组带版本的资产：规则、技能、阶段定义和技术栈 profile，由零依赖的 Node 命令行（`engine-cli`）驱动，另有一个本地服务供客户端连接。Windows 客户端是自包含的 WinUI 3 应用，不需要 Node.js。四条 GitHub Actions 流水线分别负责 CI、构建客户端、发布插件市场和把文档站部署到 Cloudflare Pages。
