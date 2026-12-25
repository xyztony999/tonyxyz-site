---
lang: zh
tagline: >-
  跨 Windows / Linux 的 Node、Java、Maven、Gradle 版本管理器，命令行和图形界面都能用，切换不需要管理员权限。
summary: >-
  DevSwitch 在用户目录里工作：扫描本机已有的运行时（系统 JDK、nvm-windows、scoop、sdkman、n、解压的压缩包），写 shim 完成切换，已经打开的终端里立刻生效。
highlights:
  - "用户级 shim（Windows 上同时生成 `.cmd` 与 sh），已打开的终端里 `node`、`java` 立刻变成新版本。"
  - "`devswitch install node 22`、`java 17` 支持下载安装，可选 npmmirror 与清华镜像。"
  - "`export` 与 `apply` 配合 `.devswitch` 文件，团队在仓库里对齐同一套版本。"
  - "`doctor` 诊断 PATH 冲突与 shell 配置；两个平台上都会维护 `JAVA_HOME`。"
  - "单个自包含的 Go 二进制，内嵌 Vue 3 与 Naive UI 界面。"
  - "Windows x64 / arm64 安装器（Inno Setup），Linux amd64 / arm64 的 deb 与 rpm，以及便携压缩包。"
---

## 为什么做它

切换 JDK 往往要管理员权限，切换 Node 版本往往要重开终端。DevSwitch 把两件事都放进用户目录，通过 PATH 上的 shim 完成，新版本对所有打开的 shell 立刻可见。

## 它是怎么搭的

2.0 起是单个自包含的 Go 二进制（webview、systray、xz），Vue 3 界面编译在内。1.x 的 Python 实现保留在仓库里进入维护模式，用 golden 测试保证两者输出逐字节一致。它的运行时管理能力现在也延续到了 DevToolbox 里。
