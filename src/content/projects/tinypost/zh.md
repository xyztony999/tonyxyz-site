---
lang: zh
summary: >-
  TinyPost 是 Postman 的轻量替代：没有账号、没有云同步、没有遥测，所有数据都存在本机 SQLite。离线可用，内网可用，信创麒麟 V10 的 arm64 机器也能跑。
highlights:
  - "完整的请求编辑：方法、URL、Header、Query 与 Body（raw / form-data / urlencoded）。"
  - "Bearer、Basic、API Key 认证，TLS 客户端证书，以及 `{{baseUrl}}` 这样的环境变量。"
  - "JSONPath 提取结果写回变量，Cookie 罐按环境隔离。"
  - "集合管理与集合运行（回放登录链路），以及请求历史。"
  - "导入 Postman Collection v2.1 与 cURL；便携备份与恢复。"
  - "两个原生客户端共用一个 .NET 8 核心：Windows 用 WinUI 3，Linux 用 Avalonia。"
---

## 技术实现

共享的 C# 核心（`TinyPost.Core`、Microsoft.Data.Sqlite）承载数据模型和请求引擎，MVVM 表现层由两个原生客户端共用：Windows 上的 WinUI 3 和 Linux 上的 Avalonia UI。测试用 xUnit（核心 112 例、共享层 27 例）加 FlaUI 端到端测试。发布形态是 Windows 的 NSIS 安装包和便携 zip，Linux x64 与 arm64 的 deb 与 rpm，每个都附 SHA256 校验。最初的版本是 Electron，2026 年 12 月退役，换成了现在的原生客户端。
