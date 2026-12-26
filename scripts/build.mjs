// 构建站点。不带参数时依次构建英文版与中文版；也可以只构建一种语言：
//   node scripts/build.mjs        → dist/en + dist/zh
//   node scripts/build.mjs zh     → dist/zh
import { existsSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import path from 'node:path';
import { runAstro, root } from './astro.mjs';
import { hanInHtml, loadFontChars } from './han.mjs';

const requested = process.argv.slice(2);
const targets = requested.length > 0 ? requested : ['en', 'zh'];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const file = path.join(dir, name);
    return statSync(file).isDirectory() ? walk(file) : [file];
  });
}

/** 中文网页字体是按站点用字做的子集。页面上出现子集没收的字会退回系统字体，风格就不一致了，所以构建时拦住。 */
function checkFontCovers(locale) {
  const chars = loadFontChars();
  if (!chars) throw new Error(`缺少 src/assets/fonts/chars.txt：先运行 pnpm fonts 生成字体子集`);
  const missing = new Set();
  for (const file of walk(path.join(root, 'dist', locale)).filter((f) => f.endsWith('.html'))) {
    for (const ch of hanInHtml(readFileSync(file, 'utf8'))) {
      if (!chars.has(ch)) missing.add(ch);
    }
  }
  if (missing.size > 0) {
    throw new Error(`中文字体子集缺 ${missing.size} 个字：${[...missing].join('')}\n运行 pnpm fonts 重新生成子集并一起提交。`);
  }
  console.log(`   中文字体覆盖检查通过（${chars.size} 个字的子集）`);
}

for (const locale of targets) {
  if (locale !== 'en' && locale !== 'zh') {
    console.error(`未知语言 "${locale}"，只支持 en 或 zh。`);
    process.exit(2);
  }

  console.log(`\n── 构建 ${locale === 'zh' ? '中文版' : '英文版'}（${locale}）→ dist/${locale}\n`);
  const code = runAstro(locale, ['build']);
  if (code !== 0) process.exit(code);

  // public/ 是两个版本共用的。_headers 和 _redirects 只对 Cloudflare Pages 有意义，
  // 中文版（nginx）里不需要这两个文件
  for (const name of ['_headers', '_redirects']) {
    const file = path.join(root, 'dist', locale, name);
    if (locale === 'zh' && existsSync(file)) {
      rmSync(file);
    }
  }
  checkFontCovers(locale);
}
