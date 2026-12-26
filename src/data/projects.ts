/**
 * 项目的不随语言变化的事实。中英文案在 src/content/projects/<slug>/{en,zh}.md，
 * 这里放可以从仓库直接核对的信息。
 */

export type Category = 'desktop' | 'server' | 'ai' | 'web';

export interface Install {
  /** 入口名，例如 install.sh、Claude Code */
  label: string;
  command: string;
}

export interface ProjectFacts {
  slug: string;
  /** 展示名（Latin），例如 dougong、TinyPost */
  name: string;
  /** 标题旁的别名，按语言给：项目自己的另一个语言的名字 */
  alias?: Partial<Record<'en' | 'zh', string>>;
  /**
   * 一句话介绍，项目表的「说明」列和详情页标题下方都用它。
   * 照抄各项目自己 README 的开头或 GitHub 仓库简介，不在这里另写；
   * 没有 README.en.md 的项目（adbdeck、devswitch、deck-loop、debate-timer）的英文按原意直译。
   */
  description: Record<'en' | 'zh', string>;
  category: Category;
  /** 同一分类内的排序，数字小的在前 */
  order: number;
  /** 项目表「技术栈」列里的短标签，2 个以内 */
  stack: [string, string] | [string];
  /** 详情页规格表里的完整技术栈，一行 */
  builtWith: string;
  /** 运行在哪里 */
  platforms: string[];
  license?: string;
  version?: string;
  repo: string;
  /** 国内镜像仓库（目前只有 Gitee），中文版会一并展示 */
  mirror?: string;
  /** 可公开访问的在线站点 */
  website?: string;
  /** 快速上手命令，照抄各项目 README */
  install?: Install[];
}

export const CATEGORIES: Category[] = ['desktop', 'server', 'ai', 'web'];

export const PROJECTS: ProjectFacts[] = [
  {
    slug: 'dougong',
    name: 'dougong',
    alias: { en: '斗拱', zh: '斗拱' },
    description: {
      zh: '轻量级、开源、可接管存量环境的服务器运维面板',
      en: 'A lightweight, open-source server panel built to adopt your existing environment',
    },
    category: 'server',
    order: 1,
    stack: ['Go', 'Vue 3'],
    builtWith: 'Go 1.26, Vue 3, TypeScript, Naive UI, SQLite, gin, lego, Docker',
    platforms: ['Linux'],
    license: 'GPL-3.0',
    version: 'v0.8.1',
    repo: 'https://github.com/xyztony999/dougong',
    install: [
      {
        label: 'install.sh',
        command: 'curl -fsSL https://raw.githubusercontent.com/xyztony999/dougong/main/install.sh | sudo bash',
      },
    ],
  },
  {
    slug: 'tinypost',
    name: 'TinyPost',
    description: {
      zh: '轻量本地 API 客户端：不上云、可内网离线使用，数据存本机 SQLite',
      en: 'Lightweight local-first API client for Windows and Linux',
    },
    category: 'desktop',
    order: 1,
    stack: ['C#', '.NET 8'],
    builtWith: 'C#, .NET 8, WinUI 3, Avalonia UI, SQLite, xUnit, FlaUI, NSIS',
    platforms: ['Windows', 'Linux'],
    license: 'MIT',
    version: 'v0.4.0',
    repo: 'https://github.com/xyztony999/TinyPost',
    website: 'https://tinypost.tonyxyz.com',
  },
  {
    slug: 'dev-toolbox',
    name: 'DevToolbox',
    description: {
      zh: '多技术栈项目的开发环境与 Git 身份管理工具箱',
      en: 'A toolbox for multi-stack project runtimes and Git identity',
    },
    category: 'desktop',
    order: 2,
    stack: ['Go', 'C#'],
    builtWith: 'Go, C#, WinUI 3, Avalonia, Inno Setup',
    platforms: ['Windows', 'Linux'],
    license: 'MIT',
    version: 'v0.2.2',
    repo: 'https://github.com/xyztony999/dev-toolbox',
    website: 'https://dev-toolbox.tonyxyz.com',
  },
  {
    slug: 'adbdeck',
    name: 'adbdeck',
    description: { zh: 'ADB 可视化客户端 + 配套 MCP 服务', en: 'ADB desktop client + companion MCP server' },
    category: 'desktop',
    order: 3,
    stack: ['TypeScript', 'C#'],
    builtWith: 'TypeScript, Node.js, C#, WinUI 3, .NET 8, MCP, zod, vitest',
    platforms: ['Windows'],
    license: 'MIT',
    version: 'v0.2.0',
    repo: 'https://github.com/xyztony999/adbdeck',
  },
  {
    slug: 'devswitch',
    name: 'DevSwitch',
    description: {
      zh: '跨 Windows / Linux 的 Node / npm / Java / Maven / Gradle 版本管理器',
      en: 'Node / npm / Java / Maven / Gradle version manager for Windows and Linux',
    },
    category: 'desktop',
    order: 4,
    stack: ['Go', 'Vue 3'],
    builtWith: 'Go, Vue 3, Naive UI, webview, Inno Setup',
    platforms: ['Windows', 'Linux'],
    license: 'MIT',
    version: 'v2.3.2',
    repo: 'https://github.com/xyztony999/devswitch',
  },
  {
    slug: 'gitid',
    name: 'gitid',
    description: { zh: 'Git 多身份管理器', en: 'Git identity manager' },
    category: 'desktop',
    order: 5,
    stack: ['Node.js', 'Vue 3'],
    builtWith: 'Node.js, Electron, Vue 3, Ant Design Vue, electron-builder',
    platforms: ['Windows', 'Linux'],
    license: 'MIT',
    version: 'v0.2.1',
    repo: 'https://github.com/xyztony999/gitid',
    mirror: 'https://gitee.com/xyztony999/gitid',
  },
  {
    slug: 'nim-proxy',
    name: 'NIM Proxy',
    description: {
      zh: 'NVIDIA NIM 的 OpenAI 兼容 API 中转服务，自带管理台',
      en: 'NVIDIA NIM OpenAI-compatible API relay with admin console',
    },
    category: 'server',
    order: 2,
    stack: ['Python', 'React'],
    builtWith: 'Python 3.12, FastAPI, Pydantic v2, httpx, React 19, MUI, SQLite, Cloudflare D1',
    platforms: ['Linux', 'Cloudflare Workers'],
    license: 'MIT',
    version: 'v1.0.0',
    repo: 'https://github.com/xyztony999/nim-proxy',
  },
  {
    slug: 'unigate',
    name: 'UniGate',
    description: {
      zh: '面向大学新生与家长见面会的报名、同行组检票和入场统计系统',
      en: 'Event registration, group check-in and attendance statistics',
    },
    category: 'server',
    order: 3,
    stack: ['Go', 'Vue 3'],
    builtWith: 'Go 1.26, gin, pgx, PostgreSQL 18, Vue 3, TypeScript, zxing',
    platforms: ['Linux'],
    license: 'Apache-2.0',
    repo: 'https://github.com/xyztony999/unigate',
  },
  {
    slug: 'deck-loop',
    name: 'Deck-Loop',
    description: { zh: 'agent 驱动演示文稿创作 + Web 管理站', en: 'Agent-driven presentation authoring + web console' },
    category: 'ai',
    order: 1,
    stack: ['TypeScript', 'Vue 3'],
    builtWith: 'TypeScript, NestJS 10, TypeORM, PostgreSQL, Vue 3, Ant Design Vue, MCP, Playwright, pptxgenjs',
    platforms: ['Node.js', 'Web'],
    license: 'AGPL-3.0',
    version: 'v0.2.5',
    repo: 'https://github.com/xyztony999/deck-loop',
    install: [
      {
        label: 'Claude Code',
        command: '/plugin marketplace add xyztony999/deck-loop\n/plugin install deck-loop@deck-loop',
      },
    ],
  },
  {
    slug: 'ai-project-engine',
    name: 'AI Project Engine',
    alias: { zh: 'AI 工程化流水线引擎' },
    description: { zh: 'AI 工程化流水线引擎', en: 'An end-to-end engineering pipeline engine for AI coding agents' },
    category: 'ai',
    order: 2,
    stack: ['Node.js', 'C#'],
    builtWith: 'Node.js, C#, WinUI 3, VitePress, GitHub Actions',
    platforms: ['Node.js', 'Windows'],
    license: 'MIT',
    version: 'v1.2612.2',
    repo: 'https://github.com/xyztony999/ai-project-engine',
    website: 'https://engine.tonyxyz.com',
  },
  {
    slug: 'debate-timer',
    name: 'DebateTimer',
    alias: { zh: '辩论赛计时器' },
    description: {
      zh: '开源的辩论赛计时工具：赛制可自由编排，支持大屏同步、远程控制、模板广场与比赛记录复盘',
      en: 'Open-source debate timer: editable formats, big-screen sync, remote control',
    },
    category: 'web',
    order: 1,
    stack: ['React', 'Node.js'],
    builtWith: 'React 19, Vite 6, MUI, react-router, i18next, Bun, Express, MongoDB',
    platforms: ['Web'],
    license: 'MIT',
    version: 'v0.1.0',
    repo: 'https://github.com/xyztony999/debateTimer',
    website: 'https://debatetimer.tonyxyz.com',
  },
  {
    slug: 'kindle-calendar',
    name: 'Kindle Weather Calendar',
    alias: { zh: 'Kindle 电子天气台历' },
    description: {
      zh: '把闲置 Kindle 变成低功耗、常亮的电子翻页天气台历',
      en: 'Turn an idle, jailbroken Kindle into a low-power e-ink calendar that stays on',
    },
    category: 'web',
    order: 2,
    stack: ['Python', 'Flask'],
    builtWith: 'Python, Flask, Pillow, lunar-python, icalendar, fbink, Docker',
    platforms: ['Docker', 'Kindle'],
    license: 'GPL-3.0',
    repo: 'https://github.com/xyztony999/kindle-calendar',
    website: 'https://kindle-calendar.tonyxyz.cn',
    install: [{ label: 'Docker', command: 'docker compose up -d' }],
  },
];
