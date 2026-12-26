import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 项目文案：src/content/projects/<slug>/en.md 与 zh.md 并排放，frontmatter 是详情页用的简介和功能列表，
 * 正文是技术实现。不随语言变化的事实（仓库、版本、许可证……）在 src/data/projects.ts，
 * 其中的一句话介绍照抄各项目自己的 README。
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
    /** 两三句，详情页标题下方和搜索引擎摘要 */
    summary: z.string(),
    /** 详情页「功能」，3 到 8 条 */
    highlights: z.array(z.string()).min(3).max(8),
  }),
});

export const collections = { projects };
