/**
 * 项目的不随语言变化的事实。中英文案在 src/content/projects/<slug>/{en,zh}.md，
 * 这里只放两种语言共用且可以从仓库直接核对的信息。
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
  /** 标题旁的别名，按语言给：英文名旁标中文名，中文名旁标英文名 */
  alias?: Partial<Record<'en' | 'zh', string>>;
  category: Category;
  /** 同一分类内的排序，数字小的在前 */
  order: number;
  /** 是否出现在首页的精选索引里 */
  featured: boolean;
  /** 台账右列的技术栈短标签，2 个以内 */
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
    category: 'server',
    order: 1,
    featured: true,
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
    category: 'desktop',
    order: 1,
    featured: true,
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
    category: 'desktop',
    order: 2,
    featured: true,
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
    category: 'desktop',
    order: 3,
    featured: false,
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
    category: 'desktop',
    order: 4,
    featured: false,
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
    category: 'desktop',
    order: 5,
    featured: false,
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
    category: 'server',
    order: 2,
    featured: false,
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
    category: 'server',
    order: 3,
    featured: false,
    stack: ['Go', 'Vue 3'],
    builtWith: 'Go 1.26, gin, pgx, PostgreSQL 18, Vue 3, TypeScript, zxing',
    platforms: ['Linux'],
    license: 'Apache-2.0',
    repo: 'https://github.com/xyztony999/unigate',
  },
  {
    slug: 'deck-loop',
    name: 'Deck-Loop',
    category: 'ai',
    order: 1,
    featured: false,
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
    category: 'ai',
    order: 2,
    featured: true,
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
    category: 'web',
    order: 1,
    featured: true,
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
    category: 'web',
    order: 2,
    featured: true,
    stack: ['Python', 'Flask'],
    builtWith: 'Python, Flask, Pillow, lunar-python, icalendar, fbink, Docker',
    platforms: ['Docker', 'Kindle'],
    license: 'GPL-3.0',
    repo: 'https://github.com/xyztony999/kindle-calendar',
    website: 'https://kindle-calendar.tonyxyz.cn',
    install: [{ label: 'Docker', command: 'docker compose up -d' }],
  },
];

/** 首页精选的顺序：按「一眼能看懂」排，而不是按分类 */
export const FEATURED_ORDER = ['dougong', 'tinypost', 'dev-toolbox', 'debate-timer', 'kindle-calendar', 'ai-project-engine'];
