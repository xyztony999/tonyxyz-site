---
lang: zh
summary: >-
  AI Project Engine 把一套完整的工程方法打包成可复用、可分发的资产，驱动 Claude Code、ZCode、Codex、Cursor 等代理，从一句需求跑到通过评审的交付。一条命令跑完整条流水线；WinUI 3 桌面客户端把所有仓库的状态放在一屏里。
highlights:
  - "`/pipeline` 依次跑 D0–D4 设计、Gate 1、B1–B7 与 F1–F4 编码，最后是 Gate 2 交付，中断后可以续跑。"
  - "`/fix` 做轻量修复；规则分三层叠加：引擎层（L1）、技术栈层（L2）、业务层（L3）。"
  - "技术栈规范包不随引擎分发：官方与社区技术栈在独立栈仓 `ai-project-engine-stacks`，用桌面客户端的「技术栈广场」或 `engine-cli stack install` 按需装进本地栈库；`/profile use` 一键激活「业务知识库 + N 个技术栈」的组合。"
  - "C# 写的 WinUI 3 客户端：多仓状态板、孵化新项目的向导、文档树。"
  - "命令行工具零运行时依赖；插件发布到五种目标，包括 ZCode、Cursor、Claude Code 的插件市场。"
---

## 技术实现

引擎本体是方法论技能与命令（`.claude/`）、引擎手册（`engine/`）、零依赖的 Node 命令行（`engine-cli`）和 WinUI 客户端，另有一个本地服务供客户端连接。技术栈规范包不在引擎里，由独立栈仓 `ai-project-engine-stacks` 维护、按需装到本地栈库。Windows 客户端是自包含的 WinUI 3 应用，不需要 Node.js。四条 GitHub Actions 流水线分别负责 CI、构建客户端、发布插件市场和把文档站部署到 Cloudflare Pages。
