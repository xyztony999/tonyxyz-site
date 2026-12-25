---
lang: zh
tagline: >-
  多技术栈项目的开发环境与 Git 身份工具箱：这个项目用哪套运行时、用哪个身份提交，一眼看到，确认后一键切换。
summary: >-
  DevToolbox 以项目为入口，统一管理用户级的运行时（Node、Java、Maven、Gradle、Android SDK、Go、Python）和多套 Git 身份。每一次改动都先给你看，再由你明确确认。
highlights:
  - "扫描项目，从 package.json 的 `engines`、`.nvmrc`、pyproject、pom、Gradle 文件里读出版本要求，不执行项目里的任何脚本。"
  - "安装运行时先预览计划，校验 checksum，在暂存目录解包后原子归位。"
  - "多套 Git 身份档案，可多仓库批量应用；支持 `includeIf` 目录绑定、提交审计，以及给 CI 用的 strict 门禁。"
  - "令牌经 git credential 协议直通 helper，从不落盘。"
  - "一个 Go 服务，Windows 上的 WinUI 3 客户端与 Linux 上的 Avalonia 客户端经命名管道 JSON-RPC 共用它。"
  - "它把我早先的两个工具 gitid 与 DevSwitch 合到了一起；这两个原项目仍然可以独立使用。"
---

## 为什么做它

一台机器上有好几种技术栈时，每周都会碰到两个问题：这个项目该用哪个 Node 或 JDK，它的提交该用哪个 Git 身份。答案散落在版本管理器、shell 配置和 `.gitconfig` 里。DevToolbox 把「项目」作为入口，让每一次切换都变成一个看得见、可确认的步骤。

## 它是怎么搭的

逻辑都在 Go 核心里（`cmd/` 与 `internal/`），桌面客户端很薄：Windows 的 WinUI 3 和 Linux 的 Avalonia 通过命名管道、经白名单桥接，和同一个 Go 服务通信。安装是用户级的（Windows 用 Inno Setup，Linux 用 deb 或 tar.gz），不需要管理员权限。Git 身份的语义来自 gitid，运行时管理来自 DevSwitch；迁移时按原项目的沙箱行为规格做了对比回归，两个原项目也保持独立可用。
