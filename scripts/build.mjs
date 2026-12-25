// 构建站点。不带参数时依次构建英文版与中文版；也可以只构建一种语言：
//   node scripts/build.mjs        → dist/en + dist/zh
//   node scripts/build.mjs zh     → dist/zh
import { existsSync, rmSync } from 'node:fs';
import path from 'node:path';
import { runAstro, root } from './astro.mjs';

const requested = process.argv.slice(2);
const targets = requested.length > 0 ? requested : ['en', 'zh'];

for (const locale of targets) {
  if (locale !== 'en' && locale !== 'zh') {
    console.error(`未知语言 "${locale}"，只支持 en 或 zh。`);
    process.exit(2);
  }

  console.log(`\n── 构建 ${locale === 'zh' ? '中文版' : '英文版'}（${locale}）→ dist/${locale}\n`);
  const code = runAstro(locale, ['build']);
  if (code !== 0) process.exit(code);

  // public/ 是两个版本共用的，_headers 只对 Cloudflare Pages 有意义，中文版（nginx）里不需要这个文件
  const headers = path.join(root, 'dist', locale, '_headers');
  if (locale === 'zh' && existsSync(headers)) {
    rmSync(headers);
  }
}
