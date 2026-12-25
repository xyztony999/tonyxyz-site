# 部署说明

日常发布是自动的：英文版由 Cloudflare Pages 的 Git 集成构建，中文版由 `.github/workflows/deploy-cn.yml` 发布到阿里云 ECS。
本文记录两边的现状、第一次把域名切到新站的步骤，以及出问题时怎么办。

## 现状（2026-12-26）

已经就位的：

- 代码在 GitHub：`xyztony999/tonyxyz-site`，默认分支 `main`。
- 英文版：Cloudflare Pages 项目 `tonyxyz` 已连接这个仓库，推 `main` 自动构建发布到 `tonyxyz.pages.dev`，不需要任何 secret。
  **`tonyxyz.com` 还没有绑到这个项目上**，仍在指向 Google Sites。
- 中文版：`deploy-cn` 工作流已跑通，构建产物发布在服务器的 `/www/wwwroot/tonyxyz.cn/releases/<时间戳>/`，
  `current` 符号链接指向最新一版。**nginx 还在用面板生成的默认配置**，所以 `tonyxyz.cn` 目前显示的是宝塔的默认首页。
- `tonyxyz.cn` 的 DNS 在阿里云，解析到国内 ECS；服务器由宝塔面板管理，站点配置是 `/www/server/panel/vhost/nginx/html_tonyxyz.cn.conf`。
  证书（`tonyxyz.cn` + `www.tonyxyz.cn`，面板签发）在 `/www/server/panel/vhost/cert/tonyxyz.cn/`，续签由面板完成。
- `cloud.tonyxyz.cn`（Cloudreve）是同一台服务器上的另一个站点，这里的所有操作都不涉及它。

还差两步才正式上线，见下面两节：给 Pages 绑定 `tonyxyz.com`；把 `tonyxyz.cn` 的 nginx 配置换成新站的。

## 一、英文版：把 tonyxyz.com 切到 Cloudflare Pages

`tonyxyz.com` 的 DNS 托管在 Cloudflare。目前 `www` CNAME 到 `ghs.googlehosted.com`（Google Sites），根域有两条 A 记录并跳转到 `www`。

1. Cloudflare 控制台 → Workers & Pages → `tonyxyz` → Custom domains → Set up a custom domain。
   1. 先填 `www.tonyxyz.com`。Cloudflare 会提示现有 CNAME 将被替换，确认。
   2. 再填 `tonyxyz.com`。根域现有的两条 A 记录会被替换成指向 Pages 的记录，确认。
2. 验证：

   ```sh
   curl -sI https://www.tonyxyz.com/ | head -3      # HTTP/2 200
   curl -sI https://tonyxyz.com/ | head -3          # 301 到 https://www.tonyxyz.com/
   curl -s https://www.tonyxyz.com/ | grep -o '<title>[^<]*'
   ```

   站点的正式地址是 `www.tonyxyz.com`（与旧站一致，canonical 也指向它）。如果根域没有自动跳到 `www`：
   Cloudflare → tonyxyz.com → Rules → Redirect Rules → Create rule，When：`Hostname` equals `tonyxyz.com`；
   Then：URL redirect，301，Expression editor 里填 `concat("https://www.tonyxyz.com", http.request.uri.path)`，勾选 Preserve query string。
3. 回退：在 Cloudflare DNS 里把 `www` 的 CNAME 改回 `ghs.googlehosted.com`、恢复根域的两条 A 记录即可（Pages 里的自定义域名可以留着）。
4. 收尾（可选）：旧站仍可通过 `sites.google.com/view/…` 访问；确认新站没问题后，在 Google Sites → 设置 → 自定义域名 里解除绑定。

构建设置（已配置，备查）：Build command `pnpm run build:en`，Build output directory `dist/en`，Root directory `/`。
Node 版本取自 `.node-version`，pnpm 版本取自 `package.json` 的 `packageManager`。其他分支和 PR 各有一个预览地址。

## 二、中文版：把 tonyxyz.cn 切到新站

前提都已满足：文件发布到了 `current`，证书已签发。要做的只是把宝塔里的站点配置换成 `nginx-tonyxyz.cn.conf`。

`nginx-tonyxyz.cn.conf` 是在面板生成的配置基础上改了三处得到的（www 跳到不带 www、两个安全响应头、站点内容的 location），
其余逐字节不变，所以面板的 SSL、HTTP/2、HTTP/3、证书续签都不受影响。2026-12-26 已在这台服务器上用回环端口实测过：
首页、项目页、404、缓存头、证书验证文件、www 跳转都符合预期。

1. 备份服务器上的原文件：

   ```sh
   cp /www/server/panel/vhost/nginx/html_tonyxyz.cn.conf /www/server/panel/vhost/nginx/html_tonyxyz.cn.conf.bak-$(date +%Y%m%d%H%M%S)
   ```

2. 宝塔 → 网站 → tonyxyz.cn → 设置 → 配置文件，全选，粘贴 `deploy/nginx-tonyxyz.cn.conf` 的内容，保存。
   面板保存前会先跑 `nginx -t`，不通过不会生效。
3. 验证：

   ```sh
   curl -sI https://tonyxyz.cn/ | head -3                      # HTTP/2 200
   curl -s https://tonyxyz.cn/ | grep -o '<html lang="[^"]*"'  # zh-CN
   curl -sI https://www.tonyxyz.cn/ | head -3                  # 301 到 https://tonyxyz.cn/
   curl -sI https://tonyxyz.cn/nope | head -1                  # 404，返回的是站内的 404 页面
   curl -sI https://tonyxyz.cn/ | grep -i cache-control        # no-cache：HTML 不缓存，发布后立刻生效
   ```

4. 回退：把第 1 步的备份复制回原文件名，再在面板里保存一次（或 `nginx -t && nginx -s reload`）。
5. 不要在面板里改这个站点的「缓存/过期时间」「运行目录」这类会重写配置的设置。万一改了，或以后重装 SSL 后配置被重写，
   重新生成一份再粘贴回去：

   ```sh
   scp -P <SSH 端口> root@<服务器>:/www/server/panel/vhost/nginx/html_tonyxyz.cn.conf /tmp/html_tonyxyz.cn.conf
   pnpm run nginx:conf /tmp/html_tonyxyz.cn.conf deploy/nginx-tonyxyz.cn.conf
   ```

   脚本对三处改动各有一段精确匹配，面板的模板变了会直接报错，不会生成一份错的配置。

### 发布流水线（备查）

- `.github/workflows/deploy-cn.yml`：推 `main` 或手动触发 → `pnpm run check` → `pnpm run build:zh` → 打包上传 → 在服务器上执行 `deploy/deploy-cn.sh`。
- 需要四个 secrets（`DEPLOY_HOST`、`DEPLOY_PORT`、`DEPLOY_USER`、`DEPLOY_SSH_KEY`）和仓库变量 `CN_DEPLOY=true`，已配好。
  换服务器时重新设置：

  ```sh
  gh secret set DEPLOY_HOST     --repo xyztony999/tonyxyz-site --body "<服务器公网 IP>"
  gh secret set DEPLOY_PORT     --repo xyztony999/tonyxyz-site --body "<SSH 端口>"
  gh secret set DEPLOY_USER     --repo xyztony999/tonyxyz-site --body "<SSH 用户>"
  gh secret set DEPLOY_SSH_KEY  --repo xyztony999/tonyxyz-site < <能登录该用户的私钥文件>
  gh variable set CN_DEPLOY --repo xyztony999/tonyxyz-site --body true
  ```

- 只想重新发布中文版：`gh workflow run deploy-cn.yml --repo xyztony999/tonyxyz-site`。
- 回滚中文版到旧版本：服务器上 `ls -1d /www/wwwroot/tonyxyz.cn/releases/*/ | sort -r`，
  然后 `ln -sfn "$(readlink -f releases/<旧版本>)" current.tmp && mv -Tf current.tmp current`。每次发布保留最近 5 个版本。

## 三、日常

- 改了内容推 `main`：英文版由 Cloudflare 自动发布到 Pages，中文版自动发布到 ECS。
- Cloudreve 不受影响：它一直运行在 `cloud.tonyxyz.cn`。

## 四、踩过的坑

- **改了 `packageManager` 的版本后 CI 报 `ERR_PNPM_FROZEN_LOCKFILE_WITH_OUTDATED_LOCKFILE`**：
  pnpm 12 会把它自己的版本钉记进 `pnpm-lock.yaml` 开头的启动文档（`packageManagerDependencies`）。
  本机的全局配置如果是 `pmOnFail=ignore`，普通的 `pnpm install` 不会更新这一段。重新生成锁文件时带上覆盖参数：
  `pnpm install --config.pm-on-fail=download`，然后提交锁文件。注意 pnpm 12 会把 `pnpm run <脚本> -- 参数` 里的 `--` 原样传给脚本，传参数时不需要写 `--`。
- **面板的证书续签依赖站点根目录**：验证文件写在 `/www/wwwroot/tonyxyz.cn/.well-known/acme-challenge/`，
  面板的 lua 规则按 nginx 的 `root` 去读。所以新配置没有改 `root`，站点文件是在 `location /` 里单独指向 `current` 的。
- **面板默认的静态资源规则会接管 js/css/图片**：那两条规则用的是面板的 `root`，而且会把 HTML 缓存 12 小时。
  新配置把它们整段换成了指向 `current` 的 location。
