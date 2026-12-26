# tonyxyz-site

Personal site of Xinyi Zhang (张心一). One codebase, two languages, two domains:

| Edition | Canonical address | Hosting | Build output |
| --- | --- | --- | --- |
| English | www.tonyxyz.com | Cloudflare Pages | `dist/en` |
| Chinese | tonyxyz.cn | Aliyun ECS (nginx behind a Baota panel) | `dist/zh` |

Astro 7 with static output and TypeScript, no front-end framework. Every page works without JavaScript; only the theme toggle and the "copy command" buttons are script enhancements. Fonts are self-hosted, so the Chinese edition loads without any third-party requests.

## Local development

```sh
pnpm install      # pnpm provisions Node 22.24.0 from devEngines.runtime; the system Node is left alone
pnpm dev          # English edition on http://localhost:4321
pnpm dev:zh       # Chinese edition
pnpm check        # astro check: template and type checking
pnpm build        # both editions → dist/en, dist/zh
pnpm preview      # preview the English build (preview:zh for Chinese)
```

The Astro 7 dev and preview servers run in the background (the prompt returns at once) and only one of each can run at a time: run `pnpm exec astro dev stop` or `pnpm exec astro preview stop` before switching languages.

Astro 7.5 needs Node 22.23.4 or newer. The Node version is managed by pnpm, so it does not matter which Node is installed system-wide; to upgrade, change `devEngines.runtime` in `package.json` and `.node-version`.

After bumping the pnpm version (`packageManager` in `package.json`), regenerate the lockfile and commit it. If your global pnpm config has `pmOnFail=ignore`, a plain `pnpm install` does not update the lockfile's record of the pinned pnpm version, and CI's `pnpm install --frozen-lockfile` fails; use `pnpm install --config.pm-on-fail=download` instead. Details in [deploy/README.md](deploy/README.md) (Chinese).

## Layout

```
astro.config.mjs                 builds one language per run (SITE_LOCALE=en|zh): decides `site` and the output directory
src/config/site.ts               domain, title and description per language, plus email and social links
src/data/
  projects.ts                    language-independent project facts: repository, version, license, stack, install commands; the one-line description is quoted from each project's own README
  repos.json                     last-push dates per repository, refreshed by `pnpm sync:repos`
  cv.ts                          work experience, education, skills (one per language)
src/content/projects/<slug>/
  en.md / zh.md                  project copy: frontmatter with the intro and feature list for the detail page, body with the technical notes
src/i18n/ui.ts                   interface and page copy; both languages must match item by item
src/lib/                         current locale, project loading, date formatting
src/components/                  Seal, Header, Footer, ProjectRow (ledger row), CodeBlock, InlineCode
src/pages/                       home, projects, projects/[slug], experience, about, 404, robots.txt
src/styles/global.css            all styles; colour, type and spacing tokens live in :root, themes only swap variables
scripts/
  build.mjs                      per-language build (build / build:en / build:zh in package.json)
  sync-repos.mjs                 fetches last-push dates from GitHub into repos.json
  build-icons.mjs                derives favicons and social images from the seal (output is committed; rerun only if the seal changes)
  make-nginx-conf.mjs            derives the Chinese edition's nginx config (deploy/nginx-tonyxyz.cn.conf) from the config the Baota panel generates
deploy/                          release script, nginx config and deployment notes for the Chinese edition (go-live, rollback, pitfalls)
```

## Adding a project

1. Add its facts to `src/data/projects.ts`: `slug`, repository, version, license, stack, and optionally a live site and quick-start commands. Quote the one-line `description` from the project's own README rather than writing a new one.
2. Create `src/content/projects/<slug>/en.md` and `zh.md`. If either language is missing, the build fails and names the missing file.
3. Add `"slug": { "repo": "owner/repo" }` to `src/data/repos.json` and run `pnpm sync:repos` once. Anonymous GitHub access allows 60 requests per hour, which is enough; set `GITHUB_TOKEN` for a higher limit.

## Editing the résumé or page copy

- Work, education, skills: `src/data/cv.ts`.
- Headlines, the About page, button labels: `src/i18n/ui.ts`.
- Email, GitHub, Gitee, LinkedIn, and the filing numbers shown in the Chinese edition's footer: `src/config/site.ts`.

## Design

The idea is an engineer's ledger: paper (a cool green-grey), ink and hairlines, with a single ornament, a white-character seal of 张. The vermilion accent is reserved for the seal, links and focus rings. Type is Golos Text for Latin text, JetBrains Mono only for versions, dates and commands, and the system CJK stack for Chinese.

## Deployment

- English edition: Cloudflare Pages with its Git integration. Pushing to `main` makes Cloudflare pull and build the repository itself (`pnpm run build:en` → `dist/en`); no GitHub secrets are needed, and every other branch and pull request gets its own preview URL.
- Chinese edition: `.github/workflows/deploy-cn.yml` builds and publishes to the Aliyun ECS over SSH (`releases/<timestamp>/` plus a `current` symlink). It needs the `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER` and `DEPLOY_SSH_KEY` secrets plus the repository variable `CN_DEPLOY=true`. The nginx config on the server is `deploy/nginx-tonyxyz.cn.conf`.
- Domain setup, switching nginx on the server, rollback and pitfalls: [deploy/README.md](deploy/README.md) (Chinese)
- Manual release of the English edition from a local machine: `pnpm run build:en && pnpm dlx wrangler pages deploy` (project name and output directory live in `wrangler.jsonc`)

## License

MIT, see [LICENSE](LICENSE). Font and seal-glyph attribution is in [NOTICE](NOTICE). The site's text and project copy remain the author's.
