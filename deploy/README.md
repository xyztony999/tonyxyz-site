# 首次上线步骤

日常发布是自动的：英文版由 Cloudflare Pages 的 Git 集成构建，中文版由 `.github/workflows/deploy-cn.yml` 发布。本文只讲第一次把两个域名切到新站时要做的事。

现状（2026-12 记录）：

- `tonyxyz.com` 的 DNS 托管在 Cloudflare；`www` 目前 CNAME 到 `ghs.googlehosted.com`（Google Sites），根域跳到 `www`。
- `tonyxyz.cn` 的 DNS 在阿里云，解析到国内 ECS，服务器由宝塔面板管理。宝塔里对应的站点配置是 `/www/server/panel/vhost/nginx/html_tonyxyz.cn.conf`，
  目前把 `tonyxyz.cn` 和 `www.tonyxyz.cn` 都 301 到 `cloud.tonyxyz.cn`（Cloudreve）。站点根目录 `/www/wwwroot/tonyxyz.cn` 已存在，里面是宝塔的默认占位文件。

两个域名互不影响，可以先上一个、再上另一个。建议顺序：先让两边都部署到预览位置，确认无误，最后再切域名。

## 一、英文版 → Cloudflare Pages（tonyxyz.com）

英文版走 Cloudflare 自带的 Git 集成：仓库推送后由 Cloudflare 自己拉代码构建，**GitHub 仓库里不需要任何 secret**。

1. 在 GitHub 建仓库并推送本目录（`xyztony999/tonyxyz-site`），默认分支 `main`。
2. 让 Cloudflare 连接这个仓库。前提是 Cloudflare 的 GitHub App 已安装到 GitHub 账号，并且能访问这个仓库；
   如果安装时选的是「仅指定仓库」，要把新仓库加进去。
   - 控制台：Workers & Pages → Create → Pages → Connect to Git → 选 `xyztony999/tonyxyz-site`。
   - 或通过 API 创建项目（`POST /accounts/{account_id}/pages/projects`，`source.type` 为 `github`）。
3. 构建设置：

   | 项 | 值 |
   | --- | --- |
   | Framework preset | None |
   | Build command | `pnpm run build:en` |
   | Build output directory | `dist/en` |
   | Root directory | `/` |
   | 环境变量 | 不需要 |

   Node 版本取自仓库里的 `.node-version`，pnpm 版本取自 `package.json` 的 `packageManager`。
4. 保存后 Cloudflare 会立即构建并给出 `tonyxyz.pages.dev`，先在这里检查英文版。之后每次推 `main` 自动发布；其他分支和 PR 各有一个预览地址。
5. 绑定域名（**这一步之后 tonyxyz.com 就不再指向 Google Sites**）：
   Cloudflare 控制台 → Workers & Pages → `tonyxyz` → Custom domains → Set up a custom domain。
   1. 先填 `www.tonyxyz.com`。Cloudflare 会提示现有 CNAME（`ghs.googlehosted.com`）将被替换，确认。
   2. 再填 `tonyxyz.com`。根域现有的两条 A 记录（`198.185.159.144`、`198.185.159.145`）会被替换成指向 Pages 的记录，确认。
6. 验证：

   ```sh
   curl -sI https://www.tonyxyz.com/ | head -3      # HTTP/2 200
   curl -sI https://tonyxyz.com/ | head -3          # 应当 301 到 https://www.tonyxyz.com/
   curl -s https://www.tonyxyz.com/ | grep -o '<title>[^<]*'
   ```

   站点的正式地址是 `www.tonyxyz.com`（与旧站一致，`src/config/site.ts` 里的 canonical 也指向它）。如果根域没有自动跳到 `www`：
   Cloudflare → tonyxyz.com → Rules → Redirect Rules → Create rule，
   When：`Hostname` equals `tonyxyz.com`；Then：URL redirect，301，Expression editor 里填
   `concat("https://www.tonyxyz.com", http.request.uri.path)`，勾选 Preserve query string。
7. 收尾（可选）：Google Sites 的旧站仍可通过 `sites.google.com/view/…` 访问；在 Google Sites → 设置 → 自定义域名 里解除绑定即可。

## 二、中文版 → 阿里云 ECS（tonyxyz.cn）

前提：`tonyxyz.cn` 已备案（现状：已解析到 ECS 且子域正常提供 HTTPS），服务器由宝塔面板管理。

1. 服务器上准备目录（一次性）。站点根目录已经存在，只需在里面加两个子目录，宝塔的默认占位文件不用删：

   ```sh
   mkdir -p /www/wwwroot/tonyxyz.cn/releases /www/wwwroot/tonyxyz.cn/acme
   ```

   `releases` 存每次发布的文件，`acme` 给证书续签用（见第 4 步）。

2. GitHub 仓库 → Settings → Secrets and variables → Actions。可以用 `gh` 命令行代劳：
   - Secrets（四个，都是服务器登录信息）：

     ```sh
     gh secret set DEPLOY_HOST     --repo xyztony999/tonyxyz-site --body "<服务器公网 IP>"
     gh secret set DEPLOY_PORT     --repo xyztony999/tonyxyz-site --body "<SSH 端口>"
     gh secret set DEPLOY_USER     --repo xyztony999/tonyxyz-site --body "<SSH 用户>"
     gh secret set DEPLOY_SSH_KEY  --repo xyztony999/tonyxyz-site < <能登录该用户的私钥文件>
     ```

     命名与 kindle-calendar 的流水线一致，同一台服务器可以直接复用同一组。
   - Variable（部署开关，不设时流水线直接跳过）：

     ```sh
     gh variable set CN_DEPLOY --repo xyztony999/tonyxyz-site --body true
     ```

3. 手动触发一次 `deploy-cn`（Actions → deploy-cn → Run workflow，或 `gh workflow run deploy-cn.yml`）。文件会落到
   `/www/wwwroot/tonyxyz.cn/releases/<时间戳>/`，`current` 符号链接指向它。
   此时 nginx 还是旧的占位跳转，线上没有任何变化。
4. 切换 nginx：把 `html_tonyxyz.cn.conf` 的内容换成 `nginx-tonyxyz.cn.conf`。
   - 先备份原文件，例如 `cp html_tonyxyz.cn.conf html_tonyxyz.cn.conf.bak-$(date +%s)`。
   - 证书两行要和面板「SSL」页显示的路径一致；如果还没有证书，先在 SSL 页申请 Let's Encrypt（勾选 `www.tonyxyz.cn`），再替换配置。
   - SSL 页的「验证目录」改成 `/www/wwwroot/tonyxyz.cn/acme`：站点根目录现在是个会切换的符号链接，续签验证文件不要写进发布目录里。
   - 改完先 `nginx -t`，通过了再 reload（在面板里保存会自动做这两步）。
5. 验证：

   ```sh
   curl -sI https://tonyxyz.cn/ | head -3            # HTTP/2 200
   curl -sI https://www.tonyxyz.cn/ | head -3        # 301 到 https://tonyxyz.cn/
   curl -sI https://tonyxyz.cn/nope | head -1        # 404，且返回的是站内的 404 页面
   curl -s https://tonyxyz.cn/ | grep -o '<html lang="[^"]*"'
   ```

6. 回滚：`deploy-cn.sh` 每次发布保留最近 5 个版本，切换方法写在脚本开头。换回旧的占位配置就把第 4 步的备份文件复制回去。

## 三、之后的日常

- 改了内容推 `main`：英文版由 Cloudflare 自动发布到 Pages；中文版在 `CN_DEPLOY=true` 时自动发布到 ECS。
- 只想重新发布中文版：Actions 里手动运行 `deploy-cn`。
- Cloudreve 不受影响：它一直运行在 `cloud.tonyxyz.cn`，这次只是让根域不再跳转过去。
