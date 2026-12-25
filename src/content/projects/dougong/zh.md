---
lang: zh
tagline: >-
  嵌入你的服务器，而不是重装它：轻量、开源、能接管存量环境的运维面板。
summary: >-
  斗拱面向早已装好 nginx、MySQL / MariaDB、Redis、systemd 服务或 Docker 的 Linux 服务器，装上就能管，不用重装环境。单个 Go 二进制内嵌 Vue 3 界面，状态存在一个 SQLite 文件里，一行命令安装，不上报任何数据。
highlights:
  - "扫描并导入现有的 nginx 配置，写回时保持原样；已安装的实例自动发现。"
  - "可视化编辑 nginx 站点，ACME 证书支持 HTTP-01 与 DNS-01，含 Cloudflare、阿里云 DNS、DNSPod。"
  - "实时与历史监控、告警规则，通知渠道覆盖邮件、Webhook、企业微信、钉钉、飞书、Telegram。"
  - "站点与多数据库备份到本地、rsync 或 S3，一键还原，还原前自动快照。"
  - "密码 + TOTP + Passkey 登录，RBAC 权限，所有变更有审计，零遥测。"
  - "发布包带 SHA256 与 Sigstore 无密钥签名，面板内升级失败自动回滚。"
---

## 为什么做它

大多数服务器面板都想「接管」整台机器：自带 Web 服务器、数据库和运行时。可一台跑了好几年、一切正常的服务器，没理由为了一个面板重装。斗拱的出发点正好相反：先读清楚机器上已经有什么，导入进来，然后就地管理。

## 它是怎么搭的

一个 Go 二进制（gin、pgx、Docker client、lego、gopsutil、sigstore-go），用 `go:embed` 内嵌 Vue 3 单页应用，状态放在一个 SQLite 文件里，没有任何别的东西需要安装或常驻。`install.sh` 在 Debian、Ubuntu 和 RHEL 系系统上把它注册成 systemd 服务，下载内置了国内镜像通道。
