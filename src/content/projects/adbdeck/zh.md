---
lang: zh
summary: >-
  设备管理、截图、触控、装应用、传文件、跑 shell、看 logcat，都收进一个桌面客户端；同一套能力再以 23 个 MCP 工具开放给 ZCode、Cursor、Codex，让人和代理在同一个设备上协作。
highlights:
  - "USB 与 Android 11+ 无线调试：配对码、二维码、`adb tcpip`，以及无线服务发现。"
  - "点按、滑动、输入文字、按键；截图；安装、卸载、启停应用；push 与 pull 文件。"
  - "应用显示名直接从 APK 解析，背后是开源的 android-app-labels 数据集。"
  - "23 个 MCP stdio 工具，zod schema 是唯一事实源，带稳定的错误码和自纠建议。"
  - "一键注册到 ZCode、Cursor、Codex：写配置前先备份，失败自动回滚。"
  - "vitest 413 例、dotnet 202 例、node 86 例测试覆盖。"
---

## 技术实现

`@adbdeck/core` 是对 adb 的零运行时依赖 TypeScript 封装，`@adbdeck/mcp-server` 把它通过 MCP stdio 暴露出去。Windows 客户端是原生 WinUI 3（Windows App SDK 1.6、.NET 8），内置 Node sidecar。第一版客户端用 Electron 和 Vue 3 写成，在 41 项功能逐一对照确认等价之后退役。
