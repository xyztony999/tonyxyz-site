# tonyxyz-site

张心一（Xinyi Zhang）的个人站。一套代码、两种语言、两个域名：

| 版本 | 正式地址 | 托管 | 构建产物 |
| --- | --- | --- | --- |
| 英文 | www.tonyxyz.com | Cloudflare Pages | `dist/en` |
| 中文 | tonyxyz.cn | 阿里云 ECS（宝塔面板的 nginx） | `dist/zh` |

Astro 7 静态输出 + TypeScript，没有前端框架。页面不开 JavaScript 也能完整使用，只有主题切换和「复制命令」两处是脚本增强。字体全部自托管，中文站不依赖任何外部字体或 CDN。

## 本地开发

```sh
pnpm install      # pnpm 会按 package.json 的 devEngines.runtime 自动准备 Node 22.24.0，不改系统 Node
pnpm dev          # 英文版，http://localhost:4321
pnpm dev:zh       # 中文版
pnpm check        # astro check：模板与类型检查
pnpm build        # 构建两个版本 → dist/en、dist/zh
pnpm preview      # 预览英文版（preview:zh 预览中文版）
```

Astro 7 的 dev 与 preview 服务器都在后台运行（终端会立刻返回），同一时间各只能跑一个：换语言前先 `pnpm exec astro dev stop` 或 `pnpm exec astro preview stop`。

Astro 7.5 要求 Node ≥22.23.4。本项目用的 Node 由 pnpm 管理，所以系统里装的是哪个版本都不影响；升级时改 `package.json` 的 `devEngines.runtime` 和 `.node-version` 两处。

升级 pnpm（`package.json` 的 `packageManager`）之后要重新生成锁文件再提交。本机全局配置若是 `pmOnFail=ignore`，普通的 `pnpm install` 不会更新锁文件里 pnpm 自身版本钉的记录，CI 的 `pnpm install --frozen-lockfile` 会失败；这时用 `pnpm install --config.pm-on-fail=download`。详见 [deploy/README.md](deploy/README.md) 的「踩过的坑」。

## 目录结构

```
astro.config.mjs                 一次只构建一种语言（SITE_LOCALE=en|zh），据此决定 site 和输出目录
src/config/site.ts               两个语言的域名、标题、描述，以及邮箱与社交链接
src/data/
  projects.ts                    项目里不随语言变化的事实：仓库、版本、许可证、技术栈、安装命令；一句话介绍照抄各项目自己的 README
  repos.json                     各仓库的最近推送时间和最新 Release 的版本号（详情页「当前版本」显示的就是它），pnpm sync:repos 刷新
  cv.ts                          工作经历、教育、技能（中英各一份）
src/content/projects/<slug>/
  en.md / zh.md                  项目文案：frontmatter 是详情页的简介和功能列表，正文是技术实现
src/i18n/ui.ts                   界面与页面文案，两种语言类型必须逐项对齐
src/lib/                         当前语言、取项目、日期格式化
src/assets/fonts/                中文网页字体的子集（noto-sans-sc-subset.woff2）和它收录的字表（chars.txt）
src/components/                  Seal（印章）、Header、Footer、ProjectsTable（项目表）、RoleTable（经历表）、CodeBlock、InlineCode
src/pages/                       首页、projects、projects/[slug]、experience、404、robots.txt
src/styles/global.css            全部样式；颜色、字体、间距的 token 在 :root，明暗主题只切换变量
scripts/
  build.mjs                      分语言构建（package.json 里的 build / build:en / build:zh），构建后检查中文字体有没有缺字
  build-fonts.mjs                生成中文字体子集（pnpm fonts），见「中文字体」
  han.mjs                        字体脚本和构建检查共用的部分：哪些码位算中文、页面里有没有字表外的字
  sync-repos.mjs                 从 GitHub 拉取最近推送时间和最新 Release 的版本号写回 repos.json（没有 Release 的项目不写版本号）
  build-icons.mjs                由印章生成 favicon 和分享图（产物已提交，改印章、文案或配色时才需要跑，用 pnpm icons）
  og.html                        分享图的模板，版式和首页名片块一样
  make-nginx-conf.mjs            由宝塔面板生成的站点配置生成中文站的 nginx 配置 deploy/nginx-tonyxyz.cn.conf
deploy/                          中文版发布脚本、nginx 配置、部署说明（首次上线、回滚、踩过的坑）
```

## 加一个项目

1. 在 `src/data/projects.ts` 加一条事实：`slug`、仓库地址、版本、许可证、技术栈，以及可选的在线站点和快速上手命令。一句话介绍（`description`）照抄项目自己 README 的开头，不另写。
2. 新建 `src/content/projects/<slug>/en.md` 和 `zh.md`。缺少任何一种语言的文案，构建都会直接失败并指出缺的路径。
3. 在 `src/data/repos.json` 加上 `"slug": { "repo": "owner/repo" }`，跑一次 `pnpm sync:repos` 取最近更新时间和最新 Release 的版本号（没有 Release 的项目不显示版本）。GitHub 匿名访问每小时 60 次（每个仓库 2 次请求），不够时用 `GITHUB_TOKEN=$(gh auth token) pnpm sync:repos`。发新 Release 后也跑一次，站点只读缓存、构建时不联网。

## 改简历或页面文案

- 工作经历、教育、技能：`src/data/cv.ts`。
- 首页名片块的标签与取值、表格的表头、各页面标题和按钮文字：`src/i18n/ui.ts`。
- 邮箱、GitHub、Gitee、LinkedIn、备案号：`src/config/site.ts`。分享图（`scripts/og.html`）里也有同一份邮箱和账号，改了要一起改并重跑 `pnpm icons`。
- 改了中文页面文字后重跑 `pnpm fonts`（见下节）。

## 中文字体

中文用思源黑体（Noto Sans SC，SIL OFL 1.1）。完整的可变字体有 15 MB，不放进仓库：`pnpm fonts` 扫出 `src/` 里实际用到的汉字和中文标点（加上日期格式化会用到的「年」「月」「日」），生成只含这些字的子集 `src/assets/fonts/noto-sans-sc-subset.woff2` 和字表 `chars.txt`，两个版本共用。第一次运行时把完整字体下载到 `node_modules/.cache` 并校验 SHA-256，也可以用 `pnpm fonts <字体文件>` 指定本地已有的文件。

改了页面上的中文要重新跑一次 `pnpm fonts` 并提交两个产物。忘了也没关系：`pnpm build` 会检查每个页面里出现的汉字是否都在字表里，缺字直接报错并列出缺的字。

## 设计

概念是「数据手册」：把人和项目像元器件手册那样列成表——带外框的实线表格、底色的标签格、上下对齐的数字。颜色只有纸、墨和印泥的红（印章、链接悬停和焦点态）：浅色像手册的白纸，深色是一张蓝图蓝的底。字体是 Golos Text（拉丁文字与数字）和思源黑体的子集（中文），JetBrains Mono 只用于安装命令；除此之外唯一的图形是「张」字白文印章。中文站在国内加载时不请求任何第三方资源，英文版除了 Cloudflare 自己的托管没有第三方请求。

## 部署

- 英文版：Cloudflare Pages 的 Git 集成。推 `main` 后由 Cloudflare 自己拉代码构建（`pnpm run build:en` → `dist/en`），GitHub 仓库里不需要任何 secret；其他分支和 PR 各有一个预览地址。
- 中文版：`.github/workflows/deploy-cn.yml` 构建后经 SSH 发布到阿里云 ECS（`releases/<时间戳>/` + `current` 符号链接），需要 `DEPLOY_HOST`、`DEPLOY_PORT`、`DEPLOY_USER`、`DEPLOY_SSH_KEY` 四个 secrets 和仓库变量 `CN_DEPLOY=true`。服务器上的 nginx 配置是 `deploy/nginx-tonyxyz.cn.conf`。
- 域名绑定、服务器 nginx 切换、回滚、踩过的坑：[deploy/README.md](deploy/README.md)
- 本地手动发布英文版：`pnpm run build:en && pnpm dlx wrangler pages deploy`（项目名和产物目录在 `wrangler.jsonc` 里）

## License

MIT，见 [LICENSE](LICENSE)。字体与印章字形的出处见 [NOTICE](NOTICE)。站点正文与项目文案的权利归作者所有。
