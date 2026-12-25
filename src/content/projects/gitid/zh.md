---
lang: zh
tagline: >-
  管理多套 Git 身份，全局或单个仓库一键切换，别让公司邮箱出现在个人仓库的提交里。
summary: >-
  gitid 把多套 Git 身份（姓名、邮箱、签名密钥等）存成档案，一键应用到全局或某个仓库的本地配置。零依赖的命令行和 Electron 桌面端共用同一份身份数据。
highlights:
  - "`gitid bind work --dir ~/work` 用 Git 自己的 `includeIf` 把身份绑到目录树，以后 clone 下来的仓库自动继承。"
  - "`scan` 批量审计仓库身份；`audit --strict` 可做 CI 门禁，作者混用时以退出码 2 结束。"
  - "令牌经 stdin 走 `git credential` 协议进入 keychain，从不写进配置、日志或 IPC。"
  - "支持 `insteadOf` URL 重写，以及随身份切换的 Git Credential Manager 账号选择。"
  - "桌面端带托盘切换，与命令行的改动实时同步，中英双语。"
  - "git 自身始终是事实源：没有守护进程，没有钩子。"
---

## 为什么做它

两套身份共用一份全局 `.gitconfig`，迟早出事：往往是推到个人仓库之后，才发现用的是公司地址。gitid 把档案和 Git 配置分开，一步应用其中一套。

## 它是怎么搭的

命令行是 Node.js 18 以上、零依赖；档案存在 `~/.config/gitid/config.json`，原子写入。桌面端是 Electron 加 Vue 3 界面，与命令行共用同一份存储。设计决策记在 18 篇 ADR 里。它的身份语义后来被带进了 DevToolbox。
