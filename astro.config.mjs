// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { LOCALES } from './src/config/site.ts';

// 一次构建只产出一种语言（SITE_LOCALE=en|zh），两种语言各自有自己的域名和 sitemap。
// 英文版 → dist/en（Cloudflare Pages），中文版 → dist/zh（阿里云 ECS）。
const locale = process.env.SITE_LOCALE === 'zh' ? 'zh' : 'en';

export default defineConfig({
  site: LOCALES[locale].url,
  outDir: `dist/${locale}`,
  output: 'static',
  // 所有链接都写成目录形式（/projects/dougong/），两个静态主机都不需要额外跳转。
  trailingSlash: 'always',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  vite: {
    build: {
      // Astro 7 用 Lightning CSS 压缩 CSS，默认会按更旧的浏览器目标剥掉前缀，这里明确现代目标。
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'],
    },
  },
  integrations: [
    // 404 页不进 sitemap
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
