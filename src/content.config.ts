import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 项目文案：src/content/projects/<slug>/en.md 与 zh.md 并排放，frontmatter 是台账和列表用的短文案，
 * 正文是详情页的长说明。不随语言变化的事实（仓库、版本、许可证……）在 src/data/projects.ts。
 */
const projects = defineCollection({
  loader: glob({
    pattern: '**/{en,zh}.md',
    base: './src/content/projects',
    // id 固定成 <slug>/<lang>，例如 dougong/en；页面代码按 id 的前半段找项目
    generateId: ({ entry }) => entry.replace(/\\/g, '/').replace(/\.md$/, ''),
  }),
  schema: z.object({
    lang: z.enum(['en', 'zh']),
    /** 一句话说清它是什么，台账每行和详情页标题下方都用它 */
    tagline: z.string().max(160),
    /** 两三句，列表悬浮与搜索引擎摘要 */
    summary: z.string(),
    /** 详情页「它能做什么」，3 到 8 条 */
    highlights: z.array(z.string()).min(3).max(8),
  }),
});

export const collections = { projects };
